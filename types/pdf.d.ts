// AUTO-GENERATED FILE. DO NOT EDIT.
// Source editor: pdf

export type EditorType = any;
export type InputHelper = any;
export type args = any;
export type comment = any;

export interface Api {
}

export interface Button {
  isViewer?: boolean;
  primary?: boolean;
  text: string;
  textLocale?: localeTranslate;
}

export interface Config {
  basePath?: string;
  baseUrl?: string | null | undefined;
  guid: string;
  minVersion: string;
  name: string;
  nameLocale?: Record<string, any> | null | undefined;
  variations: Variation[];
}

export interface ContextMenuItem {
  data?: string;
  disabled?: boolean;
  icons?: string;
  id: string;
  items: ContextMenuItem[];
  text: string;
}

export interface ContextMenuOptions {
  footer?: boolean;
  footerArea?: boolean;
  header?: boolean;
  headerArea?: boolean;
  Type: ContextMenuType;
}

export type ContextMenuType = ("None" | "Target" | "Selection" | "Image" | "Shape" | "OleObject");

export type EventType = string;

export interface FontInfo {
  m_aPanose: number[];
  m_bBold: boolean;
  m_bIsFixed: boolean;
  m_bItalic: boolean;
  m_eFontFormat: number;
  m_lIndex: number;
  m_sFamilyClass: number;
  m_shAscent: number;
  m_shAvgCharWidth: number;
  m_shCapHeight: number;
  m_shDescent: number;
  m_shLineGap: number;
  m_shXHeight: number;
  m_ulCodePageRange1: number;
  m_ulCodePageRange2: number;
  m_ulUnicodeRange1: number;
  m_ulUnicodeRange2: number;
  m_ulUnicodeRange3: number;
  m_ulUnicodeRange4: number;
  m_usWeigth: number;
  m_usWidth: number;
  m_wsFontName: string;
  m_wsFontPath: string;
}

export interface ImageData {
  height: number;
  replaceMode: ReplaceImageMode | null | undefined;
  src: string;
  width: number;
}

export interface InputHelperItem {
  id: string;
  text: string;
}

export interface Macros {
  current: number;
  macrosArray: string[];
}

export interface OLEProperties {
  data: string;
  guid: string;
  height: number;
  heightPix: number;
  imgSrc: string;
  width: number;
  widthPix: number;
}

export interface PluginData {
  canRemoved: boolean;
  guid: string;
  obj: Record<string, any>;
  url: string;
}

export interface PluginOptions {
  all: Record<string, any>;
  plugin_guid: Record<string, any>;
}

export interface ReplaceHtmlOptions {
  content: string;
  separateParagraphs?: boolean;
}

export type ReplaceImageMode = ("fill" | "fit" | "original" | "stretch");

export interface ReplaceXmlOptions {
  content: string[];
}

export type SelectionType = ("none" | "text" | "drawing" | "slide");

export interface ToolbarMenuItem {
  disabled?: boolean;
  enableToggle?: boolean;
  hint: string;
  icons?: string;
  id: string;
  items?: ContextMenuItem[];
  lockInViewMode?: boolean;
  separator?: boolean;
  split?: boolean;
  text: string;
  type: ToolbarMenuItemType;
}

export type ToolbarMenuItemType = ("button" | "...");

export interface ToolbarMenuMainItem {
  guid: string;
  tabs: ToolbarMenuTab[];
}

export interface ToolbarMenuTab {
  id: string;
  items?: ToolbarMenuItem[];
  text: string;
}

export interface Variation {
  buttons: Button[] | null | undefined;
  description: string;
  descriptionLocale: Record<string, any> | null | undefined;
  EditorsSupport: EditorType[];
  events: EventType[];
  icons: string[];
  initData: string;
  initDataType: initDataType;
  initOnSelectionChanged?: boolean | null | undefined;
  isCustomWindow: boolean;
  isDisplayedInViewer: boolean;
  isInsideMode?: boolean;
  isModal?: boolean;
  isSystem: boolean;
  isUpdateOleOnResize: boolean | null | undefined;
  isViewer?: boolean | null | undefined;
  isVisual?: boolean;
  size: number[];
  url: string;
}

export type cTrigger = "MouseUp" | "MouseDown" | "MouseEnter" | "MouseExit" | "OnFocus" | "OnBlur" | "Keystroke" | "Validate" | "Calculate" | "Format";

export type editorType = ("word" | "cell" | "slide" | "pdf");

export interface fillForms {
  tags: {
    checkBox: string;
    comboBox: string;
    picture: string;
    text: string;
  };
}

export type initDataType = ("text" | "html" | "ole" | "desktop" | "destop-external" | "none" | "sign");

export type localeTranslate = Record<string, string>;

export interface variation {
  buttons?: Button[];
  description: string;
  descriptionLocale?: localeTranslate;
  EditorsSupport?: editorType[];
  events: string[];
  icons: string[];
  initData: string;
  initDataType: initDataType;
  initOnSelectionChanged: boolean;
  isDisplayedInViewer?: boolean;
  isInsideMode: boolean;
  isModal: boolean;
  isSystem: boolean;
  isUpdateOleOnResize: boolean;
  isViewer?: boolean;
  isVisual: boolean;
  size?: number[];
  url: string;
}

export interface watermark_on_draw {
  align: number;
  fill: number[] | string;
  height: number;
  margins: number[];
  paragraphs: {
    align: number;
    fill: number[];
    linespacing: number;
    runs: {
      bold: boolean;
      fill: number[];
      "font-family": string;
      "font-size": string;
      italic: boolean;
      strikeout: boolean;
      text: string;
      underline: boolean;
    };
  };
  rotate: number;
  stroke: number[];
  "stroke-width": number;
  transparent: number;
  type: string;
  width: number;
}

export interface EditorPluginMethods {
  GetAllComments: () => comment[];
  GetCurrentPage: () => number;
  GetPageImage: (nPage: number, oParams: Record<string, any>, arg3: number, arg4: boolean, arg5: boolean, arg6: boolean) => HTMLCanvasElement;
  ReplacePageContent: (nPage: number, oParams: Record<string, any>, arg3: "xml" | "html", arg4: ReplaceXmlOptions | ReplaceHtmlOptions) => boolean;
}

export interface BasePluginMethods {
  attachContextMenuClickEvent: (id: string, action: (...args: any[]) => any) => void;
  attachEvent: (id: string, action: (...args: any[]) => any) => void;
  callCommand: (func: (...args: any[]) => any, isClose: boolean, isCalc: boolean, callback?: (...args: any[]) => any) => void;
  callModule: (url: string, callback?: (...args: any[]) => any, isClose?: boolean) => void;
  createInputHelper: () => void;
  executeCommand: (type: string, data: string, callback?: (...args: any[]) => any) => void;
  getInputHelper: () => InputHelper;
  loadModule: (url: string, callback?: (...args: any[]) => any) => void;
  resizeWindow: (width: number, height: number, minW: number, minH: number, maxW: number, maxH: number) => void;
  sendToPlugin: (name: string, data: Record<string, any>) => boolean;
}

export interface PluginEvents {
  button?: (buttonIndex: number) => void;
  init?: (text: string) => void;
  inputHelper_onSelectItem?: (item: Record<string, any>) => void;
  onCommandCallback?: () => void;
  onContextMenuClick?: (id: string) => void;
  onContextMenuShow?: (options: ContextMenuOptions) => void;
  onExternalPluginMessage?: (data: Record<string, any>) => void;
  onInputHelperClear?: () => void;
  onInputHelperInput?: (data: Record<string, any>) => void;
  onMethodReturn?: (returnValue: any) => void;
  onToolbarMenuClick?: (id: string) => void;
  onTranslate?: () => void;
}

export interface PluginBase {
  attachContextMenuClickEvent: (id: string, action: (...args: any[]) => any) => void;
  attachEvent: (id: string, action: (...args: any[]) => any) => void;
  callCommand: (func: (...args: any[]) => any, isClose: boolean, isCalc: boolean, callback?: (...args: any[]) => any) => void;
  callModule: (url: string, callback?: (...args: any[]) => any, isClose?: boolean) => void;
  createInputHelper: () => void;
  executeCommand: (type: string, data: string, callback?: (...args: any[]) => any) => void;
  getInputHelper: () => InputHelper;
  loadModule: (url: string, callback?: (...args: any[]) => any) => void;
  resizeWindow: (width: number, height: number, minW: number, minH: number, maxW: number, maxH: number) => void;
  sendToPlugin: (name: string, data: Record<string, any>) => boolean;
  executeMethod(name: "GetAllComments", params: Parameters<EditorPluginMethods["GetAllComments"]>, callback?: (result: ReturnType<EditorPluginMethods["GetAllComments"]>) => void): boolean;
  executeMethod(name: "GetCurrentPage", params: Parameters<EditorPluginMethods["GetCurrentPage"]>, callback?: (result: ReturnType<EditorPluginMethods["GetCurrentPage"]>) => void): boolean;
  executeMethod(name: "GetPageImage", params: Parameters<EditorPluginMethods["GetPageImage"]>, callback?: (result: ReturnType<EditorPluginMethods["GetPageImage"]>) => void): boolean;
  executeMethod(name: "ReplacePageContent", params: Parameters<EditorPluginMethods["ReplacePageContent"]>, callback?: (result: ReturnType<EditorPluginMethods["ReplacePageContent"]>) => void): boolean;
  executeMethod<K extends keyof EditorPluginMethods>(
    name: K,
    params: Parameters<EditorPluginMethods[K]>,
    callback?: (result: ReturnType<EditorPluginMethods[K]>) => void
  ): boolean;
}

export interface Plugin extends PluginBase, PluginEvents {}
