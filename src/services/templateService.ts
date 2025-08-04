import axios from 'axios';
import {
  TripTemplate,
  TemplateVersion,
  TemplateUsage,
  TemplateFilter,
  TemplateStats,
  TemplateActivity,
  CreateTemplateData,
  UpdateTemplateData,
  DuplicateTemplateData,
  BulkTripCreation,
  TemplateCategory,
  RecurringFrequency
} from '../types/template';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

// Template Management
export const getTemplates = async (
  page: number = 1,
  limit: number = 20,
  filters?: TemplateFilter
): Promise<PaginatedResponse<TripTemplate>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...filters
    });
    const response = await axios.get(`${API_URL}/api/templates?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getTemplateById = async (id: string): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTemplate = async (templateData: CreateTemplateData): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates`, templateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateTemplate = async (id: string, templateData: UpdateTemplateData): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.put(`${API_URL}/api/templates/${id}`, templateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteTemplate = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/templates/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const duplicateTemplate = async (id: string, data: DuplicateTemplateData): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${id}/duplicate`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const toggleTemplateStatus = async (id: string, isActive: boolean): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.patch(`${API_URL}/api/templates/${id}/status`, { isActive });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Template Versioning
export const getTemplateVersions = async (templateId: string): Promise<ApiResponse<TemplateVersion[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/${templateId}/versions`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTemplateVersion = async (
  templateId: string,
  changes: string,
  templateData: any
): Promise<ApiResponse<TemplateVersion>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/versions`, {
      changes,
      templateData
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const restoreTemplateVersion = async (
  templateId: string,
  versionId: string
): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/versions/${versionId}/restore`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Template Usage
export const getTemplateUsage = async (templateId: string): Promise<ApiResponse<TemplateUsage[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/${templateId}/usage`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const recordTemplateUsage = async (
  templateId: string,
  tripId: string,
  modifications?: string[]
): Promise<ApiResponse<TemplateUsage>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/usage`, {
      tripId,
      modifications
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Recurring Trips
export const createRecurringTrips = async (templateId: string): Promise<ApiResponse<{ created: number; failed: number }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/recurring/create`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getRecurringTrips = async (templateId: string): Promise<ApiResponse<any[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/${templateId}/recurring`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const pauseRecurringTrips = async (templateId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/recurring/pause`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resumeRecurringTrips = async (templateId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/recurring/resume`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const stopRecurringTrips = async (templateId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/recurring/stop`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Operations
export const createBulkTrips = async (bulkData: BulkTripCreation): Promise<ApiResponse<{ created: number; failed: number }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/bulk-create`, bulkData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkTrips = async (bulkData: BulkTripCreation): Promise<ApiResponse<any[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/bulk-preview`, bulkData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Template Library
export const getPublicTemplates = async (
  page: number = 1,
  limit: number = 20,
  filters?: TemplateFilter
): Promise<PaginatedResponse<TripTemplate>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      isPublic: 'true',
      ...filters
    });
    const response = await axios.get(`${API_URL}/api/templates/public?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getTemplatesByCategory = async (category: TemplateCategory): Promise<ApiResponse<TripTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/category/${category}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const searchTemplates = async (query: string): Promise<ApiResponse<TripTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/search`, {
      params: { q: query }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getPopularTemplates = async (limit: number = 10): Promise<ApiResponse<TripTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/popular`, {
      params: { limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getRecentTemplates = async (limit: number = 10): Promise<ApiResponse<TripTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/recent`, {
      params: { limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Template Statistics
export const getTemplateStats = async (): Promise<ApiResponse<TemplateStats>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/stats`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getTemplateActivity = async (
  page: number = 1,
  limit: number = 20
): Promise<PaginatedResponse<TemplateActivity>> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/activity`, {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Template Sharing
export const shareTemplate = async (
  templateId: string,
  userIds: number[],
  permissions: string[]
): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/templates/${templateId}/share`, {
      userIds,
      permissions
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const makeTemplatePublic = async (templateId: string): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.patch(`${API_URL}/api/templates/${templateId}/public`, { isPublic: true });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const makeTemplatePrivate = async (templateId: string): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.patch(`${API_URL}/api/templates/${templateId}/public`, { isPublic: false });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Import/Export
export const exportTemplate = async (templateId: string, format: 'json' | 'csv'): Promise<void> => {
  try {
    const response = await axios.get(`${API_URL}/api/templates/${templateId}/export`, {
      params: { format },
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `template-${templateId}.${format}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

export const importTemplate = async (file: File): Promise<ApiResponse<TripTemplate>> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await axios.post(`${API_URL}/api/templates/import`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility Functions
export const validateTemplate = (template: CreateTemplateData): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!template.name || template.name.trim().length < 3) {
    errors.push('Template name must be at least 3 characters long');
  }
  
  if (!template.templateData.locations.origin.address) {
    errors.push('Origin location is required');
  }
  
  if (!template.templateData.locations.destination.address) {
    errors.push('Destination location is required');
  }
  
  if (template.templateData.loads.length === 0) {
    errors.push('At least one load is required');
  }
  
  if (template.recurringSettings?.isRecurring) {
    if (!template.recurringSettings.startDate) {
      errors.push('Start date is required for recurring trips');
    }
    
    if (template.recurringSettings.frequency === RecurringFrequency.CUSTOM && !template.recurringSettings.interval) {
      errors.push('Interval is required for custom frequency');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const calculateNextOccurrence = (recurringSettings: any): Date | null => {
  if (!recurringSettings?.isRecurring || !recurringSettings.startDate) {
    return null;
  }
  
  const startDate = new Date(recurringSettings.startDate);
  const now = new Date();
  
  if (startDate > now) {
    return startDate;
  }
  
  const { frequency, interval = 1 } = recurringSettings;
  let nextDate = new Date(startDate);
  
  switch (frequency) {
    case RecurringFrequency.DAILY:
      while (nextDate <= now) {
        nextDate.setDate(nextDate.getDate() + interval);
      }
      break;
      
    case RecurringFrequency.WEEKLY:
      while (nextDate <= now) {
        nextDate.setDate(nextDate.getDate() + (7 * interval));
      }
      break;
      
    case RecurringFrequency.MONTHLY:
      while (nextDate <= now) {
        nextDate.setMonth(nextDate.getMonth() + interval);
      }
      break;
      
    case RecurringFrequency.QUARTERLY:
      while (nextDate <= now) {
        nextDate.setMonth(nextDate.getMonth() + (3 * interval));
      }
      break;
      
    case RecurringFrequency.YEARLY:
      while (nextDate <= now) {
        nextDate.setFullYear(nextDate.getFullYear() + interval);
      }
      break;
      
    default:
      return null;
  }
  
  // Check end date
  if (recurringSettings.endDate && nextDate > new Date(recurringSettings.endDate)) {
    return null;
  }
  
  return nextDate;
};

export const formatTemplateCategory = (category: TemplateCategory): string => {
  return category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export const getTemplateCategoryIcon = (category: TemplateCategory): string => {
  switch (category) {
    case TemplateCategory.DELIVERY: return 'fa-truck';
    case TemplateCategory.PICKUP: return 'fa-hand-paper';
    case TemplateCategory.ROUND_TRIP: return 'fa-sync-alt';
    case TemplateCategory.MULTI_STOP: return 'fa-map-marked-alt';
    case TemplateCategory.LONG_HAUL: return 'fa-road';
    case TemplateCategory.LOCAL: return 'fa-map-marker-alt';
    case TemplateCategory.SPECIALIZED: return 'fa-cogs';
    case TemplateCategory.EMERGENCY: return 'fa-exclamation-triangle';
    case TemplateCategory.CUSTOM: return 'fa-edit';
    default: return 'fa-file-alt';
  }
};

export const getRecurringFrequencyLabel = (frequency: RecurringFrequency): string => {
  switch (frequency) {
    case RecurringFrequency.DAILY: return 'Daily';
    case RecurringFrequency.WEEKLY: return 'Weekly';
    case RecurringFrequency.MONTHLY: return 'Monthly';
    case RecurringFrequency.QUARTERLY: return 'Quarterly';
    case RecurringFrequency.YEARLY: return 'Yearly';
    case RecurringFrequency.CUSTOM: return 'Custom';
    default: return 'Unknown';
  }
};

export const estimateTemplateUsage = (template: TripTemplate): {
  estimatedDuration: number;
  estimatedCost: number;
  estimatedDistance: number;
} => {
  // Mock calculation - in real app, this would use actual route data
  const baseDistance = 100; // km
  const baseDuration = 2; // hours
  const baseCost = 150; // currency units
  
  const waypointMultiplier = 1 + (template.templateData.locations.waypoints.length * 0.2);
  const loadMultiplier = 1 + (template.templateData.loads.length * 0.1);
  
  return {
    estimatedDistance: Math.round(baseDistance * waypointMultiplier),
    estimatedDuration: Math.round(baseDuration * waypointMultiplier * loadMultiplier),
    estimatedCost: Math.round(baseCost * waypointMultiplier * loadMultiplier)
  };
};