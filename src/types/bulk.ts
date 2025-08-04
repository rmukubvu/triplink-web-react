import { Vehicle, VehicleFormData } from './index';

// Bulk Vehicle Operations Types
export interface BulkVehicleImportData {
  file: File;
  options: {
    skipDuplicates: boolean;
    updateExisting: boolean;
    validateOnly: boolean;
    assignToUser?: number;
    defaultStatus?: string;
  };
}

export interface BulkVehicleImportResult {
  total: number;
  successful: number;
  failed: number;
  skipped: number;
  errors: BulkImportError[];
  importedVehicles: Vehicle[];
  duplicates: VehicleDuplicate[];
}

export interface BulkImportError {
  row: number;
  field?: string;
  value?: string;
  error: string;
  severity: 'error' | 'warning';
}

export interface VehicleDuplicate {
  row: number;
  existingVehicle: Vehicle;
  importData: Partial<VehicleFormData>;
  duplicateFields: string[];
}

export interface BulkVehicleStatusUpdate {
  vehicleIds: number[];
  status: string;
  reason?: string;
  scheduledDate?: string;
  notifyUsers: boolean;
}

export interface BulkStatusUpdateResult {
  successful: number;
  failed: number;
  errors: BulkUpdateError[];
  updatedVehicles: Vehicle[];
}

export interface BulkUpdateError {
  vehicleId: number;
  vehicleName: string;
  error: string;
  currentStatus: string;
}

export interface BulkVehicleAssignment {
  vehicleIds: number[];
  tripIds: number[];
  assignmentType: 'primary' | 'backup' | 'pool';
  startDate: string;
  endDate?: string;
  autoReassign: boolean;
  notifyDrivers: boolean;
}

export interface BulkAssignmentResult {
  successful: number;
  failed: number;
  conflicts: AssignmentConflict[];
  assignments: VehicleAssignment[];
}

export interface AssignmentConflict {
  vehicleId: number;
  tripId: number;
  conflictType: 'already_assigned' | 'maintenance_scheduled' | 'capacity_mismatch' | 'location_conflict';
  details: string;
  suggestedAction: string;
}

export interface VehicleAssignment {
  id: number;
  vehicleId: number;
  tripId: number;
  assignmentType: string;
  startDate: string;
  endDate?: string;
  status: string;
  createdAt: string;
}

export interface BulkMaintenanceScheduling {
  vehicleIds: number[];
  maintenanceType: MaintenanceType;
  scheduledDate: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  estimatedDuration: number; // in hours
  serviceProvider?: string;
  cost?: number;
  notifyDrivers: boolean;
  autoRescheduleTrips: boolean;
}

export interface MaintenanceType {
  id: number;
  name: string;
  description: string;
  category: 'preventive' | 'corrective' | 'inspection' | 'repair';
  estimatedDuration: number;
  requiredParts?: string[];
  skillsRequired?: string[];
}

export interface BulkMaintenanceResult {
  successful: number;
  failed: number;
  scheduled: MaintenanceSchedule[];
  conflicts: MaintenanceConflict[];
  rescheduledTrips: number;
}

export interface MaintenanceSchedule {
  id: number;
  vehicleId: number;
  maintenanceType: MaintenanceType;
  scheduledDate: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  priority: string;
  estimatedCost?: number;
  actualCost?: number;
  serviceProvider?: string;
  notes?: string;
  createdAt: string;
}

export interface MaintenanceConflict {
  vehicleId: number;
  conflictType: 'trip_assigned' | 'maintenance_overlap' | 'unavailable_service' | 'budget_exceeded';
  details: string;
  suggestedDate?: string;
  alternativeVehicles?: number[];
}

export interface BulkDocumentUpdate {
  vehicleIds: number[];
  documentType: DocumentType;
  action: 'add' | 'update' | 'remove';
  documents?: File[];
  expirationDate?: string;
  reminderDays?: number;
  isRequired: boolean;
  notifyOnExpiry: boolean;
}

export interface DocumentType {
  id: number;
  name: string;
  description: string;
  category: 'registration' | 'insurance' | 'inspection' | 'permit' | 'certification' | 'other';
  isRequired: boolean;
  validityPeriod?: number; // in days
  reminderDays: number;
  allowedFormats: string[];
  maxFileSize: number; // in MB
}

export interface BulkDocumentResult {
  successful: number;
  failed: number;
  processed: VehicleDocument[];
  errors: DocumentError[];
  expiringDocuments: VehicleDocument[];
}

export interface VehicleDocument {
  id: number;
  vehicleId: number;
  documentType: DocumentType;
  fileName: string;
  fileUrl: string;
  uploadDate: string;
  expirationDate?: string;
  status: 'valid' | 'expiring' | 'expired' | 'pending_review';
  uploadedBy: number;
  notes?: string;
}

export interface DocumentError {
  vehicleId: number;
  documentType: string;
  error: string;
  fileName?: string;
}

// CSV Template Types
export interface VehicleCSVTemplate {
  headers: string[];
  sampleData: string[][];
  requiredFields: string[];
  optionalFields: string[];
  validationRules: ValidationRule[];
}

export interface ValidationRule {
  field: string;
  type: 'string' | 'number' | 'date' | 'email' | 'enum';
  required: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  enumValues?: string[];
  customValidator?: string;
}

// Bulk Operation Progress Types
export interface BulkOperationProgress {
  id: string;
  type: 'import' | 'status_update' | 'assignment' | 'maintenance' | 'document_update';
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled';
  progress: number; // 0-100
  totalItems: number;
  processedItems: number;
  successfulItems: number;
  failedItems: number;
  startTime: string;
  endTime?: string;
  estimatedTimeRemaining?: number; // in seconds
  currentItem?: string;
  errors: string[];
  warnings: string[];
  canCancel: boolean;
}

// Bulk Operation History
export interface BulkOperationHistory {
  id: string;
  type: string;
  description: string;
  initiatedBy: number;
  initiatedByName: string;
  startTime: string;
  endTime?: string;
  status: string;
  totalItems: number;
  successfulItems: number;
  failedItems: number;
  duration?: number; // in seconds
  downloadUrl?: string; // for results/error reports
}

// Filter and Search Types
export interface BulkVehicleFilters {
  status?: string[];
  type?: string[];
  make?: string[];
  yearRange?: { min: number; max: number };
  capacityRange?: { min: number; max: number };
  assignmentStatus?: 'assigned' | 'unassigned' | 'all';
  maintenanceStatus?: 'due' | 'overdue' | 'scheduled' | 'all';
  documentStatus?: 'complete' | 'incomplete' | 'expiring' | 'all';
  location?: string;
  tags?: string[];
  createdDateRange?: { start: string; end: string };
  lastUsedRange?: { start: string; end: string };
}

export interface BulkSelectionCriteria {
  selectAll: boolean;
  selectedIds: number[];
  filters: BulkVehicleFilters;
  excludeIds: number[];
}

// Export Types
export interface BulkExportOptions {
  format: 'csv' | 'excel' | 'pdf';
  includeFields: string[];
  filters: BulkVehicleFilters;
  includeDocuments: boolean;
  includeMaintenanceHistory: boolean;
  includeAssignmentHistory: boolean;
  dateRange?: { start: string; end: string };
}

export interface BulkExportResult {
  downloadUrl: string;
  fileName: string;
  fileSize: number;
  recordCount: number;
  generatedAt: string;
  expiresAt: string;
}