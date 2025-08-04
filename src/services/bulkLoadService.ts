import axios from 'axios';
import {
  BulkLoadImport,
  BulkLoadAssignment,
  BulkLoadUpdate,
  BulkLoadPricing,
  BulkLoadDocumentation,
  BulkLoadOperationResult,
  BulkLoadOperationPreview,
  LoadImportTemplate,
  BulkLoadImportFormData,
  BulkLoadAssignmentFormData,
  BulkLoadUpdateFormData,
  BulkLoadPricingFormData,
  BulkLoadDocumentationFormData,
  BulkLoadOperationType,
  BulkOperationStatus,
  LoadType,
  LoadPriority
} from '../types/bulkLoadOperations';
import { Load } from '../types/load';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

// Bulk Load Import Operations
export const uploadLoadFile = async (formData: BulkLoadImportFormData): Promise<ApiResponse<BulkLoadImport>> => {
  try {
    const data = new FormData();
    data.append('file', formData.file);
    data.append('templateId', formData.templateId || '');
    data.append('skipFirstRow', formData.skipFirstRow.toString());
    data.append('validateOnly', formData.validateOnly.toString());
    data.append('overwriteExisting', formData.overwriteExisting.toString());
    data.append('notifyCustomers', formData.notifyCustomers.toString());
    data.append('autoAssignToTrips', formData.autoAssignToTrips.toString());
    data.append('fieldMappings', JSON.stringify(formData.fieldMappings));

    const response = await axios.post(`${API_URL}/api/loads/bulk/import`, data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkLoadImports = async (
  page: number = 1,
  limit: number = 20
): Promise<PaginatedResponse<BulkLoadImport>> => {
  try {
    const response = await axios.get(`${API_URL}/api/loads/bulk/imports`, {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkLoadImportById = async (id: string): Promise<ApiResponse<BulkLoadImport>> => {
  try {
    const response = await axios.get(`${API_URL}/api/loads/bulk/imports/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const cancelBulkLoadImport = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/imports/${id}/cancel`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const retryBulkLoadImport = async (id: string): Promise<ApiResponse<BulkLoadImport>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/imports/${id}/retry`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const downloadLoadImportTemplate = async (templateId?: string): Promise<void> => {
  try {
    const response = await axios.get(`${API_URL}/api/loads/bulk/template`, {
      params: { templateId },
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'load-import-template.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

// Bulk Load Assignment Operations
export const bulkAssignLoads = async (assignmentData: BulkLoadAssignmentFormData): Promise<ApiResponse<BulkLoadOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/assign`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkLoadAssignment = async (assignmentData: BulkLoadAssignmentFormData): Promise<ApiResponse<BulkLoadOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/assign/preview`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const bulkUnassignLoads = async (loadIds: string[]): Promise<ApiResponse<BulkLoadOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/unassign`, { loadIds });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Load Update Operations
export const bulkUpdateLoads = async (updateData: BulkLoadUpdateFormData): Promise<ApiResponse<BulkLoadOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/update`, updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkLoadUpdate = async (updateData: BulkLoadUpdateFormData): Promise<ApiResponse<BulkLoadOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/update/preview`, updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const bulkUpdateLoadStatus = async (
  loadIds: string[],
  status: string,
  reason?: string
): Promise<ApiResponse<BulkLoadOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/status`, {
      loadIds,
      status,
      reason
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Load Pricing Operations
export const bulkUpdateLoadPricing = async (pricingData: BulkLoadPricingFormData): Promise<ApiResponse<BulkLoadOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/pricing`, pricingData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkLoadPricing = async (pricingData: BulkLoadPricingFormData): Promise<ApiResponse<BulkLoadOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/pricing/preview`, pricingData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Load Documentation Operations
export const bulkUpdateLoadDocumentation = async (documentationData: BulkLoadDocumentationFormData): Promise<ApiResponse<BulkLoadOperationResult>> => {
  try {
    const formData = new FormData();
    formData.append('loadIds', JSON.stringify(documentationData.loadIds));
    formData.append('documentType', documentationData.documentType);
    formData.append('action', documentationData.action);
    formData.append('autoGenerate', documentationData.autoGenerate.toString());
    formData.append('deliveryMethod', documentationData.deliveryMethod);
    formData.append('recipients', JSON.stringify(documentationData.recipients));
    
    if (documentationData.templateId) {
      formData.append('templateId', documentationData.templateId);
    }
    
    if (documentationData.documents) {
      documentationData.documents.forEach((file, index) => {
        formData.append(`documents[${index}]`, file);
      });
    }

    const response = await axios.post(`${API_URL}/api/loads/bulk/documentation`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkLoadDocumentation = async (documentationData: BulkLoadDocumentationFormData): Promise<ApiResponse<BulkLoadOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/documentation/preview`, documentationData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Operation Management
export const getBulkLoadOperations = async (
  page: number = 1,
  limit: number = 20,
  type?: BulkLoadOperationType,
  status?: BulkOperationStatus
): Promise<PaginatedResponse<BulkLoadOperationResult>> => {
  try {
    const response = await axios.get(`${API_URL}/api/loads/bulk/operations`, {
      params: { page, limit, type, status }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkLoadOperationById = async (id: string): Promise<ApiResponse<BulkLoadOperationResult>> => {
  try {
    const response = await axios.get(`${API_URL}/api/loads/bulk/operations/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const cancelBulkLoadOperation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/operations/${id}/cancel`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const pauseBulkLoadOperation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/operations/${id}/pause`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resumeBulkLoadOperation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/operations/${id}/resume`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Load Import Templates
export const getLoadImportTemplates = async (): Promise<ApiResponse<LoadImportTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/loads/bulk/templates`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createLoadImportTemplate = async (template: Omit<LoadImportTemplate, 'id' | 'createdAt' | 'usageCount'>): Promise<ApiResponse<LoadImportTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/loads/bulk/templates`, template);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateLoadImportTemplate = async (id: string, template: Partial<LoadImportTemplate>): Promise<ApiResponse<LoadImportTemplate>> => {
  try {
    const response = await axios.put(`${API_URL}/api/loads/bulk/templates/${id}`, template);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteLoadImportTemplate = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/loads/bulk/templates/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility Functions
export const validateLoadFile = (file: File): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Check file type
  const allowedTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
  if (!allowedTypes.includes(file.type)) {
    errors.push('File must be CSV or Excel format');
  }
  
  // Check file size (max 25MB for load files)
  const maxSize = 25 * 1024 * 1024;
  if (file.size > maxSize) {
    errors.push('File size must be less than 25MB');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const parseLoadCSVHeaders = async (file: File): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const firstLine = text.split('\n')[0];
        const headers = firstLine.split(',').map(h => h.trim().replace(/"/g, ''));
        resolve(headers);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
};

export const generateLoadFieldMappings = (csvHeaders: string[]): { [csvColumn: string]: string } => {
  const mappings: { [csvColumn: string]: string } = {};
  
  // Common field mappings for loads
  const commonMappings: { [key: string]: string } = {
    'customer_reference': 'customerReference',
    'reference': 'customerReference',
    'ref': 'customerReference',
    'description': 'description',
    'weight': 'weight',
    'volume': 'volume',
    'length': 'dimensions.length',
    'width': 'dimensions.width',
    'height': 'dimensions.height',
    'load_type': 'loadType',
    'type': 'loadType',
    'pickup_location': 'pickupLocation',
    'pickup': 'pickupLocation',
    'delivery_location': 'deliveryLocation',
    'delivery': 'deliveryLocation',
    'pickup_date': 'pickupDate',
    'delivery_date': 'deliveryDate',
    'hazardous': 'hazardousMaterials',
    'temperature_controlled': 'temperatureControlled',
    'insurance_value': 'insuranceValue',
    'customer_id': 'customerId',
    'priority': 'priority',
    'fragile': 'fragile',
    'stackable': 'stackable',
    'notes': 'notes'
  };
  
  csvHeaders.forEach(header => {
    const normalizedHeader = header.toLowerCase().replace(/[^a-z0-9]/g, '_');
    if (commonMappings[normalizedHeader]) {
      mappings[header] = commonMappings[normalizedHeader];
    }
  });
  
  return mappings;
};

export const validateLoadData = (loadData: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Required fields validation
  if (!loadData.customerReference) errors.push('Customer reference is required');
  if (!loadData.description) errors.push('Description is required');
  if (!loadData.weight || loadData.weight <= 0) errors.push('Valid weight is required');
  if (!loadData.pickupLocation) errors.push('Pickup location is required');
  if (!loadData.deliveryLocation) errors.push('Delivery location is required');
  if (!loadData.pickupDate) errors.push('Pickup date is required');
  if (!loadData.deliveryDate) errors.push('Delivery date is required');
  if (!loadData.customerId) errors.push('Customer ID is required');
  
  // Date validation
  if (loadData.pickupDate && loadData.deliveryDate) {
    const pickupDate = new Date(loadData.pickupDate);
    const deliveryDate = new Date(loadData.deliveryDate);
    const now = new Date();
    
    if (pickupDate < now) {
      errors.push('Pickup date cannot be in the past');
    }
    
    if (deliveryDate <= pickupDate) {
      errors.push('Delivery date must be after pickup date');
    }
  }
  
  // Weight and volume validation
  if (loadData.weight && loadData.weight > 50000) {
    errors.push('Weight exceeds maximum limit (50,000 kg)');
  }
  
  if (loadData.volume && loadData.volume > 100) {
    errors.push('Volume exceeds maximum limit (100 m³)');
  }
  
  // Dimensions validation
  if (loadData.dimensions) {
    const { length, width, height } = loadData.dimensions;
    if (length && width && height) {
      const calculatedVolume = (length * width * height) / 1000000; // Convert to m³
      if (loadData.volume && Math.abs(calculatedVolume - loadData.volume) > 0.1) {
        errors.push('Calculated volume does not match provided volume');
      }
    }
  }
  
  // Temperature validation
  if (loadData.temperatureControlled && loadData.temperatureRange) {
    const { min, max } = loadData.temperatureRange;
    if (min >= max) {
      errors.push('Minimum temperature must be less than maximum temperature');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const formatBulkLoadOperationType = (type: BulkLoadOperationType): string => {
  switch (type) {
    case BulkLoadOperationType.IMPORT: return 'Import';
    case BulkLoadOperationType.ASSIGNMENT: return 'Assignment';
    case BulkLoadOperationType.UPDATE: return 'Update';
    case BulkLoadOperationType.PRICING: return 'Pricing';
    case BulkLoadOperationType.DOCUMENTATION: return 'Documentation';
    case BulkLoadOperationType.STATUS_CHANGE: return 'Status Change';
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

export const calculateLoadCapacityUtilization = (loads: any[]): number => {
  if (loads.length === 0) return 0;
  
  const totalWeight = loads.reduce((sum, load) => sum + (load.weight || 0), 0);
  const totalVolume = loads.reduce((sum, load) => sum + (load.volume || 0), 0);
  
  // Assuming standard truck capacity: 25,000 kg and 80 m³
  const weightUtilization = (totalWeight / 25000) * 100;
  const volumeUtilization = (totalVolume / 80) * 100;
  
  return Math.max(weightUtilization, volumeUtilization);
};

export const suggestLoadConsolidation = (loads: any[]): string[] => {
  const suggestions: string[] = [];
  
  // Group loads by route similarity
  const routeGroups: { [key: string]: any[] } = {};
  loads.forEach(load => {
    const routeKey = `${load.pickupLocation}-${load.deliveryLocation}`;
    if (!routeGroups[routeKey]) {
      routeGroups[routeKey] = [];
    }
    routeGroups[routeKey].push(load);
  });
  
  // Suggest consolidation for routes with multiple loads
  Object.entries(routeGroups).forEach(([route, routeLoads]) => {
    if (routeLoads.length > 1) {
      const totalWeight = routeLoads.reduce((sum, load) => sum + (load.weight || 0), 0);
      const totalVolume = routeLoads.reduce((sum, load) => sum + (load.volume || 0), 0);
      
      if (totalWeight <= 25000 && totalVolume <= 80) {
        suggestions.push(`Consider consolidating ${routeLoads.length} loads on route ${route}`);
      }
    }
  });
  
  // Check for compatible load types
  const compatibleTypes = [LoadType.GENERAL, LoadType.FRAGILE];
  const hazardousLoads = loads.filter(load => load.loadType === LoadType.HAZARDOUS);
  const temperatureLoads = loads.filter(load => load.temperatureControlled);
  
  if (hazardousLoads.length > 0) {
    suggestions.push(`${hazardousLoads.length} hazardous loads require special handling and separate vehicles`);
  }
  
  if (temperatureLoads.length > 0) {
    suggestions.push(`${temperatureLoads.length} temperature-controlled loads require refrigerated vehicles`);
  }
  
  return suggestions;
};

export const estimateLoadRevenue = (loads: any[]): number => {
  return loads.reduce((total, load) => {
    // Basic revenue calculation based on weight and distance
    const baseRate = 2.5; // per kg
    const distanceMultiplier = 1.2; // assuming average distance multiplier
    const priorityMultiplier = load.priority === LoadPriority.URGENT ? 1.5 : 1.0;
    
    return total + ((load.weight || 0) * baseRate * distanceMultiplier * priorityMultiplier);
  }, 0);
};