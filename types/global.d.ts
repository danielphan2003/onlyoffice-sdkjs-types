// AUTO-GENERATED FILE. DO NOT EDIT.

type WordPlugin = import("./word").Plugin;
type CellPlugin = import("./cell").Plugin;
type SlidePlugin = import("./slide").Plugin;
type PdfPlugin = import("./pdf").Plugin;
type WordApi = import("./word").Api;
type CellApi = import("./cell").Api;
type SlideApi = import("./slide").Api;
type PdfApi = import("./pdf").Api;

declare global {
  type EditorType = "word" | "cell" | "slide" | "pdf";
  type PluginByEditor = {
  word: WordPlugin;
  cell: CellPlugin;
  slide: SlidePlugin;
  pdf: PdfPlugin;
};
  type ApiByEditor = {
  word: WordApi;
  cell: CellApi;
  slide: SlideApi;
  pdf: PdfApi;
};
  type PluginInfo = {
    editorType?: EditorType;
    [key: string]: any;
  };
  type AnyEditorPlugin = PluginByEditor[EditorType];
  type AnyEditorApi = ApiByEditor[EditorType];
  var Api: AnyEditorApi;
  var Asc: {
    plugin: AnyEditorPlugin & { info?: PluginInfo };
    scope: Record<string, any>;
  };
  interface Window {
    Asc: typeof Asc;
  }
}

export {};