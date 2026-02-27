// AUTO-GENERATED FILE. DO NOT EDIT.
// Source editor: word

export type ApiDocumentVisitor = any;
export type BulletType = any;
export type EditorType = any;
export type InputHelper = any;
export type JSON = any;
export type a = any;
export type args = any;
export type b = any;
export type g = any;
export type r = any;

export interface Api {
  AddComment: (element: ApiRun[] | DocumentElement, text: string, author: string, userId: string) => ApiComment | null | undefined;
  ConvertDocument: (convertType: "markdown" | "html", htmlHeadings: boolean, base64img: boolean, demoteHeadings: boolean, renderHTMLTags: boolean) => string;
  CreateBlipFill: (imageUrl: string, blipFillType: BlipFillType) => ApiFill;
  CreateBlockLvlSdt: () => ApiBlockLvlSdt;
  CreateBullet: (sSymbol: string) => ApiBullet;
  CreateChart: (chartType: ChartType, series: number[][], seriesNames: number[] | string[], catNames: number[] | string[], width: EMU, height: EMU, styleIndex: number, numFormats: NumFormat[] | string[]) => ApiChart;
  CreateCheckBoxContentControl: (checkBoxPr: any) => ApiInlineLvlSdt;
  CreateComboBoxContentControl: (list: any, selected: any) => ApiInlineLvlSdt;
  CreateCustomGeometry: () => ApiGeometry;
  CreateDatePickerContentControl: (datePickerPr: any) => ApiInlineLvlSdt;
  CreateDropDownListContentControl: (list: ContentControlListItem[], selected: number) => ApiInlineLvlSdt;
  CreateGradientStop: (uniColor: ApiUniColor, pos: PositivePercentage) => ApiGradientStop;
  CreateGroup: (drawings: DrawingForGroup[]) => ApiGroup;
  CreateHyperlink: (link: string, display: string, screenTipText: string) => ApiHyperlink;
  CreateImage: (imageSrc: string, width: EMU, height: EMU) => ApiImage;
  CreateInlineLvlSdt: () => ApiInlineLvlSdt;
  CreateLinearGradientFill: (gradientStops: number[], angle: PositiveFixedAngle) => ApiFill;
  CreateNoFill: () => ApiFill;
  CreateNumbering: (numType: BulletType, startAt: number) => ApiBullet;
  CreateOleObject: (imageSrc: string, width: EMU, height: EMU, data: string, appId: string) => ApiOleObject | null | undefined;
  CreateParagraph: () => ApiParagraph;
  CreateParaPr: () => ApiParaPr;
  CreatePatternFill: (patternType: PatternType, bgColor: ApiUniColor, fgColor: ApiUniColor) => ApiFill;
  CreatePictureContentControl: (width: EMU, height: EMU) => ApiInlineLvlSdt;
  CreatePresetColor: (presetColor: PresetColor) => ApiPresetColor;
  CreatePresetGeometry: (sPreset: ShapeType) => ApiGeometry | null;
  CreateRadialGradientFill: (gradientStops: number[]) => ApiFill;
  CreateRange: (element: any, start: any, end: any) => ApiRange | null;
  CreateRGBColor: (r: byte, g: byte, b: byte) => ApiRGBColor;
  CreateRun: () => ApiRun;
  CreateSchemeColor: (schemeColorId: SchemeColorId) => ApiSchemeColor;
  CreateShape: (shapeType: ShapeType, width: EMU, height: EMU, fill: ApiFill, stroke: ApiStroke) => ApiShape;
  CreateSolidFill: (uniColor: ApiUniColor) => ApiFill;
  CreateStroke: (width: EMU, fill: ApiFill) => ApiStroke;
  CreateTable: (cols: number, rows: number) => ApiTable;
  CreateTableCellPr: () => ApiTableCellPr;
  CreateTablePr: () => ApiTablePr;
  CreateTableRowPr: () => ApiTableRowPr;
  CreateTableStylePr: (sType: TableStyleOverrideType) => ApiTableStylePr;
  CreateTextPr: () => ApiTextPr;
  CreateWordArt: (textPr: ApiTextPr, text: string, transform: TextTransform, fill: ApiFill, stroke: ApiStroke, rotAngle: number, width: EMU, height: EMU) => ApiDrawing;
  FromJSON: (message: JSON) => Record<string, any>;
  GetByInternalId: (id: any) => Record<string, any> | null | undefined;
  GetClassType: (px: number) => number;
  GetDocument: () => ApiDocument;
  GetFullName: () => string;
  GetMailMergeReceptionsCount: () => number;
  GetMailMergeTemplateDocContent: () => ApiDocumentContent;
  LoadMailMergeData: (data: string[][]) => boolean;
  MailMerge: (startIndex: number, endIndex: number) => boolean;
  ReplaceDocumentContent: (documentContent: ApiDocumentContent) => boolean;
  ReplaceTextSmart: (textStrings: string[], tab: string, newLine: string) => boolean;
  Save: () => boolean;
}

export interface ApiBlockLvlSdt {
  AddCaption: (additionalText: string, label: CaptionLabel | string, excludeLabel: boolean, numFormat: CaptionNumberingFormat, isBefore: boolean, headingLvl: number, captionSep: CaptionSep) => boolean;
  AddComment: (text: string, author: string, userId: string) => ApiComment | null | undefined;
  AddElement: (element: DocumentElement, pos: number) => boolean;
  AddText: (text: string) => boolean;
  Copy: () => ApiBlockLvlSdt;
  Delete: (keepContent: boolean) => boolean;
  GetAlias: () => string;
  GetAllContentControls: () => ApiBlockLvlSdt[] | ApiInlineLvlSdt[];
  GetAllDrawingObjects: () => Drawing[];
  GetAllParagraphs: () => ApiParagraph[];
  GetAllTablesOnPage: (page: any) => ApiTable[];
  GetClassType: (r: byte, g: byte, b: byte, a: byte) => boolean;
  GetContent: () => ApiDocumentContent;
  GetDataBinding: () => XmlMapping | null | undefined;
  GetDropdownList: () => ApiContentControlList;
  GetId: (id: number) => string;
  GetInternalId: () => string;
  GetLabel: () => number;
  GetLock: (lockType: "unlocked" | "contentLocked" | "sdtContentLocked" | "sdtLocked") => boolean;
  GetParentContentControl: () => ApiBlockLvlSdt | null;
  GetParentTable: () => ApiTable | null;
  GetParentTableCell: () => ApiTableCell | null;
  GetPlaceholderText: () => string;
  GetPosInParent: () => number;
  GetRange: (start: number, end: number) => ApiRange;
  GetTag: () => string;
  IsPicture: () => boolean;
  MoveCursorOutside: (isAfter: boolean | null | undefined) => boolean;
  Push: (element: DocumentElement) => boolean;
  RemoveAllElements: () => boolean;
  ReplaceByElement: (oElement: DocumentElement) => boolean;
  Search: (text: string, isMatchCase: boolean) => ApiRange[];
  Select: () => boolean;
  SetAlias: (alias: any) => boolean;
  SetDataBinding: (xmlMapping: XmlMapping | null) => boolean;
  SetLabel: (label: number) => boolean;
  SetPicture: (imageUrl: string) => boolean;
  SetPlaceholderText: (text: string) => boolean;
  SetTag: (tag: string) => boolean;
  SetTextPr: (textPr: ApiTextPr) => boolean;
  ToJSON: (bWriteNumberings: boolean, bWriteStyles: boolean) => JSON;
}

export interface ApiBookmark {
  Delete: () => boolean;
  GetName: () => string;
  GetRange: () => ApiRange;
  GetText: (oPr: Record<string, any>, arg2: boolean, arg3: boolean, arg4: string, arg5: string, arg6: string, arg7: string, arg8: string) => string;
  GoTo: () => boolean;
  Select: () => boolean;
  SetName: (sNewName: string) => boolean;
  SetText: (sText: string) => boolean;
}

export interface ApiBullet {
  GetClassType: () => "bullet";
}

export interface ApiChart {
  ApplyChartStyle: (nStyleId: any) => boolean;
  GetAllSeries: () => ApiChartSeries[];
  GetChartType: () => ChartType;
  GetClassType: () => "chart";
  GetNextChart: () => ApiChart | null;
  GetPrevChart: () => ApiChart | null;
  GetSeries: (nIdx: number) => ApiChartSeries | null | undefined;
  RemoveSeria: (nSeria: number) => boolean;
  SetAxieNumFormat: (sFormat: NumFormat | string, arg2: AxisPos) => boolean;
  SetCategoryName: (sName: string, nCategory: number) => boolean;
  SetDataPointFill: (oFill: ApiFill, nSeries: number, nDataPoint: number, bAllSeries: boolean) => boolean;
  SetDataPointNumFormat: (sFormat: NumFormat | string, nSeria: number, nDataPoint: number, bAllSeries: boolean) => boolean;
  SetDataPointOutLine: (oStroke: ApiStroke, nSeries: number, nDataPoint: number, bAllSeries: boolean) => boolean;
  SetHorAxisLablesFontSize: (nFontSize: pt) => boolean;
  SetHorAxisMajorTickMark: (sTickMark: TickMark) => boolean;
  SetHorAxisMinorTickMark: (sTickMark: TickMark) => boolean;
  SetHorAxisOrientation: (bIsMinMax: boolean) => boolean;
  SetHorAxisTickLabelPosition: (sTickLabelPosition: TickLabelPosition) => boolean;
  SetHorAxisTitle: (sTitle: string, nFontSize: pt, bIsBold: boolean) => boolean;
  SetLegendFill: (oFill: ApiFill) => boolean;
  SetLegendFontSize: (nFontSize: pt) => boolean;
  SetLegendOutLine: (oStroke: ApiStroke) => boolean;
  SetLegendPos: (sLegendPos: "left" | "top" | "right" | "bottom" | "none") => boolean;
  SetMajorHorizontalGridlines: (oStroke: ApiStroke | null | undefined) => boolean;
  SetMajorVerticalGridlines: (oStroke: ApiStroke | null | undefined) => boolean;
  SetMarkerFill: (oFill: ApiFill, nSeries: number, nMarker: number, bAllMarkers: boolean) => boolean;
  SetMarkerOutLine: (oStroke: ApiStroke, nSeries: number, nMarker: number, bAllMarkers: boolean) => boolean;
  SetMinorHorizontalGridlines: (oStroke: ApiStroke | null | undefined) => boolean;
  SetMinorVerticalGridlines: (oStroke: ApiStroke | null | undefined) => boolean;
  SetPlotAreaFill: (oFill: ApiFill) => boolean;
  SetPlotAreaOutLine: (oStroke: ApiStroke) => boolean;
  SetSeriaName: (sName: string, nSeria: number) => boolean;
  SetSeriaNumFormat: (sFormat: NumFormat | string, nSeria: number) => boolean;
  SetSeriaValues: (aValues: number[], nSeria: number) => boolean;
  SetSeriesFill: (oFill: ApiFill, nSeries: number, bAll: boolean) => boolean;
  SetSeriesOutLine: (oStroke: ApiStroke, nSeries: number, bAll: boolean) => boolean;
  SetShowDataLabels: (bShowSerName: boolean, bShowCatName: boolean, bShowVal: boolean, bShowPercent: boolean) => boolean;
  SetShowPointDataLabel: (nSeriesIndex: number, nPointIndex: number, bShowSerName: boolean, bShowCatName: boolean, bShowVal: boolean, bShowPercent: boolean) => boolean;
  SetTitle: (sTitle: string, nFontSize: pt, bIsBold: boolean) => boolean;
  SetTitleFill: (oFill: ApiFill) => boolean;
  SetTitleOutLine: (oStroke: ApiStroke) => boolean;
  SetVerAxisOrientation: (bIsMinMax: boolean) => boolean;
  SetVerAxisTitle: (sTitle: string, nFontSize: pt, bIsBold: boolean) => boolean;
  SetVertAxisLablesFontSize: (nFontSize: pt) => boolean;
  SetVertAxisMajorTickMark: (sTickMark: TickMark) => boolean;
  SetVertAxisMinorTickMark: (sTickMark: TickMark) => boolean;
  SetVertAxisTickLabelPosition: (sTickLabelPosition: TickLabelPosition) => boolean;
  SetXValues: (aValues: string[]) => boolean;
}

export interface ApiChartSeries {
  ChangeChartType: (sType: ChartType) => boolean;
  GetChartType: () => ChartType;
  GetClassType: () => "chartSeries";
}

export interface ApiCheckBoxForm {
  GetChoiceName: () => string;
  GetClassType: () => "checkBoxForm";
  GetLabel: () => string;
  GetRadioGroup: () => string;
  IsChecked: () => boolean;
  IsRadioButton: () => boolean;
  SetChecked: (isChecked: boolean) => boolean;
  SetChoiceName: (choiceName: string) => boolean;
  SetLabel: (label: string) => boolean;
  SetRadioGroup: (sKey: string) => boolean;
}

export interface ApiComboBoxForm {
  GetClassType: () => "comboBoxForm";
  GetListValues: () => string[];
  IsEditable: () => boolean;
  SelectListValue: (sValue: string) => boolean;
  SetListValues: (aListString: string[]) => boolean;
  SetText: (sText: string) => boolean;
}

export interface ApiComment {
  AddReply: (sText: string, sAuthorName: string, sUserId: string, nPos: number) => ApiComment | null | undefined;
  Delete: () => boolean;
  GetAuthorName: () => string;
  GetId: () => string | null | undefined;
  GetPosition: () => Record<string, any>;
  GetQuoteText: () => number | null | undefined;
  GetRepliesCount: () => number | null | undefined;
  GetReply: (nIndex: number) => ApiCommentReply | null | undefined;
  GetText: () => string;
  GetTime: () => number;
  GetTimeUTC: () => number;
  GetUserId: () => string;
  IsSolved: () => boolean;
  RemoveReplies: (nPos: number, nCount: number, bRemoveAll: boolean) => ApiComment | null | undefined;
  SetAuthorName: (sAuthorName: string) => ApiComment | null | undefined;
  SetPosition: (x: number, y: number) => void;
  SetSolved: (bSolved: boolean) => ApiComment;
  SetText: (sText: string) => ApiComment | null | undefined;
  SetTime: (nTimeStamp: number | string) => ApiComment;
  SetTimeUTC: (nTimeStamp: number | string) => ApiComment;
  SetUserId: (sUserId: string) => ApiComment;
}

export interface ApiCommentReply {
  GetAuthorName: () => string;
  GetClassType: () => "commentReply";
  GetText: () => string;
  GetUserId: () => string;
  SetAuthorName: (sAuthorName: string) => ApiCommentReply | null | undefined;
  SetText: (sText: string) => ApiCommentReply | null | undefined;
  SetUserId: (sUserId: string) => ApiCommentReply;
}

export interface ApiComplexForm {
  Add: (value: any) => boolean;
  ClearContent: () => boolean;
  GetClassType: () => "form";
  GetSubForms: () => ApiForm[];
}

export interface ApiContentControlList {
  Add: (sText: string, sValue: string, nIndex: number) => boolean;
  Clear: () => boolean;
  GetAllItems: () => ApiContentControlListEntry[];
  GetClassType: () => "contentControlList";
  GetElementsCount: () => number;
  GetItem: (nIndex: number) => ApiContentControlListEntry;
  GetParent: () => ApiInlineLvlSdt | ApiBlockLvlSdt;
}

export interface ApiContentControlListEntry {
  Delete: () => boolean;
  GetClassType: () => "contentControlList";
  GetIndex: () => number;
  GetParent: () => ApiContentControlList;
  GetText: () => string;
  GetValue: () => string;
  MoveDown: () => boolean;
  MoveUp: () => boolean;
  Select: () => boolean;
  SetIndex: (nIndex: number) => boolean;
  SetText: (sText: string) => boolean;
  SetValue: (sValue: string) => boolean;
}

export interface ApiCore {
  GetCategory: () => string;
  GetClassType: () => "core";
  GetContentStatus: () => string;
  GetCreated: () => Date;
  GetCreator: () => string;
  GetDescription: () => string;
  GetIdentifier: () => string;
  GetKeywords: () => string;
  GetLanguage: () => string;
  GetLastModifiedBy: () => string;
  GetLastPrinted: () => Date;
  GetModified: () => Date;
  GetRevision: () => string;
  GetSubject: () => string;
  GetTitle: () => string;
  GetVersion: () => string;
  SetCategory: (sCategory: string) => void;
  SetContentStatus: (sStatus: string) => void;
  SetCreated: (oCreated: Date) => void;
  SetCreator: (sCreator: string) => void;
  SetDescription: (sDescription: string) => void;
  SetIdentifier: (sIdentifier: string) => void;
  SetKeywords: (sKeywords: string) => void;
  SetLanguage: (sLanguage: string) => void;
  SetLastModifiedBy: (sLastModifiedBy: string) => void;
  SetLastPrinted: (oLastPrinted: Date) => void;
  SetModified: (oModified: Date) => void;
  SetRevision: (sRevision: string) => void;
  SetSubject: (sSubject: string) => void;
  SetTitle: (sTitle: string) => void;
  SetVersion: (sVersion: string) => void;
}

export interface ApiCustomProperties {
  Add: (name: string, value: string | number | boolean | Date) => boolean;
  Get: (name: string) => string | number | Date | boolean | null;
  GetClassType: () => "customProperties";
}

export interface ApiCustomXmlNode {
  Add: (nodeName: string) => ApiCustomXmlNode;
  Delete: () => boolean;
  DeleteAttribute: (name: string) => boolean;
  GetAttribute: (name: string) => string |null;
  GetAttributes: () => CustomXmlNodeAttribute[];
  GetClassType: (xmlNode: any, xmlPart: any) => "customXmlNode";
  GetNodeName: () => string;
  GetNodes: (xPath: string) => ApiCustomXmlNode[];
  GetNodeValue: () => string;
  GetParent: () => ApiCustomXmlNode | null;
  GetText: () => string;
  GetXml: () => string;
  GetXPath: () => string;
  SetAttribute: (name: string, value: string) => boolean;
  SetNodeValue: (xml: string) => boolean;
  SetText: (str: string) => boolean;
  SetXml: (strXml: string) => boolean;
  UpdateAttribute: (name: string, value: string) => boolean;
}

export interface ApiCustomXmlPart {
  Delete: () => boolean;
  DeleteAttribute: (xPath: string, name: string) => boolean;
  DeleteElement: (xPath: string) => boolean;
  GetAttribute: (xPath: string, name: string) => string | null;
  GetClassType: (customXMl: Record<string, any>, customXmlManager: Record<string, any>) => "customXmlPart";
  GetId: () => string;
  GetNodes: (xPath: string) => ApiCustomXmlNode[];
  GetXml: () => string;
  InsertAttribute: (xPath: string, name: string, value: string) => boolean;
  InsertElement: (xPath: string, xmlStr: string, index: number) => boolean;
  UpdateAttribute: (xPath: string, name: string, value: string) => boolean;
  UpdateElement: (xPath: string, xmlStr: string) => boolean;
}

export interface ApiCustomXmlParts {
  Add: (doc: any) => ApiCustomXmlPart;
  GetAll: () => ApiCustomXmlPart[];
  GetById: (xmlPartId: string) => ApiCustomXmlPart|null;
  GetByNamespace: (namespace: string) => ApiCustomXmlPart[];
  GetClassType: () => "customXmlParts";
  GetCount: () => number;
}

export interface ApiDateForm {
  GetClassType: () => "dateForm";
  GetDate: () => undefined | Date;
  GetFormat: () => string;
  GetLanguage: () => string;
  GetTime: () => undefined | number;
  SetDate: (date: Date | string) => boolean;
  SetFormat: (sFormat: string) => boolean;
  SetLanguage: (sLangId: string) => boolean;
  SetTime: (nTimeStamp: number) => boolean;
}

export interface ApiDocument {
  AcceptAllRevisionChanges: () => boolean;
  AddCheckBoxContentControl: (checkBoxPr: ContentControlCheckBoxPr) => ApiInlineLvlSdt;
  AddComboBoxContentControl: (list: ContentControlListItem[], selected: string) => ApiInlineLvlSdt;
  AddComment: (sText: string, sAuthor: string, sUserId: string) => ApiComment | null | undefined;
  AddDatePickerContentControl: (datePickerPr: ContentControlDatePr) => ApiInlineLvlSdt;
  AddDrawingToPage: (oDrawing: ApiDrawing, nPage: number, x: EMU, y: EMU) => boolean;
  AddDropDownListContentControl: (list: ContentControlListItem[], selected: string) => ApiInlineLvlSdt;
  AddEndnote: () => ApiDocumentContent | null | undefined;
  AddFootnote: () => ApiDocumentContent | null | undefined;
  AddMathEquation: (sText: any, sFormat: "unicode" | "latex" | "mathml") => boolean;
  AddPictureContentControl: (width: EMU, height: EMU) => ApiInlineLvlSdt;
  AddTableOfContents: (oTocPr: TocPr) => boolean;
  AddTableOfFigures: (oTofPr: TofPr, bReplace: boolean) => boolean;
  ClearAllFields: () => boolean;
  CreateNewHistoryPoint: () => boolean;
  CreateNumbering: (sType: ("bullet" | "numbered")) => ApiNumbering;
  CreateSection: (oParagraph: ApiParagraph) => ApiSection | null;
  CreateStyle: (sStyleName: string, sType: StyleType) => ApiStyle;
  DeleteBookmark: (sName: string) => boolean;
  EnterText: (sText: string) => boolean;
  GetAllBookmarksNames: () => string[];
  GetAllCaptionParagraphs: (sCaption: CaptionLabel | string) => ApiParagraph[];
  GetAllComments: () => ApiComment[];
  GetAllContentControls: () => ApiBlockLvlSdt[] | ApiInlineLvlSdt[];
  GetAllForms: () => ApiForm[];
  GetAllHeadingParagraphs: () => ApiParagraph[];
  GetAllNumberedParagraphs: () => ApiParagraph[];
  GetAllStyles: () => ApiStyle[];
  GetAllTablesOnPage: (nPage: number) => ApiTable[];
  GetBookmark: (sBookmarkName: string) => ApiBookmark | null | undefined;
  GetBookmarkRange: (sName: string) => ApiRange | null;
  GetClassType: () => "document";
  GetCommentById: (sId: string) => ApiComment | null | undefined;
  GetCommentsReport: () => CommentReport;
  GetContentControlsByTag: (sTag: any) => ApiBlockLvlSdt[] | ApiInlineLvlSdt[];
  GetCore: () => ApiCore;
  GetCurrentPage: () => number;
  GetCurrentSentence: (sPart: undefined | "before" | "after") => string;
  GetCurrentVisiblePages: () => number[];
  GetCurrentWord: (sWordPart: undefined | "before" | "after") => string;
  GetCustomProperties: () => ApiCustomProperties;
  GetCustomXmlParts: () => ApiCustomXmlParts|null;
  GetDefaultParaPr: () => ApiParaPr;
  GetDefaultStyle: (sStyleType: StyleType) => ApiStyle | null | undefined;
  GetDefaultTextPr: () => ApiTextPr;
  GetDocumentInfo: () => Record<string, any>;
  GetEndNotesFirstParagraphs: () => ApiParagraph[];
  GetFinalSection: () => ApiSection;
  GetFootnotesFirstParagraphs: () => ApiParagraph[];
  GetFormKeysByRole: (role: any) => string[];
  GetFormsByKey: (key: any) => ApiForm[];
  GetFormsByRole: (role: any) => ApiForm[];
  GetFormsByTag: (sTag: any) => ApiForm[];
  GetFormsData: () => FormData[];
  GetFormValueByKey: (key: any) => null | boolean | string;
  GetPageCount: () => number;
  GetRange: (Start: number, End: number) => ApiRange;
  GetRangeBySelect: () => ApiRange | null;
  GetReviewReport: () => ReviewReport;
  GetSections: () => ApiSection[];
  GetSelectedDrawings: () => ApiShape[] | ApiImage[] | ApiChart[] | ApiDrawing[];
  GetStatistics: () => Record<string, any>;
  GetStyle: (sStyleName: string) => ApiStyle | null | undefined;
  GetTagsOfAllContentControls: () => string[];
  GetTagsOfAllForms: () => string[];
  GetWatermarkSettings: () => ApiWatermarkSettings;
  GoToPage: (index: number) => boolean;
  GroupDrawings: (aDrawings: DrawingForGroup[]) => ApiGroup;
  InsertBlankPage: () => boolean;
  InsertContent: (arrContent: DocumentElement[], isInline: boolean, oPr: Record<string, any>) => boolean;
  InsertParagraphBreak: () => boolean;
  InsertWatermark: (sText: string, bIsDiagonal: boolean) => boolean;
  IsTrackRevisions: () => boolean;
  Last: () => DocumentElement | null | undefined;
  MoveCursorDown: (count: number, addToSelect: boolean) => boolean;
  MoveCursorLeft: (count: number, addToSelect: boolean, byWords: boolean) => boolean;
  MoveCursorRight: (count: number, addToSelect: boolean, byWords: boolean) => boolean;
  MoveCursorToEnd: () => boolean;
  MoveCursorToPos: (nPos: number) => boolean;
  MoveCursorToStart: () => boolean;
  MoveCursorUp: (count: number, addToSelect: boolean) => boolean;
  RejectAllRevisionChanges: () => boolean;
  RemoveSelection: () => boolean;
  RemoveWatermark: () => boolean;
  ReplaceCurrentImage: (sImageUrl: string, Width: EMU, Height: EMU) => boolean;
  ReplaceCurrentSentence: (sReplace: any, sPart: undefined | "before" | "after") => boolean;
  ReplaceCurrentWord: (sReplace: any, sPart: undefined | "before" | "after") => boolean;
  ReplaceDrawing: (oOldDrawing: ApiDrawing, oNewDrawing: ApiDrawing, bSaveOldDrawingPr: boolean) => boolean;
  Search: (sText: string, isMatchCase: boolean) => ApiRange[];
  SearchAndReplace: (oProperties: Record<string, any>, arg2: string, arg3: string, arg4: string) => boolean;
  SelectCurrentWord: () => Record<string, any>;
  SetAssistantTrackRevisions: (isTrack: any, assistantName: any) => boolean;
  SetControlsHighlight: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetEvenAndOddHdrFtr: (isEvenAndOdd: boolean) => boolean;
  SetFormsData: (arrData: FormData[]) => boolean;
  SetFormsHighlight: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetTrackRevisions: (isTrack: any) => boolean;
  SetWatermarkSettings: (Settings: ApiWatermarkSettings) => ApiDrawing | null | undefined;
  ShowComment: (commentId: string | string[]) => boolean;
  ToHtml: (bHtmlHeadings: boolean, bBase64img: boolean, bDemoteHeadings: boolean, bRenderHTMLTags: boolean) => string;
  ToJSON: (bWriteDefaultTextPr: boolean, bWriteDefaultParaPr: boolean, bWriteTheme: boolean, bWriteSectionPr: boolean, bWriteNumberings: boolean, bWriteStyles: boolean) => JSON;
  ToMarkdown: (bHtmlHeadings: boolean, bBase64img: boolean, bDemoteHeadings: boolean, bRenderHTMLTags: boolean) => string;
  UpdateAllFields: (bBySelection: boolean) => boolean;
  UpdateAllTOC: (bOnlyPageNumbers: boolean) => boolean;
  UpdateAllTOF: (bOnlyPageNumbers: boolean) => boolean;
}

export interface ApiDocumentContent {
  AddElement: (nPos: number, oElement: DocumentElement) => boolean;
  GetAllCharts: () => ApiChart[];
  GetAllDrawingObjects: () => Drawing[];
  GetAllImages: () => ApiImage[];
  GetAllOleObjects: () => ApiOleObject[];
  GetAllParagraphs: () => ApiParagraph[];
  GetAllShapes: () => ApiShape[];
  GetAllTables: () => ApiTable[];
  GetContent: (bGetCopies: boolean) => DocumentElement[];
  GetCurrentContentControl: () => ApiBlockLvlSdt | ApiInlineLvlSdt | null;
  GetCurrentParagraph: () => ApiParagraph | null | undefined;
  GetCurrentRun: () => ApiRun | null | undefined;
  GetDocumentVisitor: () => ApiDocumentVisitor;
  GetElement: (nPos: number) => DocumentElement | null | undefined;
  GetElementsCount: () => number;
  GetInternalId: () => string;
  GetRange: (Start: number, End: number) => ApiRange;
  GetText: (oProps: Record<string, any>, arg2: boolean, arg3: boolean, arg4: string, arg5: string, arg6: string, arg7: string, arg8: string) => string;
  Push: (oElement: DocumentElement) => boolean;
  RemoveAllElements: () => boolean;
  RemoveElement: (nPos: number) => boolean;
  ToJSON: (isWriteNumberings: boolean, isWriteStyles: boolean) => JSON;
}

export interface ApiDrawing {
  AddBreak: (breakType: number, position: string) => boolean;
  Copy: () => ApiDrawing;
  Delete: () => boolean;
  Fill: (oFill: ApiFill) => boolean;
  GetClassType: () => "drawing";
  GetContent: () => ApiDocumentContent | null | undefined;
  GetHeight: () => EMU;
  GetLockValue: (sType: DrawingLockType) => boolean;
  GetNextDrawing: () => ApiDrawing | null;
  GetParentContentControl: () => ApiBlockLvlSdt | null;
  GetParentParagraph: () => ApiParagraph | null;
  GetParentTable: () => ApiTable | null;
  GetParentTableCell: () => ApiTableCell | null;
  GetPrevDrawing: () => ApiDrawing | null;
  GetRotation: () => number;
  GetWidth: () => EMU;
  InsertInContentControl: (nType: number) => ApiDrawing | ApiBlockLvlSdt;
  InsertParagraph: (paragraph: string | ApiParagraph, sPosition: string, beRNewPara: boolean) => ApiParagraph | ApiDrawing;
  ScaleHeight: (coefficient: number) => boolean;
  ScaleWidth: (coefficient: number) => boolean;
  Select: () => boolean;
  SetDistances: (nLeft: EMU, nTop: EMU, nRight: EMU, nBottom: EMU) => boolean;
  SetDrawingPrFromDrawing: (oAnotherDrawing: ApiDrawing) => boolean;
  SetHorAlign: (sRelativeFrom: RelFromH, sAlign: ("left" | "right" | "center")) => boolean;
  SetHorFlip: (bFlip: boolean) => boolean;
  SetHorPosition: (sRelativeFrom: RelFromH, nDistance: EMU) => boolean;
  SetLockValue: (sType: DrawingLockType, bValue: boolean) => boolean;
  SetOutLine: (oStroke: ApiStroke) => boolean;
  SetRotation: (nRotAngle: number) => boolean;
  SetSize: (nWidth: EMU, nHeight: EMU) => boolean;
  SetVerAlign: (sRelativeFrom: RelFromV, sAlign: ("top" | "bottom" | "center")) => boolean;
  SetVerPosition: (sRelativeFrom: RelFromV, nDistance: EMU) => boolean;
  SetVertFlip: (bFlip: boolean) => boolean;
  SetWrappingStyle: (sType: "inline" | "square" | "tight" | "through" | "topAndBottom" | "behind" | "inFront") => boolean;
  ToJSON: (bWriteNumberings: boolean, bWriteStyles: boolean) => JSON;
}

export interface ApiFill {
  GetClassType: () => "fill";
  ToJSON: () => JSON;
}

export interface ApiFormBase {
  Clear: () => boolean;
  Copy: () => ApiForm | null | undefined;
  Delete: (keepContent: boolean) => boolean;
  GetFormKey: () => string;
  GetFormType: () => FormType;
  GetInternalId: () => string;
  GetPlaceholderText: () => string;
  GetRole: () => string;
  GetTag: () => string;
  GetText: () => string;
  GetTextPr: () => ApiTextPr;
  GetTipText: () => string;
  GetWrapperShape: () => ApiShape | null | undefined;
  IsFixed: () => boolean;
  IsRequired: () => boolean;
  MoveCursorOutside: (isAfter: boolean | null | undefined) => boolean;
  SetBackgroundColor: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetBorderColor: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetFormKey: (sKey: string) => boolean;
  SetPlaceholderText: (sText: string) => boolean;
  SetRequired: (bRequired: boolean) => boolean;
  SetRole: (role: string) => boolean;
  SetTag: (tag: string) => boolean;
  SetTextPr: (textPr: ApiTextPr) => boolean;
  SetTipText: (sText: string) => boolean;
  ToFixed: (width: twips, height: twips, keepPosition: boolean) => boolean;
  ToInline: () => boolean;
}

export interface ApiGeometry {
  AddAdj: (sName: string, nValue: number) => boolean;
  AddConnectionPoint: (sAngle: string, sX: string, sY: string) => boolean;
  AddGuide: (sName: string, sFormula: GeometryFormulaType, sX: string, sY: string, sZ: string) => boolean;
  AddPath: () => ApiPath | null;
  GetAdjValue: (sName: string) => number | null;
  GetPath: (nIndex: number) => ApiPath;
  GetPathCount: () => number;
  GetPaths: () => ApiPath[];
  GetPreset: () => ShapeType | null;
  IsCustom: () => boolean;
  SetAdjValue: (sName: string, nValue: number) => void;
  SetTextRect: (sLeft: string, sTop: string, sRight: string, sBottom: string) => boolean;
}

export interface ApiGradientStop {
  GetClassType: () => "gradientStop";
  ToJSON: () => JSON;
}

export interface ApiGroup {
  GetClassType: () => "group";
  Ungroup: () => boolean;
}

export interface ApiHyperlink {
  GetClassType: () => "hyperlink";
  GetDisplayedText: () => string;
  GetElement: (nPos: number) => ParagraphContent | null | undefined;
  GetElementsCount: () => number;
  GetLinkedText: () => string;
  GetRange: (Start: number, End: number) => ApiRange;
  GetScreenTipText: () => string;
  SetDefaultStyle: () => boolean;
  SetDisplayedText: (sDisplay: string) => boolean;
  SetLink: (sLink: any) => boolean;
  SetScreenTipText: (sScreenTipText: string) => boolean;
  ToJSON: (bWriteStyles: boolean) => JSON;
}

export interface ApiImage {
  GetClassType: () => "image";
  GetNextImage: () => ApiImage | null;
  GetPrevImage: () => ApiImage | null;
}

export interface ApiInlineLvlSdt {
  AddComment: (sText: string, sAuthor: string, sUserId: string) => ApiComment | null | undefined;
  AddElement: (oElement: ParagraphContent, nPos: number) => boolean;
  AddListItem: (name: string, value: string, pos: number) => boolean;
  AddText: (sText: string) => boolean;
  Copy: () => ApiInlineLvlSdt;
  Delete: (keepContent: boolean) => boolean;
  GetAlias: () => string;
  GetAppearance: () => "boundingBox"|"hidden";
  GetBackgroundColor: () => null | {r:byte, g:byte, b:byte, a:byte};
  GetBorderColor: () => null | {r:byte, g:byte, b:byte, a:byte};
  GetClassType: () => "inlineLvlSdt";
  GetDataBinding: () => XmlMapping | null | undefined;
  GetDataForXmlMapping: () => string;
  GetDate: () => undefined | Date;
  GetDropdownList: () => ApiContentControlList;
  GetElement: (nPos: number) => ParagraphContent | null | undefined;
  GetElementsCount: () => number;
  GetId: () => string;
  GetInternalId: () => string;
  GetLabel: () => number;
  GetLock: () => SdtLock;
  GetParentContentControl: () => ApiBlockLvlSdt | ApiInlineLvlSdt | null;
  GetParentParagraph: () => ApiParagraph | null;
  GetParentTable: () => ApiTable | null;
  GetParentTableCell: () => ApiTableCell | null;
  GetPlaceholderText: () => string;
  GetRange: (Start: number, End: number) => ApiRange;
  GetTag: () => string;
  IsCheckBox: () => boolean;
  IsCheckBoxChecked: () => boolean;
  IsComboBox: () => boolean;
  IsDatePicker: () => boolean;
  IsDropDownList: () => boolean;
  IsForm: () => boolean;
  IsPicture: () => boolean;
  MoveCursorOutside: (isAfter: boolean | null | undefined) => boolean;
  Push: (oElement: DocumentElement) => boolean;
  RemoveAllElements: () => boolean;
  RemoveElement: (nPos: number) => boolean;
  RemoveListItem: (value: string) => boolean;
  Select: () => boolean;
  SelectListItem: (name: string) => boolean;
  SetAlias: (sAlias: string) => boolean;
  SetAppearance: (type: "boundingBox"|"hidden") => void;
  SetBackgroundColor: (r: byte, g: byte, b: byte, a: byte) => boolean;
  SetBorderColor: (r: byte, g: byte, b: byte, a: byte) => boolean;
  SetCheckBoxChecked: (isChecked: boolean) => boolean;
  SetDataBinding: (xmlMapping: XmlMapping | null) => boolean;
  SetDate: (date: Date) => boolean;
  SetDateFormat: (dateFormat: string) => boolean;
  SetId: (id: number) => boolean;
  SetLabel: (label: number) => boolean;
  SetLock: (lockType: "unlocked" | "contentLocked" | "sdtContentLocked" | "sdtLocked") => boolean;
  SetPicture: (imageUrl: string) => boolean;
  SetPictureSize: (width: EMU, height: EMU) => boolean;
  SetPlaceholderText: (sText: string) => boolean;
  SetTag: (sTag: string) => boolean;
  SetTextPr: (oTextPr: ApiTextPr) => ApiInlineLvlSdt;
  ToJSON: (bWriteStyles: boolean) => JSON;
  UpdateFromXmlMapping: () => boolean;
}

export interface ApiNumbering {
  GetClassType: () => "numbering";
  GetLevel: (nLevel: number) => ApiNumberingLevel;
  ToJSON: () => JSON;
}

export interface ApiNumberingLevel {
  GetClassType: () => "numberingLevel";
  GetLevelIndex: () => number;
  GetNumbering: () => ApiNumbering;
  GetParaPr: () => ApiParaPr;
  GetTextPr: () => ApiTextPr;
  LinkWithStyle: (oStyle: ApiStyle) => boolean;
  SetCustomType: (sType: ("none" | "bullet" | "decimal" | "lowerRoman" | "upperRoman" | "lowerLetter" | "upperLetter" |"decimalZero"), sTextFormatString: string, sAlign: ("left" | "right" | "center")) => boolean;
  SetRestart: (isRestart: boolean) => boolean;
  SetStart: (nStart: number) => boolean;
  SetSuff: (sType: ("space" | "tab" | "none")) => boolean;
  SetTemplateType: (sType: ("none" | "bullet" | "1)" | "1." | "I." | "A." | "a)" | "a." | "i." ), sSymbol: string) => boolean;
}

export interface ApiOleObject {
  GetApplicationId: () => string;
  GetClassType: () => "oleObject";
  GetData: () => string;
  SetApplicationId: (sAppId: string) => boolean;
  SetData: (sData: string) => boolean;
}

export interface ApiParaPr {
  GetClassType: () => "paraPr";
  GetIndFirstLine: () => twips | undefined;
  GetIndLeft: () => twips | undefined;
  GetIndRight: () => twips | undefined;
  GetJc: () => ("left" | "right" | "both" | "center" | undefined);
  GetOutlineLvl: () => number | null | undefined;
  GetShd: () => ApiRGBColor | null | undefined;
  GetSpacingAfter: () => twips;
  GetSpacingBefore: () => twips;
  GetSpacingLineRule: () => "auto" | "atLeast" | "exact" | undefined;
  GetSpacingLineValue: () => twips | line240 | undefined;
  GetStyle: () => ApiStyle | null | undefined;
  SetBetweenBorder: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetBottomBorder: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetBullet: (oBullet: ApiBullet | null | undefined) => void;
  SetContextualSpacing: (isContextualSpacing: boolean) => boolean;
  SetIndFirstLine: (nValue: twips) => boolean;
  SetIndLeft: (nValue: twips) => boolean;
  SetIndRight: (nValue: twips) => boolean;
  SetJc: (sJc: ("left" | "right" | "both" | "center")) => boolean;
  SetKeepLines: (isKeepLines: boolean) => boolean;
  SetKeepNext: (isKeepNext: boolean) => boolean;
  SetLeftBorder: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetNumPr: (oNumPr: ApiNumbering, nLvl: number) => boolean;
  SetOutlineLvl: (nLvl: number | null | undefined) => boolean;
  SetPageBreakBefore: (isPageBreakBefore: boolean) => boolean;
  SetRightBorder: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetShd: (sType: ShdType, r: byte, g: byte, b: byte, isAuto: boolean) => boolean;
  SetSpacingAfter: (nAfter: twips, isAfterAuto: boolean) => boolean;
  SetSpacingBefore: (nBefore: twips, isBeforeAuto: boolean) => boolean;
  SetSpacingLine: (nLine: (twips | line240), sLineRule: ("auto" | "atLeast" | "exact")) => boolean;
  SetStyle: (oStyle: ApiStyle) => boolean;
  SetTabs: (aPos: twips[], aVal: TabJc[]) => boolean;
  SetTopBorder: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetWidowControl: (isWidowControl: boolean) => boolean;
  ToJSON: (bWriteStyles: boolean) => JSON;
}

export interface ApiParagraph {
  AddBookmarkCrossRef: (sRefTo: bookmarkRefTo, sBookmarkName: string, bLink: boolean, bAboveBelow: boolean, sSepWith: string) => boolean;
  AddCaption: (sAdditional: string, sLabel: CaptionLabel | string, bExludeLabel: boolean, sNumberingFormat: CaptionNumberingFormat, bBefore: boolean, nHeadingLvl: number, sCaptionSep: CaptionSep) => boolean;
  AddCaptionCrossRef: (sCaption: CaptionLabel | string, sRefType: captionRefTo, oParaTo: ApiParagraph, bLink: boolean, bAboveBelow: boolean) => boolean;
  AddColumnBreak: () => ApiRun;
  AddComment: (sText: string, sAuthor: string, sUserId: string) => ApiComment | null | undefined;
  AddDrawing: (oDrawing: ApiDrawing) => ApiRun;
  AddElement: (oElement: ParagraphContent, nPos: number) => boolean;
  AddEndnoteCrossRef: (sRefType: endnoteRefTo, oParaTo: ApiParagraph, bLink: boolean, bAboveBelow: boolean) => boolean;
  AddFootnoteCrossRef: (sRefType: footnoteRefTo, oParaTo: ApiParagraph, bLink: boolean, bAboveBelow: boolean) => boolean;
  AddHeadingCrossRef: (sRefType: headingRefTo, oParaTo: ApiParagraph, bLink: boolean, bAboveBelow: boolean) => boolean;
  AddHyperlink: (sLink: string, sScreenTipText: string) => ApiHyperlink | null;
  AddInlineLvlSdt: (oSdt: ApiInlineLvlSdt) => ApiInlineLvlSdt;
  AddLineBreak: () => ApiRun;
  AddNumberedCrossRef: (sRefType: numberedRefTo, oParaTo: ApiParagraph, bLink: boolean, bAboveBelow: boolean, sSepWith: string) => boolean;
  AddPageBreak: () => ApiRun;
  AddPageNumber: () => ApiRun;
  AddPagesCount: () => ApiRun;
  AddTabStop: () => ApiRun;
  AddText: (sText: string) => ApiRun;
  Copy: () => ApiParagraph;
  Delete: () => boolean;
  GetAllCharts: () => ApiChart[];
  GetAllContentControls: () => ApiInlineLvlSdt[];
  GetAllDrawingObjects: () => Drawing[];
  GetAllImages: () => ApiImage[];
  GetAllOleObjects: () => ApiOleObject[];
  GetAllShapes: () => ApiShape[];
  GetClassType: () => "paragraph";
  GetElement: (nPos: number) => ParagraphContent | null | undefined;
  GetElementsCount: () => number;
  GetFontNames: () => string[];
  GetInternalId: () => string;
  GetLastRunWithText: () => ApiRun;
  GetNext: () => ApiParagraph | null;
  GetNumbering: () => ApiNumberingLevel | null | undefined;
  GetParagraphMarkTextPr: () => ApiTextPr;
  GetParaId: () => number;
  GetParaPr: () => ApiParaPr;
  GetParentContentControl: () => ApiBlockLvlSdt | null;
  GetParentTable: () => ApiTable | null;
  GetParentTableCell: () => ApiTableCell | null;
  GetPosInParent: () => number;
  GetPrevious: () => ApiParagraph;
  GetRange: (Start: number, End: number) => ApiRange;
  GetSection: () => ApiSection;
  GetText: (oPr: Record<string, any>, arg2: boolean, arg3: boolean, arg4: string, arg5: string) => string;
  GetTextPr: () => ApiTextPr;
  InsertInContentControl: (nType: number) => ApiParagraph | ApiBlockLvlSdt;
  InsertParagraph: (paragraph: string | ApiParagraph, sPosition: string, beRNewPara: boolean) => ApiParagraph | null;
  Last: () => ParagraphContent | null | undefined;
  Push: (oElement: ParagraphContent) => boolean;
  RemoveAllElements: () => boolean;
  RemoveElement: (nPos: number) => boolean;
  ReplaceByElement: (oElement: DocumentElement) => boolean;
  Search: (sText: string, isMatchCase: boolean) => ApiRange[];
  Select: () => boolean;
  SetBold: (isBold: boolean) => ApiParagraph;
  SetCaps: (isCaps: boolean) => ApiParagraph;
  SetColor: (r: byte, g: byte, b: byte, isAuto: boolean) => ApiParagraph;
  SetDoubleStrikeout: (isDoubleStrikeout: boolean) => ApiParagraph;
  SetFontFamily: (sFontFamily: string) => ApiParagraph | null | undefined;
  SetFontSize: (nSize: hps) => ApiParagraph;
  SetHighlight: (sColor: highlightColor) => ApiParagraph;
  SetItalic: (isItalic: boolean) => ApiParagraph;
  SetNumbering: (oNumberingLevel: ApiNumberingLevel) => boolean;
  SetParaId: (paraId: number) => boolean;
  SetPosition: (nPosition: hps) => ApiParagraph;
  SetReadingOrder: (readingOrder: ReadingOrder | null | undefined) => ApiParagraph;
  SetSection: (oSection: ApiSection) => boolean;
  SetSmallCaps: (isSmallCaps: boolean) => ApiParagraph;
  SetSpacing: (nSpacing: twips) => ApiParagraph;
  SetStrikeout: (isStrikeout: boolean) => ApiParagraph;
  SetTextPr: (oTextPr: ApiTextPr) => boolean;
  SetUnderline: (isUnderline: boolean) => ApiParagraph;
  SetVertAlign: (sType: ("baseline" | "subscript" | "superscript")) => ApiParagraph | null;
  ToJSON: (bWriteNumberings: boolean, bWriteStyles: boolean) => JSON;
  WrapInMailMergeField: () => boolean;
}

export interface ApiPath {
  ArcTo: (wR: GeometryCoordinate, hR: GeometryCoordinate, stAng: GeometryCoordinate, swAng: GeometryCoordinate) => void;
  Close: () => void;
  CubicBezTo: (x1: GeometryCoordinate, y1: GeometryCoordinate, x2: GeometryCoordinate, y2: GeometryCoordinate, x3: GeometryCoordinate, y3: GeometryCoordinate) => void;
  GetCommand: (nIndex: number) => ApiPathCommand | null;
  GetCommandCount: () => number;
  GetCommands: () => ApiPathCommand[];
  GetFill: () => PathFillType;
  GetHeight: () => number;
  GetStroke: () => boolean;
  GetWidth: () => number;
  LineTo: (x: GeometryCoordinate, y: GeometryCoordinate) => void;
  MoveTo: (x: GeometryCoordinate, y: GeometryCoordinate) => void;
  QuadBezTo: (x1: GeometryCoordinate, y1: GeometryCoordinate, x2: GeometryCoordinate, y2: GeometryCoordinate) => void;
  SetFill: (sFill: PathFillType) => void;
  SetHeight: (nHeight: number) => void;
  SetStroke: (bStroke: boolean) => void;
  SetWidth: (nWidth: number) => void;
}

export interface ApiPathCommand {
  GetHR: () => string | null;
  GetStartAngle: () => string | null;
  GetSweepAngle: () => string | null;
  GetType: () => PathCommandType;
  GetWR: () => string | null;
  GetX: () => string | null;
  GetX0: () => string | null;
  GetX1: () => string | null;
  GetX2: () => string | null;
  GetY: () => string | null;
  GetY0: () => string | null;
  GetY1: () => string | null;
  GetY2: () => string | null;
}

export interface ApiPictureForm {
  GetClassType: () => "pictureForm";
  GetImage: () => Base64Img;
  GetPicturePosition: () => percentage[];
  GetScaleFlag: () => ScaleFlag;
  IsLockAspectRatio: () => boolean;
  IsRespectBorders: () => boolean;
  SetImage: (sImageSrc: string, nWidth: EMU, nHeight: EMU) => boolean;
  SetLockAspectRatio: (isLock: boolean) => boolean;
  SetPicturePosition: (nShiftX: percentage, nShiftY: percentage) => boolean;
  SetRespectBorders: (isRespect: boolean) => boolean;
  SetScaleFlag: (sScaleFlag: ScaleFlag) => boolean;
}

export interface ApiPresetColor {
  GetClassType: () => "presetColor";
  ToJSON: () => JSON;
}

export interface ApiRGBColor {
  GetClassType: () => "rgbColor";
  ToJSON: () => JSON;
}

export interface ApiRange {
  AddBookmark: (sName: string) => boolean;
  AddComment: (sText: string, sAuthor: string, sUserId: string) => ApiComment | null | undefined;
  AddField: (sCode: string) => boolean;
  AddHyperlink: (sLink: string, sScreenTipText: string) => ApiHyperlink | null;
  AddText: (text: string, position: "after" | "before") => boolean;
  Delete: () => boolean;
  ExpandTo: (oRange: ApiRange) => ApiRange | null;
  GetAllParagraphs: () => ApiParagraph[];
  GetClassType: () => ApiRun | null;
  GetEndPage: () => number;
  GetEndPos: () => number;
  GetParagraph: (nPos: number) => ApiParagraph | null;
  GetRange: (Start: number, End: number) => ApiRange;
  GetStartPage: () => number;
  GetStartPos: () => number;
  GetText: (oPr: Record<string, any>, arg2: boolean, arg3: boolean, arg4: string, arg5: string, arg6: string, arg7: string, arg8: string) => string;
  GetTextPr: () => ApiTextPr;
  IntersectWith: (oRange: ApiRange) => ApiRange | null;
  MoveCursorToPos: (nPos: number) => boolean;
  Select: (bUpdate: any) => boolean;
  SetBold: (isBold: boolean) => ApiRange | null;
  SetCaps: (isCaps: boolean) => ApiRange | null;
  SetColor: (r: byte, g: byte, b: byte, isAuto: boolean) => ApiRange | null;
  SetDoubleStrikeout: (isDoubleStrikeout: boolean) => ApiRange | null;
  SetEndPos: (nPos: number) => boolean;
  SetFontFamily: (sFontFamily: string) => ApiRange | null;
  SetFontSize: (FontSize: hps) => ApiRange | null;
  SetHighlight: (sColor: highlightColor) => ApiRange | null;
  SetItalic: (isItalic: boolean) => ApiRange | null;
  SetPosition: (nPosition: hps) => ApiRange | null;
  SetShd: (sType: ShdType, r: byte, g: byte, b: byte) => ApiRange | null;
  SetSmallCaps: (isSmallCaps: boolean) => ApiRange | null;
  SetSpacing: (nSpacing: twips) => ApiRange | null;
  SetStartPos: (nPos: number) => boolean;
  SetStrikeout: (isStrikeout: boolean) => ApiRange | null;
  SetStyle: (oStyle: ApiStyle) => ApiRange | null;
  SetTextPr: (oTextPr: ApiTextPr) => ApiRange | null;
  SetUnderline: (isUnderline: boolean) => ApiRange | null;
  SetVertAlign: (sType: ("baseline" | "subscript" | "superscript")) => ApiRange | null;
  ToJSON: (bWriteNumberings: boolean, bWriteStyles: boolean) => JSON;
}

export interface ApiRun {
  AddColumnBreak: () => boolean;
  AddComment: (sText: string, sAuthor: string, sUserId: string) => ApiComment | null | undefined;
  AddDrawing: (oDrawing: ApiDrawing) => boolean;
  AddHyperlink: (sLink: string, sScreenTipText: string) => ApiHyperlink | null;
  AddLineBreak: () => boolean;
  AddPageBreak: () => boolean;
  AddTabStop: () => boolean;
  AddText: (sText: string) => boolean;
  ClearContent: () => boolean;
  Copy: () => ApiRun;
  Delete: () => boolean;
  GetClassType: () => "run";
  GetFontNames: () => string[];
  GetParentContentControl: () => ApiBlockLvlSdt | ApiInlineLvlSdt | null;
  GetParentParagraph: () => ApiParagraph | null | undefined;
  GetParentTable: () => ApiTable | null;
  GetParentTableCell: () => ApiTableCell | null;
  GetRange: (Start: number, End: number) => ApiRange;
  GetText: (oPr: Record<string, any>, arg2: string, arg3: string) => string;
  GetTextPr: () => ApiTextPr;
  MoveCursorToPos: (nPos: number) => boolean;
  private_GetNextInParent: (fn: any, t: any) => any;
  private_GetPreviousInParent: () => ApiRun | null | undefined;
  RemoveAllElements: () => boolean;
  Select: () => boolean;
  SetBold: (isBold: boolean) => ApiTextPr;
  SetCaps: (isCaps: boolean) => ApiTextPr;
  SetColor: (r: byte, g: byte, b: byte, isAuto: boolean) => ApiTextPr;
  SetDoubleStrikeout: (isDoubleStrikeout: boolean) => ApiTextPr;
  SetFill: (oApiFill: ApiFill) => ApiTextPr;
  SetFontFamily: (sFontFamily: string) => ApiTextPr;
  SetFontSize: (nSize: hps) => ApiTextPr;
  SetHighlight: (sColor: highlightColor) => ApiTextPr;
  SetItalic: (isItalic: boolean) => ApiTextPr;
  SetLanguage: (sLangId: string) => ApiTextPr;
  SetPosition: (nPosition: hps) => ApiTextPr;
  SetShd: (sType: ShdType, r: byte, g: byte, b: byte) => ApiTextPr;
  SetSmallCaps: (isSmallCaps: boolean) => ApiTextPr;
  SetSpacing: (nSpacing: twips) => ApiTextPr;
  SetStrikeout: (isStrikeout: boolean) => ApiTextPr;
  SetStyle: (oStyle: ApiStyle) => ApiTextPr;
  SetTextPr: (oTextPr: ApiTextPr) => ApiTextPr;
  SetUnderline: (isUnderline: boolean) => ApiTextPr;
  SetVertAlign: (sType: ("baseline" | "subscript" | "superscript")) => ApiTextPr;
  ToJSON: (bWriteStyles: boolean) => JSON;
  WrapInMailMergeField: () => boolean;
}

export interface ApiSchemeColor {
  GetClassType: () => "schemeColor";
  ToJSON: () => JSON;
}

export interface ApiSection {
  GetClassType: () => "section";
  GetFooter: (sType: HdrFtrType, isCreate: boolean) => ApiDocumentContent | null | undefined;
  GetFooterDistance: () => twips;
  GetHeader: (sType: HdrFtrType, isCreate: boolean) => ApiDocumentContent | null | undefined;
  GetHeaderDistance: () => twips;
  GetNext: () => ApiSection | null;
  GetPageHeight: () => twips;
  GetPageMarginBottom: () => twips;
  GetPageMarginLeft: () => twips;
  GetPageMarginRight: () => twips;
  GetPageMarginTop: () => twips;
  GetPageWidth: () => twips;
  GetPrevious: () => ApiSection | null;
  GetStartPageNumber: () => number;
  GetType: () => SectionBreakType;
  RemoveFooter: (sType: HdrFtrType) => boolean;
  RemoveHeader: (sType: HdrFtrType) => boolean;
  SetEqualColumns: (nCount: number, nSpace: twips) => boolean;
  SetFooterDistance: (nDistance: twips) => boolean;
  SetHeaderDistance: (nDistance: twips) => boolean;
  SetNotEqualColumns: (aWidths: twips[], aSpaces: twips[]) => boolean;
  SetPageMargins: (nLeft: twips, nTop: twips, nRight: twips, nBottom: twips) => boolean;
  SetPageSize: (nWidth: twips, nHeight: twips, isPortrait: boolean) => boolean;
  SetStartPageNumber: (nStartNumber: number) => boolean;
  SetTitlePage: (isTitlePage: boolean) => boolean;
  SetType: (sType: any) => boolean;
  ToJSON: (bWriteNumberings: boolean, bWriteStyles: boolean) => JSON;
}

export interface ApiShape {
  GetClassType: () => "shape";
  GetDocContent: () => ApiDocumentContent | null | undefined;
  GetGeometry: () => ApiGeometry;
  GetNextShape: () => ApiShape | null;
  GetPrevShape: () => ApiShape | null;
  SetGeometry: (oGeometry: ApiGeometry) => boolean;
  SetPaddings: (nLeft: EMU | null | undefined, nTop: EMU | null | undefined, nRight: EMU | null | undefined, nBottom: EMU | null | undefined) => boolean;
  SetVerticalTextAlign: (VerticalAlign: VerticalTextAlign) => boolean;
}

export interface ApiStroke {
  GetClassType: () => "stroke";
  ToJSON: () => JSON;
}

export interface ApiStyle {
  GetClassType: () => "style";
  GetConditionalTableStyle: (sType: TableStyleOverrideType) => ApiTableStylePr;
  GetName: () => string;
  GetParaPr: () => ApiParaPr;
  GetTableCellPr: () => ApiTableCellPr | null | undefined;
  GetTablePr: () => ApiTablePr | null | undefined;
  GetTableRowPr: () => ApiTableRowPr | null | undefined;
  GetTextPr: () => ApiTextPr;
  GetType: () => StyleType;
  SetBasedOn: (oStyle: ApiStyle) => boolean;
  SetConditionalTableStyle: (oTableStylePr: ApiTableStylePr) => ApiStyle;
  SetName: (sStyleName: string) => boolean;
  SetParaPr: (paraPr: ApiParaPr) => ApiStyle;
  SetTableCellPr: (tableCellPr: ApiTableCellPr) => ApiStyle;
  SetTablePr: (tablePr: ApiTablePr) => ApiStyle;
  SetTableRowPr: (tableRowPr: ApiTableRowPr) => ApiStyle;
  SetTextPr: (textPr: ApiTextPr) => ApiStyle;
  ToJSON: (bWriteNumberings: boolean) => JSON;
}

export interface ApiTable {
  AddCaption: (sAdditional: string, sLabel: CaptionLabel | string, bExludeLabel: boolean, sNumberingFormat: CaptionNumberingFormat, bBefore: boolean, nHeadingLvl: number, sCaptionSep: CaptionSep) => boolean;
  AddColumn: (oCell: ApiTableCell, isBefore: boolean) => boolean;
  AddColumns: (oCell: ApiTableCell, nCount: number, isBefore: boolean) => ApiTable;
  AddComment: (sText: string, sAuthor: string, sUserId: string) => ApiComment | null | undefined;
  AddElement: (oCell: ApiTableCell, nPos: number, oElement: DocumentElement) => boolean;
  AddRow: (oCell: ApiTableCell, isBefore: boolean) => ApiTableRow;
  AddRows: (oCell: ApiTableCell, nCount: number, isBefore: boolean) => ApiTable;
  Clear: () => boolean;
  Copy: () => ApiTable;
  Delete: () => boolean;
  GetCell: (nRow: number, nCell: number) => ApiTableCell | null;
  GetClassType: () => "table";
  GetInternalId: () => string;
  GetParentContentControl: () => ApiBlockLvlSdt | null;
  GetParentTable: () => ApiTable | null;
  GetParentTableCell: () => ApiTableCell | null;
  GetPosInParent: () => number;
  GetRange: (Start: number, End: number) => ApiRange;
  GetRow: (nPos: number) => ApiTableRow | null;
  GetRowsCount: () => number;
  GetTables: () => ApiTable[];
  InsertInContentControl: (nType: number) => ApiTable | ApiBlockLvlSdt;
  MergeCells: (aCells: ApiTableCell[]) => ApiTableCell | null | undefined;
  RemoveColumn: (oCell: ApiTableCell) => boolean;
  RemoveRow: (oCell: ApiTableCell) => boolean;
  ReplaceByElement: (oElement: DocumentElement) => boolean;
  Search: (sText: string, isMatchCase: boolean) => ApiRange[];
  Select: () => boolean;
  SetBackgroundColor: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetHAlign: (sType: string) => boolean;
  SetPaddings: (nLeft: number, nTop: number, nRight: number, nBottom: number) => boolean;
  SetStyle: (oStyle: ApiStyle) => boolean;
  SetTableLook: (isFirstColumn: boolean, isFirstRow: boolean, isLastColumn: boolean, isLastRow: boolean, isHorBand: boolean, isVerBand: boolean) => boolean;
  SetTextPr: (oTextPr: ApiTextPr) => boolean;
  SetVAlign: (sType: string) => boolean;
  SetWrappingStyle: (isFlow: boolean) => boolean;
  Split: (oCell: ApiTableCell, nRow: number, nCol: number) => ApiTable | null;
  ToJSON: (bWriteNumberings: boolean, bWriteStyles: boolean) => JSON;
}

export interface ApiTableCell {
  AddColumns: (nCount: number, isBefore: boolean) => ApiTable | null;
  AddElement: (nPos: number, oElement: DocumentElement) => boolean;
  AddRows: (nCount: number, isBefore: boolean) => ApiTable | null;
  Clear: () => boolean;
  GetClassType: () => "tableCell";
  GetContent: () => ApiDocumentContent;
  GetIndex: () => number;
  GetInternalId: () => string;
  GetNext: () => ApiTableCell | null;
  GetParentRow: () => ApiTableRow | null;
  GetParentTable: () => ApiTable | null;
  GetPrevious: () => ApiTableCell | null;
  GetRowIndex: () => number;
  RemoveColumn: () => boolean;
  RemoveRow: () => boolean;
  Search: (sText: string, isMatchCase: boolean) => ApiRange[];
  SetBackgroundColor: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetCellPr: (oApiTableCellPr: ApiTableCellPr) => boolean;
  SetColumnBackgroundColor: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetTextPr: (oTextPr: ApiTextPr) => boolean;
  Split: (nRow: number, nCol: number) => ApiTable | null;
}

export interface ApiTableCellPr {
  GetClassType: () => "tableCellPr";
  SetCellBorderBottom: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetCellBorderLeft: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetCellBorderRight: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetCellBorderTop: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetCellMarginBottom: (nValue: twips | null | undefined) => boolean;
  SetCellMarginLeft: (nValue: twips | null | undefined) => boolean;
  SetCellMarginRight: (nValue: twips | null | undefined) => boolean;
  SetCellMarginTop: (nValue: twips | null | undefined) => boolean;
  SetNoWrap: (isNoWrap: boolean) => boolean;
  SetShd: (sType: ShdType, r: byte, g: byte, b: byte, isAuto: boolean) => boolean;
  SetTextDirection: (sType: ("lrtb" | "tbrl" | "btlr")) => boolean;
  SetVerticalAlign: (sType: ("top" | "center" | "bottom")) => boolean;
  SetWidth: (sType: TableWidth, nValue: number) => boolean;
  ToJSON: () => JSON;
}

export interface ApiTablePr {
  GetClassType: () => "tablePr";
  GetTableDescription: () => string;
  GetTableTitle: () => string;
  SetCellSpacing: (nValue: twips | null | undefined) => boolean;
  SetJc: (sJcType: ("left" | "right" | "center")) => boolean;
  SetShd: (sType: ShdType, r: byte, g: byte, b: byte, isAuto: boolean) => boolean;
  SetStyleColBandSize: (nCount: number) => boolean;
  SetStyleRowBandSize: (nCount: number) => boolean;
  SetTableBorderAll: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetTableBorderBottom: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetTableBorderInsideH: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetTableBorderInsideV: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetTableBorderLeft: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetTableBorderRight: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetTableBorderTop: (sType: BorderType, nSize: pt_8, nSpace: pt, r: byte, g: byte, b: byte) => boolean;
  SetTableCellMarginBottom: (nValue: twips) => boolean;
  SetTableCellMarginLeft: (nValue: twips) => boolean;
  SetTableCellMarginRight: (nValue: twips) => boolean;
  SetTableCellMarginTop: (nValue: twips) => boolean;
  SetTableDescription: (sDescr: string) => boolean;
  SetTableInd: (nValue: twips) => boolean;
  SetTableLayout: (sType: ("autofit" | "fixed")) => boolean;
  SetTableTitle: (sTitle: string) => boolean;
  SetWidth: (sType: TableWidth, nValue: number) => boolean;
  ToJSON: () => JSON;
}

export interface ApiTableRow {
  AddRows: (nCount: number, isBefore: boolean) => ApiTable | null;
  Clear: () => boolean;
  GetCell: (nPos: number) => ApiTableCell;
  GetCellsCount: () => number;
  GetClassType: () => "tableRow";
  GetIndex: () => number;
  GetInternalId: () => string;
  GetNext: () => ApiTableRow | null;
  GetParentTable: () => ApiTable | null;
  GetPrevious: () => ApiTableRow | null;
  MergeCells: () => ApiTableCell | null;
  Remove: () => boolean;
  Search: (sText: string, isMatchCase: boolean) => ApiRange[];
  SetBackgroundColor: (r: byte, g: byte, b: byte, bNone: boolean) => boolean;
  SetTextPr: (oTextPr: ApiTextPr) => boolean;
}

export interface ApiTableRowPr {
  GetClassType: () => "tableRowPr";
  SetHeight: (sHRule: ("auto" | "atLeast"), nValue: twips) => boolean;
  SetTableHeader: (isHeader: boolean) => boolean;
  ToJSON: () => JSON;
}

export interface ApiTableStylePr {
  GetClassType: () => "tableStylePr";
  GetParaPr: () => ApiParaPr;
  GetTableCellPr: () => ApiTableCellPr;
  GetTablePr: () => ApiTablePr;
  GetTableRowPr: () => ApiTableRowPr;
  GetTextPr: () => ApiTextPr;
  GetType: () => TableStyleOverrideType;
  SetParaPr: (oParaPr: ApiParaPr) => ApiTableStylePr;
  SetTableCellPr: (oTableCellPr: ApiTableCellPr) => ApiTableStylePr;
  SetTablePr: (oTablePr: ApiTablePr) => ApiTableStylePr;
  SetTableRowPr: (oTableRowPr: ApiTableRowPr) => ApiTableStylePr;
  SetTextPr: (oTextPr: ApiTextPr) => ApiTableStylePr;
  ToJSON: () => JSON;
}

export interface ApiTextForm {
  GetCharactersLimit: () => number;
  GetClassType: () => "textForm";
  IsAutoFit: () => boolean;
  IsComb: () => boolean;
  IsMultiline: () => boolean;
  SetAutoFit: (bAutoFit: boolean) => boolean;
  SetCellWidth: (nCellWidth: mm) => boolean;
  SetCharactersLimit: (nChars: number) => boolean;
  SetComb: (bComb: boolean) => boolean;
  SetMultiline: (bMultiline: boolean) => boolean;
  SetText: (sText: string) => boolean;
}

export interface ApiTextPr {
  GetBold: () => boolean | null | undefined;
  GetCaps: () => boolean | null | undefined;
  GetClassType: () => "textPr";
  GetColor: () => ApiRGBColor | null | undefined;
  GetDoubleStrikeout: () => boolean | null | undefined;
  GetFill: () => ApiFill;
  GetFontFamily: (fontSlot: any) => string | null | undefined;
  GetFontSize: () => hps | null | undefined;
  GetHighlight: () => string | null | undefined;
  GetItalic: () => boolean | null | undefined;
  GetLanguage: () => string | null | undefined;
  GetOutLine: () => ApiStroke;
  GetPosition: () => hps | null | undefined;
  GetShd: () => ApiRGBColor | null | undefined;
  GetSmallCaps: () => boolean | null | undefined;
  GetSpacing: () => twips | null | undefined;
  GetStrikeout: () => boolean | null | undefined;
  GetStyle: () => ApiStyle | null | undefined;
  GetTextFill: () => ApiFill;
  GetUnderline: () => boolean | null | undefined;
  GetVertAlign: () => string | null | undefined;
  SetBold: (isBold: boolean) => ApiTextPr;
  SetCaps: (isCaps: boolean) => ApiTextPr;
  SetColor: (r: byte, g: byte, b: byte, isAuto: boolean) => ApiTextPr;
  SetDoubleStrikeout: (isDoubleStrikeout: boolean) => ApiTextPr;
  SetFill: (oApiFill: ApiFill) => ApiTextPr;
  SetFontFamily: (sFontFamily: string) => ApiTextPr;
  SetFontSize: (nSize: hps) => ApiTextPr;
  SetHighlight: (sColor: highlightColor) => ApiTextPr;
  SetItalic: (isItalic: boolean) => ApiTextPr;
  SetLanguage: (sLangId: string) => ApiTextPr;
  SetOutLine: (oStroke: ApiStroke) => ApiTextPr;
  SetPosition: (nPosition: hps) => ApiTextPr;
  SetShd: (sType: ShdType, r: byte, g: byte, b: byte) => ApiTextPr;
  SetSmallCaps: (isSmallCaps: boolean) => ApiTextPr;
  SetSpacing: (nSpacing: twips) => ApiTextPr;
  SetStrikeout: (isStrikeout: boolean) => ApiTextPr;
  SetStyle: (oStyle: ApiStyle) => ApiTextPr;
  SetTextFill: (oApiFill: ApiFill) => ApiTextPr;
  SetUnderline: (isUnderline: boolean) => ApiTextPr;
  SetVertAlign: (sType: ("baseline" | "subscript" | "superscript")) => ApiTextPr;
  ToJSON: (bWriteStyles: boolean) => JSON;
}

export interface ApiUniColor {
  GetClassType: () => "uniColor";
  GetRGB: () => number;
  ToJSON: () => JSON;
}

export interface ApiUnsupported {
  GetClassType: () => "unsupported";
}

export interface ApiWatermarkSettings {
  GetClassType: () => "watermarkSettings";
  GetDirection: () => WatermarkDirection | null | undefined;
  GetImageHeight: () => EMU | null;
  GetImageURL: () => string | null;
  GetImageWidth: () => EMU | null;
  GetOpacity: () => number;
  GetText: () => string | null;
  GetTextPr: () => ApiTextPr;
  GetType: () => WatermarkType;
  SetDirection: (sDirection: WatermarkDirection) => boolean;
  SetImageSize: (nWidth: EMU, nHeight: EMU) => boolean;
  SetImageURL: (sURL: string) => boolean;
  SetOpacity: (nOpacity: number) => boolean;
  SetText: (sText: string) => boolean;
  SetTextPr: (oTextPr: ApiTextPr) => boolean;
  SetType: (sType: WatermarkType) => boolean;
}

export interface AddinFieldData {
  Content: string;
  FieldId: string;
  Value: string;
}

export type ApiForm = ApiTextForm | ApiComboBoxForm | ApiCheckBoxForm | ApiPictureForm | ApiDateForm | ApiComplexForm;

export type AxisPos = ("top" | "bottom" | "right" | "left");

export type Base64Img = string;

export type BlipFillType = "tile" | "stretch";

export type BorderType = ("none" | "single");

export interface Button {
  isViewer?: boolean;
  primary?: boolean;
  text: string;
  textLocale?: localeTranslate;
}

export type CaptionLabel = ("Table" | "Equation" | "Figure");

export type CaptionNumberingFormat = ("ALPHABETIC" | "alphabetic" | "Roman" | "roman" | "Arabic");

export type CaptionSep = ("hyphen" | "period" | "colon" | "longDash" | "dash");

export type ChartType = ("bar" | "barStacked" | "barStackedPercent" | "bar3D" | "barStacked3D" | "barStackedPercent3D" | "barStackedPercent3DPerspective" |"horizontalBar" | "horizontalBarStacked" | "horizontalBarStackedPercent" | "horizontalBar3D" | "horizontalBarStacked3D" | "horizontalBarStackedPercent3D" |"lineNormal" | "lineStacked" | "lineStackedPercent" | "lineNormalMarker" | "lineStackedMarker" | "lineStackedPerMarker" | "line3D" |"pie" | "pie3D" | "doughnut" |"scatter" | "scatterLine" | "scatterLineMarker" | "scatterSmooth" | "scatterSmoothMarker" |"stock" |"area" | "areaStacked" | "areaStackedPercent" |"comboCustom" | "comboBarLine" | "comboBarLineSecondary" |"radar" | "radarMarker" | "radarFilled" |"unknown");

export interface Color {
  A: number;
  B: number;
  G: number;
  R: number;
}

export interface CommentData {
  QuoteText: string;
  Replies: CommentData[];
  Solved: boolean;
  Text: string;
  Time: string;
  UserName: string;
}

export interface CommentReport {
  username?: UserComments;
}

export interface CommentReportRecord {
  CommentMessage: string;
  Date: number;
  DateUTC: number;
  IsAnswer: boolean;
  QuoteText?: string;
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

export interface ContentControl {
  Id: string;
  InternalId: string;
  Lock: ContentControlLock;
  Tag: string;
}

export interface ContentControlCheckBoxPr {
  checked?: boolean;
  checkedSymbol?: string;
  uncheckedSymbol?: string;
}

export interface ContentControlCheckBoxProperties {
  Checked: boolean;
  CheckedSymbol: number;
  UncheckedSymbol: number;
}

export interface ContentControlDatePickerProperties {
  Date: Record<string, any>;
  DateFormat: string;
}

export interface ContentControlDatePr {
  format: string;
  lang: string;
}

export interface ContentControlListElement {
  Display: string;
  Value: string;
}

export interface ContentControlListItem {
  display: string;
  value: string;
}

export type ContentControlLock = (0 | 1 | 2 | 3);

export interface ContentControlParentPr {
  Count: number;
  Parent: Record<string, any>;
  Pos: number;
}

export interface ContentControlProperties {
  Alias: string;
  Appearance: number;
  Border: {
    Color: Color;
  };
  Color: Color;
  Id: string;
  InternalId: string;
  Lock: ContentControlLock;
  PlaceHolderText: string;
  Shd: {
    Color: Color;
  };
  Tag: string;
}

export interface ContentControlPropertiesAndContent {
  ContentControlProperties?: ContentControlProperties;
  Script: string;
  Url: string;
}

export type ContentControlType = (1 | 2 | 3 | 4);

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

export interface CustomXmlNodeAttribute {
  name: string;
  value: string;
}

export type DocumentEditingRestrictions = ('none' | 'comments' | 'forms' | 'readOnly');

export type DocumentElement = (ApiParagraph | ApiTable | ApiBlockLvlSdt);

export type Drawing = (ApiShape | ApiImage | ApiGroup | ApiOleObject | ApiChart );

export type DrawingForGroup = (ApiShape | ApiGroup | ApiImage | ApiChart);

export type DrawingLockType = ("noGrp" | "noUngrp" | "noSelect" | "noRot" | "noChangeAspect" | "noMove" | "noResize" | "noEditPoints" | "noAdjustHandles"| "noChangeArrowheads" | "noChangeShapeType" | "noDrilldown" | "noTextEdit" | "noCrop" | "txBox");

export type EMU = number;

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

export interface FormData {
  key: string;
  tag: string;
  type: FormSpecificType;
  value: string | boolean;
}

export type FormSpecificType = ("text" | "checkBox" | "picture" | "comboBox" | "dropDownList" | "dateTime" | "radio");

export type FormType = "textForm" | "comboBoxForm" | "dropDownForm" | "checkBoxForm" | "radioButtonForm" | "pictureForm" | "complexForm" | "dateForm";

export type GeometryCoordinate = string | number;

export type GeometryFormulaType = ("any\/" | "+-" | "+\/" | "?:" | "abs" | "at2" | "cat2" | "cos" | "max" | "min" | "mod" | "pin" | "sat2" | "sin" | "sqrt" | "tan" | "val");

export type HdrFtrType = ("default" | "title" | "even");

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

export type NumFormat = ("General" | "0" | "0.00" | "#,##0" | "#,##0.00" | "0%" | "0.00%" |"0.00E+00" | "# ?/?" | "# ??/??" | "m/d/yyyy" | "d-mmm-yy" | "d-mmm" | "mmm-yy" | "h:mm AM/PM" |"h:mm:ss AM/PM" | "h:mm" | "h:mm:ss" | "m/d/yyyy h:mm" | "#,##0_\);(#,##0)" | "#,##0_\);\[Red\]\(#,##0)" |"#,##0.00_\);\(#,##0.00\)" | "#,##0.00_\);\[Red\]\(#,##0.00\)" | "mm:ss" | "[h]:mm:ss" | "mm:ss.0" | "##0.0E+0" | "@");

export interface OLEObjectData {
  ApplicationId: string;
  Data: string;
  Height: number;
  HeightPix: number | null | undefined;
  ImageData: string;
  InternalId: string;
  ParaDrawingId: string;
  Width: number;
  WidthPix: number | null | undefined;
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

export type ParagraphContent = (ApiUnsupported | ApiRun | ApiInlineLvlSdt | ApiHyperlink | ApiFormBase);

export type PathCommandType = ("moveTo" | "lineTo" | "bezier3" | "bezier4" | "arcTo" | "close");

export type PathFillType = ("none" | "norm" | "lighten" | "lightenLess" | "darken" | "darkenLess");

export type PatternType = "cross" | "dashDnDiag" | "dashHorz" | "dashUpDiag" | "dashVert" | "diagBrick" | "diagCross" | "divot"| "dkDnDiag" | "dkHorz" | "dkUpDiag" | "dkVert" | "dnDiag" | "dotDmnd" | "dotGrid" | "horz" | "horzBrick" |"lgCheck" | "lgConfetti" | "lgGrid" | "ltDnDiag" | "ltHorz" | "ltUpDiag" | "ltVert" | "narHorz" | "narVert"| "openDmnd" | "pct10" | "pct20" | "pct25" | "pct30" | "pct40" | "pct5" | "pct50" | "pct60" | "pct70" |"pct75" | "pct80" | "pct90" | "plaid" | "shingle" | "smCheck" | "smConfetti" | "smGrid" | "solidDmnd" |"sphere" | "trellis" | "upDiag" | "vert" | "wave" | "wdDnDiag" | "wdUpDiag" | "weave" | "zigZag";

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

export type PositiveFixedAngle = number;

export type PositivePercentage = number;

export type PresetColor = ("aliceBlue" | "antiqueWhite" | "aqua" | "aquamarine" | "azure" | "beige" | "bisque" | "black" |"blanchedAlmond" | "blue" | "blueViolet" | "brown" | "burlyWood" | "cadetBlue" | "chartreuse" | "chocolate"| "coral" | "cornflowerBlue" | "cornsilk" | "crimson" | "cyan" | "darkBlue" | "darkCyan" | "darkGoldenrod" |"darkGray" | "darkGreen" | "darkGrey" | "darkKhaki" | "darkMagenta" | "darkOliveGreen" | "darkOrange" |"darkOrchid" | "darkRed" | "darkSalmon" | "darkSeaGreen" | "darkSlateBlue" | "darkSlateGray" |"darkSlateGrey" | "darkTurquoise" | "darkViolet" | "deepPink" | "deepSkyBlue" | "dimGray" | "dimGrey" |"dkBlue" | "dkCyan" | "dkGoldenrod" | "dkGray" | "dkGreen" | "dkGrey" | "dkKhaki" | "dkMagenta" |"dkOliveGreen" | "dkOrange" | "dkOrchid" | "dkRed" | "dkSalmon" | "dkSeaGreen" | "dkSlateBlue" |"dkSlateGray" | "dkSlateGrey" | "dkTurquoise" | "dkViolet" | "dodgerBlue" | "firebrick" | "floralWhite" |"forestGreen" | "fuchsia" | "gainsboro" | "ghostWhite" | "gold" | "goldenrod" | "gray" | "green" |"greenYellow" | "grey" | "honeydew" | "hotPink" | "indianRed" | "indigo" | "ivory" | "khaki" | "lavender" | "lavenderBlush" | "lawnGreen" | "lemonChiffon" | "lightBlue" | "lightCoral" | "lightCyan" | "lightGoldenrodYellow" | "lightGray" | "lightGreen" | "lightGrey" | "lightPink" | "lightSalmon" | "lightSeaGreen" | "lightSkyBlue" | "lightSlateGray" | "lightSlateGrey" | "lightSteelBlue" | "lightYellow" | "lime" | "limeGreen" | "linen" | "ltBlue" | "ltCoral" | "ltCyan" | "ltGoldenrodYellow" | "ltGray" | "ltGreen" | "ltGrey" | "ltPink" | "ltSalmon" | "ltSeaGreen" | "ltSkyBlue" | "ltSlateGray" | "ltSlateGrey" | "ltSteelBlue" | "ltYellow" | "magenta" | "maroon" | "medAquamarine" | "medBlue" | "mediumAquamarine" | "mediumBlue" | "mediumOrchid" | "mediumPurple" | "mediumSeaGreen" | "mediumSlateBlue" | "mediumSpringGreen" | "mediumTurquoise" | "mediumVioletRed" | "medOrchid" | "medPurple" | "medSeaGreen" | "medSlateBlue" | "medSpringGreen" | "medTurquoise" | "medVioletRed" | "midnightBlue" | "mintCream" | "mistyRose" | "moccasin" | "navajoWhite" | "navy" | "oldLace" | "olive" | "oliveDrab" | "orange" | "orangeRed" | "orchid" | "paleGoldenrod" | "paleGreen" | "paleTurquoise" | "paleVioletRed" | "papayaWhip" | "peachPuff" | "peru" | "pink" | "plum" | "powderBlue" | "purple" | "red" | "rosyBrown" | "royalBlue" | "saddleBrown" | "salmon" | "sandyBrown" | "seaGreen" | "seaShell" | "sienna" | "silver" | "skyBlue" | "slateBlue" | "slateGray" | "slateGrey" | "snow" | "springGreen" | "steelBlue" | "tan" | "teal" | "thistle" | "tomato" | "turquoise" | "violet" | "wheat" | "white" | "whiteSmoke" | "yellow" | "yellowGreen");

export type ReadingOrder = ("ltr" | "rtl");

export type RelFromH = ("character" | "column" | "leftMargin" | "rightMargin" | "margin" | "page");

export type RelFromV = ("bottomMargin" | "topMargin" | "margin" | "page" | "line" | "paragraph");

export type ReplaceImageMode = ("fill" | "fit" | "original" | "stretch");

export interface ReviewReport {
  username?: UserReviewChanges;
}

export interface ReviewReportRecord {
  Date: number;
  ReviewedElement: ApiParagraph | ApiTable;
  Type: ReviewReportRecordType;
  Value?: string;
}

export type ReviewReportRecordType = ("TextAdd" | "TextRem" | "ParaAdd" | "ParaRem" | "TextPr" | "ParaPr" | "Unknown");

export type ScaleFlag = "always" | "never" | "tooBig" | "tooSmall";

export type SchemeColorId = ("accent1" | "accent2" | "accent3" | "accent4" | "accent5" | "accent6" | "bg1" | "bg2" | "dk1" | "dk2"| "lt1" | "lt2" | "tx1" | "tx2");

export type SdtLock = "unlocked" | "contentLocked" | "sdtContentLocked" | "sdtLocked";

export type SectionBreakType = ("nextPage" | "oddPage" | "evenPage" | "continuous" | "nextColumn");

export type SelectionType = ("none" | "text" | "drawing" | "slide");

export type ShapeType = ("accentBorderCallout1" | "accentBorderCallout2" | "accentBorderCallout3" | "accentCallout1" |"accentCallout2" | "accentCallout3" | "actionButtonBackPrevious" | "actionButtonBeginning" |"actionButtonBlank" | "actionButtonDocument" | "actionButtonEnd" | "actionButtonForwardNext" |"actionButtonHelp" | "actionButtonHome" | "actionButtonInformation" | "actionButtonMovie" |"actionButtonReturn" | "actionButtonSound" | "arc" | "bentArrow" | "bentConnector2" | "bentConnector3" |"bentConnector4" | "bentConnector5" | "bentUpArrow" | "bevel" | "blockArc" | "borderCallout1" |"borderCallout2" | "borderCallout3" | "bracePair" | "bracketPair" | "callout1" | "callout2" | "callout3" |"can" | "chartPlus" | "chartStar" | "chartX" | "chevron" | "chord" | "circularArrow" | "cloud" |"cloudCallout" | "corner" | "cornerTabs" | "cube" | "curvedConnector2" | "curvedConnector3" |"curvedConnector4" | "curvedConnector5" | "curvedDownArrow" | "curvedLeftArrow" | "curvedRightArrow" |"curvedUpArrow" | "decagon" | "diagStripe" | "diamond" | "dodecagon" | "donut" | "doubleWave" | "downArrow" | "downArrowCallout" | "ellipse" | "ellipseRibbon" | "ellipseRibbon2" | "flowChartAlternateProcess" | "flowChartCollate" | "flowChartConnector" | "flowChartDecision" | "flowChartDelay" | "flowChartDisplay" | "flowChartDocument" | "flowChartExtract" | "flowChartInputOutput" | "flowChartInternalStorage" | "flowChartMagneticDisk" | "flowChartMagneticDrum" | "flowChartMagneticTape" | "flowChartManualInput" | "flowChartManualOperation" | "flowChartMerge" | "flowChartMultidocument" | "flowChartOfflineStorage" | "flowChartOffpageConnector" | "flowChartOnlineStorage" | "flowChartOr" | "flowChartPredefinedProcess" | "flowChartPreparation" | "flowChartProcess" | "flowChartPunchedCard" | "flowChartPunchedTape" | "flowChartSort" | "flowChartSummingJunction" | "flowChartTerminator" | "foldedCorner" | "frame" | "funnel" | "gear6" | "gear9" | "halfFrame" | "heart" | "heptagon" | "hexagon" | "homePlate" | "horizontalScroll" | "irregularSeal1" | "irregularSeal2" | "leftArrow" | "leftArrowCallout" | "leftBrace" | "leftBracket" | "leftCircularArrow" | "leftRightArrow" | "leftRightArrowCallout" | "leftRightCircularArrow" | "leftRightRibbon" | "leftRightUpArrow" | "leftUpArrow" | "lightningBolt" | "line" | "lineInv" | "mathDivide" | "mathEqual" | "mathMinus" | "mathMultiply" | "mathNotEqual" | "mathPlus" | "moon" | "nonIsoscelesTrapezoid" | "noSmoking" | "notchedRightArrow" | "octagon" | "parallelogram" | "pentagon" | "pie" | "pieWedge" | "plaque" | "plaqueTabs" | "plus" | "quadArrow" | "quadArrowCallout" | "rect" | "ribbon" | "ribbon2" | "rightArrow" | "rightArrowCallout" | "rightBrace" | "rightBracket" | "round1Rect" | "round2DiagRect" | "round2SameRect" | "roundRect" | "rtTriangle" | "smileyFace" | "snip1Rect" | "snip2DiagRect" | "snip2SameRect" | "snipRoundRect" | "squareTabs" | "star10" | "star12" | "star16" | "star24" | "star32" | "star4" | "star5" | "star6" | "star7" | "star8" | "straightConnector1" | "stripedRightArrow" | "sun" | "swooshArrow" | "teardrop" | "trapezoid" | "triangle" | "upArrowCallout" | "upDownArrow" | "upDownArrow" | "upDownArrowCallout" | "uturnArrow" | "verticalScroll" | "wave" | "wedgeEllipseCallout" | "wedgeRectCallout" | "wedgeRoundRectCallout");

export type ShdType = ("nil" | "clear");

export type StyleType = ("paragraph" | "table" | "run" | "numbering");

export type TabJc = ("clear" | "left" | "right" | "center");

export type TableStyleOverrideType = ("topLeftCell" | "topRightCell" | "bottomLeftCell" | "bottomRightCell" | "firstRow" | "lastRow" |"firstColumn" | "lastColumn" | "bandedColumn" | "bandedColumnEven" | "bandedRow" | "bandedRowEven" |"wholeTable");

export type TableWidth = ("auto" | "twips" | "nul" | "percent");

export interface TextAnnotation {
  name?: string;
  paragraphId: string;
  rangeId: string;
}

export interface TextAnnotationRange {
  id: string;
  length: number;
  name?: string;
  start: number;
}

export type TextPartType = ("entirely" | "beforeCursor" | "afterCursor");

export type TextTransform = ("textArchDown" | "textArchDownPour" | "textArchUp" | "textArchUpPour" | "textButton" | "textButtonPour" | "textCanDown"| "textCanUp" | "textCascadeDown" | "textCascadeUp" | "textChevron" | "textChevronInverted" | "textCircle" | "textCirclePour"| "textCurveDown" | "textCurveUp" | "textDeflate" | "textDeflateBottom" | "textDeflateInflate" | "textDeflateInflateDeflate" | "textDeflateTop"| "textDoubleWave1" | "textFadeDown" | "textFadeLeft" | "textFadeRight" | "textFadeUp" | "textInflate" | "textInflateBottom" | "textInflateTop"| "textPlain" | "textRingInside" | "textRingOutside" | "textSlantDown" | "textSlantUp" | "textStop" | "textTriangle" | "textTriangleInverted"| "textWave1" | "textWave2" | "textWave4" | "textNoShape");

export type TickLabelPosition = ("none" | "nextTo" | "low" | "high");

export type TickMark = ("cross" | "in" | "none" | "out");

export interface TocBuildFromPr {
  OutlineLvls?: number;
  StylesLvls: TocStyleLvl[];
}

export type TocLeader = ("dot" | "dash" | "underline" | "none");

export interface TocPr {
  arg: TocBuildFromPr;
  FormatAsLinks?: boolean;
  LeaderType?: TocLeader;
  RightAlgn?: boolean;
  ShowPageNums?: boolean;
  TocStyle?: TocStyle;
}

export type TocStyle = ("simple" | "online" | "standard" | "modern" | "classic");

export interface TocStyleLvl {
  Lvl: number;
  Name: string;
}

export interface TofPr {
  BuildFrom?: CaptionLabel | string;
  FormatAsLinks?: boolean;
  LabelNumber?: boolean;
  LeaderType?: TocLeader;
  RightAlgn?: boolean;
  ShowPageNums?: boolean;
  TofStyle?: TofStyle;
}

export type TofStyle = ("simple" | "online" | "classic" | "distinctive" | "centered" | "formal");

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

export interface UserComments {
  comments: CommentReportRecord[];
}

export interface UserReviewChanges {
  reviews: ReviewReportRecord[];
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

export type VerticalTextAlign = ("top" | "center" | "bottom");

export type WatermarkDirection = ("horizontal" | "clockwise45" | "counterclockwise45" | "clockwise90" | "counterclockwise90");

export type WatermarkType = ("none" | "text" | "image");

export interface XmlMapping {
  prefixMapping: string;
  storeItemID: string;
  xpath: string;
}

export type bookmarkRefTo = "text" | "pageNum" | "paraNum" | "noCtxParaNum" | "fullCtxParaNum" | "aboveBelow";

export type byte = number;

export type captionRefTo = "entireCaption" | "labelNumber" | "captionText" | "pageNum" | "aboveBelow";

export interface comment {
  Data: CommentData;
  Id: string;
}

export type editorType = ("word" | "cell" | "slide" | "pdf");

export type endnoteRefTo = "endnoteNum" | "pageNum" | "aboveBelow" | "formEndnoteNum";

export interface fillForms {
  tags: {
    checkBox: string;
    comboBox: string;
    picture: string;
    text: string;
  };
}

export type footnoteRefTo = "footnoteNum" | "pageNum" | "aboveBelow" | "formFootnoteNum";

export type headingRefTo = "text" | "pageNum" | "headingNum" | "noCtxHeadingNum" | "fullCtxHeadingNum" | "aboveBelow";

export type highlightColor = "black" | "blue" | "cyan" | "green" | "magenta" | "red" | "yellow" | "white" | "darkBlue" |"darkCyan" | "darkGreen" | "darkMagenta" | "darkRed" | "darkYellow" | "darkGray" | "lightGray" | "none";

export type hps = number;

export type initDataType = ("text" | "html" | "ole" | "desktop" | "destop-external" | "none" | "sign");

export type line240 = number;

export type localeTranslate = Record<string, string>;

export type mm = number;

export type numberedRefTo = "pageNum" | "paraNum" | "noCtxParaNum" | "fullCtxParaNum" | "text" | "aboveBelow";

export type percentage = number;

export type pt = number;

export type pt_8 = number;

export type twips = number;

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
  AcceptReviewChanges: (isAll: boolean) => void;
  AddAddinField: (data: AddinFieldData) => void;
  AddComment: (oCommentData: CommentData) => string | null;
  AddContentControl: (type: ContentControlType, commonPr: ContentControlProperties) => ContentControl;
  AddContentControlCheckBox: (checkBoxPr: ContentControlCheckBoxProperties, commonPr: ContentControlProperties) => void;
  AddContentControlDatePicker: (datePickerPr: ContentControlDatePickerProperties, commonPr: ContentControlProperties) => void;
  AddContentControlList: (type: ContentControlType, List: ContentControlListElement[], commonPr: ContentControlProperties) => void;
  AddContentControlPicture: (commonPr: ContentControlProperties) => void;
  AnnotateParagraph: (data: Record<string, any>, arg2: string, arg3: string, arg4: string, arg5: string, arg6: TextAnnotationRange[]) => void;
  CanRedo: () => boolean;
  CanUndo: () => boolean;
  ChangeComment: (sId: string, oCommentData: CommentData) => void;
  ChangeOleObject: (ObjectData: OLEObjectData) => void;
  ChangeOleObjects: (arrObjectData: OLEObjectData[]) => void;
  GetAllAddinFields: () => AddinFieldData[];
  GetAllComments: () => comment[];
  GetAllContentControls: () => ContentControl[];
  GetAllOleObjects: (sPluginId: string | null | undefined) => OLEObjectData[];
  GetCurrentBookmark: () => string | null;
  GetCurrentContentControl: () => string;
  GetCurrentContentControlPr: (contentFormat: string) => ContentControlProperties;
  GetCurrentSentence: (type: TextPartType) => string;
  GetCurrentWord: (type: TextPartType) => string;
  GetFields: () => string[];
  GetFileHTML: () => string;
  InsertAndReplaceContentControls: (arrDocuments: ContentControlPropertiesAndContent[]) => ContentControlProperties[];
  InsertOleObject: (NewObject: OLEObjectData, bSelect: boolean | null | undefined) => void;
  InsertStreamedContent: () => undefined;
  MoveCursorToContentControl: (id: string, isBegin: boolean) => void;
  MoveCursorToEnd: (isMoveToMainContent: boolean) => void;
  MoveCursorToStart: (isMoveToMainContent: boolean) => void;
  MoveToComment: (sId: string) => void;
  MoveToNextReviewChange: (isForward: boolean) => void;
  OpenFile: (binaryFile: Uint8Array, fields: string[]) => void;
  Redo: () => void;
  RejectReviewChanges: (isAll: boolean) => void;
  RemoveAnnotationRange: (annotation: TextAnnotation, arg2: boolean) => void;
  RemoveComments: (arrIds: string[]) => void;
  RemoveContentControl: (InternalId: string) => ContentControlParentPr;
  RemoveContentControls: (arrDocuments: ContentControl[]) => void;
  RemoveFieldWrapper: (fieldId: string) => void;
  RemoveOleObject: (sInternalId: string) => void;
  RemoveOleObjects: (arrObjects: OLEObjectData[]) => void;
  RemoveSelectedContent: () => void;
  ReplaceCurrentSentence: (replaceString: string, type: TextPartType) => void;
  ReplaceCurrentWord: (replaceString: string, type: TextPartType) => void;
  SearchAndReplace: (oProperties: Record<string, any>, arg2: string, arg3: string, arg4: boolean) => void;
  SearchNext: (oProperties: Record<string, any>, arg2: string, arg3: boolean, isForward: boolean) => boolean;
  SelectAnnotationRange: (annotation: TextAnnotation) => void;
  SelectContentControl: (id: string) => void;
  SelectOleObject: (id: string) => void;
  SetDisplayModeInReview: (sMode: string) => void;
  SetEditingRestrictions: (restrictions: DocumentEditingRestrictions) => void;
  Undo: () => void;
  UpdateAddinFields: (arrData: AddinFieldData[]) => void;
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
  onAddComment?: (comment: comment) => void;
  onBlurAnnotation?: (annotation: TextAnnotation) => void;
  onBlurContentControl?: (control: ContentControl) => void;
  onChangeCommentData?: (comment: comment) => void;
  onChangeContentControl?: (control: ContentControl) => void;
  onChangeCurrentPage?: (index: number) => void;
  onClickAnnotation?: (annotation: TextAnnotation) => void;
  onCommandCallback?: () => void;
  onContextMenuClick?: (id: string) => void;
  onContextMenuShow?: (options: ContextMenuOptions) => void;
  onExternalPluginMessage?: (data: Record<string, any>) => void;
  onFocusAnnotation?: (annotation: TextAnnotation) => void;
  onFocusContentControl?: (control: ContentControl) => void;
  onHideContentControlTrack?: (ids: string[]) => void;
  onInputHelperClear?: () => void;
  onInputHelperInput?: (data: Record<string, any>) => void;
  onInsertOleObjects?: (data: Record<string, any>[]) => void;
  onMethodReturn?: (returnValue: any) => void;
  onParagraphText?: (data: Record<string, any>) => void;
  onRemoveComment?: (comment: comment) => void;
  onShowContentControlTrack?: (ids: string[]) => void;
  onSubmitForm?: () => void;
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
  executeMethod(name: "AcceptReviewChanges", params: Parameters<EditorPluginMethods["AcceptReviewChanges"]>, callback?: (result: ReturnType<EditorPluginMethods["AcceptReviewChanges"]>) => void): boolean;
  executeMethod(name: "AddAddinField", params: Parameters<EditorPluginMethods["AddAddinField"]>, callback?: (result: ReturnType<EditorPluginMethods["AddAddinField"]>) => void): boolean;
  executeMethod(name: "AddComment", params: Parameters<EditorPluginMethods["AddComment"]>, callback?: (result: ReturnType<EditorPluginMethods["AddComment"]>) => void): boolean;
  executeMethod(name: "AddContentControl", params: Parameters<EditorPluginMethods["AddContentControl"]>, callback?: (result: ReturnType<EditorPluginMethods["AddContentControl"]>) => void): boolean;
  executeMethod(name: "AddContentControlCheckBox", params: Parameters<EditorPluginMethods["AddContentControlCheckBox"]>, callback?: (result: ReturnType<EditorPluginMethods["AddContentControlCheckBox"]>) => void): boolean;
  executeMethod(name: "AddContentControlDatePicker", params: Parameters<EditorPluginMethods["AddContentControlDatePicker"]>, callback?: (result: ReturnType<EditorPluginMethods["AddContentControlDatePicker"]>) => void): boolean;
  executeMethod(name: "AddContentControlList", params: Parameters<EditorPluginMethods["AddContentControlList"]>, callback?: (result: ReturnType<EditorPluginMethods["AddContentControlList"]>) => void): boolean;
  executeMethod(name: "AddContentControlPicture", params: Parameters<EditorPluginMethods["AddContentControlPicture"]>, callback?: (result: ReturnType<EditorPluginMethods["AddContentControlPicture"]>) => void): boolean;
  executeMethod(name: "AnnotateParagraph", params: Parameters<EditorPluginMethods["AnnotateParagraph"]>, callback?: (result: ReturnType<EditorPluginMethods["AnnotateParagraph"]>) => void): boolean;
  executeMethod(name: "CanRedo", params: Parameters<EditorPluginMethods["CanRedo"]>, callback?: (result: ReturnType<EditorPluginMethods["CanRedo"]>) => void): boolean;
  executeMethod(name: "CanUndo", params: Parameters<EditorPluginMethods["CanUndo"]>, callback?: (result: ReturnType<EditorPluginMethods["CanUndo"]>) => void): boolean;
  executeMethod(name: "ChangeComment", params: Parameters<EditorPluginMethods["ChangeComment"]>, callback?: (result: ReturnType<EditorPluginMethods["ChangeComment"]>) => void): boolean;
  executeMethod(name: "ChangeOleObject", params: Parameters<EditorPluginMethods["ChangeOleObject"]>, callback?: (result: ReturnType<EditorPluginMethods["ChangeOleObject"]>) => void): boolean;
  executeMethod(name: "ChangeOleObjects", params: Parameters<EditorPluginMethods["ChangeOleObjects"]>, callback?: (result: ReturnType<EditorPluginMethods["ChangeOleObjects"]>) => void): boolean;
  executeMethod(name: "GetAllAddinFields", params: Parameters<EditorPluginMethods["GetAllAddinFields"]>, callback?: (result: ReturnType<EditorPluginMethods["GetAllAddinFields"]>) => void): boolean;
  executeMethod(name: "GetAllComments", params: Parameters<EditorPluginMethods["GetAllComments"]>, callback?: (result: ReturnType<EditorPluginMethods["GetAllComments"]>) => void): boolean;
  executeMethod(name: "GetAllContentControls", params: Parameters<EditorPluginMethods["GetAllContentControls"]>, callback?: (result: ReturnType<EditorPluginMethods["GetAllContentControls"]>) => void): boolean;
  executeMethod(name: "GetAllOleObjects", params: Parameters<EditorPluginMethods["GetAllOleObjects"]>, callback?: (result: ReturnType<EditorPluginMethods["GetAllOleObjects"]>) => void): boolean;
  executeMethod(name: "GetCurrentBookmark", params: Parameters<EditorPluginMethods["GetCurrentBookmark"]>, callback?: (result: ReturnType<EditorPluginMethods["GetCurrentBookmark"]>) => void): boolean;
  executeMethod(name: "GetCurrentContentControl", params: Parameters<EditorPluginMethods["GetCurrentContentControl"]>, callback?: (result: ReturnType<EditorPluginMethods["GetCurrentContentControl"]>) => void): boolean;
  executeMethod(name: "GetCurrentContentControlPr", params: Parameters<EditorPluginMethods["GetCurrentContentControlPr"]>, callback?: (result: ReturnType<EditorPluginMethods["GetCurrentContentControlPr"]>) => void): boolean;
  executeMethod(name: "GetCurrentSentence", params: Parameters<EditorPluginMethods["GetCurrentSentence"]>, callback?: (result: ReturnType<EditorPluginMethods["GetCurrentSentence"]>) => void): boolean;
  executeMethod(name: "GetCurrentWord", params: Parameters<EditorPluginMethods["GetCurrentWord"]>, callback?: (result: ReturnType<EditorPluginMethods["GetCurrentWord"]>) => void): boolean;
  executeMethod(name: "GetFields", params: Parameters<EditorPluginMethods["GetFields"]>, callback?: (result: ReturnType<EditorPluginMethods["GetFields"]>) => void): boolean;
  executeMethod(name: "GetFileHTML", params: Parameters<EditorPluginMethods["GetFileHTML"]>, callback?: (result: ReturnType<EditorPluginMethods["GetFileHTML"]>) => void): boolean;
  executeMethod(name: "InsertAndReplaceContentControls", params: Parameters<EditorPluginMethods["InsertAndReplaceContentControls"]>, callback?: (result: ReturnType<EditorPluginMethods["InsertAndReplaceContentControls"]>) => void): boolean;
  executeMethod(name: "InsertOleObject", params: Parameters<EditorPluginMethods["InsertOleObject"]>, callback?: (result: ReturnType<EditorPluginMethods["InsertOleObject"]>) => void): boolean;
  executeMethod(name: "InsertStreamedContent", params: Parameters<EditorPluginMethods["InsertStreamedContent"]>, callback?: (result: ReturnType<EditorPluginMethods["InsertStreamedContent"]>) => void): boolean;
  executeMethod(name: "MoveCursorToContentControl", params: Parameters<EditorPluginMethods["MoveCursorToContentControl"]>, callback?: (result: ReturnType<EditorPluginMethods["MoveCursorToContentControl"]>) => void): boolean;
  executeMethod(name: "MoveCursorToEnd", params: Parameters<EditorPluginMethods["MoveCursorToEnd"]>, callback?: (result: ReturnType<EditorPluginMethods["MoveCursorToEnd"]>) => void): boolean;
  executeMethod(name: "MoveCursorToStart", params: Parameters<EditorPluginMethods["MoveCursorToStart"]>, callback?: (result: ReturnType<EditorPluginMethods["MoveCursorToStart"]>) => void): boolean;
  executeMethod(name: "MoveToComment", params: Parameters<EditorPluginMethods["MoveToComment"]>, callback?: (result: ReturnType<EditorPluginMethods["MoveToComment"]>) => void): boolean;
  executeMethod(name: "MoveToNextReviewChange", params: Parameters<EditorPluginMethods["MoveToNextReviewChange"]>, callback?: (result: ReturnType<EditorPluginMethods["MoveToNextReviewChange"]>) => void): boolean;
  executeMethod(name: "OpenFile", params: Parameters<EditorPluginMethods["OpenFile"]>, callback?: (result: ReturnType<EditorPluginMethods["OpenFile"]>) => void): boolean;
  executeMethod(name: "Redo", params: Parameters<EditorPluginMethods["Redo"]>, callback?: (result: ReturnType<EditorPluginMethods["Redo"]>) => void): boolean;
  executeMethod(name: "RejectReviewChanges", params: Parameters<EditorPluginMethods["RejectReviewChanges"]>, callback?: (result: ReturnType<EditorPluginMethods["RejectReviewChanges"]>) => void): boolean;
  executeMethod(name: "RemoveAnnotationRange", params: Parameters<EditorPluginMethods["RemoveAnnotationRange"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveAnnotationRange"]>) => void): boolean;
  executeMethod(name: "RemoveComments", params: Parameters<EditorPluginMethods["RemoveComments"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveComments"]>) => void): boolean;
  executeMethod(name: "RemoveContentControl", params: Parameters<EditorPluginMethods["RemoveContentControl"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveContentControl"]>) => void): boolean;
  executeMethod(name: "RemoveContentControls", params: Parameters<EditorPluginMethods["RemoveContentControls"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveContentControls"]>) => void): boolean;
  executeMethod(name: "RemoveFieldWrapper", params: Parameters<EditorPluginMethods["RemoveFieldWrapper"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveFieldWrapper"]>) => void): boolean;
  executeMethod(name: "RemoveOleObject", params: Parameters<EditorPluginMethods["RemoveOleObject"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveOleObject"]>) => void): boolean;
  executeMethod(name: "RemoveOleObjects", params: Parameters<EditorPluginMethods["RemoveOleObjects"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveOleObjects"]>) => void): boolean;
  executeMethod(name: "RemoveSelectedContent", params: Parameters<EditorPluginMethods["RemoveSelectedContent"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveSelectedContent"]>) => void): boolean;
  executeMethod(name: "ReplaceCurrentSentence", params: Parameters<EditorPluginMethods["ReplaceCurrentSentence"]>, callback?: (result: ReturnType<EditorPluginMethods["ReplaceCurrentSentence"]>) => void): boolean;
  executeMethod(name: "ReplaceCurrentWord", params: Parameters<EditorPluginMethods["ReplaceCurrentWord"]>, callback?: (result: ReturnType<EditorPluginMethods["ReplaceCurrentWord"]>) => void): boolean;
  executeMethod(name: "SearchAndReplace", params: Parameters<EditorPluginMethods["SearchAndReplace"]>, callback?: (result: ReturnType<EditorPluginMethods["SearchAndReplace"]>) => void): boolean;
  executeMethod(name: "SearchNext", params: Parameters<EditorPluginMethods["SearchNext"]>, callback?: (result: ReturnType<EditorPluginMethods["SearchNext"]>) => void): boolean;
  executeMethod(name: "SelectAnnotationRange", params: Parameters<EditorPluginMethods["SelectAnnotationRange"]>, callback?: (result: ReturnType<EditorPluginMethods["SelectAnnotationRange"]>) => void): boolean;
  executeMethod(name: "SelectContentControl", params: Parameters<EditorPluginMethods["SelectContentControl"]>, callback?: (result: ReturnType<EditorPluginMethods["SelectContentControl"]>) => void): boolean;
  executeMethod(name: "SelectOleObject", params: Parameters<EditorPluginMethods["SelectOleObject"]>, callback?: (result: ReturnType<EditorPluginMethods["SelectOleObject"]>) => void): boolean;
  executeMethod(name: "SetDisplayModeInReview", params: Parameters<EditorPluginMethods["SetDisplayModeInReview"]>, callback?: (result: ReturnType<EditorPluginMethods["SetDisplayModeInReview"]>) => void): boolean;
  executeMethod(name: "SetEditingRestrictions", params: Parameters<EditorPluginMethods["SetEditingRestrictions"]>, callback?: (result: ReturnType<EditorPluginMethods["SetEditingRestrictions"]>) => void): boolean;
  executeMethod(name: "Undo", params: Parameters<EditorPluginMethods["Undo"]>, callback?: (result: ReturnType<EditorPluginMethods["Undo"]>) => void): boolean;
  executeMethod(name: "UpdateAddinFields", params: Parameters<EditorPluginMethods["UpdateAddinFields"]>, callback?: (result: ReturnType<EditorPluginMethods["UpdateAddinFields"]>) => void): boolean;
  executeMethod<K extends keyof EditorPluginMethods>(
    name: K,
    params: Parameters<EditorPluginMethods[K]>,
    callback?: (result: ReturnType<EditorPluginMethods[K]>) => void
  ): boolean;
}

export interface Plugin extends PluginBase, PluginEvents {}
