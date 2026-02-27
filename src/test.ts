import fs from "fs";
import path from "path";
import assert from "assert";

const repoRoot = path.resolve(__dirname, "..", "..", "..");
const typesDir = path.join(repoRoot, "tools/sdkjs-plugin-types/types");

function readTypeFile(name: string): string {
    const filePath = path.join(typesDir, `${name}.d.ts`);
    assert.ok(fs.existsSync(filePath), `Missing types file: ${filePath}`);
    return fs.readFileSync(filePath, "utf8");
}

function assertIncludes(haystack: string, needle: string): void {
    assert.ok(
        haystack.includes(needle),
        `Expected to find snippet:\n${needle}\n`,
    );
}

function testWordTypes(): void {
    const content = readTypeFile("word");

    assertIncludes(content, "export interface PluginBase");
    assertIncludes(content, "export interface EditorPluginMethods");
    assertIncludes(content, "export interface PluginEvents");
    assertIncludes(content, "declare global");
    assertIncludes(content, "const Asc:");

    // verify a known Word API method was captured
    assertIncludes(content, "GetAllComments");

    // verify executeMethod overloads are generated
    assertIncludes(content, 'executeMethod(name: "GetAllComments"');
}

function testCellTypes(): void {
    const content = readTypeFile("cell");

    assertIncludes(content, "export interface EditorPluginMethods");
    assertIncludes(content, "AddComment");
    assertIncludes(content, 'executeMethod(name: "AddComment"');
}

function testSlideTypes(): void {
    const content = readTypeFile("slide");

    assertIncludes(content, "export interface EditorPluginMethods");
    assertIncludes(content, "StartSlideShow");
    assertIncludes(content, 'executeMethod(name: "StartSlideShow"');
}

function testPdfTypes(): void {
    const content = readTypeFile("pdf");

    assertIncludes(content, "export interface EditorPluginMethods");
    assertIncludes(content, "GetCurrentPage");
    assertIncludes(content, 'executeMethod(name: "GetCurrentPage"');
}

function main(): void {
    testWordTypes();
    testCellTypes();
    testSlideTypes();
    testPdfTypes();
    console.log("sdkjs-plugin-types: tests passed");
}

main();
