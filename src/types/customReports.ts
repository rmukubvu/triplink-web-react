export interface CustomReport {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  category: ReportCategory;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  isPublic: boolean;
  isTemplate: boolean;
  tags: string[];
  configuration: ReportConfiguration;
  schedule?: ReportSchedule;
  sharing: ReportSharing;
  metadata: ReportMetadata;
}

export interface ReportConfiguration {
  dataSource: DataSource;
  filters: ReportFilter[];
  groupBy: string[];
  sortBy: ReportSort[];
  columns: ReportColumn[];
  charts: ChartConfiguration[];
  layout: ReportLayout;
  styling: ReportStyling;
  parameters: ReportParameter[];
}

export interface DataSource {
  type: DataSourceType;
  tables: string[];
  joins?: DataJoin[];
  customQuery?: string;
  refreshInterval?: number;
  cacheSettings?: CacheSettings;
}

export interface DataJoin {
  leftTable: string;
  rightTable: string;
  joinType: JoinType;
  condition: string;
}

export interface CacheSettings {
  enabled: boolean;
  ttl: number; // Time to live in seconds
  refreshOnSchedule: boolean;
}

export interface ReportFilter {
  id: string;
  field: string;
  operator: FilterOperator;
  value: any;
  dataType: DataType;
  isRequired: boolean;
  isUserEditable: boolean;
  label: string;
  description?: string;
}

export interface ReportSort {
  field: string;
  direction: SortDirection;
  priority: number;
}

export interface ReportColumn {
  id: string;
  field: string;
  label: string;
  dataType: DataType;
  width?: number;
  alignment: ColumnAlignment;
  format?: ColumnFormat;
  aggregation?: AggregationType;
  isVisible: boolean;
  isGroupable: boolean;
  isSortable: boolean;
  customExpression?: string;
}

export interface ColumnFormat {
  type: FormatType;
  pattern?: string;
  currency?: string;
  decimals?: number;
  dateFormat?: string;
  prefix?: string;
  suffix?: string;
}

export interface ChartConfiguration {
  id: string;
  type: ChartType;
  title: string;
  position: ChartPosition;
  size: ChartSize;
  dataConfig: ChartDataConfig;
  styling: ChartStyling;
  interactivity: ChartInteractivity;
}

export interface ChartPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ChartSize {
  width: number;
  height: number;
  responsive: boolean;
}

export interface ChartDataConfig {
  xAxis: string;
  yAxis: string[];
  groupBy?: string;
  aggregation: AggregationType;
  limit?: number;
  filters?: ReportFilter[];
}

export interface ChartStyling {
  colors: string[];
  theme: ChartTheme;
  showLegend: boolean;
  showGrid: boolean;
  showLabels: boolean;
  customStyles?: Record<string, any>;
}

export interface ChartInteractivity {
  enableZoom: boolean;
  enablePan: boolean;
  enableTooltips: boolean;
  enableDrillDown: boolean;
  drillDownTarget?: string;
}

export interface ReportLayout {
  type: LayoutType;
  sections: ReportSection[];
  pageSettings: PageSettings;
  headerFooter: HeaderFooterSettings;
}

export interface ReportSection {
  id: string;
  type: SectionType;
  title?: string;
  position: SectionPosition;
  content: SectionContent;
  styling: SectionStyling;
}

export interface SectionPosition {
  row: number;
  column: number;
  width: number;
  height: number;
}

export interface SectionContent {
  type: ContentType;
  data?: any;
  template?: string;
  components?: ComponentConfiguration[];
}

export interface ComponentConfiguration {
  id: string;
  type: ComponentType;
  props: Record<string, any>;
  position: ComponentPosition;
  styling: ComponentStyling;
}

export interface ComponentPosition {
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

export interface ComponentStyling {
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  padding?: number;
  margin?: number;
  fontSize?: number;
  fontWeight?: string;
  color?: string;
  customCSS?: string;
}

export interface SectionStyling {
  backgroundColor?: string;
  borderColor?: string;
  padding?: number;
  margin?: number;
  customCSS?: string;
}

export interface PageSettings {
  size: PageSize;
  orientation: PageOrientation;
  margins: PageMargins;
  showPageNumbers: boolean;
  watermark?: WatermarkSettings;
}

export interface PageMargins {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface WatermarkSettings {
  text: string;
  opacity: number;
  position: WatermarkPosition;
  rotation: number;
}

export interface HeaderFooterSettings {
  header?: HeaderFooterContent;
  footer?: HeaderFooterContent;
}

export interface HeaderFooterContent {
  enabled: boolean;
  content: string;
  height: number;
  styling: SectionStyling;
}

export interface ReportStyling {
  theme: ReportTheme;
  colors: ColorPalette;
  fonts: FontSettings;
  customCSS?: string;
}

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  border: string;
  success: string;
  warning: string;
  error: string;
}

export interface FontSettings {
  primary: FontConfig;
  secondary: FontConfig;
  monospace: FontConfig;
}

export interface FontConfig {
  family: string;
  size: number;
  weight: string;
  lineHeight: number;
}

export interface ReportParameter {
  id: string;
  name: string;
  label: string;
  type: ParameterType;
  dataType: DataType;
  defaultValue?: any;
  allowedValues?: any[];
  isRequired: boolean;
  isMultiSelect: boolean;
  validation?: ParameterValidation;
  dependsOn?: string[];
}

export interface ParameterValidation {
  min?: number;
  max?: number;
  pattern?: string;
  customValidator?: string;
}

export interface ReportSchedule {
  id: string;
  enabled: boolean;
  frequency: ScheduleFrequency;
  cronExpression?: string;
  timezone: string;
  startDate: string;
  endDate?: string;
  recipients: ScheduleRecipient[];
  format: ExportFormat;
  deliveryMethod: DeliveryMethod;
  parameters?: Record<string, any>;
}

export interface ScheduleRecipient {
  type: RecipientType;
  address: string;
  name?: string;
  role?: string;
}

export interface ReportSharing {
  isPublic: boolean;
  allowedUsers: number[];
  allowedRoles: string[];
  permissions: SharingPermission[];
  shareLink?: ShareLink;
}

export interface SharingPermission {
  userId?: number;
  role?: string;
  permissions: Permission[];
}

export interface ShareLink {
  id: string;
  url: string;
  expiresAt?: string;
  password?: string;
  downloadLimit?: number;
  accessCount: number;
}

export interface ReportMetadata {
  version: number;
  size: number;
  lastGenerated?: string;
  generationTime?: number;
  recordCount?: number;
  dataFreshness?: string;
  dependencies: string[];
}

// Custom Dashboard Types
export interface CustomDashboard {
  id: string;
  name: string;
  description: string;
  category: DashboardCategory;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  isPublic: boolean;
  isTemplate: boolean;
  tags: string[];
  layout: DashboardLayout;
  widgets: DashboardWidget[];
  filters: DashboardFilter[];
  sharing: DashboardSharing;
  settings: DashboardSettings;
  metadata: DashboardMetadata;
}

export interface DashboardLayout {
  type: DashboardLayoutType;
  columns: number;
  rows: number;
  gridSize: GridSize;
  responsive: boolean;
  breakpoints: Breakpoint[];
}

export interface GridSize {
  width: number;
  height: number;
}

export interface Breakpoint {
  name: string;
  width: number;
  columns: number;
}

export interface DashboardWidget {
  id: string;
  type: WidgetType;
  title: string;
  description?: string;
  position: WidgetPosition;
  size: WidgetSize;
  configuration: WidgetConfiguration;
  dataSource: WidgetDataSource;
  styling: WidgetStyling;
  interactivity: WidgetInteractivity;
  refreshSettings: RefreshSettings;
}

export interface WidgetPosition {
  x: number;
  y: number;
  row: number;
  column: number;
}

export interface WidgetSize {
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  maxWidth?: number;
  maxHeight?: number;
}

export interface WidgetConfiguration {
  chartType?: ChartType;
  displayMode?: DisplayMode;
  aggregation?: AggregationType;
  groupBy?: string[];
  sortBy?: ReportSort[];
  limit?: number;
  showHeader: boolean;
  showFooter: boolean;
  customSettings?: Record<string, any>;
}

export interface WidgetDataSource {
  type: DataSourceType;
  endpoint?: string;
  query?: string;
  filters?: ReportFilter[];
  parameters?: Record<string, any>;
  caching?: CacheSettings;
}

export interface WidgetStyling {
  theme: WidgetTheme;
  colors: string[];
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  padding?: number;
  customCSS?: string;
}

export interface WidgetInteractivity {
  enableClick: boolean;
  enableHover: boolean;
  enableSelection: boolean;
  clickAction?: ClickAction;
  hoverAction?: HoverAction;
  drillDownConfig?: DrillDownConfig;
}

export interface ClickAction {
  type: ActionType;
  target?: string;
  parameters?: Record<string, any>;
}

export interface HoverAction {
  type: ActionType;
  showTooltip: boolean;
  tooltipTemplate?: string;
}

export interface DrillDownConfig {
  enabled: boolean;
  levels: DrillDownLevel[];
  returnToParent: boolean;
}

export interface DrillDownLevel {
  field: string;
  label: string;
  target?: string;
}

export interface RefreshSettings {
  autoRefresh: boolean;
  interval: number; // in seconds
  refreshOnLoad: boolean;
  refreshOnFilter: boolean;
}

export interface DashboardFilter {
  id: string;
  name: string;
  label: string;
  type: FilterType;
  dataType: DataType;
  source: FilterSource;
  defaultValue?: any;
  allowedValues?: any[];
  isGlobal: boolean;
  affectedWidgets: string[];
  position: FilterPosition;
  styling: FilterStyling;
}

export interface FilterSource {
  type: FilterSourceType;
  endpoint?: string;
  query?: string;
  staticValues?: FilterOption[];
}

export interface FilterOption {
  label: string;
  value: any;
  group?: string;
}

export interface FilterPosition {
  area: FilterArea;
  order: number;
}

export interface FilterStyling {
  width?: number;
  inline: boolean;
  customCSS?: string;
}

export interface DashboardSharing {
  isPublic: boolean;
  allowedUsers: number[];
  allowedRoles: string[];
  permissions: SharingPermission[];
  embedSettings?: EmbedSettings;
}

export interface EmbedSettings {
  enabled: boolean;
  allowedDomains: string[];
  showHeader: boolean;
  showFilters: boolean;
  theme: EmbedTheme;
}

export interface DashboardSettings {
  autoRefresh: boolean;
  refreshInterval: number;
  showFilters: boolean;
  showExportButton: boolean;
  showShareButton: boolean;
  allowFullscreen: boolean;
  theme: DashboardTheme;
  timezone: string;
}

export interface DashboardMetadata {
  version: number;
  lastViewed?: string;
  viewCount: number;
  favoriteCount: number;
  widgetCount: number;
  dataSourceCount: number;
  dependencies: string[];
}

// Report Builder Types
export interface ReportBuilder {
  currentReport: CustomReport;
  availableFields: FieldDefinition[];
  availableCharts: ChartTypeDefinition[];
  availableComponents: ComponentDefinition[];
  previewMode: boolean;
  isDirty: boolean;
}

export interface FieldDefinition {
  name: string;
  label: string;
  dataType: DataType;
  table: string;
  description?: string;
  isCalculated: boolean;
  formula?: string;
  aggregations: AggregationType[];
  format?: ColumnFormat;
}

export interface ChartTypeDefinition {
  type: ChartType;
  name: string;
  description: string;
  icon: string;
  requiredFields: FieldRequirement[];
  optionalFields: FieldRequirement[];
  supportedAggregations: AggregationType[];
}

export interface FieldRequirement {
  name: string;
  dataTypes: DataType[];
  minCount: number;
  maxCount: number;
}

export interface ComponentDefinition {
  type: ComponentType;
  name: string;
  description: string;
  icon: string;
  category: ComponentCategory;
  defaultProps: Record<string, any>;
  configSchema: ConfigSchema;
}

export interface ConfigSchema {
  properties: Record<string, PropertySchema>;
  required: string[];
}

export interface PropertySchema {
  type: string;
  title: string;
  description?: string;
  default?: any;
  enum?: any[];
  minimum?: number;
  maximum?: number;
  pattern?: string;
}

// Export and Sharing Types
export interface ExportRequest {
  reportId?: string;
  dashboardId?: string;
  format: ExportFormat;
  parameters?: Record<string, any>;
  filters?: ReportFilter[];
  options: ExportOptions;
}

export interface ExportOptions {
  includeCharts: boolean;
  includeData: boolean;
  pageSize?: PageSize;
  orientation?: PageOrientation;
  quality?: ExportQuality;
  compression?: boolean;
  password?: string;
  watermark?: WatermarkSettings;
}

export interface ExportResult {
  id: string;
  status: ExportStatus;
  downloadUrl?: string;
  fileName: string;
  fileSize?: number;
  createdAt: string;
  expiresAt: string;
  error?: string;
}

// Enums
export enum ReportType {
  TABULAR = 'tabular',
  CHART = 'chart',
  DASHBOARD = 'dashboard',
  MIXED = 'mixed',
  CUSTOM = 'custom'
}

export enum ReportCategory {
  FINANCIAL = 'financial',
  OPERATIONAL = 'operational',
  FLEET = 'fleet',
  CUSTOMER = 'customer',
  DRIVER = 'driver',
  COMPLIANCE = 'compliance',
  CUSTOM = 'custom'
}

export enum DataSourceType {
  DATABASE = 'database',
  API = 'api',
  FILE = 'file',
  CUSTOM_QUERY = 'custom_query',
  AGGREGATED = 'aggregated'
}

export enum JoinType {
  INNER = 'inner',
  LEFT = 'left',
  RIGHT = 'right',
  FULL = 'full'
}

export enum FilterOperator {
  EQUALS = 'equals',
  NOT_EQUALS = 'not_equals',
  GREATER_THAN = 'greater_than',
  LESS_THAN = 'less_than',
  GREATER_EQUAL = 'greater_equal',
  LESS_EQUAL = 'less_equal',
  CONTAINS = 'contains',
  NOT_CONTAINS = 'not_contains',
  STARTS_WITH = 'starts_with',
  ENDS_WITH = 'ends_with',
  IN = 'in',
  NOT_IN = 'not_in',
  BETWEEN = 'between',
  IS_NULL = 'is_null',
  IS_NOT_NULL = 'is_not_null',
  REGEX = 'regex'
}

export enum DataType {
  STRING = 'string',
  NUMBER = 'number',
  INTEGER = 'integer',
  DECIMAL = 'decimal',
  BOOLEAN = 'boolean',
  DATE = 'date',
  DATETIME = 'datetime',
  TIME = 'time',
  CURRENCY = 'currency',
  PERCENTAGE = 'percentage',
  JSON = 'json',
  ARRAY = 'array'
}

export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc'
}

export enum ColumnAlignment {
  LEFT = 'left',
  CENTER = 'center',
  RIGHT = 'right'
}

export enum AggregationType {
  SUM = 'sum',
  COUNT = 'count',
  COUNT_DISTINCT = 'count_distinct',
  AVERAGE = 'average',
  MIN = 'min',
  MAX = 'max',
  MEDIAN = 'median',
  MODE = 'mode',
  STDDEV = 'stddev',
  VARIANCE = 'variance',
  FIRST = 'first',
  LAST = 'last',
  CONCAT = 'concat'
}

export enum FormatType {
  NUMBER = 'number',
  CURRENCY = 'currency',
  PERCENTAGE = 'percentage',
  DATE = 'date',
  TIME = 'time',
  DATETIME = 'datetime',
  CUSTOM = 'custom'
}

export enum ChartType {
  BAR = 'bar',
  LINE = 'line',
  PIE = 'pie',
  DOUGHNUT = 'doughnut',
  AREA = 'area',
  SCATTER = 'scatter',
  BUBBLE = 'bubble',
  RADAR = 'radar',
  POLAR = 'polar',
  HISTOGRAM = 'histogram',
  BOX_PLOT = 'box_plot',
  HEATMAP = 'heatmap',
  TREEMAP = 'treemap',
  SANKEY = 'sankey',
  GAUGE = 'gauge',
  FUNNEL = 'funnel',
  WATERFALL = 'waterfall'
}

export enum ChartTheme {
  DEFAULT = 'default',
  DARK = 'dark',
  LIGHT = 'light',
  COLORFUL = 'colorful',
  MINIMAL = 'minimal',
  PROFESSIONAL = 'professional'
}

export enum LayoutType {
  FIXED = 'fixed',
  FLUID = 'fluid',
  RESPONSIVE = 'responsive',
  GRID = 'grid',
  CUSTOM = 'custom'
}

export enum SectionType {
  HEADER = 'header',
  CONTENT = 'content',
  FOOTER = 'footer',
  SIDEBAR = 'sidebar',
  CHART = 'chart',
  TABLE = 'table',
  TEXT = 'text',
  IMAGE = 'image',
  CUSTOM = 'custom'
}

export enum ContentType {
  TEXT = 'text',
  HTML = 'html',
  MARKDOWN = 'markdown',
  CHART = 'chart',
  TABLE = 'table',
  IMAGE = 'image',
  COMPONENT = 'component'
}

export enum ComponentType {
  TEXT = 'text',
  TITLE = 'title',
  SUBTITLE = 'subtitle',
  PARAGRAPH = 'paragraph',
  LIST = 'list',
  TABLE = 'table',
  CHART = 'chart',
  IMAGE = 'image',
  DIVIDER = 'divider',
  SPACER = 'spacer',
  BUTTON = 'button',
  LINK = 'link',
  KPI_CARD = 'kpi_card',
  METRIC = 'metric',
  PROGRESS_BAR = 'progress_bar',
  GAUGE = 'gauge',
  CUSTOM = 'custom'
}

export enum ComponentCategory {
  LAYOUT = 'layout',
  TEXT = 'text',
  DATA = 'data',
  CHART = 'chart',
  INTERACTIVE = 'interactive',
  MEDIA = 'media',
  CUSTOM = 'custom'
}

export enum PageSize {
  A4 = 'a4',
  A3 = 'a3',
  LETTER = 'letter',
  LEGAL = 'legal',
  TABLOID = 'tabloid',
  CUSTOM = 'custom'
}

export enum PageOrientation {
  PORTRAIT = 'portrait',
  LANDSCAPE = 'landscape'
}

export enum WatermarkPosition {
  CENTER = 'center',
  TOP_LEFT = 'top_left',
  TOP_RIGHT = 'top_right',
  BOTTOM_LEFT = 'bottom_left',
  BOTTOM_RIGHT = 'bottom_right'
}

export enum ReportTheme {
  DEFAULT = 'default',
  CORPORATE = 'corporate',
  MODERN = 'modern',
  MINIMAL = 'minimal',
  COLORFUL = 'colorful',
  DARK = 'dark'
}

export enum ParameterType {
  INPUT = 'input',
  SELECT = 'select',
  MULTI_SELECT = 'multi_select',
  DATE = 'date',
  DATE_RANGE = 'date_range',
  CHECKBOX = 'checkbox',
  RADIO = 'radio',
  SLIDER = 'slider',
  AUTOCOMPLETE = 'autocomplete'
}

export enum ScheduleFrequency {
  ONCE = 'once',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
  CUSTOM = 'custom'
}

export enum RecipientType {
  EMAIL = 'email',
  USER = 'user',
  ROLE = 'role',
  WEBHOOK = 'webhook'
}

export enum DeliveryMethod {
  EMAIL = 'email',
  DOWNLOAD = 'download',
  FTP = 'ftp',
  WEBHOOK = 'webhook',
  CLOUD_STORAGE = 'cloud_storage'
}

export enum Permission {
  VIEW = 'view',
  EDIT = 'edit',
  DELETE = 'delete',
  SHARE = 'share',
  EXPORT = 'export',
  SCHEDULE = 'schedule'
}

export enum ExportFormat {
  PDF = 'pdf',
  EXCEL = 'excel',
  CSV = 'csv',
  JSON = 'json',
  XML = 'xml',
  PNG = 'png',
  JPEG = 'jpeg',
  SVG = 'svg'
}

export enum ExportQuality {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  ULTRA = 'ultra'
}

export enum ExportStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  EXPIRED = 'expired'
}

// Dashboard specific enums
export enum DashboardCategory {
  EXECUTIVE = 'executive',
  OPERATIONAL = 'operational',
  FINANCIAL = 'financial',
  FLEET = 'fleet',
  DRIVER = 'driver',
  CUSTOMER = 'customer',
  ANALYTICS = 'analytics',
  CUSTOM = 'custom'
}

export enum DashboardLayoutType {
  GRID = 'grid',
  FREEFORM = 'freeform',
  TEMPLATE = 'template'
}

export enum WidgetType {
  CHART = 'chart',
  TABLE = 'table',
  KPI = 'kpi',
  METRIC = 'metric',
  TEXT = 'text',
  IMAGE = 'image',
  MAP = 'map',
  GAUGE = 'gauge',
  PROGRESS = 'progress',
  LIST = 'list',
  CALENDAR = 'calendar',
  TIMELINE = 'timeline',
  CUSTOM = 'custom'
}

export enum DisplayMode {
  CHART = 'chart',
  TABLE = 'table',
  CARD = 'card',
  LIST = 'list',
  GRID = 'grid'
}

export enum WidgetTheme {
  DEFAULT = 'default',
  MINIMAL = 'minimal',
  CARD = 'card',
  TRANSPARENT = 'transparent',
  BORDERED = 'bordered'
}

export enum ActionType {
  NONE = 'none',
  NAVIGATE = 'navigate',
  FILTER = 'filter',
  DRILL_DOWN = 'drill_down',
  MODAL = 'modal',
  CUSTOM = 'custom'
}

export enum FilterType {
  TEXT = 'text',
  SELECT = 'select',
  MULTI_SELECT = 'multi_select',
  DATE = 'date',
  DATE_RANGE = 'date_range',
  NUMBER = 'number',
  NUMBER_RANGE = 'number_range',
  CHECKBOX = 'checkbox',
  RADIO = 'radio',
  AUTOCOMPLETE = 'autocomplete'
}

export enum FilterSourceType {
  STATIC = 'static',
  DYNAMIC = 'dynamic',
  API = 'api',
  QUERY = 'query'
}

export enum FilterArea {
  TOP = 'top',
  LEFT = 'left',
  RIGHT = 'right',
  BOTTOM = 'bottom',
  FLOATING = 'floating'
}

export enum EmbedTheme {
  LIGHT = 'light',
  DARK = 'dark',
  AUTO = 'auto'
}

export enum DashboardTheme {
  LIGHT = 'light',
  DARK = 'dark',
  AUTO = 'auto',
  CUSTOM = 'custom'
}