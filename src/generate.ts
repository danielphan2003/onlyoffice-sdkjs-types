import fs from "fs";
import path from "path";
import fg from "fast-glob";
import { parse } from "comment-parser";

type Tag = {
    tag: string;
    name?: string;
    type?: string;
    optional?: boolean;
    default?: string;
    description?: string;
};

type Block = {
    tags: Tag[];
    description?: string;
};

type PropertyDef = {
    path: string[];
    type: string;
    optional: boolean;
};

type TypedefDef = {
    name: string;
    type: string | null;
    properties: PropertyDef[];
};

type ParamDef = {
    name: string;
    type: string;
    optional: boolean;
};

type MethodDef = {
    name: string;
    params: ParamDef[];
    returns: string;
};

type EventDef = {
    name: string;
    params: ParamDef[];
};

type PropertyNode = {
    type?: string | null;
    optional?: boolean;
    children: Map<string, PropertyNode>;
};

type EditorSpec = {
    name: string;
    globs: string[];
};

const REPO_ROOT = path.resolve(__dirname, "..", "..", "..");
const OUT_DIR = path.resolve(REPO_ROOT, "tools/sdkjs-plugin-types/types");

const BASE_FILES = [
    path.join(REPO_ROOT, "common/apiBase_plugins.js"),
    path.join(REPO_ROOT, "common/plugins/plugin_base_api.js"),
];

const BASE_METHOD_OPTIONAL_PARAMS = new Map<string, Set<string>>([
    ["executeCommand", new Set(["callback"])],
    ["executeMethod", new Set(["callback"])],
    ["callCommand", new Set(["callback"])],
    ["callModule", new Set(["callback", "isClose"])],
    ["loadModule", new Set(["callback"])],
]);

const EDITORS: EditorSpec[] = [
    {
        name: "word",
        globs: [
            "word/api_plugins.js",
            "word/plugin-events.js",
            "word/apiBuilder.js",
        ],
    },
    {
        name: "cell",
        globs: [
            "cell/api_plugins.js",
            "cell/plugin-events.js",
            "cell/apiBuilder.js",
        ],
    },
    {
        name: "slide",
        globs: [
            "slide/api_plugins.js",
            "slide/plugin-events.js",
            "slide/apiBuilder.js",
        ],
    },
    {
        name: "pdf",
        globs: ["pdf/api_plugins.js", "pdf/src/forms/**/*.js"],
    },
];

function readBlocksFromFile(filePath: string): Block[] {
    const content = fs.readFileSync(filePath, "utf8");
    return parse(content) as Block[];
}

function getTags(block: Block, tagName: string): Tag[] {
    return block.tags.filter((tag) => tag.tag === tagName);
}

function getTag(block: Block, tagName: string): Tag | undefined {
    return block.tags.find((tag) => tag.tag === tagName);
}

function parseOptionalName(rawName: string | undefined): {
    name: string;
    optional: boolean;
} {
    if (!rawName) return { name: "arg", optional: false };
    let name = rawName.trim();
    let optional = false;

    if (name.startsWith("[") && name.endsWith("]")) {
        optional = true;
        name = name.slice(1, -1);
    }

    if (name.includes("=")) {
        optional = true;
        name = name.split("=")[0].trim();
    }

    return { name, optional };
}

function sanitizeParamName(name: string, index: number): string {
    const trimmed = name.trim();
    if (!trimmed) {
        return `arg${index}`;
    }
    const safe = trimmed.replace(/\s+/g, "");
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(safe)) {
        return `arg${index}`;
    }
    return safe;
}

function normalizeType(rawType?: string | null): string {
    if (!rawType) return "any";
    let type = rawType.trim();
    if (!type) return "any";

    const wrapArray = (inner: string): string => {
        const trimmed = inner.trim();
        if (!trimmed) return "any[]";
        return trimmed.includes("|") ? `(${trimmed})[]` : `${trimmed}[]`;
    };

    const replaceArrayGenerics = (input: string): string => {
        let result = "";
        let index = 0;

        while (index < input.length) {
            if (
                input.startsWith("Array<", index) ||
                input.startsWith("Array.<", index) ||
                input.startsWith("any[]<", index)
            ) {
                const prefix = input.startsWith("Array.<", index)
                    ? "Array.<"
                    : input.startsWith("Array<", index)
                      ? "Array<"
                      : "any[]<";
                let cursor = index + prefix.length;
                let depth = 1;

                for (; cursor < input.length; cursor += 1) {
                    const char = input[cursor];
                    if (char === "<") depth += 1;
                    if (char === ">") {
                        depth -= 1;
                        if (depth === 0) break;
                    }
                }

                if (depth !== 0) {
                    result += input.slice(index);
                    break;
                }

                const inner = input.slice(index + prefix.length, cursor);
                const normalizedInner = replaceArrayGenerics(inner);
                result += wrapArray(normalizedInner);
                index = cursor + 1;
                continue;
            }

            result += input[index];
            index += 1;
        }

        return result;
    };

    if (type.startsWith("{") && type.endsWith("}")) {
        const inner = type.slice(1, -1).trim();
        if (!inner.includes(":")) {
            type = inner;
        }
    }
    type = type.replace(/^\?(.+)/, "$1 | null | undefined");
    type = type.replace(/([A-Za-z0-9_]+)\?$/, "$1 | null | undefined");
    type = type.replace(/\s+/g, " ");
    type = replaceArrayGenerics(type);
    type = type.replace(/\bArray\.([A-Za-z0-9_]+)\b/g, "$1[]");
    type = type.replace(/([A-Za-z0-9_]+)\[\]\.[A-Za-z0-9_]+/g, "$1");
    type = type.replace(/any\[\]\.[A-Za-z0-9_]+/g, "any");
    type = type.replace(/([A-Za-z0-9_]+)\[\]\.[A-Za-z0-9_.]+/g, "$1");
    type = type.replace(/any\[\]\.[A-Za-z0-9_.]+/g, "any");
    type = type.replace(/\bfunction\b/gi, "(...args: any[]) => any");
    type = type.replace(
        /Object\.?<\s*([^,>]+)\s*,\s*([^>]+)\s*>/g,
        "Record<$1, $2>",
    );
    type = type.replace(/\bString\b/g, "string");
    type = type.replace(/\bNumber\b/g, "number");
    type = type.replace(/\bBoolean\b/g, "boolean");
    type = type.replace(/\bObject\b/g, "Record<string, any>");
    type = type.replace(/\bobject\b/g, "Record<string, any>");
    type = type.replace(/\bArray\b/g, "any[]");
    type = type.replace(/\bFunction\b/g, "(...args: any[]) => any");
    type = type.replace(/\bcanvas\b/gi, "HTMLCanvasElement");
    type = type.replace(/\*+/g, "any");

    return type;
}

function parsePropertyTags(tags: Tag[], typedefName: string): PropertyDef[] {
    const props: PropertyDef[] = [];
    for (const tag of tags) {
        if (tag.tag !== "property" && tag.tag !== "prop" && tag.tag !== "pr")
            continue;
        const parsed = parseOptionalName(tag.name);
        const optional = parsed.optional || !!tag.optional;
        const name = parsed.name;
        const type = normalizeType(tag.type);
        let pathParts = name
            .split(".")
            .map((part) => part.trim())
            .filter(Boolean);
        if (pathParts.length === 0) continue;
        if (pathParts[0] === typedefName && pathParts.length > 1) {
            pathParts = pathParts.slice(1);
        }
        props.push({ path: pathParts, type, optional });
    }
    return props;
}

function extractTypedefs(blocks: Block[]): Map<string, TypedefDef> {
    const defs = new Map<string, TypedefDef>();

    for (const block of blocks) {
        const typedefTag = getTag(block, "typedef") || getTag(block, "typed");
        if (!typedefTag || !typedefTag.name) continue;

        const name = typedefTag.name.trim();
        const type = typedefTag.type ? normalizeType(typedefTag.type) : null;
        const properties = parsePropertyTags(block.tags, name);

        const existing = defs.get(name);
        if (!existing) {
            defs.set(name, { name, type, properties });
            continue;
        }

        const mergedProps = mergePropertyDefs(existing.properties, properties);
        const mergedType = existing.type || type;
        defs.set(name, { name, type: mergedType, properties: mergedProps });
    }

    return defs;
}

function mergePropertyDefs(
    existing: PropertyDef[],
    incoming: PropertyDef[],
): PropertyDef[] {
    const all = [...existing];
    const key = (p: PropertyDef) => p.path.join(".");
    const existingKeys = new Set(existing.map(key));

    for (const prop of incoming) {
        const propKey = key(prop);
        if (!existingKeys.has(propKey)) {
            all.push(prop);
            existingKeys.add(propKey);
            continue;
        }
        const index = all.findIndex((item) => key(item) === propKey);
        if (index >= 0 && prop.optional && !all[index].optional) {
            all[index] = { ...all[index], optional: true };
        }
    }

    return all;
}

function parseParams(block: Block): ParamDef[] {
    const paramTags = getTags(block, "param");
    const models = new Map<
        string,
        { name: string; type?: string; optional: boolean; props: PropertyDef[] }
    >();
    const order: string[] = [];
    let paramIndex = 0;

    for (const tag of paramTags) {
        paramIndex += 1;
        const { name: rawName, optional } = parseOptionalName(tag.name);
        const safeName = sanitizeParamName(rawName, paramIndex);
        const type = normalizeType(tag.type);
        const parts = safeName
            .split(".")
            .map((part) => part.trim())
            .filter(Boolean);
        if (parts.length === 0) continue;

        const base = parts[0];
        if (!models.has(base)) {
            models.set(base, {
                name: base,
                type: undefined,
                optional,
                props: [],
            });
            order.push(base);
        }

        const model = models.get(base)!;
        if (parts.length === 1) {
            model.type = type;
            model.optional = model.optional || optional;
        } else {
            model.props.push({ path: parts.slice(1), type, optional });
        }
    }

    return order.map((name) => {
        const model = models.get(name)!;
        const type = buildParamType(model.type, model.props);
        return { name: model.name, type, optional: model.optional };
    });
}

function buildParamType(
    baseType: string | undefined,
    props: PropertyDef[],
): string {
    if (props.length === 0) {
        return baseType ?? "any";
    }

    const node = buildPropertyTree(props);
    const objectType = renderObjectType(node, 1);

    if (!baseType) return objectType;
    const normalized = normalizeType(baseType);
    if (
        normalized === "Record<string, any>" ||
        normalized === "any" ||
        normalized === "unknown"
    ) {
        return objectType;
    }
    return `(${normalized} & ${objectType})`;
}

function inferReturnType(methodName: string, returnsTag?: Tag): string {
    if (returnsTag && returnsTag.type && returnsTag.type.trim() !== "") {
        return normalizeType(returnsTag.type);
    }

    const name = methodName.trim();
    if (/^(Is|Has|Can|Should|Allow|Enable|Disable|Check)/.test(name)) {
        return "boolean";
    }
    if (/^(Get|Load|Fetch|Read)/.test(name)) {
        return "any";
    }

    return "void";
}

function extractMethods(
    blocks: Block[],
    memberof: string,
): Map<string, MethodDef> {
    const methods = new Map<string, MethodDef>();

    for (const block of blocks) {
        if (getTag(block, "event")) continue;
        if (getTag(block, "typedef")) continue;

        const member = getTag(block, "memberof");
        if (!member || member.name !== memberof) continue;

        const alias = getTag(block, "alias");
        if (!alias || !alias.name) continue;

        const params = parseParams(block);
        const returnsTag = getTag(block, "returns") || getTag(block, "return");
        const returns = inferReturnType(alias.name, returnsTag);

        methods.set(alias.name, {
            name: alias.name,
            params,
            returns,
        });
    }

    return methods;
}

function applyOptionalOverrides(
    methods: Map<string, MethodDef>,
    overrides: Map<string, Set<string>>,
): void {
    for (const [methodName, paramNames] of overrides) {
        const method = methods.get(methodName);
        if (!method) continue;
        method.params = method.params.map((param) =>
            paramNames.has(param.name) ? { ...param, optional: true } : param,
        );
    }
}

function extractEvents(blocks: Block[]): Map<string, EventDef> {
    const events = new Map<string, EventDef>();

    for (const block of blocks) {
        const eventTag = getTag(block, "event");
        if (!eventTag) continue;

        const alias = getTag(block, "alias");
        if (!alias || !alias.name) continue;

        const params = parseParams(block);
        events.set(alias.name, { name: alias.name, params });
    }

    return events;
}

function buildPropertyTree(properties: PropertyDef[]): PropertyNode {
    const root: PropertyNode = { children: new Map() };

    for (const prop of properties) {
        let node = root;
        prop.path.forEach((part, idx) => {
            if (!node.children.has(part)) {
                node.children.set(part, { children: new Map() });
            }
            const child = node.children.get(part)!;
            if (idx === prop.path.length - 1) {
                child.type = prop.type;
                child.optional = prop.optional;
            }
            node = child;
        });
    }

    return root;
}

function renderObjectType(node: PropertyNode, indentLevel: number): string {
    const indent = "  ".repeat(indentLevel);
    const lines: string[] = ["{"];

    const entries = Array.from(node.children.entries()).sort(([a], [b]) =>
        a.localeCompare(b),
    );
    for (const [name, child] of entries) {
        const optional = child.optional ? "?" : "";
        const safeName = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)
            ? name
            : JSON.stringify(name);
        const type =
            child.children.size > 0
                ? renderObjectType(child, indentLevel + 1)
                : (child.type ?? "any");
        lines.push(`${indent}${safeName}${optional}: ${type};`);
    }

    lines.push(`${"  ".repeat(indentLevel - 1)}}`);
    return lines.join("\n");
}

function renderTypedefs(typedefs: Map<string, TypedefDef>): string[] {
    const lines: string[] = [];
    const names = Array.from(typedefs.keys()).sort();

    for (const name of names) {
        const def = typedefs.get(name)!;
        const properties = def.properties;
        const normalizedType = def.type ? normalizeType(def.type) : null;

        if (properties.length > 0) {
            const node = buildPropertyTree(properties);
            const objectType = renderObjectType(node, 1);
            lines.push(`export interface ${name} ${objectType}`);
        } else if (normalizedType) {
            lines.push(`export type ${name} = ${normalizedType};`);
        } else {
            lines.push(`export type ${name} = any;`);
        }
        lines.push("");
    }

    return lines;
}

const BUILTIN_TYPES = new Set<string>([
    "string",
    "number",
    "boolean",
    "any",
    "unknown",
    "void",
    "undefined",
    "null",
    "object",
    "Record",
    "Array",
    "ReadonlyArray",
    "Promise",
    "Map",
    "Set",
    "Date",
    "RegExp",
    "Function",
    "HTMLCanvasElement",
    "Uint8Array",
    "HTMLElement",
    "Element",
    "Node",
    "Text",
    "Blob",
    "File",
    "URL",
    "URLSearchParams",
    "true",
    "false",
    "Asc",
    "Api",
    "Window",
]);

function extractTypeIdentifiers(typeText: string): Set<string> {
    const cleaned = typeText.replace(/"[^"]*"|'[^']*'/g, " ");
    const matches = cleaned.match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
    const result = new Set<string>();
    for (const match of matches) {
        if (BUILTIN_TYPES.has(match)) continue;
        result.add(match);
    }
    return result;
}

function collectReferencedTypes(
    typedefs: Map<string, TypedefDef>,
    methodsList: Array<Map<string, MethodDef>>,
    events: Map<string, EventDef>,
): Set<string> {
    const referenced = new Set<string>();
    const addType = (typeText?: string | null) => {
        if (!typeText) return;
        for (const name of extractTypeIdentifiers(typeText)) {
            referenced.add(name);
        }
    };

    for (const def of typedefs.values()) {
        addType(def.type);
        for (const prop of def.properties) {
            addType(prop.type);
        }
    }

    for (const methods of methodsList) {
        for (const method of methods.values()) {
            for (const param of method.params) {
                addType(param.type);
            }
            addType(method.returns);
        }
    }

    for (const event of events.values()) {
        for (const param of event.params) {
            addType(param.type);
        }
    }

    return referenced;
}

function renderTypeStubs(
    typedefs: Map<string, TypedefDef>,
    methodsList: Array<Map<string, MethodDef>>,
    events: Map<string, EventDef>,
    classMethods?: Map<string, Map<string, MethodDef>>,
): string[] {
    const defined = new Set<string>([
        ...typedefs.keys(),
        ...(classMethods ? Array.from(classMethods.keys()) : []),
        "EditorPluginMethods",
        "BasePluginMethods",
        "PluginEvents",
        "PluginBase",
        "Plugin",
        "Asc",
        "Api",
        "Window",
    ]);

    const referenced = collectReferencedTypes(typedefs, methodsList, events);
    if (classMethods) {
        for (const methods of classMethods.values()) {
            for (const method of methods.values()) {
                for (const param of method.params) {
                    for (const name of extractTypeIdentifiers(param.type)) {
                        referenced.add(name);
                    }
                }
                for (const name of extractTypeIdentifiers(method.returns)) {
                    referenced.add(name);
                }
            }
        }
    }

    const missing = Array.from(referenced)
        .filter((name) => !defined.has(name) && !BUILTIN_TYPES.has(name))
        .sort();

    if (missing.length === 0) return [];

    const lines = missing.map((name) => `export type ${name} = any;`);
    lines.push("");
    return lines;
}

function parseArgsToParams(argsText: string): ParamDef[] {
    const trimmed = argsText.trim();
    if (!trimmed) return [];
    let index = 0;
    return trimmed.split(",").map((raw) => {
        index += 1;
        const { name, optional } = parseOptionalName(raw.trim());
        const safeName = sanitizeParamName(name, index);
        return { name: safeName, optional, type: "any" };
    });
}

function extractApiBuilderClassMethods(
    files: string[],
): Map<string, Map<string, MethodDef>> {
    const result = new Map<string, Map<string, MethodDef>>();
    const regex =
        /\/\*\*[\s\S]*?\*\/\s*\n\s*([A-Za-z0-9_]+)\.prototype\.([A-Za-z0-9_]+)\s*=\s*function\s*\(([^)]*)\)/g;

    for (const file of files) {
        const content = fs.readFileSync(file, "utf8");
        let match: RegExpExecArray | null;
        while ((match = regex.exec(content))) {
            const blockText = match[0];
            const commentText =
                blockText.slice(0, blockText.lastIndexOf("*/") + 2) ||
                blockText;
            const parsed = parse(commentText) as Block[];
            const block = parsed[0];
            const member = block ? getTag(block, "memberof") : undefined;
            const className = member?.name ?? match[1];
            const methodName = match[2];

            const params =
                block && parseParams(block).length > 0
                    ? parseParams(block)
                    : parseArgsToParams(match[3]);

            const returnsTag = block
                ? getTag(block, "returns") || getTag(block, "return")
                : undefined;
            let resolvedReturnsTag = returnsTag;
            if (!resolvedReturnsTag?.type) {
                const match = commentText.match(
                    /@returns?\s*\{\s*([^}]+)\s*\}/,
                );
                if (match) {
                    resolvedReturnsTag = { tag: "returns", type: match[1] };
                }
            }
            const returns = inferReturnType(methodName, resolvedReturnsTag);

            if (!result.has(className)) {
                result.set(className, new Map());
            }
            result.get(className)!.set(methodName, {
                name: methodName,
                params,
                returns,
            });
        }
    }

    return result;
}

function renderClassInterfaces(
    classMethods: Map<string, Map<string, MethodDef>>,
): string[] {
    const lines: string[] = [];
    const classNames = Array.from(classMethods.keys()).sort();
    for (const className of classNames) {
        const methods = classMethods.get(className)!;
        lines.push(`export interface ${className} {`);
        const entries = Array.from(methods.values()).sort((a, b) =>
            a.name.localeCompare(b.name),
        );
        for (const method of entries) {
            const params = method.params
                .map(
                    (param) =>
                        `${param.name}${param.optional ? "?" : ""}: ${param.type}`,
                )
                .join(", ");
            lines.push(`  ${method.name}: (${params}) => ${method.returns};`);
        }
        lines.push("}");
        lines.push("");
    }
    return lines;
}

function renderMethodInterface(
    name: string,
    methods: Map<string, MethodDef>,
    options?: { exclude?: Set<string> },
): string[] {
    const lines: string[] = [`export interface ${name} {`];

    const entries = Array.from(methods.values()).sort((a, b) =>
        a.name.localeCompare(b.name),
    );
    for (const method of entries) {
        if (options?.exclude?.has(method.name)) {
            continue;
        }
        const params = method.params
            .map(
                (param) =>
                    `${param.name}${param.optional ? "?" : ""}: ${param.type}`,
            )
            .join(", ");
        lines.push(`  ${method.name}: (${params}) => ${method.returns};`);
    }

    lines.push("}");
    lines.push("");
    return lines;
}

function renderEventInterface(
    name: string,
    events: Map<string, EventDef>,
): string[] {
    const lines: string[] = [`export interface ${name} {`];

    const entries = Array.from(events.values()).sort((a, b) =>
        a.name.localeCompare(b.name),
    );
    for (const event of entries) {
        const params = event.params
            .map(
                (param) =>
                    `${param.name}${param.optional ? "?" : ""}: ${param.type}`,
            )
            .join(", ");
        lines.push(`  ${event.name}?: (${params}) => void;`);
    }

    lines.push("}");
    lines.push("");
    return lines;
}

function renderPluginBase(
    baseMethods: Map<string, MethodDef>,
    editorMethods: Map<string, MethodDef>,
): string[] {
    const lines: string[] = ["export interface PluginBase {"];

    const entries = Array.from(baseMethods.values()).sort((a, b) =>
        a.name.localeCompare(b.name),
    );
    for (const method of entries) {
        if (method.name === "executeMethod") continue;
        const params = method.params
            .map(
                (param) =>
                    `${param.name}${param.optional ? "?" : ""}: ${param.type}`,
            )
            .join(", ");
        lines.push(`  ${method.name}: (${params}) => ${method.returns};`);
    }

    const editorEntries = Array.from(editorMethods.values()).sort((a, b) =>
        a.name.localeCompare(b.name),
    );
    for (const method of editorEntries) {
        const literal = JSON.stringify(method.name);
        lines.push(
            `  executeMethod(name: ${literal}, params: Parameters<EditorPluginMethods[${literal}]>, callback?: (result: ReturnType<EditorPluginMethods[${literal}]>) => void): boolean;`,
        );
    }

    lines.push("  executeMethod<K extends keyof EditorPluginMethods>(");
    lines.push("    name: K,");
    lines.push("    params: Parameters<EditorPluginMethods[K]>,");
    lines.push(
        "    callback?: (result: ReturnType<EditorPluginMethods[K]>) => void",
    );
    lines.push("  ): boolean;");
    lines.push("}");
    lines.push("");
    return lines;
}

function renderGlobalDecl(): string[] {
    return ["export interface Plugin extends PluginBase, PluginEvents {}", ""];
}

function toPascalCase(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
}

function renderUnionGlobal(editorNames: string[]): string[] {
    const pluginImports = editorNames.map(
        (name) =>
            `type ${toPascalCase(name)}Plugin = import("./${name}").Plugin;`,
    );
    const apiImports = editorNames.map(
        (name) => `type ${toPascalCase(name)}Api = import("./${name}").Api;`,
    );
    const editorTypeUnion = editorNames.map((name) => `"${name}"`).join(" | ");
    const pluginMapEntries = editorNames
        .map((name) => `  ${name}: ${toPascalCase(name)}Plugin;`)
        .join("\n");
    const apiMapEntries = editorNames
        .map((name) => `  ${name}: ${toPascalCase(name)}Api;`)
        .join("\n");

    return [
        "// AUTO-GENERATED FILE. DO NOT EDIT.",
        "",
        ...pluginImports,
        ...apiImports,
        "",
        "declare global {",
        `  type EditorType = ${editorTypeUnion};`,
        `  type PluginByEditor = {\n${pluginMapEntries}\n};`,
        `  type ApiByEditor = {\n${apiMapEntries}\n};`,
        "  type PluginInfo = {",
        "    editorType?: EditorType;",
        "    [key: string]: any;",
        "  };",
        "  type AnyEditorPlugin = PluginByEditor[EditorType];",
        "  type AnyEditorApi = ApiByEditor[EditorType];",

        "  var Api: AnyEditorApi;",
        "  var Asc: {",
        "    plugin: AnyEditorPlugin & { info?: PluginInfo };",
        "    scope: Record<string, any>;",
        "  };",
        "  interface Window {",
        "    Asc: typeof Asc;",
        "  }",
        "}",
        "",
        "export {};",
    ];
}

function writeUnionGlobalFile(): void {
    const editorNames = EDITORS.map((editor) => editor.name);
    const lines = renderUnionGlobal(editorNames);
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(
        path.join(OUT_DIR, "global.d.ts"),
        lines.join("\n"),
        "utf8",
    );
}

type JsonSchema = Record<string, any>;

function readPackageVersion(): string {
    const pkgPath = path.join(
        REPO_ROOT,
        "tools/sdkjs-plugin-types/package.json",
    );
    try {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
        return typeof pkg.version === "string" ? pkg.version : "0.0.0";
    } catch {
        return "0.0.0";
    }
}

function splitTopLevel(input: string, separator: string): string[] {
    const parts: string[] = [];
    let buffer = "";
    let parenDepth = 0;
    let angleDepth = 0;
    let bracketDepth = 0;

    for (let i = 0; i < input.length; i += 1) {
        const ch = input[i];
        if (ch === "(") parenDepth += 1;
        else if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);
        else if (ch === "<") angleDepth += 1;
        else if (ch === ">") angleDepth = Math.max(0, angleDepth - 1);
        else if (ch === "[") bracketDepth += 1;
        else if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);

        if (
            ch === separator &&
            parenDepth === 0 &&
            angleDepth === 0 &&
            bracketDepth === 0
        ) {
            const trimmed = buffer.trim();
            if (trimmed) parts.push(trimmed);
            buffer = "";
            continue;
        }

        buffer += ch;
    }

    const final = buffer.trim();
    if (final) parts.push(final);
    return parts;
}

function stripOuterParens(input: string): string {
    const trimmed = input.trim();
    if (!trimmed.startsWith("(") || !trimmed.endsWith(")")) return trimmed;

    let depth = 0;
    for (let i = 0; i < trimmed.length; i += 1) {
        const ch = trimmed[i];
        if (ch === "(") depth += 1;
        else if (ch === ")") depth -= 1;
        if (depth === 0 && i < trimmed.length - 1) {
            return trimmed;
        }
    }

    return trimmed.slice(1, -1).trim();
}

function parseStringLiteral(input: string): string | null {
    const single = input.match(/^'([^']*)'$/);
    if (single) return single[1];
    const double = input.match(/^"([^"]*)"$/);
    return double ? double[1] : null;
}

function parseRecordType(input: string): { key: string; value: string } | null {
    const match = input.match(/^Record<\s*([^,>]+)\s*,\s*([^>]+)\s*>$/);
    if (!match) return null;
    return { key: match[1].trim(), value: match[2].trim() };
}

function buildTypedefLookup(
    typedefs: Map<string, TypedefDef>,
): Map<string, string> {
    const lookup = new Map<string, string>();
    for (const name of typedefs.keys()) {
        lookup.set(name.toLowerCase(), name);
    }
    return lookup;
}

function resolveTypedefName(
    name: string,
    typedefs: Map<string, TypedefDef>,
    lookup: Map<string, string>,
): string | null {
    if (typedefs.has(name)) return name;
    const resolved = lookup.get(name.toLowerCase());
    return resolved ?? null;
}

function schemaForType(
    typeText: string,
    typedefs: Map<string, TypedefDef>,
    lookup: Map<string, string>,
): JsonSchema {
    const trimmed = stripOuterParens(typeText.trim());
    const unionParts = splitTopLevel(trimmed, "|");

    if (unionParts.length > 1) {
        const literals: Array<string | boolean> = [];
        let literalType: "string" | "boolean" | null = null;
        let allLiterals = true;

        for (const part of unionParts) {
            const cleaned = stripOuterParens(part.trim());
            if (cleaned === "true" || cleaned === "false") {
                if (!literalType) literalType = "boolean";
                if (literalType !== "boolean") allLiterals = false;
                literals.push(cleaned === "true");
                continue;
            }
            const literal = parseStringLiteral(cleaned);
            if (literal !== null) {
                if (!literalType) literalType = "string";
                if (literalType !== "string") allLiterals = false;
                literals.push(literal);
                continue;
            }
            allLiterals = false;
        }

        if (allLiterals && literalType) {
            return {
                type: literalType,
                enum: literals,
            };
        }

        return {
            anyOf: unionParts.map((part) =>
                schemaForType(stripOuterParens(part), typedefs, lookup),
            ),
        };
    }

    if (trimmed.endsWith("[]")) {
        const inner = stripOuterParens(trimmed.slice(0, -2));
        return { type: "array", items: schemaForType(inner, typedefs, lookup) };
    }

    const record = parseRecordType(trimmed);
    if (record) {
        return {
            type: "object",
            additionalProperties: schemaForType(record.value, typedefs, lookup),
        };
    }

    if (trimmed === "string" || trimmed === "number" || trimmed === "boolean") {
        return { type: trimmed };
    }
    if (trimmed === "null") return { type: "null" };
    if (trimmed === "true" || trimmed === "false") {
        return { type: "boolean", const: trimmed === "true" };
    }
    if (trimmed === "any" || trimmed === "unknown") {
        return {};
    }
    if (trimmed === "object") {
        return { type: "object" };
    }

    const literal = parseStringLiteral(trimmed);
    if (literal !== null) {
        return { type: "string", const: literal };
    }

    const resolved = resolveTypedefName(trimmed, typedefs, lookup);
    if (resolved) {
        return { $ref: `#/$defs/${resolved}` };
    }

    return {};
}

function schemaForPropertyType(
    typeText: string,
    explicitOptional: boolean,
    typedefs: Map<string, TypedefDef>,
    lookup: Map<string, string>,
): { schema: JsonSchema; optional: boolean } {
    const parts = splitTopLevel(typeText, "|").map((part) =>
        stripOuterParens(part.trim()),
    );
    let optional = explicitOptional;
    const filtered: string[] = [];

    for (const part of parts) {
        if (part === "undefined" || part === "void") {
            optional = true;
            continue;
        }
        filtered.push(part);
    }

    if (filtered.length === 0) {
        return { schema: {}, optional };
    }

    if (filtered.length === 1) {
        return {
            schema: schemaForType(filtered[0], typedefs, lookup),
            optional,
        };
    }

    return {
        schema: {
            anyOf: filtered.map((part) =>
                schemaForType(part, typedefs, lookup),
            ),
        },
        optional,
    };
}

function buildPropertySchema(
    node: PropertyNode,
    typedefs: Map<string, TypedefDef>,
    lookup: Map<string, string>,
): { schema: JsonSchema; optional: boolean } {
    if (node.children.size > 0) {
        const objectSchema = buildSchemaObject(node, typedefs, lookup);
        return { schema: objectSchema, optional: !!node.optional };
    }

    return schemaForPropertyType(
        node.type ?? "any",
        !!node.optional,
        typedefs,
        lookup,
    );
}

function buildSchemaObject(
    node: PropertyNode,
    typedefs: Map<string, TypedefDef>,
    lookup: Map<string, string>,
): JsonSchema {
    const properties: Record<string, JsonSchema> = {};
    const required: string[] = [];

    const entries = Array.from(node.children.entries()).sort(([a], [b]) =>
        a.localeCompare(b),
    );
    for (const [name, child] of entries) {
        const { schema, optional } = buildPropertySchema(
            child,
            typedefs,
            lookup,
        );
        properties[name] = schema;
        if (!optional) required.push(name);
    }

    const schema: JsonSchema = {
        type: "object",
        additionalProperties: false,
        properties,
    };

    if (required.length > 0) {
        schema.required = required;
    }

    return schema;
}

function buildTypedefSchema(
    def: TypedefDef,
    typedefs: Map<string, TypedefDef>,
    lookup: Map<string, string>,
): JsonSchema {
    if (def.properties.length === 0) {
        return def.type ? schemaForType(def.type, typedefs, lookup) : {};
    }

    const node = buildPropertyTree(def.properties);
    return buildSchemaObject(node, typedefs, lookup);
}

function collectSchemaTypedefs(
    rootName: string,
    typedefs: Map<string, TypedefDef>,
    lookup: Map<string, string>,
): Set<string> {
    const result = new Set<string>();

    const visit = (name: string) => {
        if (result.has(name)) return;
        const def = typedefs.get(name);
        if (!def) return;
        result.add(name);

        const scan = (typeText?: string | null) => {
            if (!typeText) return;
            for (const ref of extractTypeIdentifiers(typeText)) {
                const resolved = resolveTypedefName(ref, typedefs, lookup);
                if (resolved) visit(resolved);
            }
        };

        scan(def.type);
        for (const prop of def.properties) {
            scan(prop.type);
        }
    };

    visit(rootName);
    return result;
}

function generateConfigSchema(baseBlocks: Block[]): void {
    const apiBlocks = collectBlocks([
        path.join(REPO_ROOT, "common/apiBase_plugins.js"),
    ]);
    const supportBlocks = collectBlocks([
        path.join(REPO_ROOT, "common/plugins/plugin_base_api.js"),
    ]);

    const apiTypedefs = extractTypedefs(apiBlocks);
    const supportTypedefs = extractTypedefs(supportBlocks);

    const typedefs = new Map<string, TypedefDef>(apiTypedefs);
    const lookupByLower = new Map<string, string>();
    for (const name of typedefs.keys()) {
        lookupByLower.set(name.toLowerCase(), name);
    }

    for (const [name, def] of supportTypedefs) {
        const key = name.toLowerCase();
        const existingName = lookupByLower.get(key);
        if (existingName) {
            const existing = typedefs.get(existingName)!;
            typedefs.set(existingName, {
                name: existingName,
                type: existing.type || def.type,
                properties: mergePropertyDefs(
                    existing.properties,
                    def.properties,
                ),
            });
        } else {
            typedefs.set(name, def);
            lookupByLower.set(key, name);
        }
    }

    const lookup = buildTypedefLookup(typedefs);
    const rootName = resolveTypedefName("Config", typedefs, lookup);

    if (!rootName) {
        console.warn("Config typedef not found for schema generation.");
        return;
    }

    const referenced = collectSchemaTypedefs(rootName, typedefs, lookup);
    const defs: Record<string, JsonSchema> = {};
    for (const name of referenced) {
        const def = typedefs.get(name);
        if (!def) continue;
        defs[name] = buildTypedefSchema(def, typedefs, lookup);
    }

    const rootSchema = defs[rootName] ?? {};
    delete defs[rootName];

    if (rootSchema && typeof rootSchema === "object") {
        rootSchema.properties = rootSchema.properties || {};
        rootSchema.properties["$schema"] = { type: "string" };
        if (Array.isArray(rootSchema.required)) {
            rootSchema.required = rootSchema.required.filter(
                (name: string) => name !== "$schema",
            );
        }
    }

    const version = readPackageVersion();
    const schema: JsonSchema = {
        $schema: "https://json-schema.org/draft/2020-12/schema",
        $id: `https://unpkg.com/@onlyoffice/sdkjs-plugin-types@${version}/types/config.schema.json`,
        title: "ONLYOFFICE Plugin Config",
        ...rootSchema,
        $defs: defs,
    };

    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(
        path.join(OUT_DIR, "config.schema.json"),
        JSON.stringify(schema, null, 2),
        "utf8",
    );
}

function collectBlocks(files: string[]): Block[] {
    const blocks: Block[] = [];
    for (const file of files) {
        if (!fs.existsSync(file)) continue;
        blocks.push(...readBlocksFromFile(file));
    }
    return blocks;
}

function resolveGlobs(globs: string[]): string[] {
    return fg.sync(globs, { cwd: REPO_ROOT, absolute: true, onlyFiles: true });
}

function generateEditorTypes(editor: EditorSpec, baseBlocks: Block[]): void {
    const editorFiles = resolveGlobs(editor.globs);
    const editorBlocks = collectBlocks(editorFiles);

    const baseTypedefs = extractTypedefs(baseBlocks);
    const editorTypedefs = extractTypedefs(editorBlocks);

    const typedefs = new Map<string, TypedefDef>(baseTypedefs);
    for (const [name, def] of editorTypedefs) {
        if (typedefs.has(name)) {
            const existing = typedefs.get(name)!;
            typedefs.set(name, {
                name,
                type: existing.type || def.type,
                properties: mergePropertyDefs(
                    existing.properties,
                    def.properties,
                ),
            });
        } else {
            typedefs.set(name, def);
        }
    }

    const baseMethods = extractMethods(baseBlocks, "Plugin");
    applyOptionalOverrides(baseMethods, BASE_METHOD_OPTIONAL_PARAMS);
    const editorMethods = extractMethods(editorBlocks, "Api");

    const apiBuilderClasses = extractApiBuilderClassMethods(
        editorFiles.filter((file) => file.includes("apiBuilder.js")),
    );
    if (!apiBuilderClasses.has("Api")) {
        apiBuilderClasses.set("Api", new Map());
    }

    const baseEvents = extractEvents(baseBlocks);
    const editorEvents = extractEvents(editorBlocks);
    const events = new Map<string, EventDef>([...baseEvents, ...editorEvents]);

    const lines: string[] = [
        "// AUTO-GENERATED FILE. DO NOT EDIT.",
        `// Source editor: ${editor.name}`,
        "",
        ...renderTypeStubs(
            typedefs,
            [baseMethods, editorMethods],
            events,
            apiBuilderClasses,
        ),
        ...renderClassInterfaces(apiBuilderClasses),
        ...renderTypedefs(typedefs),
        ...renderMethodInterface("EditorPluginMethods", editorMethods),
        ...renderMethodInterface("BasePluginMethods", baseMethods, {
            exclude: new Set(["executeMethod"]),
        }),
        ...renderEventInterface("PluginEvents", events),
        ...renderPluginBase(baseMethods, editorMethods),
        ...renderGlobalDecl(),
    ];

    const outPath = path.join(OUT_DIR, `${editor.name}.d.ts`);
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(outPath, lines.join("\n"), "utf8");
}

function main(): void {
    const baseBlocks = collectBlocks(BASE_FILES);

    generateConfigSchema(baseBlocks);

    for (const editor of EDITORS) {
        generateEditorTypes(editor, baseBlocks);
    }

    writeUnionGlobalFile();

    console.log(`Generated types for ${EDITORS.length} editors in ${OUT_DIR}`);
}

main();
