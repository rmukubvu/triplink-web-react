export interface BulkUserImport {
  id: string;
  fileName: string;
  uploadedBy: number;
  uploadedAt: string;
  status: BulkUserImportStatus;
  totalRecords: number;
  processedRecords: number;
  successfulRecords: number;
  failedRecords: number;
  errors: BulkUserError[];
  results: BulkUserImportResult[];
  completedAt?: string;
  templateId?: string;
}

export interface BulkUserData {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  department?: string;
  position?: string;
  permissions: string[];
  status: UserStatus;
  companyId?: number;
  managerId?: number;
  licenseNumber?: string;
  licenseType?: string;
  licenseExpiry?: string;
  emergencyContact?: EmergencyContact;
  address?: UserAddress;
  notes?: string;
  sendWelcomeEmail: boolean;
  temporaryPassword?: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface UserAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface BulkUserRoleAssignment {
  userIds: number[];
  roleId: string;
  reason: string;
  effectiveDate: string;
  expirationDate?: string;
  notifyUsers: boolean;
  requireConfirmation: boolean;
  cascadePermissions: boolean;
}

export interface BulkUserStatusUpdate {
  userIds: number[];
  status: UserStatus;
  reason: string;
  scheduledAt?: string;
  notifyUsers: boolean;
  notifyManagers: boolean;
  suspensionDuration?: number; // days
  reactivationDate?: string;
}

export interface BulkNotificationSending {
  recipientIds: number[];
  recipientType: RecipientType;
  notificationType: NotificationType;
  subject: string;
  message: string;
  priority: NotificationPriority;
  scheduledAt?: string;
  channels: NotificationChannel[];
  templateId?: string;
  attachments?: File[];
  trackDelivery: boolean;
  requireAcknowledgment: boolean;
}

export interface BulkUserPermissionUpdate {
  userIds: number[];
  permissionAction: PermissionAction;
  permissions: string[];
  reason: string;
  effectiveDate: string;
  expirationDate?: string;
  notifyUsers: boolean;
  requireApproval: boolean;
  approvalWorkflow?: string;
}expo
rt interface BulkUserOperationResult {
  id: string;
  operationType: BulkUserOperationType;
  status: BulkOperationStatus;
  totalItems: number;
  processedItems: number;
  successfulItems: number;
  failedItems: number;
  startedAt: string;
  completedAt?: string;
  estimatedCompletion?: string;
  progress: number;
  results: BulkUserItemResult[];
  errors: BulkUserOperationError[];
  summary: BulkUserOperationSummary;
}

export interface BulkUserItemResult {
  userId: number;
  status: 'success' | 'failed' | 'skipped' | 'pending';
  message?: string;
  data?: any;
  processedAt?: string;
  affectedEntities?: {
    roles?: string[];
    permissions?: string[];
    notifications?: string[];
  };
}

export interface BulkUserOperationError {
  userId?: number;
  error: string;
  details?: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolution?: string;
}

export interface BulkUserOperationSummary {
  successRate: number;
  averageProcessingTime: number;
  mostCommonErrors: { error: string; count: number }[];
  affectedUsers: number[];
  affectedRoles: string[];
  affectedDepartments: string[];
  notifications: BulkUserNotification[];
  securityImpact?: {
    permissionChanges: number;
    roleElevations: number;
    accessRevocations: number;
  };
}

export interface BulkUserNotification {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  count?: number;
  details?: string[];
  recipients?: string[];
}

export interface BulkUserError {
  row?: number;
  userId?: number;
  field: string;
  value: string;
  error: string;
  severity: 'error' | 'warning';
  suggestions?: string[];
}

export interface BulkUserImportResult {
  row: number;
  userId?: number;
  status: 'success' | 'failed' | 'skipped';
  message?: string;
  data?: any;
}

export interface UserImportTemplate {
  id: string;
  name: string;
  description?: string;
  fields: UserImportField[];
  validations: UserImportValidation[];
  transformations: UserImportTransformation[];
  defaultRole: UserRole;
  defaultPermissions: string[];
  isDefault: boolean;
  createdBy: number;
  createdAt: string;
  lastUsed?: string;
  usageCount: number;
}e
xport interface UserImportField {
  name: string;
  label: string;
  type: UserFieldType;
  required: boolean;
  defaultValue?: any;
  validation?: UserFieldValidation;
  mapping?: string;
  examples?: string[];
}

export interface UserFieldValidation {
  pattern?: string;
  minLength?: number;
  maxLength?: number;
  options?: string[];
  customValidator?: string;
}

export interface UserImportTransformation {
  field: string;
  type: UserTransformationType;
  parameters: { [key: string]: any };
}

export interface BulkUserOperationPreview {
  operationType: BulkUserOperationType;
  affectedItems: number;
  estimatedDuration: number;
  warnings: string[];
  conflicts: BulkUserConflict[];
  recommendations: string[];
  canProceed: boolean;
  securityImpact: {
    permissionChanges: number;
    roleChanges: number;
    accessLevelChanges: number;
  };
  complianceImpact: {
    auditRequirements: string[];
    approvalNeeded: boolean;
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
  };
}

export interface BulkUserConflict {
  userId: number;
  type: UserConflictType;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolution?: string;
  autoResolvable: boolean;
  affectedEntities: string[];
}

// Enums
export enum BulkUserImportStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum BulkUserOperationType {
  IMPORT = 'import',
  EXPORT = 'export',
  ROLE_ASSIGNMENT = 'role_assignment',
  STATUS_UPDATE = 'status_update',
  NOTIFICATION_SENDING = 'notification_sending',
  PERMISSION_UPDATE = 'permission_update'
}

export enum BulkOperationStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  PAUSED = 'paused'
}

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  DISPATCHER = 'dispatcher',
  DRIVER = 'driver',
  CUSTOMER = 'customer',
  SUPPORT = 'support',
  VIEWER = 'viewer'
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING = 'pending',
  LOCKED = 'locked'
}

export enum RecipientType {
  INDIVIDUAL = 'individual',
  ROLE = 'role',
  DEPARTMENT = 'department',
  ALL_USERS = 'all_users',
  CUSTOM_GROUP = 'custom_group'
}

export enum NotificationType {
  SYSTEM = 'system',
  ANNOUNCEMENT = 'announcement',
  ALERT = 'alert',
  REMINDER = 'reminder',
  WELCOME = 'welcome',
  TRAINING = 'training'
}

export enum NotificationPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum NotificationChannel {
  EMAIL = 'email',
  SMS = 'sms',
  PUSH = 'push',
  IN_APP = 'in_app',
  PORTAL = 'portal'
}

export enum PermissionAction {
  GRANT = 'grant',
  REVOKE = 'revoke',
  REPLACE = 'replace',
  MODIFY = 'modify'
}

export enum UserFieldType {
  TEXT = 'text',
  EMAIL = 'email',
  PHONE = 'phone',
  DATE = 'date',
  SELECT = 'select',
  MULTI_SELECT = 'multi_select',
  BOOLEAN = 'boolean',
  NUMBER = 'number'
}

export enum UserTransformationType {
  UPPERCASE = 'uppercase',
  LOWERCASE = 'lowercase',
  TRIM = 'trim',
  FORMAT_PHONE = 'format_phone',
  FORMAT_EMAIL = 'format_email',
  GENERATE_USERNAME = 'generate_username',
  HASH_PASSWORD = 'hash_password'
}

export enum UserConflictType {
  DUPLICATE_EMAIL = 'duplicate_email',
  ROLE_CONFLICT = 'role_conflict',
  PERMISSION_CONFLICT = 'permission_conflict',
  DEPARTMENT_MISMATCH = 'department_mismatch',
  LICENSE_EXPIRED = 'license_expired',
  SECURITY_CLEARANCE = 'security_clearance'
}

// Form data types
export interface BulkUserImportFormData {
  file: File;
  templateId?: string;
  skipFirstRow: boolean;
  validateOnly: boolean;
  overwriteExisting: boolean;
  sendWelcomeEmails: boolean;
  generatePasswords: boolean;
  defaultRole: UserRole;
  fieldMappings: { [csvColumn: string]: string };
}

export interface BulkUserRoleAssignmentFormData {
  userIds: number[];
  roleId: string;
  reason: string;
  effectiveDate: string;
  expirationDate?: string;
  notifyUsers: boolean;
  requireConfirmation: boolean;
  cascadePermissions: boolean;
}

export interface BulkUserStatusUpdateFormData {
  userIds: number[];
  status: UserStatus;
  reason: string;
  scheduledAt?: string;
  notifyUsers: boolean;
  notifyManagers: boolean;
  suspensionDuration?: number;
  reactivationDate?: string;
}

export interface BulkNotificationSendingFormData {
  recipientIds: number[];
  recipientType: RecipientType;
  notificationType: NotificationType;
  subject: string;
  message: string;
  priority: NotificationPriority;
  scheduledAt?: string;
  channels: NotificationChannel[];
  templateId?: string;
  attachments?: File[];
  trackDelivery: boolean;
  requireAcknowledgment: boolean;
}

export interface BulkUserPermissionUpdateFormData {
  userIds: number[];
  permissionAction: PermissionAction;
  permissions: string[];
  reason: string;
  effectiveDate: string;
  expirationDate?: string;
  notifyUsers: boolean;
  requireApproval: boolean;
  approvalWorkflow?: string;
}