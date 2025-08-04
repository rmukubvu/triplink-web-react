export interface BulkTripCreation {
  id: string;
  name: string;
  templateId?: string;
  trips: BulkTripData[];
  status: BulkTripCreationStatus;
  totalTrips: number;
  processedTrips: number;
  successfulTrips: number;
  failedTrips: number;
  createdBy: number;
  createdAt: string;
  completedAt?: string;
  errors: BulkTripError[];
}

export interface BulkTripData {
  origin: string;
  destination: string;
  scheduledDate: string;
  description?: string;
  requiredVehicles: number;
  estimatedDistance: number;
  estimatedDuration: number;
  priority: TripPriority;
  loadRequirements?: LoadRequirement[];
  specialInstructions?: string;
  customerId?: number;
  driverId?: number;
  vehicleIds?: string[];
}

export interface BulkTripUpdate {
  tripIds: string[];
  updateType: TripUpdateType;
  updates: Partial<Trip>;
  reason: string;
  scheduledAt?: string;
  notifyStakeholders: boolean;
  cascadeToLoads: boolean;
}

export interface BulkTripAssignment {
  tripIds: string[];
  assignmentType: TripAssignmentType;
  driverIds?: number[];
  vehicleIds?: string[];
  assignmentStrategy: AssignmentStrategy;
  constraints: TripAssignmentConstraints;
  overrideExisting: boolean;
  effectiveDate: string;
  notifyAssignees: boolean;
}

export interface TripAssignmentConstraints {
  maxDistance?: number;
  driverLicenseTypes?: string[];
  vehicleTypes?: string[];
  timeWindow?: {
    start: string;
    end: string;
  };
  loadCapacityMin?: number;
  experienceLevel?: DriverExperienceLevel;
}

export interface BulkTripCancellation {
  tripIds: string[];
  cancellationReason: CancellationReason;
  customReason?: string;
  refundPolicy: RefundPolicy;
  notifyCustomers: boolean;
  notifyDrivers: boolean;
  notifyVehicleOwners: boolean;
  rescheduleOptions: boolean;
  effectiveDate: string;
}

export interface BulkTripRescheduling {
  tripIds: string[];
  reschedulingType: ReschedulingType;
  newSchedule?: TripScheduleUpdate;
  schedulePattern?: SchedulePattern;
  reason: string;
  notifyStakeholders: boolean;
  autoReassign: boolean;
  conflictResolution: ConflictResolution;
}

export interface TripScheduleUpdate {
  newDate?: string;
  timeShift?: number; // hours to shift
  datePattern?: 'daily' | 'weekly' | 'monthly';
  customDates?: string[];
}

export interface BulkTripOperationResult {
  id: string;
  operationType: BulkTripOperationType;
  status: BulkOperationStatus;
  totalItems: number;
  processedItems: number;
  successfulItems: number;
  failedItems: number;
  startedAt: string;
  completedAt?: string;
  estimatedCompletion?: string;
  progress: number;
  results: BulkTripItemResult[];
  errors: BulkTripOperationError[];
  summary: BulkTripOperationSummary;
}

export interface BulkTripItemResult {
  tripId: string;
  status: 'success' | 'failed' | 'skipped' | 'pending';
  message?: string;
  data?: any;
  processedAt?: string;
  affectedEntities?: {
    drivers?: number[];
    vehicles?: string[];
    loads?: string[];
    customers?: number[];
  };
}

export interface BulkTripOperationError {
  tripId?: string;
  error: string;
  details?: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface BulkTripOperationSummary {
  successRate: number;
  averageProcessingTime: number;
  mostCommonErrors: { error: string; count: number }[];
  affectedTrips: string[];
  affectedDrivers: number[];
  affectedVehicles: string[];
  affectedCustomers: number[];
  notifications: BulkTripNotification[];
  financialImpact?: {
    totalRevenue: number;
    refundsIssued: number;
    additionalCosts: number;
  };
}

export interface BulkTripNotification {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  count?: number;
  details?: string[];
  recipients?: string[];
}

export interface BulkTripError {
  row?: number;
  tripId?: string;
  field: string;
  value: string;
  error: string;
  severity: 'error' | 'warning';
  suggestions?: string[];
}

export interface BulkTripTemplate {
  id: string;
  name: string;
  description?: string;
  tripTemplate: Partial<BulkTripData>;
  defaultValues: { [key: string]: any };
  validations: TripValidation[];
  isDefault: boolean;
  createdBy: number;
  createdAt: string;
  lastUsed?: string;
  usageCount: number;
}

export interface TripValidation {
  field: string;
  type: ValidationType;
  parameters: { [key: string]: any };
  message: string;
}

export interface BulkTripOperationPreview {
  operationType: BulkTripOperationType;
  affectedItems: number;
  estimatedDuration: number;
  warnings: string[];
  conflicts: BulkTripConflict[];
  recommendations: string[];
  canProceed: boolean;
  resourceRequirements: {
    driversNeeded: number;
    vehiclesNeeded: number;
    estimatedCost: number;
  };
  impactAnalysis: {
    customersAffected: number;
    revenueImpact: number;
    operationalImpact: string[];
  };
}

export interface BulkTripConflict {
  tripId: string;
  type: TripConflictType;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolution?: string;
  autoResolvable: boolean;
  affectedEntities: string[];
}

export interface LoadRequirement {
  type: string;
  weight: number;
  volume: number;
  specialHandling?: string[];
  hazardous: boolean;
  temperature?: {
    min: number;
    max: number;
  };
}

// Enums
export enum BulkTripCreationStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum BulkTripOperationType {
  CREATE = 'create',
  UPDATE = 'update',
  ASSIGN = 'assign',
  CANCEL = 'cancel',
  RESCHEDULE = 'reschedule',
  STATUS_CHANGE = 'status_change'
}

export enum TripUpdateType {
  PROPERTIES = 'properties',
  STATUS = 'status',
  SCHEDULE = 'schedule',
  ASSIGNMENT = 'assignment',
  PRICING = 'pricing'
}

export enum TripAssignmentType {
  DRIVER_ONLY = 'driver_only',
  VEHICLE_ONLY = 'vehicle_only',
  DRIVER_AND_VEHICLE = 'driver_and_vehicle',
  AUTOMATIC = 'automatic'
}

export enum TripPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum DriverExperienceLevel {
  TRAINEE = 'trainee',
  JUNIOR = 'junior',
  EXPERIENCED = 'experienced',
  SENIOR = 'senior',
  EXPERT = 'expert'
}

export enum CancellationReason {
  CUSTOMER_REQUEST = 'customer_request',
  VEHICLE_UNAVAILABLE = 'vehicle_unavailable',
  DRIVER_UNAVAILABLE = 'driver_unavailable',
  WEATHER = 'weather',
  ROUTE_BLOCKED = 'route_blocked',
  OPERATIONAL = 'operational',
  FORCE_MAJEURE = 'force_majeure',
  OTHER = 'other'
}

export enum RefundPolicy {
  FULL_REFUND = 'full_refund',
  PARTIAL_REFUND = 'partial_refund',
  NO_REFUND = 'no_refund',
  CREDIT_ONLY = 'credit_only',
  CASE_BY_CASE = 'case_by_case'
}

export enum ReschedulingType {
  SINGLE_DATE = 'single_date',
  TIME_SHIFT = 'time_shift',
  PATTERN_BASED = 'pattern_based',
  CUSTOM_DATES = 'custom_dates'
}

export enum ConflictResolution {
  AUTO_RESOLVE = 'auto_resolve',
  MANUAL_REVIEW = 'manual_review',
  SKIP_CONFLICTS = 'skip_conflicts',
  FORCE_OVERRIDE = 'force_override'
}

export enum TripConflictType {
  SCHEDULE_OVERLAP = 'schedule_overlap',
  RESOURCE_CONFLICT = 'resource_conflict',
  CAPACITY_EXCEEDED = 'capacity_exceeded',
  ROUTE_CONFLICT = 'route_conflict',
  CUSTOMER_CONFLICT = 'customer_conflict',
  REGULATORY = 'regulatory'
}

export enum ValidationType {
  REQUIRED = 'required',
  MIN_LENGTH = 'min_length',
  MAX_LENGTH = 'max_length',
  PATTERN = 'pattern',
  DATE_RANGE = 'date_range',
  NUMERIC_RANGE = 'numeric_range',
  CUSTOM = 'custom'
}

// Form data types
export interface BulkTripCreationFormData {
  name: string;
  templateId?: string;
  trips: BulkTripData[];
  validateOnly: boolean;
  notifyStakeholders: boolean;
  autoAssign: boolean;
  assignmentStrategy?: AssignmentStrategy;
}

export interface BulkTripUpdateFormData {
  tripIds: string[];
  updateType: TripUpdateType;
  updates: { [field: string]: any };
  reason: string;
  scheduledAt?: string;
  notifyStakeholders: boolean;
  cascadeToLoads: boolean;
}

export interface BulkTripAssignmentFormData {
  tripIds: string[];
  assignmentType: TripAssignmentType;
  driverIds?: number[];
  vehicleIds?: string[];
  assignmentStrategy: AssignmentStrategy;
  constraints: TripAssignmentConstraints;
  overrideExisting: boolean;
  effectiveDate: string;
  notifyAssignees: boolean;
}

export interface BulkTripCancellationFormData {
  tripIds: string[];
  cancellationReason: CancellationReason;
  customReason?: string;
  refundPolicy: RefundPolicy;
  notifyCustomers: boolean;
  notifyDrivers: boolean;
  notifyVehicleOwners: boolean;
  rescheduleOptions: boolean;
  effectiveDate: string;
}

export interface BulkTripReschedulingFormData {
  tripIds: string[];
  reschedulingType: ReschedulingType;
  newSchedule?: TripScheduleUpdate;
  reason: string;
  notifyStakeholders: boolean;
  autoReassign: boolean;
  conflictResolution: ConflictResolution;
}