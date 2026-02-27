// AUTO-GENERATED FILE. DO NOT EDIT.
// Source editor: slide

export type ApiChart = any;
export type ApiComment = any;
export type ApiCore = any;
export type ApiCustomProperties = any;
export type ApiCustomXmlParts = any;
export type ApiDocumentContent = any;
export type ApiFill = any;
export type ApiGeometry = any;
export type ApiHyperlink = any;
export type ApiParagraph = any;
export type ApiRGBColor = any;
export type ApiRun = any;
export type ApiStroke = any;
export type ApiTextPr = any;
export type ApiUniColor = any;
export type ApiUnsupported = any;
export type ChartType = any;
export type DrawingLockType = any;
export type EditorType = any;
export type InputHelper = any;
export type JSON = any;
export type ShdType = any;
export type args = any;
export type mm = any;

export interface Api {
  CreateChart: (sType: ChartType, aSeries: number[][], aSeriesNames: number[] | string[], aCatNames: number[] | string[], nWidth: EMU, nHeight: EMU, nStyleIndex: number, aNumFormats: NumFormat[] | string[]) => ApiChart;
  CreateGroup: (aDrawings: DrawingForGroup[]) => ApiGroup;
  CreateImage: (sImageSrc: string, nWidth: EMU, nHeight: EMU) => ApiImage;
  CreateLayout: (oMaster: ApiMaster) => ApiLayout;
  CreateMaster: (oTheme: ApiTheme) => ApiMaster | null | undefined;
  CreateOleObject: (sImageSrc: string, nWidth: EMU, nHeight: EMU, sData: string, sAppId: string) => ApiOleObject;
  CreateParagraph: () => ApiParagraph;
  CreatePlaceholder: (sType: string) => ApiPlaceholder;
  CreateShape: (sType: ShapeType, nWidth: EMU, nHeight: EMU, oFill: ApiFill, oStroke: ApiStroke) => ApiShape;
  CreateSlide: () => ApiSlide;
  CreateTable: (nCols: any, nRows: any) => ApiTable | null | undefined;
  CreateTheme: (sName: string, oMaster: ApiMaster, oClrScheme: ApiThemeColorScheme, oFormatScheme: ApiThemeFormatScheme, oFontScheme: ApiThemeFontScheme) => ApiTheme | null;
  CreateThemeColorScheme: (arrColors: (ApiUniColor[] | ApiRGBColor[]), sName: string) => ApiThemeColorScheme | null | undefined;
  CreateThemeFontScheme: (mjLatin: string, mjEa: string, mjCs: string, mnLatin: string, mnEa: string, mnCs: string, sName: string) => ApiThemeFontScheme;
  CreateThemeFormatScheme: (arrFill: ApiFill[], arrBgFill: ApiFill[], arrLine: ApiStroke[], sName: string) => ApiThemeFormatScheme | null | undefined;
  CreateWordArt: (oTextPr: ApiTextPr, sText: string, sTransform: TextTransform, oFill: ApiFill, oStroke: ApiStroke, nRotAngle: number, nWidth: EMU, nHeight: EMU, nIndLeft: EMU, nIndTop: EMU) => ApiDrawing;
  FromJSON: (sMessage: JSON) => void;
  GetClassType: (eventName: string, callback: (...args: any[]) => any) => "presentation";
  GetPresentation: () => ApiPresentation;
  GetSelection: () => ApiSelection;
  private_checkPlaceholders: (object: ApiSlide | ApiLayout | ApiMaster, oPlaceholder: ApiPlaceholder) => boolean;
  Save: () => void;
}

export interface ApiDrawing {
  Copy: () => ApiDrawing;
  Delete: () => boolean;
  GetClassType: () => "drawing";
  GetHeight: () => EMU;
  GetLockValue: (sType: DrawingLockType) => boolean;
  GetParent: () => ApiSlide | ApiLayout | ApiMaster | null;
  GetParentLayout: () => ApiLayout | null;
  GetParentMaster: () => ApiMaster | null;
  GetParentSlide: () => ApiSlide | null;
  GetPlaceholder: () => ApiPlaceholder | null;
  GetRotation: () => number;
  GetWidth: () => EMU;
  Select: () => void;
  SetLockValue: (sType: DrawingLockType, bValue: boolean) => boolean;
  SetPlaceholder: (oPlaceholder: ApiPlaceholder) => boolean;
  SetPosition: (nPosX: EMU, nPosY: EMU) => void;
  SetRotation: (nRotAngle: number) => boolean;
  SetSize: (nWidth: EMU, nHeight: EMU) => void;
  ToJSON: () => JSON;
}

export interface ApiGroup {
  GetClassType: () => "group";
  Ungroup: () => boolean;
}

export interface ApiImage {
  GetClassType: () => "image";
}

export interface ApiLayout {
  AddObject: (oDrawing: ApiDrawing) => boolean;
  ClearBackground: () => boolean;
  Copy: () => ApiLayout | null;
  Delete: () => boolean;
  Duplicate: (nPos: number) => ApiLayout | null;
  FollowMasterBackground: () => boolean;
  GetAllCharts: () => ApiChart[];
  GetAllDrawings: () => Drawing[];
  GetAllImages: () => ApiImage[];
  GetAllOleObjects: () => ApiOleObject[];
  GetAllShapes: () => ApiShape[];
  GetAllTables: () => ApiTable[];
  GetClassType: () => "layout";
  GetDrawingsByPlaceholderType: (sType: PlaceholderType) => Drawing[];
  GetLayoutType: () => LayoutType;
  GetMaster: () => ApiMaster | null | undefined;
  GetName: () => string;
  GroupDrawings: (aDrawings: DrawingForGroup[]) => ApiGroup;
  MoveTo: (nPos: number) => boolean;
  RemoveObject: (nPos: number, nCount: number) => boolean;
  SetBackground: (oApiFill: ApiFill) => boolean;
  SetName: (sName: string) => boolean;
  ToJSON: (bWriteMaster: boolean, bWriteTableStyles: boolean) => JSON;
}

export interface ApiMaster {
  AddLayout: (nPos: number, oLayout: ApiLayout) => boolean;
  AddObject: (oDrawing: ApiDrawing) => boolean;
  ClearBackground: () => boolean;
  Copy: () => ApiMaster | null;
  Delete: () => boolean;
  Duplicate: (nPos: number) => ApiMaster | null;
  GetAllCharts: () => ApiChart[];
  GetAllDrawings: () => Drawing[];
  GetAllImages: () => ApiImage[];
  GetAllLayouts: () => ApiLayout[];
  GetAllOleObjects: () => ApiOleObject[];
  GetAllShapes: () => ApiShape[];
  GetAllTables: () => ApiTable[];
  GetClassType: () => "master";
  GetDrawingsByPlaceholderType: (sType: PlaceholderType) => Drawing[];
  GetLayout: (nPos: number) => ApiLayout | null;
  GetLayoutByType: (sType: LayoutType) => ApiLayout | null;
  GetLayoutsCount: () => number;
  GetTheme: () => ApiTheme | null;
  GroupDrawings: (aDrawings: DrawingForGroup[]) => ApiGroup;
  RemoveLayout: (nPos: number, nCount: number) => boolean;
  RemoveObject: (nPos: number, nCount: number) => boolean;
  SetBackground: (oApiFill: ApiFill) => boolean;
  SetTheme: (oTheme: ApiTheme) => boolean;
  ToJSON: (bWriteTableStyles: boolean) => JSON;
}

export interface ApiNotesPage {
  AddBodyShapeText: (sText: string) => boolean;
  GetBodyShape: () => ApiShape | null;
  GetBodyShapeText: () => string;
  GetClassType: () => "notesPage";
}

export interface ApiOleObject {
  GetApplicationId: () => string;
  GetClassType: () => "oleObject";
  GetData: () => string;
  SetApplicationId: (sAppId: string) => boolean;
  SetData: (sData: string) => boolean;
}

export interface ApiPlaceholder {
  GetClassType: () => "placeholder";
  GetIndex: () => number | undefined;
  GetType: () => PlaceholderType;
  SetIndex: (nIdx: number) => boolean;
  SetType: (sType: PlaceholderType) => boolean;
}

export interface ApiPresentation {
  _collectAllObjects: (getObjectsMethod: any) => void;
  AddMaster: (nPos: number, oApiMaster: ApiMaster) => boolean;
  AddMathEquation: (sText: string, sFormat: string) => boolean;
  AddSlide: (oSlide: ApiSlide, nIndex: number | null | undefined) => void;
  ApplyTheme: (oApiTheme: ApiTheme) => boolean;
  CreateNewHistoryPoint: () => void;
  GetAllCharts: () => ApiChart[];
  GetAllComments: () => ApiComment[];
  GetAllDrawings: () => Drawing[];
  GetAllImages: () => ApiImage[];
  GetAllOleObjects: () => ApiOleObject[];
  GetAllShapes: () => ApiShape[];
  GetAllSlideMasters: () => ApiMaster[];
  GetAllSlides: () => ApiSlide[];
  GetAllTables: () => ApiTable[];
  GetCore: () => ApiCore;
  GetCurrentSlide: () => ApiSlide | null | undefined;
  GetCurrentVisibleSlide: () => ApiSlide | null;
  GetCurSlideIndex: () => number;
  GetCustomProperties: () => ApiCustomProperties;
  GetCustomXmlParts: () => ApiCustomXmlParts|null;
  GetDocumentInfo: () => Record<string, any>;
  GetHeight: () => EMU;
  GetMaster: (nPos: number) => ApiMaster | null;
  GetMastersCount: () => number;
  GetSlideByIndex: (nIndex: number) => ApiSlide | null | undefined;
  GetSlidesCount: () => number;
  GetWidth: () => EMU;
  RemoveSlides: (nStart: number, nCount: number) => boolean;
  ReplaceCurrentImage: (sImageUrl: string, Width: EMU, Height: EMU) => void;
  SetLanguage: (sLangId: string) => boolean;
  SetSizes: (nWidth: EMU, nHeight: EMU) => void;
  SlidesToJSON: (nStart: boolean, bWriteLayout: boolean, bWriteMaster: boolean, bWriteAllMasLayouts: boolean, bWriteTableStyles: boolean) => JSON[];
  ToJSON: (bWriteTableStyles: boolean) => JSON;
}

export interface ApiSelection {
  GetShapes: () => ApiDrawing[];
  GetSlides: () => ApiSlide[];
  GetType: () => SelectionType;
  IsEmpty: () => boolean;
}

export interface ApiShape {
  GetClassType: () => "shape";
  GetContent: () => ApiDocumentContent | null | undefined;
  GetDocContent: () => ApiDocumentContent | null | undefined;
  GetGeometry: () => ApiGeometry;
  SetGeometry: (oGeometry: ApiGeometry) => boolean;
  SetVerticalTextAlign: (VerticalAlign: VerticalTextAlign) => void;
}

export interface ApiSlide {
  AddComment: (posX: number, posY: number, text: string, author: string, userId: string) => boolean;
  AddNotesText: (sText: string) => boolean;
  AddObject: (oDrawing: ApiDrawing) => boolean;
  ApplyLayout: (oLayout: ApiLayout) => boolean;
  ApplyTheme: (oApiTheme: ApiTheme) => boolean;
  ClearBackground: () => boolean;
  Copy: () => ApiSlide | null;
  Delete: () => boolean;
  Duplicate: (nPos: number) => ApiSlide | null;
  FollowLayoutBackground: () => boolean;
  FollowMasterBackground: () => boolean;
  GetAllCharts: () => ApiChart[];
  GetAllDrawings: () => Drawing[];
  GetAllImages: () => ApiImage[];
  GetAllOleObjects: () => ApiOleObject[];
  GetAllShapes: () => ApiShape[];
  GetAllTables: () => ApiTable[];
  GetClassType: () => "slide";
  GetDrawingsByPlaceholderType: (sType: PlaceholderType) => Drawing[];
  GetHeight: () => EMU;
  GetLayout: () => ApiLayout | null;
  GetNotesPage: () => ApiNotesPage | null;
  GetSlideIndex: () => number;
  GetTheme: () => ApiTheme;
  GetVisible: () => boolean;
  GetWidth: () => EMU;
  GroupDrawings: (aDrawings: DrawingForGroup[]) => ApiGroup;
  MoveTo: (nPos: number) => boolean;
  RemoveAllObjects: () => void;
  RemoveObject: (nPos: number, nCount: number) => boolean;
  Select: () => void;
  SetBackground: (oApiFill: ApiFill) => boolean;
  SetVisible: (value: boolean) => boolean;
  ToJSON: (bWriteLayout: boolean, bWriteMaster: boolean, bWriteAllMasLayouts: boolean, bWriteTableStyles: boolean) => JSON;
}

export interface ApiTable {
  AddColumn: (oCell: ApiTableCell, isBefore: boolean) => void;
  AddRow: (oCell: ApiTableCell, isBefore: boolean) => ApiTableRow;
  GetClassType: () => "table";
  GetRow: (nIndex: any) => ApiTableRow | null | undefined;
  MergeCells: (aCells: ApiTableCell[]) => ApiTableCell | null | undefined;
  RemoveColumn: (oCell: ApiTableCell) => boolean;
  RemoveRow: (oCell: ApiTableCell) => boolean;
  SetShd: (sType: ShdType | ApiFill, r: byte, g: byte, b: byte) => void;
  SetTableLook: (isFirstColumn: boolean, isFirstRow: boolean, isLastColumn: boolean, isLastRow: boolean, isHorBand: boolean, isVerBand: boolean) => void;
  ToJSON: (bWriteTableStyles: boolean) => JSON;
}

export interface ApiTableCell {
  GetClassType: () => "tableCell";
  GetContent: () => ApiDocumentContent;
  SetCellBorderBottom: (fSize: mm, oApiFill: ApiFill) => void;
  SetCellBorderLeft: (fSize: mm, oApiFill: ApiFill) => void;
  SetCellBorderRight: (fSize: mm, oApiFill: ApiFill) => void;
  SetCellBorderTop: (fSize: mm, oApiFill: ApiFill) => void;
  SetCellMarginBottom: (nValue: twips | null | undefined) => void;
  SetCellMarginLeft: (nValue: twips | null | undefined) => void;
  SetCellMarginRight: (nValue: twips | null | undefined) => void;
  SetCellMarginTop: (nValue: twips | null | undefined) => void;
  SetShd: (sType: ShdType | ApiFill, r: byte, g: byte, b: byte) => void;
  SetTextDirection: (sType: ("lrtb" | "tbrl" | "btlr")) => void;
  SetVerticalAlign: (sType: ("top" | "center" | "bottom")) => void;
}

export interface ApiTableRow {
  GetCell: (nPos: number) => ApiTableCell;
  GetCellsCount: () => number;
  GetClassType: () => "tableRow";
  SetHeight: (nValue: EMU) => void;
}

export interface ApiTheme {
  GetClassType: () => "theme";
  GetColorScheme: () => ApiThemeColorScheme | null | undefined;
  GetFontScheme: () => ApiThemeFontScheme | null | undefined;
  GetFormatScheme: () => ApiThemeFormatScheme | null | undefined;
  GetMaster: () => ApiMaster | null;
  SetColorScheme: (oApiColorScheme: ApiThemeColorScheme) => boolean;
  SetFontScheme: (oApiFontScheme: ApiThemeFontScheme) => boolean;
  SetFormatScheme: (oApiFormatScheme: ApiThemeFormatScheme) => boolean;
}

export interface ApiThemeColorScheme {
  ChangeColor: (nPos: number, oColor: ApiUniColor | ApiRGBColor) => boolean;
  Copy: () => ApiThemeColorScheme;
  GetClassType: () => "themeColorScheme";
  SetSchemeName: (sName: string) => boolean;
  ToJSON: () => JSON;
}

export interface ApiThemeFontScheme {
  Copy: () => ApiThemeFontScheme;
  GetClassType: () => "themeFontScheme";
  SetFonts: (mjLatin: string, mjEa: string, mjCs: string, mnLatin: string, mnEa: string, mnCs: string) => void;
  SetSchemeName: (sName: string) => boolean;
  ToJSON: () => JSON;
}

export interface ApiThemeFormatScheme {
  ChangeBgFillStyles: (arrBgFill: ApiFill[]) => void;
  ChangeFillStyles: (arrFill: ApiFill[]) => void;
  ChangeLineStyles: (arrLine: ApiStroke[]) => void;
  Copy: () => boolean;
  GetClassType: () => "themeFormatScheme";
  SetSchemeName: (sName: string) => boolean;
  ToJSON: () => JSON;
}

export type AxisPos = ("top" | "bottom" | "right" | "left");

export type BlipFillType = "tile" | "stretch";

export type BorderType = ("none" | "single");

export type BulletType = ("None" | "ArabicPeriod" | "ArabicParenR" | "RomanUcPeriod" | "RomanLcPeriod" | "AlphaLcParenR" | "AlphaLcPeriod" | "AlphaUcParenR" | "AlphaUcPeriod");

export interface Button {
  isViewer?: boolean;
  primary?: boolean;
  text: string;
  textLocale?: localeTranslate;
}

export interface CommentData {
  QuoteText: string;
  Replies: CommentData[];
  Solved: boolean;
  Text: string;
  Time: string;
  UserName: string;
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

export type DocumentElement = (ApiParagraph);

export type Drawing = (ApiShape | ApiImage | ApiGroup | ApiOleObject | ApiTable | ApiChart );

export type DrawingForGroup = (ApiShape | ApiGroup | ApiImage | ApiChart);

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

export type LayoutType = ("blank" | "chart" | "chartAndTx" | "clipArtAndTx" | "clipArtAndVertTx" | "cust" | "dgm" | "fourObj" | "mediaAndTx" | "obj" | "objAndTwoObj" | "objAndTx" | "objOnly" | "objOverTx" | "objTx" | "picTx" | "secHead" | "tbl" | "title" | "titleOnly" | "twoColTx" | "twoObj" | "twoObjAndObj" | "twoObjAndTx" | "twoObjOverTx" | "twoTxTwoObj" | "tx" | "txAndChart" | "txAndClipArt" | "txAndMedia" | "txAndObj" | "txAndTwoObj" | "txOverObj" | "vertTitleAndTx" | "vertTitleAndTxOverChart" | "vertTx");

export interface Macros {
  current: number;
  macrosArray: string[];
}

export type NumFormat = ("General" | "0" | "0.00" | "#,##0" | "#,##0.00" | "0%" | "0.00%" |"0.00E+00" | "# ?/?" | "# ??/??" | "m/d/yyyy" | "d-mmm-yy" | "d-mmm" | "mmm-yy" | "h:mm AM/PM" |"h:mm:ss AM/PM" | "h:mm" | "h:mm:ss" | "m/d/yyyy h:mm" | "#,##0_\);(#,##0)" | "#,##0_\);\[Red\]\(#,##0)" |"#,##0.00_\);\(#,##0.00\)" | "#,##0.00_\);\[Red\]\(#,##0.00\)" | "mm:ss" | "[h]:mm:ss" | "mm:ss.0" | "##0.0E+0" | "@");

export interface OLEProperties {
  data: string;
  guid: string;
  height: number;
  heightPix: number;
  imgSrc: string;
  width: number;
  widthPix: number;
}

export type ParagraphContent = (ApiUnsupported | ApiRun | ApiHyperlink);

export type PatternType = "cross" | "dashDnDiag" | "dashHorz" | "dashUpDiag" | "dashVert" | "diagBrick" | "diagCross" | "divot" | "dkDnDiag" | "dkHorz" | "dkUpDiag" | "dkVert" | "dnDiag" | "dotDmnd" | "dotGrid" | "horz" | "horzBrick" | "lgCheck" | "lgConfetti" | "lgGrid" | "ltDnDiag" | "ltHorz" | "ltUpDiag" | "ltVert" | "narHorz" | "narVert" | "openDmnd" | "pct10" | "pct20" | "pct25" | "pct30" | "pct40" | "pct5" | "pct50" | "pct60" | "pct70" | "pct75" | "pct80" | "pct90" | "plaid" | "shingle" | "smCheck" | "smConfetti" | "smGrid" | "solidDmnd" | "sphere" | "trellis" | "upDiag" | "vert" | "wave" | "wdDnDiag" | "wdUpDiag" | "weave" | "zigZag";

export type PlaceholderType = ("body" | "chart" | "clipArt" | "ctrTitle" | "diagram" | "date" | "footer" | "header" | "media" | "Record<string, any>" | "picture" | "sldImage" | "sldNumber" | "subTitle" | "table" | "title");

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

export type PresetColor = ("aliceBlue" | "antiqueWhite" | "aqua" | "aquamarine" | "azure" | "beige" | "bisque" | "black" | "blanchedAlmond" | "blue" | "blueViolet" | "brown" | "burlyWood" | "cadetBlue" | "chartreuse" | "chocolate" | "coral" | "cornflowerBlue" | "cornsilk" | "crimson" | "cyan" | "darkBlue" | "darkCyan" | "darkGoldenrod" | "darkGray" | "darkGreen" | "darkGrey" | "darkKhaki" | "darkMagenta" | "darkOliveGreen" | "darkOrange" | "darkOrchid" | "darkRed" | "darkSalmon" | "darkSeaGreen" | "darkSlateBlue" | "darkSlateGray" | "darkSlateGrey" | "darkTurquoise" | "darkViolet" | "deepPink" | "deepSkyBlue" | "dimGray" | "dimGrey" | "dkBlue" | "dkCyan" | "dkGoldenrod" | "dkGray" | "dkGreen" | "dkGrey" | "dkKhaki" | "dkMagenta" | "dkOliveGreen" | "dkOrange" | "dkOrchid" | "dkRed" | "dkSalmon" | "dkSeaGreen" | "dkSlateBlue" | "dkSlateGray" | "dkSlateGrey" | "dkTurquoise" | "dkViolet" | "dodgerBlue" | "firebrick" | "floralWhite" | "forestGreen" | "fuchsia" | "gainsboro" | "ghostWhite" | "gold" | "goldenrod" | "gray" | "green" | "greenYellow" | "grey" | "honeydew" | "hotPink" | "indianRed" | "indigo" | "ivory" | "khaki" | "lavender" | "lavenderBlush" | "lawnGreen" | "lemonChiffon" | "lightBlue" | "lightCoral" | "lightCyan" | "lightGoldenrodYellow" | "lightGray" | "lightGreen" | "lightGrey" | "lightPink" | "lightSalmon" | "lightSeaGreen" | "lightSkyBlue" | "lightSlateGray" | "lightSlateGrey" | "lightSteelBlue" | "lightYellow" | "lime" | "limeGreen" | "linen" | "ltBlue" | "ltCoral" | "ltCyan" | "ltGoldenrodYellow" | "ltGray" | "ltGreen" | "ltGrey" | "ltPink" | "ltSalmon" | "ltSeaGreen" | "ltSkyBlue" | "ltSlateGray" | "ltSlateGrey" | "ltSteelBlue" | "ltYellow" | "magenta" | "maroon" | "medAquamarine" | "medBlue" | "mediumAquamarine" | "mediumBlue" | "mediumOrchid" | "mediumPurple" | "mediumSeaGreen" | "mediumSlateBlue" | "mediumSpringGreen" | "mediumTurquoise" | "mediumVioletRed" | "medOrchid" | "medPurple" | "medSeaGreen" | "medSlateBlue" | "medSpringGreen" | "medTurquoise" | "medVioletRed" | "midnightBlue" | "mintCream" | "mistyRose" | "moccasin" | "navajoWhite" | "navy" | "oldLace" | "olive" | "oliveDrab" | "orange" | "orangeRed" | "orchid" | "paleGoldenrod" | "paleGreen" | "paleTurquoise" | "paleVioletRed" | "papayaWhip" | "peachPuff" | "peru" | "pink" | "plum" | "powderBlue" | "purple" | "red" | "rosyBrown" | "royalBlue" | "saddleBrown" | "salmon" | "sandyBrown" | "seaGreen" | "seaShell" | "sienna" | "silver" | "skyBlue" | "slateBlue" | "slateGray" | "slateGrey" | "snow" | "springGreen" | "steelBlue" | "tan" | "teal" | "thistle" | "tomato" | "turquoise" | "violet" | "wheat" | "white" | "whiteSmoke" | "yellow" | "yellowGreen");

export type ReplaceImageMode = ("fill" | "fit" | "original" | "stretch");

export type SchemeColorId = ("accent1" | "accent2" | "accent3" | "accent4" | "accent5" | "accent6" | "bg1" | "bg2" | "dk1" | "dk2" | "lt1" | "lt2" | "tx1" | "tx2");

export type SelectionType = ("none" | "text" | "drawing" | "slide");

export type ShapeType = ("accentBorderCallout1" | "accentBorderCallout2" | "accentBorderCallout3" | "accentCallout1" | "accentCallout2" | "accentCallout3" | "actionButtonBackPrevious" | "actionButtonBeginning" | "actionButtonBlank" | "actionButtonDocument" | "actionButtonEnd" | "actionButtonForwardNext" | "actionButtonHelp" | "actionButtonHome" | "actionButtonInformation" | "actionButtonMovie" | "actionButtonReturn" | "actionButtonSound" | "arc" | "bentArrow" | "bentConnector2" | "bentConnector3" | "bentConnector4" | "bentConnector5" | "bentUpArrow" | "bevel" | "blockArc" | "borderCallout1" | "borderCallout2" | "borderCallout3" | "bracePair" | "bracketPair" | "callout1" | "callout2" | "callout3" | "can" | "chartPlus" | "chartStar" | "chartX" | "chevron" | "chord" | "circularArrow" | "cloud" | "cloudCallout" | "corner" | "cornerTabs" | "cube" | "curvedConnector2" | "curvedConnector3" | "curvedConnector4" | "curvedConnector5" | "curvedDownArrow" | "curvedLeftArrow" | "curvedRightArrow" | "curvedUpArrow" | "decagon" | "diagStripe" | "diamond" | "dodecagon" | "donut" | "doubleWave" | "downArrow" | "downArrowCallout" | "ellipse" | "ellipseRibbon" | "ellipseRibbon2" | "flowChartAlternateProcess" | "flowChartCollate" | "flowChartConnector" | "flowChartDecision" | "flowChartDelay" | "flowChartDisplay" | "flowChartDocument" | "flowChartExtract" | "flowChartInputOutput" | "flowChartInternalStorage" | "flowChartMagneticDisk" | "flowChartMagneticDrum" | "flowChartMagneticTape" | "flowChartManualInput" | "flowChartManualOperation" | "flowChartMerge" | "flowChartMultidocument" | "flowChartOfflineStorage" | "flowChartOffpageConnector" | "flowChartOnlineStorage" | "flowChartOr" | "flowChartPredefinedProcess" | "flowChartPreparation" | "flowChartProcess" | "flowChartPunchedCard" | "flowChartPunchedTape" | "flowChartSort" | "flowChartSummingJunction" | "flowChartTerminator" | "foldedCorner" | "frame" | "funnel" | "gear6" | "gear9" | "halfFrame" | "heart" | "heptagon" | "hexagon" | "homePlate" | "horizontalScroll" | "irregularSeal1" | "irregularSeal2" | "leftArrow" | "leftArrowCallout" | "leftBrace" | "leftBracket" | "leftCircularArrow" | "leftRightArrow" | "leftRightArrowCallout" | "leftRightCircularArrow" | "leftRightRibbon" | "leftRightUpArrow" | "leftUpArrow" | "lightningBolt" | "line" | "lineInv" | "mathDivide" | "mathEqual" | "mathMinus" | "mathMultiply" | "mathNotEqual" | "mathPlus" | "moon" | "nonIsoscelesTrapezoid" | "noSmoking" | "notchedRightArrow" | "octagon" | "parallelogram" | "pentagon" | "pie" | "pieWedge" | "plaque" | "plaqueTabs" | "plus" | "quadArrow" | "quadArrowCallout" | "rect" | "ribbon" | "ribbon2" | "rightArrow" | "rightArrowCallout" | "rightBrace" | "rightBracket" | "round1Rect" | "round2DiagRect" | "round2SameRect" | "roundRect" | "rtTriangle" | "smileyFace" | "snip1Rect" | "snip2DiagRect" | "snip2SameRect" | "snipRoundRect" | "squareTabs" | "star10" | "star12" | "star16" | "star24" | "star32" | "star4" | "star5" | "star6" | "star7" | "star8" | "straightConnector1" | "stripedRightArrow" | "sun" | "swooshArrow" | "teardrop" | "trapezoid" | "triangle" | "upArrowCallout" | "upDownArrow" | "upDownArrow" | "upDownArrowCallout" | "uturnArrow" | "verticalScroll" | "wave" | "wedgeEllipseCallout" | "wedgeRectCallout" | "wedgeRoundRectCallout");

export type TabJc = ("clear" | "left" | "right" | "center");

export type TextTransform = ("textArchDown" | "textArchDownPour" | "textArchUp" | "textArchUpPour" | "textButton" | "textButtonPour" | "textCanDown"| "textCanUp" | "textCascadeDown" | "textCascadeUp" | "textChevron" | "textChevronInverted" | "textCircle" | "textCirclePour"| "textCurveDown" | "textCurveUp" | "textDeflate" | "textDeflateBottom" | "textDeflateInflate" | "textDeflateInflateDeflate" | "textDeflateTop"| "textDoubleWave1" | "textFadeDown" | "textFadeLeft" | "textFadeRight" | "textFadeUp" | "textInflate" | "textInflateBottom" | "textInflateTop"| "textPlain" | "textRingInside" | "textRingOutside" | "textSlantDown" | "textSlantUp" | "textStop" | "textTriangle" | "textTriangleInverted"| "textWave1" | "textWave2" | "textWave4" | "textNoShape");

export type TickLabelPosition = ("none" | "nextTo" | "low" | "high");

export type TickMark = ("cross" | "in" | "none" | "out");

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

export type VerticalTextAlign = ("top" | "center" | "bottom");

export type byte = number;

export interface comment {
  Data: CommentData;
  Id: string;
}

export type editorType = ("word" | "cell" | "slide" | "pdf");

export interface fillForms {
  tags: {
    checkBox: string;
    comboBox: string;
    picture: string;
    text: string;
  };
}

export type hps = number;

export type initDataType = ("text" | "html" | "ole" | "desktop" | "destop-external" | "none" | "sign");

export type line240 = number;

export type localeTranslate = Record<string, string>;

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
  AddComment: (oCommentData: CommentData) => string | null;
  ChangeComment: (sId: string, oCommentData: CommentData) => boolean;
  EndSlideShow: () => void;
  GetAllComments: () => comment[];
  GoToNextSlideInSlideShow: () => void;
  GoToPreviousSlideInSlideShow: () => void;
  GoToSlide: (slideNumber: number) => void;
  GoToSlideInSlideShow: (nSlideIndex: number) => void;
  PauseSlideShow: () => void;
  RemoveComments: (arrIds: string[]) => void;
  RemoveOleObject: (internalId: string) => void;
  ResumeSlideShow: () => void;
  StartSlideShow: () => void;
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
  onChangeCurrentSlide?: (index: number) => void;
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
  executeMethod(name: "AddComment", params: Parameters<EditorPluginMethods["AddComment"]>, callback?: (result: ReturnType<EditorPluginMethods["AddComment"]>) => void): boolean;
  executeMethod(name: "ChangeComment", params: Parameters<EditorPluginMethods["ChangeComment"]>, callback?: (result: ReturnType<EditorPluginMethods["ChangeComment"]>) => void): boolean;
  executeMethod(name: "EndSlideShow", params: Parameters<EditorPluginMethods["EndSlideShow"]>, callback?: (result: ReturnType<EditorPluginMethods["EndSlideShow"]>) => void): boolean;
  executeMethod(name: "GetAllComments", params: Parameters<EditorPluginMethods["GetAllComments"]>, callback?: (result: ReturnType<EditorPluginMethods["GetAllComments"]>) => void): boolean;
  executeMethod(name: "GoToNextSlideInSlideShow", params: Parameters<EditorPluginMethods["GoToNextSlideInSlideShow"]>, callback?: (result: ReturnType<EditorPluginMethods["GoToNextSlideInSlideShow"]>) => void): boolean;
  executeMethod(name: "GoToPreviousSlideInSlideShow", params: Parameters<EditorPluginMethods["GoToPreviousSlideInSlideShow"]>, callback?: (result: ReturnType<EditorPluginMethods["GoToPreviousSlideInSlideShow"]>) => void): boolean;
  executeMethod(name: "GoToSlide", params: Parameters<EditorPluginMethods["GoToSlide"]>, callback?: (result: ReturnType<EditorPluginMethods["GoToSlide"]>) => void): boolean;
  executeMethod(name: "GoToSlideInSlideShow", params: Parameters<EditorPluginMethods["GoToSlideInSlideShow"]>, callback?: (result: ReturnType<EditorPluginMethods["GoToSlideInSlideShow"]>) => void): boolean;
  executeMethod(name: "PauseSlideShow", params: Parameters<EditorPluginMethods["PauseSlideShow"]>, callback?: (result: ReturnType<EditorPluginMethods["PauseSlideShow"]>) => void): boolean;
  executeMethod(name: "RemoveComments", params: Parameters<EditorPluginMethods["RemoveComments"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveComments"]>) => void): boolean;
  executeMethod(name: "RemoveOleObject", params: Parameters<EditorPluginMethods["RemoveOleObject"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveOleObject"]>) => void): boolean;
  executeMethod(name: "ResumeSlideShow", params: Parameters<EditorPluginMethods["ResumeSlideShow"]>, callback?: (result: ReturnType<EditorPluginMethods["ResumeSlideShow"]>) => void): boolean;
  executeMethod(name: "StartSlideShow", params: Parameters<EditorPluginMethods["StartSlideShow"]>, callback?: (result: ReturnType<EditorPluginMethods["StartSlideShow"]>) => void): boolean;
  executeMethod<K extends keyof EditorPluginMethods>(
    name: K,
    params: Parameters<EditorPluginMethods[K]>,
    callback?: (result: ReturnType<EditorPluginMethods[K]>) => void
  ): boolean;
}

export interface Plugin extends PluginBase, PluginEvents {}
