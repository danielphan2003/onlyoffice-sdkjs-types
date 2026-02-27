// AUTO-GENERATED FILE. DO NOT EDIT.
// Source editor: cell

export type ApiCore = any;
export type ApiCustomProperties = any;
export type ApiCustomXmlParts = any;
export type ApiDataBarBorder = any;
export type ApiDocumentContent = any;
export type ApiFill = any;
export type ApiGeometry = any;
export type ApiHyperlink = any;
export type ApiNegativeBarFormat = any;
export type ApiParagraph = any;
export type ApiRun = any;
export type ApiStroke = any;
export type ApiTextPr = any;
export type ApiUnsupported = any;
export type ApiValidation = any;
export type ChartType = any;
export type DrawingLockType = any;
export type EMU = any;
export type EditorType = any;
export type InputHelper = any;
export type PTCondition = any;
export type Range = any;
export type ShapeType = any;
export type args = any;
export type byte = any;
export type pt = any;

export interface Api {
  AddComment: (eventName: string, callback: (...args: any[]) => any) => ApiComment | null;
  AddCustomFunctionLibrary: (fCustom: (...args: any[]) => any) => number;
  AddDefName: (sName: string, sRef: string, isHidden: boolean) => boolean;
  AddSheet: (sName: string) => void;
  ClearCustomFunctions: () => boolean;
  CreateColorByName: (sPresetColor: PresetColor) => ApiColor;
  CreateColorFromRGB: (r: byte, g: byte, b: byte) => ApiColor;
  CreateNewHistoryPoint: () => void;
  Format: (expression: any, format: any) => string;
  GetActiveSheet: () => ApiWorksheet;
  GetActiveWorkbook: () => ApiWorkbook;
  GetAllComments: () => ApiComment[];
  GetAllPivotTables: () => ApiPivotTable[];
  GetCommentById: (sId: string) => ApiComment | null | undefined;
  GetComments: () => ApiComment[];
  GetCore: () => ApiCore;
  GetCustomProperties: () => ApiCustomProperties;
  GetDefName: (defName: string) => ApiName;
  GetDocumentInfo: () => Record<string, any>;
  GetFreezePanesType: () => FreezePaneType;
  GetLocale: () => number;
  GetMailMergeData: (nSheet: number, bWithFormat: boolean) => string[][];
  GetPivotByName: (name: string) => ApiPivotTable|null;
  GetRange: (sRange: string) => ApiRange;
  GetReferenceStyle: () => ReferenceStyle;
  GetSelection: () => ApiRange;
  GetSheet: (nameOrIndex: string | number) => ApiWorksheet | null;
  GetSheets: () => ApiWorksheet[];
  GetThemesColors: () => string[];
  GetWorksheetFunction: () => ApiWorksheetFunction;
  InsertPivotExistingWorksheet: (dataRef: ApiRange, pivotRef: ApiRange, confirmation: boolean) => ApiPivotTable;
  InsertPivotNewWorksheet: (dataRef: ApiRange, newSheetName: ApiRange) => ApiPivotTable;
  Intersect: (Range1: ApiRange, Range2: ApiRange) => ApiRange | null;
  private_GetMailMergeFields: (nSheet: number) => string[];
  private_GetMailMergeMap: (nSheet: number, bWithFormat: boolean) => string[][];
  private_GetRange: (range: Range, areas: Range[]) => ApiRange;
  RecalculateAllFormulas: (fLogger: (...args: any[]) => any) => boolean;
  RefreshAllPivots: () => void;
  RemoveCustomFunction: (sName: string) => boolean;
  Save: () => void;
  SetFreezePanesType: (FreezePaneType: any) => void;
  SetLocale: (LCID: number) => void;
  SetReferenceStyle: (sReferenceStyle: ReferenceStyle) => void;
  SetThemeColors: (sTheme: string) => boolean;
}

export interface ApiAboveAverage {
  GetAboveBelow: () => boolean;
  GetColorScaleCriteria: () => ApiRange;
  GetNumStdDev: () => number;
  GetType: () => XlFormatConditionType;
  SetAboveBelow: (aboveBelow: boolean) => void;
  SetNumStdDev: (numStdDev: number) => void;
}

export interface ApiAreas {
  GetCount: () => number;
  GetItem: (ind: number) => ApiRange;
  GetParent: () => number;
}

export interface ApiCharacters {
  Delete: () => void;
  GetCaption: () => string;
  GetCount: () => number;
  GetFont: () => ApiFont;
  GetParent: () => ApiRange;
  GetText: () => string;
  Insert: (String: string) => void;
  SetCaption: (Caption: string) => void;
  SetText: (Text: string) => void;
}

export interface ApiChart {
  AddSeria: (sNameRange: string, sValuesRange: string, sXValuesRange: string) => void;
  SetCatFormula: (sRange: string) => void;
  SetSeriaName: (sNameRange: string, nSeria: number) => boolean;
  SetSeriaValues: (sRange: string, nSeria: number) => boolean;
  SetSeriaXValues: (sRange: string, nSeria: number) => boolean;
}

export interface ApiColor {
  GetClassType: () => "color";
  GetRGB: () => number;
}

export interface ApiColorScale {
  GetType: () => ApiRange;
}

export interface ApiColorScaleCriterion {
  GetColor: () => ApiColor | null;
  GetIndex: () => number;
  GetValue: () => string | null;
  SetColor: (oColor: ApiColor) => void;
  SetType: (type: XlConditionValueTypes) => void;
  SetValue: (value: string) => void;
}

export interface ApiComment {
  AddReply: (sText: string, sAuthorName: string, sUserId: string, nPos: number) => void;
  Delete: () => void;
  GetAuthorName: () => string;
  GetClassType: () => "comment";
  GetId: () => string;
  GetQuoteText: () => string | null;
  GetRepliesCount: () => number | null | undefined;
  GetReply: (nIndex: number) => ApiCommentReply | null | undefined;
  GetText: () => string;
  GetTime: () => number;
  GetTimeUTC: () => number;
  GetUserId: () => string;
  IsSolved: () => boolean;
  RemoveReplies: (nPos: number, nCount: number, bRemoveAll: boolean) => void;
  SetAuthorName: (sAuthorName: string) => void;
  SetSolved: (bSolved: boolean) => void;
  SetText: (text: string) => void;
  SetTime: (nTimeStamp: number | string) => void;
  SetTimeUTC: (nTimeStamp: number | string) => void;
  SetUserId: (sUserId: string) => void;
}

export interface ApiCommentReply {
  GetAuthorName: () => string;
  GetClassType: () => "commentReply";
  GetText: () => string;
  GetTime: () => number;
  GetTimeUTC: () => number;
  GetUserId: () => string;
  SetAuthorName: (sAuthorName: string) => void;
  SetText: (sText: string) => void;
  SetTime: (nTimeStamp: number | string) => void;
  SetTimeUTC: (nTimeStamp: number | string) => void;
  SetUserId: (sUserId: string) => void;
}

export interface ApiDatabar {
  GetAxisColor: () => ApiColor | null;
  GetAxisPosition: () => XlDataBarAxisPosition;
  GetBarBorderColor: () => ApiDataBarBorder | null;
  GetBarColor: () => ApiColor | null;
  GetBarFillType: () => XlDataBarFillType;
  GetDirection: () => XlReadingOrder;
  GetFormula: () => string;
  GetIconSet: () => ApiRange;
  GetMaxPointType: () => XlConditionValueTypes | null;
  GetMaxPointValue: () => string | number | null;
  GetMinPointType: () => XlConditionValueTypes | null;
  GetMinPointValue: () => string | number | null;
  GetNegativeBarColor: () => ApiNegativeBarFormat | null;
  GetNegativeBorderColor: () => ApiColor | null;
  GetPercentMax: () => number;
  GetPercentMin: () => number;
  GetShowValue: () => boolean;
  GetType: () => XlFormatConditionType;
  SetAxisColor: (oColor: ApiColor) => void;
  SetAxisPosition: (position: XlDataBarAxisPosition) => void;
  SetBarBorderColor: (oColor: ApiColor) => void;
  SetBarColor: (oColor: ApiColor) => void;
  SetBarFillType: (fillType: XlDataBarFillType) => void;
  SetDirection: (direction: XlReadingOrder) => void;
  SetMaxPointType: (type: XlConditionValueTypes) => void;
  SetMaxPointValue: (value: string | number) => void;
  SetMinPointType: (type: XlConditionValueTypes) => void;
  SetMinPointValue: (value: string | number) => void;
  SetNegativeBarColor: (oColor: ApiColor) => void;
  SetNegativeBorderColor: (oColor: ApiColor) => void;
  SetPercentMax: (percent: number) => void;
  SetPercentMin: (percent: number) => void;
  SetShowValue: (showValue: boolean) => void;
}

export interface ApiDrawing {
  GetClassType: () => "drawing";
  GetHeight: () => EMU;
  GetLockValue: (sType: DrawingLockType) => boolean;
  GetParentSheet: () => ApiWorksheet | null | undefined;
  GetRotation: () => number;
  GetWidth: () => EMU;
  Select: () => void;
  SetLockValue: (sType: DrawingLockType, bValue: boolean) => boolean;
  SetPosition: (nFromCol: number, nColOffset: EMU, nFromRow: number, nRowOffset: EMU) => void;
  SetRotation: (nRotAngle: number) => boolean;
  SetSize: (nWidth: EMU, nHeight: EMU) => void;
}

export interface ApiFont {
  GetBold: () => boolean | null;
  GetColor: () => ApiColor | null;
  GetItalic: () => boolean | null;
  GetName: () => string | null;
  GetParent: () => ApiCharacters;
  GetSize: () => number | null;
  GetStrikethrough: () => boolean | null;
  GetSubscript: () => boolean | null;
  GetSuperscript: () => boolean | null;
  GetUnderline: () => XlUnderlineStyle | null;
  SetBold: (isBold: boolean) => void;
  SetColor: (Color: ApiColor) => void;
  SetItalic: (isItalic: boolean) => void;
  SetName: (FontName: string) => void;
  SetSize: (Size: number) => void;
  SetStrikethrough: (isStrikethrough: boolean) => void;
  SetSubscript: (isSubscript: boolean) => void;
  SetSuperscript: (isSuperscript: boolean) => void;
  SetUnderline: (Underline: XlUnderlineStyle) => void;
}

export interface ApiFormatCondition {
  Delete: () => void;
  GetAppliesTo: () => ApiRange | null;
  GetDateOperator: () => XlTimePeriods | null;
  GetFillColor: () => ApiColor|'No Fill';
  GetFont: () => ApiFont | null;
  GetFormula1: () => string;
  GetFormula2: () => string;
  GetNumberFormat: () => string;
  GetOperator: () => XlFormatConditionOperator;
  GetParent: () => ApiRange;
  GetPriority: () => number;
  GetPTCondition: () => PTCondition | null;
  GetScopeType: () => XlPivotConditionScope;
  GetText: () => boolean;
  GetTextOperator: () => XlContainsOperator | null;
  GetType: () => XlFormatConditionType;
  Modify: (Type: XlFormatConditionType, Operator: XlFormatConditionOperator, Formula1: string | number | ApiRange, Formula2: string | number | ApiRange) => ApiFormatCondition | null;
  ModifyAppliesToRange: (Range: ApiRange) => void;
  SetBorders: (bordersIndex: BordersIndex, lineStyle: LineStyle, oColor: ApiColor) => void;
  SetDateOperator: (DateOperator: XlTimePeriods) => void;
  SetFillColor: (oColor: ApiColor) => void;
  SetFirstPriority: () => void;
  SetLastPriority: () => void;
  SetNumberFormat: (NumberFormat: any) => void;
  SetPriority: (Priority: number) => void;
  SetScopeType: (ScopeType: XlPivotConditionScope) => void;
  SetText: (Text: string) => void;
  SetTextOperator: (TextOperator: XlContainsOperator) => void;
}

export interface ApiFormatConditions {
  Add: (Type: any, Operator: any, Formula1: any, Formula2: any) => ApiValidation | null;
  AddAboveAverage: () => ApiAboveAverage | null;
  AddColorScale: (ColorScaleType: number) => ApiColorScale | null;
  AddDatabar: () => ApiDatabar | null;
  AddIconSetCondition: () => ApiIconSetCondition | null;
  AddTop10: () => ApiTop10 | null;
  AddUniqueValues: () => ApiUniqueValues | null;
  Delete: () => void;
  GetCount: () => number;
  GetItem: (index: number) => ApiFormatCondition | null;
  GetParent: () => ApiRange;
}

export interface ApiFreezePanes {
  FreezeAt: (frozenRange: ApiRange | string) => void;
  FreezeColumns: (count: number | null | undefined) => void;
  FreezeRows: (count: number | null | undefined) => void;
  GetLocation: () => ApiRange | null;
  Unfreeze: () => void;
}

export interface ApiIconCriterion {
  GetIcon: () => XlIcon | null;
  GetIndex: () => number;
  GetOperator: () => string | null;
  GetValue: () => string | number | null;
  SetIcon: (icon: XlIcon) => void;
  SetOperator: (operator: string) => void;
  SetType: (type: XlConditionValueTypes) => void;
  SetValue: (value: string | number) => void;
}

export interface ApiIconSetCondition {
  GetFormula: () => string;
  GetIconCriteria: () => ApiIconCriterion[] | null;
  GetPercentileValues: () => boolean;
  GetReverseOrder: () => boolean | null;
  GetShowIconOnly: () => boolean | null;
  GetType: () => ApiRange;
  SetIconSet: (iconSet: XlIconSet) => boolean;
  SetPercentileValues: (percentileValues: boolean) => boolean;
  SetReverseOrder: (reverse: boolean) => boolean;
  SetShowIconOnly: (showIconOnly: boolean) => boolean;
}

export interface ApiImage {
  GetClassType: () => "image";
}

export interface ApiName {
  Delete: () => void;
  GetName: () => string;
  GetRefersTo: () => string;
  GetRefersToRange: () => ApiRange;
  SetName: (sName: string) => boolean;
  SetRefersTo: (sRef: string) => void;
}

export interface ApiOleObject {
  GetApplicationId: () => string;
  GetClassType: () => "oleObject";
  GetData: () => string;
  SetApplicationId: (sAppId: string) => boolean;
  SetData: (sData: string) => boolean;
}

export interface ApiPivotDataField {
  GetCaption: () => string;
  GetFunction: () => DataConsolidateFunctionType;
  GetIndex: () => number;
  GetName: () => string;
  GetNumberFormat: () => string | null;
  GetOrientation: () => PivotFieldOrientationType;
  GetPivotField: () => ApiPivotField;
  GetPosition: () => number;
  GetValue: () => string;
  Move: (type: PivotMoveFieldType | PivotFieldOrientationType, index: number) => void;
  Remove: () => void;
  SetCaption: (caption: string) => void;
  SetFunction: (func: any) => void;
  SetName: (name: string) => void;
  SetNumberFormat: (format: string) => void;
  SetPosition: (position: number) => void;
  SetValue: (name: string) => void;
}

export interface ApiPivotField {
  AutoSort: (order: SortOrder, field: string) => void;
  ClearAllFilters: () => void;
  ClearLabelFilters: () => void;
  ClearManualFilters: () => void;
  ClearValueFilters: () => void;
  GetCaption: () => string;
  GetCurrentPage: () => string | number;
  GetDragToColumn: () => boolean;
  GetDragToData: () => boolean;
  GetDragToPage: () => boolean;
  GetDragToRow: () => boolean;
  GetIndex: () => number;
  GetLayoutBlankLine: () => boolean;
  GetLayoutCompactRow: () => boolean;
  GetLayoutForm: () => PivotLayoutType;
  GetLayoutPageBreak: () => boolean;
  GetLayoutSubtotalLocation: () => LayoutSubtotalLocationType;
  GetLayoutSubtotals: () => boolean;
  GetName: () => string;
  GetOrientation: () => PivotFieldOrientationType;
  GetParent: () => ApiPivotTable;
  GetPivotFilters: () => ApiPivotFilters;
  GetPivotItems: (index: number) => ApiPivotItem[] | ApiPivotItem | null;
  GetPosition: () => number;
  GetRepeatLabels: () => boolean;
  GetShowAllItems: () => boolean;
  GetShowingInAxis: () => boolean;
  GetSourceName: () => string;
  GetSubtotalName: () => string;
  GetSubtotals: () => PivotFieldSubtotals;
  GetTable: () => ApiPivotTable;
  GetValue: () => string;
  Move: (type: PivotMoveFieldType | PivotFieldOrientationType, index: number | undefined) => void;
  Remove: () => void;
  SetCaption: (caption: string) => void;
  SetDragToColumn: (flag: boolean) => void;
  SetDragToData: (flag: boolean) => void;
  SetDragToPage: (flag: boolean) => void;
  SetDragToRow: (flag: boolean) => void;
  SetLayoutBlankLine: (insert: boolean) => void;
  SetLayoutCompactRow: (compact: boolean) => void;
  SetLayoutForm: (type: PivotLayoutType) => void;
  SetLayoutPageBreak: (insert: boolean) => void;
  SetLayoutSubtotalLocation: (type: LayoutSubtotalLocationType) => void;
  SetLayoutSubtotals: (show: boolean) => void;
  SetName: (name: string) => void;
  SetOrientation: (type: PivotFieldOrientationType) => void;
  SetPosition: (position: number) => void;
  SetRepeatLabels: (repeat: boolean) => void;
  SetShowAllItems: (show: boolean) => void;
  SetSubtotalName: (caption: string) => void;
  SetSubtotals: (subtotals: PivotFieldSubtotals) => void;
  SetValue: (name: string) => void;
}

export interface ApiPivotFilters {
  Add: (field: ApiPivotField) => void;
}

export interface ApiPivotItem {
  GetCaption: () => string;
  GetName: () => string;
  GetParent: () => ApiPivotField;
  GetValue: () => string;
  GetVisible: () => boolean;
  SetVisible: (visible: boolean) => void;
}

export interface ApiPivotTable {
  AddDataField: (field: number | string) => ApiPivotDataField;
  AddFields: (options: PivotTableFieldOptions) => void;
  ClearAllFilters: () => void;
  ClearTable: () => void;
  GetColumnFields: (field: number | string | undefined) => ApiPivotField[];
  GetColumnGrand: () => boolean;
  GetColumnRange: () => ApiRange | null;
  GetData: (items: string[]) => number | null;
  GetDataBodyRange: () => ApiRange;
  GetDataFields: (field: number | string |undefined) => ApiPivotDataField[] | ApiPivotDataField | null;
  GetDescription: () => string;
  GetDisplayFieldCaptions: () => boolean;
  GetDisplayFieldsInReportFilterArea: () => PivotTableFilterAreaInfo;
  GetGrandTotalName: () => string;
  GetHiddenFields: () => ApiPivotField[];
  GetName: () => string;
  GetPageFields: (field: number | string |undefined) => ApiPivotField[];
  GetParent: () => ApiWorksheet;
  GetPivotData: (dataField: string, fieldItemsArray: string[]) => ApiRange;
  GetPivotFields: (field: string | number) => ApiPivotField[] | ApiPivotField | ApiPivotDataField | null;
  GetRowFields: (field: number | string |undefined) => ApiPivotField[];
  GetRowGrand: () => boolean;
  GetRowRange: () => ApiRange | null;
  GetSource: () => ApiRange;
  GetStyleName: () => string;
  GetTableRange1: () => ApiRange | null;
  GetTableRange2: () => ApiRange | null;
  GetTableStyleColumnHeaders: () => boolean;
  GetTableStyleColumnStripes: () => boolean;
  GetTableStyleRowHeaders: () => boolean;
  GetTableStyleRowStripes: () => boolean;
  GetTitle: () => string;
  GetVisibleFields: () => ApiPivotField[];
  MoveField: (identifier: any, type: any, index: any) => void;
  PivotValueCell: (rowLine: number, colLine: number) => number | string | null;
  RefreshTable: () => void;
  RemoveField: (identifier: number | string) => void;
  Select: () => void;
  SetColumnGrand: (show: boolean) => void;
  SetDescription: (description: string) => void;
  SetDisplayFieldCaptions: (show: boolean) => void;
  SetDisplayFieldsInReportFilterArea: (type: FieldsInReportFilterType, fields: number) => void;
  SetGrandTotalName: (name: string) => void;
  SetLayoutBlankLine: (insert: boolean) => void;
  SetLayoutSubtotals: (show: boolean) => void;
  SetName: (name: string) => void;
  SetRepeatAllLabels: (repeat: boolean) => void;
  SetRowAxisLayout: (type: PivotLayoutType, compact: boolean) => void;
  SetRowGrand: (show: boolean) => void;
  SetSource: (source: ApiRange) => void;
  SetStyleName: (name: string) => void;
  SetSubtotalLocation: (type: any) => void;
  SetTableStyleColumnHeaders: (show: boolean) => void;
  SetTableStyleColumnStripes: (show: boolean) => void;
  SetTableStyleRowHeaders: (show: boolean) => void;
  SetTableStyleRowStripes: (show: boolean) => void;
  SetTitle: (title: string) => void;
  ShowDetails: (rowLine: number, colLine: number) => boolean;
  Update: () => void;
}

export interface ApiProtectedRange {
  AddUser: (sId: any, sName: any, protectedRangeUserType: any) => ApiProtectedRangeUserInfo | null;
  DeleteUser: (sId: string) => boolean;
  GetAllUsers: () => ApiProtectedRangeUserInfo[] | null;
  GetUser: (sId: string) => ApiProtectedRangeUserInfo | null;
  SetAnyoneType: (protectedRangeUserType: ProtectedRangeUserType) => boolean;
  SetRange: (sRange: string) => boolean;
  SetTitle: (sTitle: any) => boolean;
}

export interface ApiProtectedRangeUserInfo {
  GetId: () => string | null;
  GetName: () => string | null;
  GetType: () => ProtectedRangeUserType;
}

export interface ApiRange {
  AddComment: (sText: string, sAuthor: string) => ApiComment | null;
  AutoFit: (bRows: boolean, bCols: boolean) => void;
  Clear: () => void;
  ClearContents: () => void;
  ClearFormats: () => void;
  ClearHyperlinks: () => void;
  Copy: (destination: ApiRange | null | undefined) => void;
  Cut: (destination: ApiRange | null | undefined) => void;
  Delete: (shift: DeleteShiftDirection) => void;
  End: (direction: Direction) => ApiRange;
  Find: (oSearchData: any) => ApiRange | null;
  FindNext: (After: ApiRange) => ApiRange | null;
  FindPrevious: (Before: ApiRange) => ApiRange | null;
  ForEach: (fCallback: any) => ApiRange | null;
  GetAddress: (RowAbs: boolean, ColAbs: boolean, RefStyle: string, External: boolean, RelativeTo: ApiRange) => string | null;
  GetAreas: () => ApiAreas;
  GetCells: (row: number, col: number) => ApiRange;
  GetCellsCount: () => number;
  GetCharacters: (Start: number, Length: number) => ApiCharacters;
  GetClassType: () => "range";
  GetCol: () => number;
  GetCols: (nCol: number) => ApiRange | null;
  GetColumnsCount: () => number;
  GetColumnWidth: () => number;
  GetComment: () => ApiComment | null;
  GetCount: () => number;
  GetCurrentRegion: () => ApiRange | null;
  GetDefName: () => ApiName;
  GetEntireColumn: () => ApiRange | null;
  GetEntireRow: () => ApiRange | null;
  GetFillColor: () => ApiColor|'No Fill';
  GetFormatConditions: () => ApiValidation;
  GetFormula: () => string | string[][];
  GetFormulaArray: () => string | null;
  GetHidden: () => boolean;
  GetNumberFormat: () => string | null;
  GetOrientation: () => Angle;
  GetPivotTable: () => ApiPivotTable | null;
  GetRange: (cell1: string | ApiRange, cell2: string | ApiRange) => ApiRange | null;
  GetRow: () => number;
  GetRowHeight: () => pt;
  GetRows: (nRow: number) => ApiRange | null;
  GetRowsCount: () => number;
  GetText: () => string | string[][];
  GetValue: () => string | string[][];
  GetValue2: () => string | string[][];
  GetWorksheet: () => ApiWorksheet;
  GetWrapText: () => boolean;
  Insert: (shift: string) => void;
  Merge: (isAcross: boolean) => void;
  Offset: (rowOffset: number, columnOffset: number) => ApiRange | null;
  Paste: (rangeFrom: ApiRange) => void;
  PasteSpecial: (sPasteType: PasteType, sPasteSpecialOperation: PasteSpecialOperation, bSkipBlanks: boolean, bTranspose: boolean) => void;
  Replace: (oReplaceData: ReplaceData) => ApiRange | null;
  Resize: (rowSize: number, columnSize: number) => ApiRange | null;
  Select: () => void;
  SetAlignHorizontal: (sAlignment: 'left' | 'right' | 'center' | 'justify') => boolean;
  SetAlignVertical: (sAligment: 'center' | 'bottom' | 'top' | 'distributed' | 'justify') => boolean;
  SetAutoFilter: (Field: any, Criteria1: any, Operator: any, Criteria2: any, VisibleDropDown: any) => void;
  SetBold: (isBold: boolean) => void;
  SetBorders: (bordersIndex: BordersIndex, lineStyle: LineStyle, oColor: ApiColor) => void;
  SetColumnWidth: (nWidth: number) => void;
  SetFillColor: (oColor: ApiColor) => void;
  SetFontColor: (oColor: ApiColor) => void;
  SetFontName: (sName: string) => void;
  SetFontSize: (nSize: number) => void;
  SetFormulaArray: (data: string | boolean | number) => boolean;
  SetHidden: (isHidden: boolean) => void;
  SetItalic: (isItalic: boolean) => void;
  SetNumberFormat: (sFormat: string) => void;
  SetOffset: (nRow: number, nCol: number) => void;
  SetOrientation: (angle: Angle) => void;
  SetReadingOrder: (direction: 'context' | 'ltr' | 'rtl') => void;
  SetRowHeight: (nHeight: pt) => void;
  SetSort: (key1: ApiRange | string, sSortOrder1: SortOrder, key2: ApiRange | string, sSortOrder2: SortOrder, key3: ApiRange | string, sSortOrder3: SortOrder, sHeader: SortHeader, sOrientation: SortOrientation) => void;
  SetStrikeout: (isStrikeout: boolean) => void;
  SetUnderline: (undelineType: 'none' | 'single' | 'singleAccounting' | 'double' | 'doubleAccounting') => void;
  SetValue: (data: string | boolean | number | (string | boolean | number)[] | ((string | boolean | number)[])[]) => boolean;
  SetWrap: (isWrap: boolean) => void;
  UnMerge: () => void;
}

export interface ApiShape {
  GetClassType: () => "shape";
  GetContent: () => ApiDocumentContent | null | undefined;
  GetDocContent: () => ApiDocumentContent | null | undefined;
  GetGeometry: () => ApiGeometry;
  SetGeometry: (oGeometry: ApiGeometry) => boolean;
  SetVerticalTextAlign: (sVerticalAlign: "top" | "center" | "bottom") => boolean;
}

export interface ApiTheme {
  GetClassType: () => "theme";
  GetName: () => string;
}

export interface ApiTop10 {
  GetDupeUnique: () => ApiRange;
  GetPercent: () => boolean;
  GetRank: () => number;
  GetTopBottom: () => XlCalcFor;
  GetType: () => XlFormatConditionType;
  SetPercent: (percent: boolean) => void;
  SetRank: (rank: number) => void;
  SetTopBottom: (topBottom: XlTopBottom) => void;
}

export interface ApiUniqueValues {
  GetType: () => XlFormatConditionType;
  SetDupeUnique: (dupeUnique: XlDuplicateValues) => void;
}

export interface ApiWorkbook {
  GetActiveChart: () => ApiChart | null;
  GetActiveSheet: () => ApiWorksheet;
  GetAllPivotTables: () => ApiPivotTable[];
  GetCustomProperties: () => ApiCustomProperties;
  GetName: () => string;
  GetSheets: () => ApiWorksheet[];
  GetTheme: () => ApiTheme;
  Save: () => void;
}

export interface ApiWorksheet {
  AddChart: (sDataRange: string, bInRows: boolean, sType: ChartType, nStyleIndex: number, nExtX: EMU, nExtY: EMU, nFromCol: number, nColOffset: EMU, nFromRow: number, nRowOffset: EMU) => ApiChart | null;
  AddDefName: (sName: string, sRef: string, isHidden: boolean) => boolean;
  AddImage: (sImageSrc: string, nWidth: EMU, nHeight: EMU, nFromCol: number, nColOffset: EMU, nFromRow: number, nRowOffset: EMU) => ApiImage;
  AddOleObject: (sImageSrc: string, nWidth: EMU, nHeight: EMU, sData: string, sAppId: string, nFromCol: number, nColOffset: EMU, nFromRow: number, nRowOffset: EMU) => ApiOleObject;
  AddProtectedRange: (sTitle: string, sDataRange: string) => ApiProtectedRange | null;
  AddShape: (sType: ShapeType, nWidth: EMU, nHeight: EMU, oFill: ApiFill, oStroke: ApiStroke, nFromCol: number, nColOffset: EMU, nFromRow: number, nRowOffset: EMU) => ApiShape;
  AddWordArt: (oTextPr: ApiTextPr, sText: string, sTransform: TextTransform, oFill: ApiFill, oStroke: ApiStroke, nRotAngle: number, nWidth: EMU, nHeight: EMU, nFromCol: number, nFromRow: number, nColOffset: EMU, nRowOffset: EMU) => ApiDrawing;
  Delete: () => void;
  FormatAsTable: (sRange: string) => void;
  GetActiveCell: () => ApiRange;
  GetAllCharts: () => ApiChart[];
  GetAllDrawings: () => Drawing[];
  GetAllImages: () => ApiImage[];
  GetAllOleObjects: () => ApiOleObject[];
  GetAllPivotTables: () => ApiPivotTable[];
  GetAllProtectedRanges: () => ApiProtectedRange[] | null;
  GetAllShapes: () => ApiShape[];
  GetBottomMargin: () => number;
  GetCells: (row: number, col: number) => ApiRange | null;
  GetCols: (sRange: string) => ApiRange;
  GetComments: () => ApiComment[];
  GetCustomXmlParts: () => ApiCustomXmlParts|null;
  GetDefName: (defName: string) => ApiName | null;
  GetDefNames: () => ApiName[];
  GetFreezePanes: () => ApiFreezePanes;
  GetIndex: () => number;
  GetLeftMargin: () => number;
  GetName: () => string;
  GetPageOrientation: () => PageOrientation;
  GetPivotByName: (name: string) => ApiPivotTable|null;
  GetPrintGridlines: () => boolean;
  GetPrintHeadings: () => boolean;
  GetProtectedRange: (sTitle: string) => ApiProtectedRange | null;
  GetRange: (Range1: string | ApiRange, Range2: string | ApiRange) => ApiRange | null;
  GetRangeByNumber: (nRow: number, nCol: number) => ApiRange;
  GetRightMargin: () => number;
  GetRows: (value: string | number) => ApiRange | null;
  GetSelection: () => ApiRange;
  GetTopMargin: () => number;
  GetUsedRange: () => ApiRange;
  GetVisible: () => boolean;
  Move: (before: ApiWorksheet, after: ApiWorksheet) => void;
  Paste: (destination: ApiRange | null | undefined) => void;
  RefreshAllPivots: () => void;
  ReplaceCurrentImage: (sImageUrl: string, nWidth: EMU, nHeight: EMU) => void;
  SetActive: () => void;
  SetBottomMargin: (nPoints: number) => void;
  SetColumnWidth: (nColumn: number, nWidth: number, bWithotPaddings: boolean) => void;
  SetDisplayGridlines: (isDisplayed: boolean) => void;
  SetDisplayHeadings: (isDisplayed: boolean) => void;
  SetHyperlink: (sRange: string, sAddress: string, subAddress: string, sScreenTip: string, sTextToDisplay: string) => void;
  SetLeftMargin: (nPoints: number) => void;
  SetName: (sName: string) => void;
  SetPageOrientation: (sPageOrientation: PageOrientation) => void;
  SetPrintGridlines: (bPrint: boolean) => void;
  SetPrintHeadings: (bPrint: boolean) => void;
  SetRightMargin: (nPoints: number) => void;
  SetRowHeight: (nRow: number, nHeight: number) => void;
  SetTopMargin: (nPoints: number) => void;
  SetVisible: (isVisible: boolean) => void;
}

export interface ApiWorksheetFunction {
  ABS: (arg1: ApiRange | ApiName | number) => number;
  ACCRINT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number, arg8: ApiRange | ApiName | number) => number;
  ACCRINTM: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  ACOS: (arg1: ApiRange | ApiName | number) => number;
  ACOSH: (arg1: ApiRange | ApiName | number) => number;
  ACOT: (arg1: ApiRange | ApiName | number) => number;
  ACOTH: (arg1: ApiRange | ApiName | number) => number;
  AGGREGATE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: number | ApiRange | number[], args: number | ApiRange | number[]) => number;
  AMORDEGRC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number) => number;
  AMORLINC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number) => number;
  AND: (args: number | string | ApiRange | boolean | ApiName) => boolean;
  ARABIC: (arg1: ApiRange | ApiName | string) => number;
  ASC: (arg1: any) => number | string | boolean;
  ASIN: (arg1: ApiRange | ApiName | number) => number;
  ASINH: (arg1: ApiRange | ApiName | number) => number;
  ATAN: (arg1: ApiRange | ApiName | number) => number;
  ATAN2: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ATANH: (arg1: ApiRange | ApiName | number) => number;
  AVEDEV: (args: ApiRange | ApiName | number | number[]) => number;
  AVERAGE: (args: ApiRange | ApiName | number | number[]) => number;
  AVERAGEA: (args: ApiRange | ApiName | number | string | number[]) => number;
  AVERAGEIF: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  AVERAGEIFS: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName, arg4: ApiRange | ApiName | number | string, arg5: ApiRange | ApiName) => number;
  BASE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  BESSELI: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BESSELJ: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BESSELK: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BESSELY: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BETA_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  BETA_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  BETADIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  BETAINV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  BIN2DEC: (arg1: ApiRange | ApiName | number) => number;
  BIN2HEX: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BIN2OCT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BINOM_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  BINOM_DIST_RANGE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  BINOM_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  BINOMDIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  BITAND: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BITLSHIFT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BITOR: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BITRSHIFT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  BITXOR: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CEILING: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CEILING_MATH: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  CEILING_PRECISE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CHAR: (arg1: ApiRange | ApiName | number) => string;
  CHIDIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CHIINV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CHISQ_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => number;
  CHISQ_DIST_RT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CHISQ_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CHISQ_INV_RT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  CHITEST: (arg1: any, arg2: any) => number | string | boolean;
  CHOOSE: (arg1: ApiRange | ApiName | number, args: number | string | ApiRange | ApiName) => number;
  CLEAN: (arg1: ApiRange | ApiName | string) => string;
  CODE: (arg1: ApiRange | ApiName | string) => number;
  COLUMNS: (arg1: ApiRange | ApiName | number[]) => number;
  COMBIN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  COMBINA: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  COMPLEX: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | string) => number;
  CONCATENATE: (arg_n: ApiRange | ApiName | string) => string;
  CONFIDENCE: (arg1: any, arg2: any, arg3: any) => number | string | boolean;
  CONFIDENCE_NORM: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  CONFIDENCE_T: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  CONVERT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | string, arg3: ApiRange | ApiName | string) => number;
  COS: (arg1: ApiRange | ApiName | number) => number;
  COSH: (arg1: ApiRange | ApiName | number) => number;
  COT: (arg1: ApiRange | ApiName | number) => number;
  COTH: (arg1: ApiRange | ApiName | number) => number;
  COUNT: () => number | string | boolean;
  COUNTA: (args: string | number | boolean | (string | number | boolean)[] | ApiRange | ApiName) => number;
  COUNTBLANK: (arg1: ApiRange | ApiName) => number;
  COUNTIF: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string) => number;
  COUNTIFS: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName, arg4: ApiRange | ApiName | number | string) => number;
  COUPDAYBS: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  COUPDAYS: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  COUPDAYSNC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  COUPNCD: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  COUPNUM: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  COUPPCD: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  CRITBINOM: (arg1: any, arg2: any, arg3: any) => number | string | boolean;
  CSC: (arg1: ApiRange | ApiName | number) => number;
  CSCH: (arg1: ApiRange | ApiName | number) => number;
  CUMIPMT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  CUMPRINC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  DATE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  DATEVALUE: (arg1: ApiRange | ApiName | string) => number;
  DAVERAGE: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DAY: (arg1: ApiRange | ApiName | number) => number;
  DAYS: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  DAYS360: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => number;
  DB: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  DCOUNT: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DCOUNTA: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DDB: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  DEC2BIN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  DEC2HEX: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  DEC2OCT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  DECIMAL: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number) => number;
  DEGREES: (arg1: ApiRange | ApiName | number) => number;
  DELTA: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  DEVSQ: (args: ApiRange | ApiName | number | number[]) => number;
  DGET: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DISC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  DMAX: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DMIN: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DOLLAR: (arg1: ApiRange | ApiName | number | string, arg2: ApiRange | ApiName | number) => string;
  DOLLARDE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  DOLLARFR: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  DPRODUCT: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DSTDEV: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DSTDEVP: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DSUM: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DURATION: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  DVAR: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  DVARP: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  ECMA_CEILING: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  EDATE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  EFFECT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  EOMONTH: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ERF: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ERF_PRECISE: (arg1: ApiRange | ApiName | number) => number;
  ERFC: (arg1: ApiRange | ApiName | number) => number;
  ERFC_PRECISE: (arg1: ApiRange | ApiName | number) => number;
  ERROR_TYPE: (arg1: any) => number;
  EVEN: (arg1: ApiRange | ApiName | number) => number;
  EXACT: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | string) => boolean;
  EXP: (arg1: ApiRange | ApiName | number) => number;
  EXPON_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => number;
  EXPONDIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => number;
  F_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  F_DIST_RT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  F_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  F_INV_RT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  FACT: (arg1: ApiRange | ApiName | number) => number;
  FACTDOUBLE: (arg1: ApiRange | ApiName | number) => number;
  FALSE: () => boolean;
  FDIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  FIND: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | string, arg3: ApiRange | ApiName | number) => number;
  FINDB: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | string, arg3: ApiRange | ApiName | number) => number;
  FINV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  FISHER: (arg1: ApiRange | ApiName | number) => number;
  FISHERINV: (arg1: ApiRange | ApiName | number) => number;
  FIXED: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => string;
  FLOOR: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  FLOOR_MATH: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  FLOOR_PRECISE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  FORECAST_ETS: (arg1: any, arg2: any, arg3: any, arg4: any, arg5: any, arg6: any) => number | string | boolean;
  FORECAST_ETS_CONFINT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number[], arg3: ApiRange | ApiName, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number) => number;
  FORECAST_ETS_SEASONALITY: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  FORECAST_ETS_STAT: (arg1: any, arg2: any, arg3: any, arg4: any, arg5: any, arg6: any) => number;
  FREQUENCY: (arg1: any, arg2: any) => number | string | boolean;
  FV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  FVSCHEDULE: (arg1: ApiRange | ApiName | number, arg2: number[] | ApiRange | ApiName) => number;
  GAMMA: (arg1: any) => number | string | boolean;
  GAMMA_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  GAMMA_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  GAMMADIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  GAMMAINV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  GAMMALN: (arg1: ApiRange | ApiName | number) => number;
  GAMMALN_PRECISE: (arg1: ApiRange | ApiName | number) => number;
  GAUSS: (arg1: ApiRange | ApiName | number) => number;
  GCD: (args: ApiRange | ApiName | number) => number;
  GEOMEAN: (args: ApiRange | number[] | ApiName) => number;
  GESTEP: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  GROWTH: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number[], arg3: ApiRange | ApiName | number[], arg4: ApiRange | ApiName | boolean) => number;
  HARMEAN: (args: ApiRange | number[] | ApiName) => number;
  HEX2BIN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  HEX2DEC: (arg1: ApiRange | ApiName | number) => number;
  HEX2OCT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  HLOOKUP: (arg1: number | string | ApiRange | ApiName, arg2: ApiRange | ApiName, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number | string;
  HOUR: (arg1: ApiRange | ApiName | number | string) => number;
  HYPERLINK: (arg1: string | ApiRange | ApiName, arg2: string | ApiRange | number | ApiName) => string;
  HYPGEOM_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | boolean) => number;
  HYPGEOMDIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  IF: (arg1: number | string | ApiRange | ApiName | boolean, arg2: number | string | ApiRange | ApiName | boolean, arg3: ApiRange | ApiName | number | string | boolean) => number | string | boolean;
  IFERROR: (arg1: ApiRange | ApiName | number | string | boolean, arg2: ApiRange | ApiName | number | string | boolean) => number | string | boolean;
  IFNA: (arg1: ApiRange | ApiName | number | string | boolean, arg2: ApiRange | ApiName | number | string | boolean) => number | string | boolean;
  IMABS: (arg1: ApiRange | ApiName | number) => number;
  IMAGINARY: (arg1: ApiRange | ApiName | number) => number;
  IMARGUMENT: (arg1: ApiRange | ApiName | number) => number;
  IMCONJUGATE: (arg1: ApiRange | ApiName | number) => number;
  IMCOS: (arg1: ApiRange | ApiName | number) => number;
  IMCOSH: (arg1: ApiRange | ApiName | number) => number;
  IMCOT: (arg1: ApiRange | ApiName | number) => number;
  IMCSC: (arg1: ApiRange | ApiName | number) => number;
  IMCSCH: (arg1: ApiRange | ApiName | number) => number;
  IMDIV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  IMEXP: (arg1: ApiRange | ApiName | number) => number;
  IMLN: (arg1: ApiRange | ApiName | number) => number;
  IMLOG10: (arg1: ApiRange | ApiName | number) => number;
  IMLOG2: (arg1: ApiRange | ApiName | number) => number;
  IMPOWER: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  IMPRODUCT: (args: ApiRange | ApiName | string) => number;
  IMREAL: (arg1: ApiRange | ApiName | number) => number;
  IMSEC: (arg1: ApiRange | ApiName | number) => number;
  IMSECH: (arg1: ApiRange | ApiName | number) => number;
  IMSIN: (arg1: ApiRange | ApiName | number) => number;
  IMSINH: (arg1: ApiRange | ApiName | number) => number;
  IMSQRT: (arg1: ApiRange | ApiName | number) => number;
  IMSUB: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  IMSUM: (args: ApiRange | ApiName | string) => number;
  IMTAN: (arg1: ApiRange | ApiName | number) => number;
  INDEX: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number | string;
  INT: (arg1: ApiRange | ApiName | number) => number;
  INTRATE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  IPMT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  IRR: (arg1: number[] | ApiRange, arg2: ApiRange | ApiName | number) => number;
  ISERR: (arg1: number | string | boolean | ApiRange | ApiName) => boolean;
  ISERROR: (arg1: number | string | boolean | ApiRange | ApiName) => boolean;
  ISEVEN: (arg1: ApiRange | ApiName | number) => boolean;
  ISFORMULA: (arg1: ApiRange | ApiName) => boolean;
  ISLOGICAL: (arg1: ApiRange | string | number | boolean | ApiName) => boolean;
  ISNA: (arg1: ApiRange | string | number | boolean | ApiName) => boolean;
  ISNONTEXT: (arg1: ApiRange | string | number | boolean | ApiName) => boolean;
  ISNUMBER: (arg1: ApiRange | string | number | boolean | ApiName) => boolean;
  ISO_CEILING: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ISODD: (arg1: ApiRange | ApiName | number) => boolean;
  ISOWEEKNUM: (arg1: ApiRange | ApiName | number) => number;
  ISPMT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  ISREF: (arg1: ApiRange | string | number | boolean | ApiName) => boolean;
  ISTEXT: (arg1: ApiRange | string | number | boolean | ApiName) => boolean;
  KURT: () => number | string | boolean;
  LARGE: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number) => number;
  LCM: (args: ApiRange | ApiName | number) => number;
  LEFT: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number) => string;
  LEFTB: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number) => string;
  LEN: (arg1: ApiRange | ApiName | string) => number;
  LENB: (arg1: ApiRange | ApiName | string) => number;
  LINEST: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName, arg3: ApiRange | ApiName | boolean, arg4: ApiRange | ApiName | boolean) => number;
  LN: (arg1: ApiRange | ApiName | number) => number;
  LOG: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  LOG10: (arg1: ApiRange | ApiName | number) => number;
  LOGEST: (arg1: ApiRange | ApiName | ApiRange, arg2: ApiRange | ApiName | ApiRange, arg3: ApiRange | ApiName | boolean, arg4: ApiRange | ApiName | boolean) => number;
  LOGINV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  LOGNORM_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  LOGNORM_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  LOGNORMDIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  LOOKUP: (arg1: number | string | boolean | ApiRange | ApiName, arg2: ApiRange | ApiName, arg3: ApiRange | ApiName) => number | string | boolean;
  LOWER: (arg1: ApiRange | ApiName | string) => string;
  MATCH: (arg1: any, arg2: any, arg3: any) => number;
  MAX: (args: number | number[] | ApiRange | ApiName) => number;
  MAXA: (args: number | string | boolean | (number | string | boolean)[] | ApiRange | ApiName) => number;
  MDURATION: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  MEDIAN: (args: number | number[] | ApiRange | ApiName) => number;
  MID: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => string;
  MIDB: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => string;
  MIN: (args: number | number[] | ApiRange | ApiName) => number;
  MINA: (args: number | string | boolean | (number | string | boolean)[] | ApiRange | ApiName) => number;
  MINUTE: (arg1: ApiRange | ApiName | number | string) => number;
  MIRR: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  MOD: (arg1: any, arg2: any) => number | string | boolean;
  MONTH: (arg1: ApiRange | ApiName | number) => number;
  MROUND: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  MULTINOMIAL: (args: ApiRange | ApiName | number) => number;
  MUNIT: (arg1: ApiRange | ApiName | number) => number;
  N: (arg1: ApiRange | ApiName | number | string | boolean) => number;
  NA: () => string;
  NEGBINOM_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  NEGBINOMDIST: (arg1: any, arg2: any, arg3: any) => number | string | boolean;
  NETWORKDAYS: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | number[]) => number;
  NETWORKDAYS_INTL: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number | string, arg4: ApiRange | number[]) => number;
  NOMINAL: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  NORM_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  NORM_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  NORM_S_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | boolean) => number;
  NORM_S_INV: (arg1: ApiRange | ApiName | number) => number;
  NORMDIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  NORMINV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  NORMSDIST: (arg1: ApiRange | ApiName | number) => number;
  NORMSINV: (arg1: ApiRange | ApiName | number) => number;
  NOT: (arg1: ApiRange | ApiName | number | string | boolean) => boolean;
  NOW: () => number;
  NPER: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  NPV: (arg1: ApiRange | ApiName | number, args: number | ApiRange | number[]) => number;
  NUMBERVALUE: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | string, arg3: ApiRange | ApiName | string) => number;
  OCT2BIN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  OCT2DEC: (arg1: ApiRange | ApiName | number) => number;
  OCT2HEX: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ODD: (arg1: ApiRange | ApiName | number) => number;
  ODDFPRICE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number, arg8: ApiRange | ApiName | number, arg9: ApiRange | ApiName | number) => number;
  ODDFYIELD: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number, arg8: ApiRange | ApiName | number, arg9: ApiRange | ApiName | number) => number;
  ODDLPRICE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg8: ApiRange | ApiName | number, arg9: ApiRange | ApiName | number) => number;
  ODDLYIELD: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg8: ApiRange | ApiName | number, arg9: ApiRange | ApiName | number) => number;
  OR: (args: number | string | ApiRange | ApiName | boolean) => boolean;
  PDURATION: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  PERCENTILE: (arg1: any, arg2: any) => number | string | boolean;
  PERCENTILE_EXC: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number) => number;
  PERCENTILE_INC: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number) => number;
  PERCENTRANK: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  PERCENTRANK_EXC: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  PERCENTRANK_INC: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  PERMUT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  PERMUTATIONA: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  PHI: (arg1: ApiRange | ApiName | number) => number;
  PI: () => number;
  PMT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  POISSON: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => number;
  POISSON_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => number;
  POWER: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  PPMT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  PRICE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number) => number;
  PRICEDISC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  PRICEMAT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  PRODUCT: (args: number | ApiRange | number[]) => number;
  PROPER: (arg1: ApiRange | ApiName | string) => string;
  PV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  QUARTILE: (arg1: any, arg2: any) => number | string | boolean;
  QUARTILE_EXC: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number) => number;
  QUARTILE_INC: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number) => number;
  QUOTIENT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  RADIANS: (arg1: ApiRange | ApiName | number) => number;
  RAND: () => number;
  RANDBETWEEN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  RANK: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number[], arg3: ApiRange | ApiName | boolean) => number;
  RANK_AVG: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number[], arg3: ApiRange | ApiName | boolean) => number;
  RANK_EQ: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number[], arg3: ApiRange | ApiName | boolean) => number;
  RATE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  RECEIVED: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  REPLACE: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | string) => string;
  REPLACEB: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | string) => string;
  REPT: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number) => string;
  RIGHT: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number) => string;
  RIGHTB: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | number) => string;
  ROMAN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => string;
  ROUND: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ROUNDDOWN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ROUNDUP: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  ROWS: (arg1: ApiRange | ApiName | (number | string | boolean)[]) => number;
  RRI: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  SEARCH: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | string, arg3: ApiRange | ApiName | number) => number;
  SEARCHB: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | string, arg3: ApiRange | ApiName | number) => number;
  SEC: (arg1: ApiRange | ApiName | number) => number;
  SECH: (arg1: ApiRange | ApiName | number) => number;
  SECOND: (arg1: ApiRange | ApiName | number | string) => number;
  SERIESSUM: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  SHEET: (arg1: string | ApiRange | ApiName) => number;
  SHEETS: (arg1: ApiRange | ApiName) => number;
  SIGN: (arg1: ApiRange | ApiName | number) => number;
  SIN: (arg1: ApiRange | ApiName | number) => number;
  SINH: (arg1: ApiRange | ApiName | number) => number;
  SKEW: () => number | string | boolean;
  SKEW_P: (args: number | ApiName | number[] | ApiRange) => number;
  SLN: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  SMALL: (arg1: any, arg2: any) => number | string | boolean;
  SQRT: (arg1: ApiRange | ApiName | number) => number;
  SQRTPI: (arg1: ApiRange | ApiName | number) => number;
  STANDARDIZE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  STDEV: (args: number[] | number | ApiName | ApiRange) => number;
  STDEV_P: (args: number[] | number | ApiName | ApiRange) => number;
  STDEV_S: (args: number[] | number | ApiName | ApiRange) => number;
  STDEVA: (args: number[] | number | string | boolean | ApiRange | ApiName) => number;
  STDEVP: (args: number[] | number | ApiName | ApiRange) => number;
  STDEVPA: (args: number[] | number | string | boolean | ApiRange | ApiName) => number;
  SUBSTITUTE: (arg1: ApiRange | ApiName | string, arg2: ApiRange | ApiName | string, arg3: ApiRange | ApiName | string, arg4: ApiRange | ApiName | string) => string;
  SUBTOTAL: (arg1: ApiRange | ApiName | number, args: ApiRange | ApiName) => number;
  SUM: (args: ApiRange | ApiName | string | number | boolean | (string | number | boolean)[]) => number;
  SUMIF: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName) => number;
  SUMIFS: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName | number | string, arg3: ApiRange | ApiName, arg4: ApiRange | ApiName | number | string, arg5: ApiRange | ApiName) => number;
  SUMSQ: () => number | string | boolean;
  SYD: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number) => number;
  T: (arg1: ApiRange | ApiName | number | string | boolean) => ApiRange | ApiName | string;
  T_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | boolean) => number;
  T_DIST_2T: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  T_DIST_RT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  T_INV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  T_INV_2T: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  TAN: (arg1: any) => number | string | boolean;
  TANH: (arg1: ApiRange | ApiName | number) => number;
  TBILLEQ: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  TBILLPRICE: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  TBILLYIELD: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  TDIST: (arg1: any, arg2: any, arg3: any) => number | string | boolean;
  TEXT: (arg1: ApiRange | ApiName | number | string, arg2: ApiRange | ApiName | string) => string;
  TIME: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  TIMEVALUE: (arg1: ApiRange | ApiName | string) => number;
  TINV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  TODAY: () => number;
  TRANSPOSE: (arg1: ApiRange | ApiName | (number | string | boolean)[]) => ApiRange;
  TREND: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number[], arg3: ApiRange | ApiName | number[], arg4: ApiRange | ApiName | boolean) => number;
  TRIM: (arg1: ApiRange | ApiName | string) => string;
  TRIMMEAN: (arg1: ApiRange | ApiName | number[], arg2: ApiRange | ApiName | number) => number;
  TRUE: () => boolean;
  TRUNC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  TYPE: (arg1: number | string | boolean | (number | string | boolean)[] | ApiRange | ApiName) => number;
  UNICHAR: (arg1: ApiRange | ApiName | number) => string;
  UNICODE: (arg1: ApiRange | ApiName | string) => number;
  UPPER: (arg1: ApiRange | ApiName | string) => string;
  VALUE: (arg1: ApiRange | ApiName | string) => number;
  VAR: () => number | string | boolean;
  VAR_P: (args: number | ApiName | ApiRange | number[]) => number;
  VAR_S: (args: number | ApiName | ApiRange | number[]) => number;
  VARA: (args: number | string | boolean | (number | string | boolean)[] | ApiRange | ApiName) => number;
  VARP: (args: number | ApiName | ApiRange | number[]) => number;
  VARPA: (args: number | string | boolean | (number | string | boolean)[] | ApiRange | ApiName) => number;
  VDB: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | boolean) => number;
  VLOOKUP: (arg1: number | string | ApiRange | ApiName, arg2: ApiRange | ApiName, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number | string;
  WEEKDAY: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  WEEKNUM: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number) => number;
  WEIBULL: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  WEIBULL_DIST: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | boolean) => number;
  WORKDAY: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number[]) => number;
  WORKDAY_INTL: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number | string, arg4: ApiRange | ApiName | number[]) => number;
  XIRR: (arg1: ApiRange | ApiName, arg2: ApiRange | ApiName, arg3: ApiRange | ApiName | number) => number;
  XNPV: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName, arg3: ApiRange | ApiName) => number;
  XOR: (args: ApiRange | ApiName | boolean | boolean[]) => boolean;
  YEAR: (arg1: ApiRange | ApiName | number) => number;
  YEARFRAC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  YIELD: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number, arg7: ApiRange | ApiName | number) => number;
  YIELDDISC: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number) => number;
  YIELDMAT: (arg1: ApiRange | ApiName | number, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number, arg4: ApiRange | ApiName | number, arg5: ApiRange | ApiName | number, arg6: ApiRange | ApiName | number) => number;
  Z_TEST: (arg1: number[] | ApiRange, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
  ZTEST: (arg1: number[] | ApiRange | ApiName, arg2: ApiRange | ApiName | number, arg3: ApiRange | ApiName | number) => number;
}

export type Aggregation = (1 | 2 | 3 | 4 | 5 | 6 | 7);

export type Angle = ("xlDownward" | "xlHorizontal" | "xlUpward" | "xlVertical");

export type AxisPos = ("top" | "bottom" | "right" | "left");

export type BordersIndex = ("DiagonalDown" | "DiagonalUp" | "Bottom" | "Left" | "Right" | "Top" | "InsideHorizontal" | "InsideVertical");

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

export type DataConsolidateFunctionType = "Average" | "CountNumbers" | "Count" | "Max" | "Min" | "Product" |"StdDev" | "StdDevP" | "Sum" | "Var" | "VarP";

export type DeleteShiftDirection = ("up" | "left");

export type Direction = ("xlUp" | "xlDown" | "xlToRight" | "xlToLeft");

export type DocumentElement = (ApiParagraph);

export type Drawing = (ApiShape | ApiImage | ApiOleObject | ApiChart );

export type ErrorValue = ("#NULL!" | "#DIV/0!" | "#VALUE!" | "#REF!" | "#NAME?" | "#NUM!" | "#N/A" | "#GETTING_DATA");

export type EventType = string;

export type FieldsInReportFilterType = "OverThenDown" | "DownThenOver";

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

export type FreezePaneType = ("row" | "column" | "cell" | null );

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

export type LayoutSubtotalLocationType = "Top" | "Bottom";

export type LineStyle = ("None" | "Double" | "Hair" | "DashDotDot" | "DashDot" | "Dotted" | "Dashed" | "Thin" | "MediumDashDotDot" | "SlantDashDot" | "MediumDashDot" | "MediumDashed" | "Medium" | "Thick");

export interface Macros {
  current: number;
  macrosArray: string[];
}

export type MatchType = ("-1" | "0" | "1");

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

export type PageOrientation = ("xlLandscape" | "xlPortrait");

export type ParagraphContent = (ApiUnsupported | ApiRun | ApiHyperlink);

export type PasteSpecialOperation = ("xlPasteSpecialOperationAdd" | "xlPasteSpecialOperationDivide" | "xlPasteSpecialOperationMultiply"|"xlPasteSpecialOperationNone" | "xlPasteSpecialOperationSubtract" );

export type PasteType = ("xlPasteAll" | "xlPasteAllExceptBorders"| "xlPasteColumnWidths" | "xlPasteComments"| "xlPasteFormats" | "xlPasteFormulas" | "xlPasteFormulasAndNumberFormats"| "xlPasteValues" | "xlPasteValuesAndNumberFormats" );

export type PivotFieldOrientationType = "Rows" | "Columns" | "Filters" | "Values" | "Hidden";

export interface PivotFieldSubtotals {
  Average: boolean;
  Count: boolean;
  CountNumbers: boolean;
  Max: boolean;
  Min: boolean;
  Product: boolean;
  StdDev: boolean;
  StdDevP: boolean;
  Sum: boolean;
  Var: boolean;
  VarP: boolean;
}

export type PivotLayoutType = "Tabular" | "Outline";

export type PivotMoveFieldType = "Up" | "Down" | "Begin" | "End";

export type PivotSubtotalLayoutType = "Hidden" | "Top" | "Bottom";

export interface PivotTableFieldOptions {
  addToTable?: boolean;
  columns?: number | string | number[] | string[];
  pages?: number | string | number[] | string[];
  rows?: number | string | number[] | string[];
}

export interface PivotTableFilterAreaInfo {
  ReportFilterFields: number;
  Type: FieldsInReportFilterType;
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

export type PresetColor = ("aliceBlue" | "antiqueWhite" | "aqua" | "aquamarine" | "azure" | "beige" | "bisque" | "black" |"blanchedAlmond" | "blue" | "blueViolet" | "brown" | "burlyWood" | "cadetBlue" | "chartreuse" | "chocolate"| "coral" | "cornflowerBlue" | "cornsilk" | "crimson" | "cyan" | "darkBlue" | "darkCyan" | "darkGoldenrod" |"darkGray" | "darkGreen" | "darkGrey" | "darkKhaki" | "darkMagenta" | "darkOliveGreen" | "darkOrange" |"darkOrchid" | "darkRed" | "darkSalmon" | "darkSeaGreen" | "darkSlateBlue" | "darkSlateGray" |"darkSlateGrey" | "darkTurquoise" | "darkViolet" | "deepPink" | "deepSkyBlue" | "dimGray" | "dimGrey" |"dkBlue" | "dkCyan" | "dkGoldenrod" | "dkGray" | "dkGreen" | "dkGrey" | "dkKhaki" | "dkMagenta" |"dkOliveGreen" | "dkOrange" | "dkOrchid" | "dkRed" | "dkSalmon" | "dkSeaGreen" | "dkSlateBlue" |"dkSlateGray" | "dkSlateGrey" | "dkTurquoise" | "dkViolet" | "dodgerBlue" | "firebrick" | "floralWhite" |"forestGreen" | "fuchsia" | "gainsboro" | "ghostWhite" | "gold" | "goldenrod" | "gray" | "green" |"greenYellow" | "grey" | "honeydew" | "hotPink" | "indianRed" | "indigo" | "ivory" | "khaki" | "lavender" |"lavenderBlush" | "lawnGreen" | "lemonChiffon" | "lightBlue" | "lightCoral" | "lightCyan" |"lightGoldenrodYellow" | "lightGray" | "lightGreen" | "lightGrey" | "lightPink" | "lightSalmon" |"lightSeaGreen" | "lightSkyBlue" | "lightSlateGray" | "lightSlateGrey" | "lightSteelBlue" | "lightYellow" |"lime" | "limeGreen" | "linen" | "ltBlue" | "ltCoral" | "ltCyan" | "ltGoldenrodYellow" | "ltGray" |"ltGreen" | "ltGrey" | "ltPink" | "ltSalmon" | "ltSeaGreen" | "ltSkyBlue" | "ltSlateGray" | "ltSlateGrey"|"ltSteelBlue" | "ltYellow" | "magenta" | "maroon" | "medAquamarine" | "medBlue" | "mediumAquamarine" |"mediumBlue" | "mediumOrchid" | "mediumPurple" | "mediumSeaGreen" | "mediumSlateBlue" |"mediumSpringGreen" | "mediumTurquoise" | "mediumVioletRed" | "medOrchid" | "medPurple" | "medSeaGreen" |"medSlateBlue" | "medSpringGreen" | "medTurquoise" | "medVioletRed" | "midnightBlue" | "mintCream" |"mistyRose" | "moccasin" | "navajoWhite" | "navy" | "oldLace" | "olive" | "oliveDrab" | "orange" |"orangeRed" | "orchid" | "paleGoldenrod" | "paleGreen" | "paleTurquoise" | "paleVioletRed" | "papayaWhip"|"peachPuff" | "peru" | "pink" | "plum" | "powderBlue" | "purple" | "red" | "rosyBrown" | "royalBlue" |"saddleBrown" | "salmon" | "sandyBrown" | "seaGreen" | "seaShell" | "sienna" | "silver" | "skyBlue" |"slateBlue" | "slateGray" | "slateGrey" | "snow" | "springGreen" | "steelBlue" | "tan" | "teal" |"thistle" | "tomato" | "turquoise" | "violet" | "wheat" | "white" | "whiteSmoke" | "yellow" |"yellowGreen");

export type ProtectedRangeUserType = ("CanEdit" | "CanView" | "NotView");

export type ReferenceStyle = ('xlA1' | 'xlR1C1');

export interface ReplaceData {
  LookAt: XlLookAt;
  MatchCase: boolean;
  ReplaceAll: boolean;
  Replacement: string;
  SearchDirection: XlSearchDirection;
  SearchOrder: XlSearchOrder;
  What: string | undefined;
}

export type ReplaceImageMode = ("fill" | "fit" | "original" | "stretch");

export interface SearchData {
  After: ApiRange;
  LookAt: XlLookAt;
  LookIn: XlFindLookIn;
  MatchCase: boolean;
  SearchDirection: XlSearchDirection;
  SearchOrder: XlSearchOrder;
  What: string | undefined;
}

export type SelectionType = ("none" | "text" | "drawing" | "slide");

export type SortHeader = ("xlNo" | "xlYes");

export type SortOrder = ("xlAscending" | "xlDescending");

export type SortOrientation = ("xlSortColumns" | "xlSortRows");

export type StatisticType = (1 | 2 | 3 | 4 | 5 | 6 | 7 | 8);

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

export type ValidationAlertStyle = ("xlValidAlertStop" | "xlValidAlertWarning" | "xlValidAlertInformation");

export type ValidationOperator = ("xlBetween" | "xlNotBetween" | "xlEqual" | "xlNotEqual" |"xlGreater" | "xlLess" | "xlGreaterEqual" | "xlLessEqual");

export type ValidationType = ("xlValidateInputOnly" | "xlValidateWholeNumber" | "xlValidateDecimal" |"xlValidateList" | "xlValidateDate" | "xlValidateTime" | "xlValidateTextLength" |"xlValidateCustom");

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

export type XlAutoFilterOperator = ("xlAnd" | "xlBottom10Items" | "xlBottom10Percent" | "xlFilterCellColor" | "xlFilterDynamic" | "xlFilterFontColor" | "xlFilterValues" | "xlOr" | "xlTop10Items" | "xlTop10Percent");

export type XlCalcFor = ("xlAllValues" | "xlColItems" | "xlRowItems");

export type XlConditionValueTypes = ("xlConditionValueAutomaticMax" | "xlConditionValueAutomaticMin" |"xlConditionValueHighestValue" | "xlConditionValueLowestValue" |"xlConditionValueNone" | "xlConditionValueNumber" | "xlConditionValuePercent" |"xlConditionValuePercentile" | "xlConditionValueFormula");

export type XlContainsOperator = ("xlContains" | "xlDoesNotContain" | "xlBeginsWith" | "xlEndsWith");

export type XlDataBarAxisPosition = ("xlDataBarAxisAutomatic" | "xlDataBarAxisMidpoint" | "xlDataBarAxisNone");

export type XlDataBarFillType = ("xlDataBarFillSolid" | "xlDataBarFillGradient");

export type XlDuplicateValues = ("xlDuplicate" | "xlUnique");

export type XlDynamicFilterCriteria = ("xlFilterAboveAverage" | "xlFilterAllDatesInPeriodApril" | "xlFilterAllDatesInPeriodAugust" | "xlFilterAllDatesInPeriodDecember"| "xlFilterAllDatesInPeriodFebruary" | "xlFilterAllDatesInPeriodJanuary" | "xlFilterAllDatesInPeriodJuly" | "xlFilterAllDatesInPeriodJune"| "xlFilterAllDatesInPeriodMarch" | "xlFilterAllDatesInPeriodMay" | "xlFilterAllDatesInPeriodNovember" | "xlFilterAllDatesInPeriodOctober"| "xlFilterAllDatesInPeriodQuarter1" | "xlFilterAllDatesInPeriodQuarter2" | "xlFilterAllDatesInPeriodQuarter3" | "xlFilterAllDatesInPeriodQuarter4"| "xlFilterBelowAverage" | "xlFilterLastMonth" | "xlFilterLastQuarter" | "xlFilterLastWeek"| "xlFilterLastYear" | "xlFilterNextMonth" | "xlFilterNextQuarter" | "xlFilterNextWeek"| "xlFilterNextYear" | "xlFilterThisMonth" | "xlFilterThisQuarter" | "xlFilterThisWeek"| "xlFilterThisYear" | "xlFilterToday" | "xlFilterTomorrow" | "xlFilterYearToDate" | "xlFilterYesterday");

export type XlFindLookIn = ("xlFormulas" | "xlValues");

export type XlFormatConditionOperator = ("xlBetween" | "xlNotBetween" | "xlEqual" | "xlNotEqual" |"xlGreater" | "xlLess" | "xlGreaterEqual" | "xlLessEqual" | "xlBeginsWith" |"xlEndsWith" | "xlContains" | "xlNotContains");

export type XlFormatConditionType = ("xlCellValue" | "xlExpression" | "xlTop10" | "xlAboveAverageCondition" |"xlUniqueValues" | "xlTextString" | "xlBlanksCondition" | "xlTimePeriod" | "xlErrorsCondition" |"xlNoErrorsCondition" | "xlColorScale" | "xlDatabar" | "xlIconSets");

export type XlIcon = ("xlIcon0Bars" | "xlIcon0FilledBoxes" | "xlIcon1Bar" | "xlIcon1FilledBox" |"xlIcon2Bars" | "xlIcon2FilledBoxes" | "xlIcon3Bars" | "xlIcon3FilledBoxes" |"xlIcon4Bars" | "xlIcon4FilledBoxes" | "xlIconBlackCircle" | "xlIconBlackCircleWithBorder" |"xlIconCircleWithOneWhiteQuarter" | "xlIconCircleWithThreeWhiteQuarters" |"xlIconCircleWithTwoWhiteQuarters" | "xlIconGoldStar" | "xlIconGrayCircle" |"xlIconGrayDownArrow" | "xlIconGrayDownInclineArrow" | "xlIconGraySideArrow" |"xlIconGrayUpArrow" | "xlIconGrayUpInclineArrow" | "xlIconGreenCheck" |"xlIconGreenCheckSymbol" | "xlIconGreenCircle" | "xlIconGreenFlag" |"xlIconGreenTrafficLight" | "xlIconGreenUpArrow" | "xlIconGreenUpTriangle" |"xlIconHalfGoldStar" | "xlIconNoCellIcon" | "xlIconPinkCircle" | "xlIconRedCircle" |"xlIconRedCircleWithBorder" | "xlIconRedCross" | "xlIconRedCrossSymbol" |"xlIconRedDiamond" | "xlIconRedDownArrow" | "xlIconRedDownTriangle" | "xlIconRedFlag" |"xlIconRedTrafficLight" | "xlIconSilverStar" | "xlIconWhiteCircleAllWhiteQuarters" |"xlIconYellowCircle" | "xlIconYellowDash" | "xlIconYellowDownInclineArrow" |"xlIconYellowExclamation" | "xlIconYellowExclamationSymbol" | "xlIconYellowFlag" |"xlIconYellowSideArrow" | "xlIconYellowTrafficLight" | "xlIconYellowTriangle" |"xlIconYellowUpInclineArrow");

export type XlIconSet = ("xl3Arrows" | "xl3ArrowsGray" | "xl3Flags" | "xl3TrafficLights1" | "xl3TrafficLights2" |"xl3Signs" | "xl3Symbols" | "xl3Symbols2" | "xl4Arrows" | "xl4ArrowsGray" | "xl4RedToBlack" |"xl4CRV" | "xl4TrafficLights" | "xl5Arrows" | "xl5ArrowsGray" | "xl5CRV" | "xl5Quarters" |"xl3Stars" | "xl3Triangles" | "xl5Boxes");

export type XlLookAt = ("xlWhole" | "xlPart");

export type XlPivotConditionScope = ("xlFieldsScope" | "xlSelectionScope" | "xlDataFieldScope");

export type XlPivotFilterType = ("xlAfter" | "xlAfterOrEqualTo" | "xlAllDatesInPeriodApril" | "xlAllDatesInPeriodAugust" | "xlAllDatesInPeriodDecember" | "xlAllDatesInPeriodFebruary" | "xlAllDatesInPeriodJanuary" | "xlAllDatesInPeriodJuly" | "xlAllDatesInPeriodJune" | "xlAllDatesInPeriodMarch" | "xlAllDatesInPeriodMay" | "xlAllDatesInPeriodNovember" | "xlAllDatesInPeriodOctober" | "xlAllDatesInPeriodQuarter1" | "xlAllDatesInPeriodQuarter2" | "xlAllDatesInPeriodQuarter3" | "xlAllDatesInPeriodQuarter4" | "xlAllDatesInPeriodSeptember" | "xlBefore" | "xlBeforeOrEqualTo" | "xlBottomCount" | "xlBottomPercent" | "xlBottomSum" | "xlCaptionBeginsWith" | "xlCaptionContains" | "xlCaptionDoesNotBeginWith" | "xlCaptionDoesNotContain" | "xlCaptionDoesNotEndWith" | "xlCaptionDoesNotEqual" | "xlCaptionEndsWith" | "xlCaptionEquals" | "xlCaptionIsBetween" | "xlCaptionIsGreaterThan" | "xlCaptionIsGreaterThanOrEqualTo" | "xlCaptionIsLessThan" | "xlCaptionIsLessThanOrEqualTo" | "xlCaptionIsNotBetween" | "xlDateBetween" | "xlDateLastMonth" | "xlDateLastQuarter" | "xlDateLastWeek" | "xlDateLastYear" | "xlDateNextMonth" | "xlDateNextQuarter" | "xlDateNextWeek" | "xlDateNextYear" | "xlDateThisMonth" | "xlDateThisQuarter" | "xlDateThisWeek" | "xlDateThisYear" | "xlDateToday" | "xlDateTomorrow" | "xlDateYesterday" | "xlNotSpecificDate" | "xlSpecificDate" | "xlTopCount" | "xlTopPercent" | "xlTopSum" | "xlValueDoesNotEqual" | "xlValueEquals" | "xlValueIsBetween" | "xlValueIsGreaterThan" | "xlValueIsGreaterThanOrEqualTo" | "xlValueIsLessThan" | "xlValueIsLessThanOrEqualTo" | "xlValueIsNotBetween" | "xlYearToDate");

export type XlReadingOrder = ("xlLTR" | "xlRTL" | "xlContext");

export type XlSearchDirection = ("xlNext" | "xlPrevious");

export type XlSearchOrder = ("xlByRows" | "xlByColumns");

export type XlTimePeriods = ("xlToday" | "xlYesterday" | "xlTomorrow" | "xlLast7Days" | "xlLastWeek" |"xlThisWeek" | "xlNextWeek" | "xlLastMonth" | "xlThisMonth" | "xlNextMonth");

export type XlTopBottom = ("xlTop10Top" | "xlTop10Bottom");

export type XlUnderlineStyle = ("xlUnderlineStyleDouble" | "xlUnderlineStyleDoubleAccounting" | "xlUnderlineStyleNone" | "xlUnderlineStyleSingle" | "xlUnderlineStyleSingleAccounting");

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
  AddComment: (oCommentData: CommentData) => string | null;
  ChangeComment: (sId: string, oCommentData: CommentData) => boolean;
  GetAllComments: () => comment[];
  GetCustomFunctions: () => string;
  RemoveComments: (arrIds: string[]) => void;
  RemoveOleObject: (internalId: string) => void;
  SetCustomFunctions: (jsonString: string) => void;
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
  onChangeCurrentSheet?: (index: number) => void;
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
  executeMethod(name: "GetAllComments", params: Parameters<EditorPluginMethods["GetAllComments"]>, callback?: (result: ReturnType<EditorPluginMethods["GetAllComments"]>) => void): boolean;
  executeMethod(name: "GetCustomFunctions", params: Parameters<EditorPluginMethods["GetCustomFunctions"]>, callback?: (result: ReturnType<EditorPluginMethods["GetCustomFunctions"]>) => void): boolean;
  executeMethod(name: "RemoveComments", params: Parameters<EditorPluginMethods["RemoveComments"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveComments"]>) => void): boolean;
  executeMethod(name: "RemoveOleObject", params: Parameters<EditorPluginMethods["RemoveOleObject"]>, callback?: (result: ReturnType<EditorPluginMethods["RemoveOleObject"]>) => void): boolean;
  executeMethod(name: "SetCustomFunctions", params: Parameters<EditorPluginMethods["SetCustomFunctions"]>, callback?: (result: ReturnType<EditorPluginMethods["SetCustomFunctions"]>) => void): boolean;
  executeMethod<K extends keyof EditorPluginMethods>(
    name: K,
    params: Parameters<EditorPluginMethods[K]>,
    callback?: (result: ReturnType<EditorPluginMethods[K]>) => void
  ): boolean;
}

export interface Plugin extends PluginBase, PluginEvents {}
