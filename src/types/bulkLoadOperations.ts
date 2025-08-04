export interface BulkLoadImport {
  id: string;
  fileName: string;
  uploadedBy: number;
  uploadedAt: string;
  status: BulkLoadImportStatus;
  totalRecords: number;
  processedRecords: number;
  successfulRecords: number;
  failedRecords: number;
  errors: BulkLoadError[];
  results: BulkLoadImportResult[];
  completedAt?: string;
  templateId?: string;
}

export interface BulkLoadData {
  customerReference: string;
  description: string;
  weight: number;
  volume: number;
  dimensions: LoadDimensions;
  loadType: LoadType;
  pickupLocation: string;
  deliveryLocation: string;
  pickupDate: string;
  deliveryDate: string;
  specialRequirements: string[];
  hazardousMaterials: boolean;
  temperatureControlled: boolean;
  temperatureRange?: TemperatureRange;
  insuranceValue: number;
  customerId: number;
  priority: LoadPriority;
  fragile: boolean;
  stackable: boolean;
  notes?: string;
}

export interface LoadDimensions {
  length: number;
  width: number;
  height: number;
  unit: 'cm' | 'm' | 'in' | 'ft';
}

export interface TemperatureRange {
  min: number;
  max: number;
  unit: 'C' | 'F';
}

export interface BulkLoadAssignment {
  loadIds: string[];
  tripIds: string[];
  assignmentStrategy: LoadAssignmentStrategy;
  constraints: LoadAssignmentConstraints;
  overrideExisting: boolean;
  optimizeRoutes: boolean;
  consolidateLoads: boolean;
}

export interface LoadAssignmentConstraints {
  maxWeight?: number;
  maxVolume?: number;
  compatibleLoadTypes?: LoadType[];
  temperatureRequirements?: TemperatureRange;
  hazardousRestrictions?: boolean;
  timeWindowTolerance?: number; // hours
  routeDeviation?: number; // km
  vehicleTypeRequired?: string[];
}

export interface BulkLoadUpdate {
  loadIds: string[];
  updateType: LoadUpdateType;
  updates: Partial<Load>;
  reason: string;
  scheduledAt?: string;
  notifyCustomers: boolean;
  cascadeToTrips: boolean;
  updatePricing: boolean;
}

export interface BulkLoadPricing {
  loadIds: string[];
  pricingStrategy: PricingStrategy;
  baseRate?: number;
  adjustmentFactor?: number;
  customRates?: CustomRate[];
  effectiveDate: string;
  expirationDate?: string;
  notifyCustomers: boolean;
  requireApproval: boolean;
}

export interface CustomRate {
  loadId: string;
  customRate: number;
  reason: string;
  approvedBy?: number;
}

export interface BulkLoadDocumentation {
  loadIds: string[];
  documentType: LoadDocumentType;
  action: DocumentAction;
  documents?: File[];
  templateId?: string;
  autoGenerate: boolean;
  deliveryMethod: DocumentDeliveryMethod;
  recipients: DocumentRecipient[];
}

export interface DocumentRecipient {
  type: RecipientType;
  email?: string;
  userId?: number;
  customerId?: number;
}

export interface BulkLoadOperationResult {
  id: string;
  operationType: BulkLoadOperationType;
  status: BulkOperationStatus;
  totalItems: number;
  processedItems: number;
  successfulItems: number;
  failedItems: number;
  startedAt: string;
  completedAt?: string;
  estimatedCompletion?: string;
  progress: number;
  results: BulkLoadItemResult[];
  errors: BulkLoadOperationError[];
  summary: BulkLoadOperationSummary;
}

export interface BulkLoadItemResult {
  loadId: string;
  status: 'success' | 'failed' | 'skipped' | 'pending';
  message?: string;
  data?: any;
  processedAt?: string;
  affectedEntities?: {
    trips?: string[];
    customers?: number[];
    vehicles?: string[];
  };
}

export interface BulkLoadOperationError {
  loadId?: string;
  error: string;
  details?: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolution?: string;
}

export interface BulkLoadOperationSummary {
  successRate: number;
  averageProcessingTime: number;
  mostCommonErrors: { error: string; count: number }[];
  affectedLoads: string[];
  affectedTrips: string[];
  affectedCustomers: number[];
  notifications: BulkLoadNotification[];
  financialImpact?: {
    totalValue: number;
    pricingChanges: number;
    additionalRevenue: number;
  };
  operationalImpact?: {
    routeOptimizations: number;
    consolidatedLoads: number;
    capacityUtilization: number;
  };
}

export interface BulkLoadNotification {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  count?: number;
  details?: string[];
  recipients?: string[];
}

export interface BulkLoadError {
  row?: number;
  loadId?: string;
  field: string;
  value: string;
  error: string;
  severity: 'error' | 'warning';
  suggestions?: string[];
}

export interface BulkLoadImportResult {
  row: number;
  loadId?: string;
  status: 'success' | 'failed' | 'skipped';
  message?: string;
  data?: any;
}

export interface LoadImportTemplate {
  id: string;
  name: string;
  description?: string;
  fields: LoadImportField[];
  validations: LoadImportValidation[];
  transformations: LoadImportTransformation[];
  isDefault: boolean;
  createdBy: number;
  createdAt: string;
  lastUsed?: string;
  usageCount: number;
}

export interface LoadImportField {
  name: string;
  label: string;
  type: LoadFieldType;
  required: boolean;
  defaultValue?: any;
  validation?: LoadFieldValidation;
  mapping?: string; // Maps to load property
  examples?: string[];
}

export interface LoadFieldValidation {
  pattern?: string;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  options?: string[];
  customValidator?: string;
}

export interface LoadImportTransformation {
  field: string;
  type: LoadTransformationType;
  parameters: { [key: string]: any };
}

export interface BulkLoadOperationPreview {
  operationType: BulkLoadOperationType;
  affectedItems: number;
  estimatedDuration: number;
  warnings: string[];
  conflicts: BulkLoadConflict[];
  recommendations: string[];
  canProceed: boolean;
  resourceRequirements: {
    tripsNeeded: number;
    vehicleCapacityRequired: number;
    estimatedCost: number;
  };
  impactAnalysis: {
    customersAffected: number;
    revenueImpact: number;
    operationalImpact: string[];
    routeOptimizations: number;
  };
}

export interface BulkLoadConflict {
  loadId: string;
  type: LoadConflictType;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolution?: string;
  autoResolvable: boolean;
  affectedEntities: string[];
}

// Enums
export enum BulkLoadImportStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum BulkLoadOperationType {
  IMPORT = 'import',
  ASSIGNMENT = 'assignment',
  UPDATE = 'update',
  PRICING = 'pricing',
  DOCUMENTATION = 'documentation',
  STATUS_CHANGE = 'status_change'
}

export enum BulkOperationStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  PAUSED = 'paused'
}

export enum LoadType {
  GENERAL = 'general',
  FRAGILE = 'fragile',
  HAZARDOUS = 'hazardous',
  REFRIGERATED = 'refrigerated',
  OVERSIZED = 'oversized',
  LIQUID = 'liquid',
  BULK = 'bulk',
  CONTAINER = 'container'
}

export enum LoadPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
  CRITICAL = 'critical'
}

export enum LoadAssignmentStrategy {
  AUTOMATIC = 'automatic',
  CAPACITY_OPTIMIZED = 'capacity_optimized',
  ROUTE_OPTIMIZED = 'route_optimized',
  TIME_OPTIMIZED = 'time_optimized',
  COST_OPTIMIZED = 'cost_optimized',
  MANUAL = 'manual'
}

export enum LoadUpdateType {
  PROPERTIES = 'properties',
  STATUS = 'status',
  SCHEDULE = 'schedule',
  ASSIGNMENT = 'assignment',
  PRICING = 'pricing',
  REQUIREMENTS = 'requirements'
}

export enum PricingStrategy {
  FIXED_RATE = 'fixed_rate',
  WEIGHT_BASED = 'weight_based',
  VOLUME_BASED = 'volume_based',
  DISTANCE_BASED = 'distance_based',
  DYNAMIC = 'dynamic',
  CUSTOM = 'custom'
}

export enum LoadDocumentType {
  BILL_OF_LADING = 'bill_of_lading',
  PACKING_LIST = 'packing_list',
  INVOICE = 'invoice',
  DELIVERY_RECEIPT = 'delivery_receipt',
  CUSTOMS_DECLARATION = 'customs_declaration',
  INSURANCE_CERTIFICATE = 'insurance_certificate',
  HAZMAT_DECLARATION = 'hazmat_declaration',
  TEMPERATURE_LOG = 'temperature_log'
}

export enum DocumentAction {
  GENERATE = 'generate',
  UPDATE = 'update',
  ATTACH = 'attach',
  REMOVE = 'remove'
}

export enum DocumentDeliveryMethod {
  EMAIL = 'email',
  PORTAL = 'portal',
  API = 'api',
  PRINT = 'print'
}

export enum RecipientType {
  CUSTOMER = 'customer',
  DRIVER = 'driver',
  DISPATCHER = 'dispatcher',
  MANAGER = 'manager',
  CUSTOM = 'custom'
}

export enum LoadFieldType {
  TEXT = 'text',
  NUMBER = 'number',
  DATE = 'date',
  BOOLEAN = 'boolean',
  SELECT = 'select',
  MULTI_SELECT = 'multi_select',
  EMAIL = 'email',
  PHONE = 'phone',
  WEIGHT = 'weight',
  VOLUME = 'volume',
  DIMENSIONS = 'dimensions',
  CURRENCY = 'currency'
}

export enum LoadTransformationType {
  UPPERCASE = 'uppercase',
  LOWERCASE = 'lowercase',
  TRIM = 'trim',
  FORMAT_DATE = 'format_date',
  FORMAT_PHONE = 'format_phone',
  PARSE_NUMBER = 'parse_number',
  CONVERT_UNITS = 'convert_units',
  CALCULATE_VOLUME = 'calculate_volume',
  VALIDATE_DIMENSIONS = 'validate_dimensions'
}

export enum LoadConflictType {
  CAPACITY_EXCEEDED = 'capacity_exceeded',
  INCOMPATIBLE_LOADS = 'incompatible_loads',
  SCHEDULE_CONFLICT = 'schedule_conflict',
  ROUTE_CONFLICT = 'route_conflict',
  TEMPERATURE_CONFLICT = 'temperature_conflict',
  HAZMAT_CONFLICT = 'hazmat_conflict',
  CUSTOMER_RESTRICTION = 'customer_restriction'
}

// Form data types
export interface BulkLoadImportFormData {
  file: File;
  templateId?: string;
  skipFirstRow: boolean;
  validateOnly: boolean;
  overwriteExisting: boolean;
  notifyCustomers: boolean;
  autoAssignToTrips: boolean;
  fieldMappings: { [csvColumn: string]: string };
}

export interface BulkLoadAssignmentFormData {
  loadIds: string[];
  tripIds: string[];
  assignmentStrategy: LoadAssignmentStrategy;
  constraints: LoadAssignmentConstraints;
  overrideExisting: boolean;
  optimizeRoutes: boolean;
  consolidateLoads: boolean;
  notifyStakeholders: boolean;
}

export interface BulkLoadUpdateFormData {
  loadIds: string[];
  updateType: LoadUpdateType;
  updates: { [field: string]: any };
  reason: string;
  scheduledAt?: string;
  notifyCustomers: boolean;
  cascadeToTrips: boolean;
  updatePricing: boolean;
}

export interface BulkLoadPricingFormData {
  loadIds: string[];
  pricingStrategy: PricingStrategy;
  baseRate?: number;
  adjustmentFactor?: number;
  customRates?: CustomRate[];
  effectiveDate: string;
  expirationDate?: string;
  notifyCustomers: boolean;
  requireApproval: boolean;
}

export interface BulkLoadDocumentationFormData {
  loadIds: string[];
  documentType: LoadDocumentType;
  action: DocumentAction;
  documents?: File[];
  templateId?: string;
  autoGenerate: boolean;
  deliveryMethod: DocumentDeliveryMethod;
  recipients: DocumentRecipient[];
}