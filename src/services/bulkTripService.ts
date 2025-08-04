import axios from 'axios';
import {
  BulkTripCreation,
  BulkTripUpdate,
  BulkTripAssignment,
  BulkTripCancellation,
  BulkTripRescheduling,
  BulkTripOperationResult,
  BulkTripOperationPreview,
  BulkTripTemplate,
  BulkTripCreationFormData,
  BulkTripUpdateFormData,
  BulkTripAssignmentFormData,
  BulkTripCancellationFormData,
  BulkTripReschedulingFormData,
  BulkTripOperationType,
  BulkOperationStatus
} from '../types/bulkTripOperations';
import { Trip } from '../types/trip';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

// Bulk Trip Creation Operations
export const createBulkTrips = async (formData: BulkTripCreationFormData): Promise<ApiResponse<BulkTripCreation>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/create`, formData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkTripCreations = async (
  page: number = 1,
  limit: number = 20
): Promise<PaginatedResponse<BulkTripCreation>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trips/bulk/creations`, {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkTripCreationById = async (id: string): Promise<ApiResponse<BulkTripCreation>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trips/bulk/creations/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const cancelBulkTripCreation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/creations/${id}/cancel`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const retryBulkTripCreation = async (id: string): Promise<ApiResponse<BulkTripCreation>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/creations/${id}/retry`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Trip Update Operations
export const bulkUpdateTrips = async (updateData: BulkTripUpdateFormData): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/update`, updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkTripUpdate = async (updateData: BulkTripUpdateFormData): Promise<ApiResponse<BulkTripOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/update/preview`, updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const bulkUpdateTripStatus = async (
  tripIds: string[],
  status: string,
  reason?: string
): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/status`, {
      tripIds,
      status,
      reason
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Trip Assignment Operations
export const bulkAssignTrips = async (assignmentData: BulkTripAssignmentFormData): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/assign`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkTripAssignment = async (assignmentData: BulkTripAssignmentFormData): Promise<ApiResponse<BulkTripOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/assign/preview`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const bulkUnassignTrips = async (tripIds: string[]): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/unassign`, { tripIds });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Trip Cancellation Operations
export const bulkCancelTrips = async (cancellationData: BulkTripCancellationFormData): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/cancel`, cancellationData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkTripCancellation = async (cancellationData: BulkTripCancellationFormData): Promise<ApiResponse<BulkTripOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/cancel/preview`, cancellationData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Trip Rescheduling Operations
export const bulkRescheduleTrips = async (reschedulingData: BulkTripReschedulingFormData): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/reschedule`, reschedulingData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkTripRescheduling = async (reschedulingData: BulkTripReschedulingFormData): Promise<ApiResponse<BulkTripOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/reschedule/preview`, reschedulingData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Operation Management
export const getBulkTripOperations = async (
  page: number = 1,
  limit: number = 20,
  type?: BulkTripOperationType,
  status?: BulkOperationStatus
): Promise<PaginatedResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trips/bulk/operations`, {
      params: { page, limit, type, status }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkTripOperationById = async (id: string): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trips/bulk/operations/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const cancelBulkTripOperation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/operations/${id}/cancel`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const pauseBulkTripOperation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/operations/${id}/pause`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resumeBulkTripOperation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/operations/${id}/resume`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const retryBulkTripOperation = async (id: string): Promise<ApiResponse<BulkTripOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/operations/${id}/retry`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Trip Templates
export const getTripTemplates = async (): Promise<ApiResponse<BulkTripTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trips/bulk/templates`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTripTemplate = async (template: Omit<BulkTripTemplate, 'id' | 'createdAt' | 'usageCount'>): Promise<ApiResponse<BulkTripTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/bulk/templates`, template);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateTripTemplate = async (id: string, template: Partial<BulkTripTemplate>): Promise<ApiResponse<BulkTripTemplate>> => {
  try {
    const response = await axios.put(`${API_URL}/api/trips/bulk/templates/${id}`, template);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteTripTemplate = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/trips/bulk/templates/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility Functions
export const validateTripData = (tripData: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Required fields validation
  if (!tripData.origin) errors.push('Origin is required');
  if (!tripData.destination) errors.push('Destination is required');
  if (!tripData.scheduledDate) errors.push('Scheduled date is required');
  if (!tripData.requiredVehicles || tripData.requiredVehicles < 1) {
    errors.push('At least one vehicle is required');
  }

  // Date validation
  if (tripData.scheduledDate) {
    const scheduledDate = new Date(tripData.scheduledDate);
    const now = new Date();
    if (scheduledDate < now) {
      errors.push('Scheduled date cannot be in the past');
    }
  }

  // Distance validation
  if (tripData.estimatedDistance && tripData.estimatedDistance < 0) {
    errors.push('Estimated distance cannot be negative');
  }

  // Duration validation
  if (tripData.estimatedDuration && tripData.estimatedDuration < 0) {
    errors.push('Estimated duration cannot be negative');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const formatBulkTripOperationType = (type: BulkTripOperationType): string => {
  switch (type) {
    case BulkTripOperationType.CREATE: return 'Create';
    case BulkTripOperationType.UPDATE: return 'Update';
    case BulkTripOperationType.ASSIGN: return 'Assignment';
    case BulkTripOperationType.CANCEL: return 'Cancellation';
    case BulkTripOperationType.RESCHEDULE: return 'Reschedule';
    case BulkTripOperationType.STATUS_CHANGE: return 'Status Change';
    default: return type;
  }
};

export const formatBulkOperationStatus = (status: BulkOperationStatus): string => {
  switch (status) {
    case BulkOperationStatus.PENDING: return 'Pending';
    case BulkOperationStatus.RUNNING: return 'Running';
    case BulkOperationStatus.COMPLETED: return 'Completed';
    case BulkOperationStatus.FAILED: return 'Failed';
    case BulkOperationStatus.CANCELLED: return 'Cancelled';
    case BulkOperationStatus.PAUSED: return 'Paused';
    default: return status;
  }
};

export const getBulkOperationStatusColor = (status: BulkOperationStatus): string => {
  switch (status) {
    case BulkOperationStatus.PENDING: return 'secondary';
    case BulkOperationStatus.RUNNING: return 'primary';
    case BulkOperationStatus.COMPLETED: return 'success';
    case BulkOperationStatus.FAILED: return 'danger';
    case BulkOperationStatus.CANCELLED: return 'warning';
    case BulkOperationStatus.PAUSED: return 'info';
    default: return 'secondary';
  }
};

export const calculateProgress = (processed: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((processed / total) * 100);
};

export const estimateCompletion = (startTime: string, processed: number, total: number): string | null => {
  if (processed === 0 || total === 0) return null;
  
  const start = new Date(startTime);
  const now = new Date();
  const elapsed = now.getTime() - start.getTime();
  const rate = processed / elapsed;
  const remaining = total - processed;
  const estimatedTime = remaining / rate;
  const completion = new Date(now.getTime() + estimatedTime);
  
  return completion.toISOString();
};

export const formatDuration = (milliseconds: number): string => {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  } else {
    return `${seconds}s`;
  }
};

export const calculateFinancialImpact = (trips: Trip[], operationType: BulkTripOperationType): number => {
  let impact = 0;
  
  trips.forEach(trip => {
    switch (operationType) {
      case BulkTripOperationType.CANCEL:
        impact -= trip.totalCost || 0; // Revenue loss
        break;
      case BulkTripOperationType.CREATE:
        impact += trip.totalCost || 0; // Revenue gain
        break;
      case BulkTripOperationType.RESCHEDULE:
        impact += (trip.totalCost || 0) * 0.1; // 10% additional cost for rescheduling
        break;
      default:
        break;
    }
  });
  
  return impact;
};

export const generateTripSuggestions = (tripData: any): string[] => {
  const suggestions: string[] = [];
  
  // Route optimization suggestions
  if (tripData.origin && tripData.destination) {
    suggestions.push('Consider route optimization to reduce travel time');
  }
  
  // Vehicle assignment suggestions
  if (tripData.requiredVehicles > 1) {
    suggestions.push('Multiple vehicles required - ensure adequate fleet availability');
  }
  
  // Timing suggestions
  if (tripData.scheduledDate) {
    const date = new Date(tripData.scheduledDate);
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      suggestions.push('Weekend scheduling may incur additional costs');
    }
  }
  
  // Load requirements suggestions
  if (tripData.loadRequirements?.some((req: any) => req.hazardous)) {
    suggestions.push('Hazardous materials require special handling and certified drivers');
  }
  
  return suggestions;
};