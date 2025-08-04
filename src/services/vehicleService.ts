import axios from 'axios';
import { Vehicle, VehicleFormData, ApiResponse, PaginatedResponse, ImageUploadResponse } from '../types';
import {
  BulkVehicleImportData,
  BulkVehicleImportResult,
  BulkVehicleStatusUpdate,
  BulkStatusUpdateResult,
  BulkVehicleAssignment,
  BulkAssignmentResult,
  BulkMaintenanceScheduling,
  BulkMaintenanceResult,
  BulkDocumentUpdate,
  BulkDocumentResult,
  VehicleCSVTemplate,
  BulkOperationProgress,
  BulkOperationHistory,
  BulkVehicleFilters,
  BulkExportOptions,
  BulkExportResult
} from '../types/bulk';
import { API_URL } from '../config';

// Get all vehicles with pagination
export const getVehicles = async (page: number = 1, limit: number = 10): Promise<PaginatedResponse<Vehicle>> => {
  try {
    const response = await axios.get(`${API_URL}/api/vehicles?page=${page}&limit=${limit}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get vehicle by ID
export const getVehicleById = async (id: number): Promise<ApiResponse<Vehicle>> => {
  try {
    const response = await axios.get(`${API_URL}/api/vehicles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Create new vehicle
export const createVehicle = async (vehicleData: VehicleFormData): Promise<ApiResponse<Vehicle>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles`, vehicleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update vehicle
export const updateVehicle = async (id: number, vehicleData: Partial<VehicleFormData>): Promise<ApiResponse<Vehicle>> => {
  try {
    const response = await axios.put(`${API_URL}/api/vehicles/${id}`, vehicleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete vehicle
export const deleteVehicle = async (id: number): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/vehicles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Upload vehicle image
export const uploadVehicleImage = async (id: number, file: File): Promise<ImageUploadResponse> => {
  try {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await axios.post(`${API_URL}/api/vehicles/${id}/image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get dashboard stats
export const getVehicleStats = async (): Promise<ApiResponse<any>> => {
  try {
    const response = await axios.get(`${API_URL}/api/vehicles/stats`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ============================================================================
// BULK VEHICLE OPERATIONS
// ============================================================================

// Bulk Vehicle Import
export const getBulkImportTemplate = async (): Promise<ApiResponse<VehicleCSVTemplate>> => {
  try {
    const response = await axios.get(`${API_URL}/api/vehicles/bulk/template`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const downloadImportTemplate = async (format: 'csv' | 'excel'): Promise<void> => {
  try {
    const response = await axios.get(`${API_URL}/api/vehicles/bulk/template/download`, {
      params: { format },
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `vehicle-import-template.${format}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

export const validateBulkImport = async (importData: BulkVehicleImportData): Promise<ApiResponse<BulkVehicleImportResult>> => {
  try {
    const formData = new FormData();
    formData.append('file', importData.file);
    formData.append('options', JSON.stringify({ ...importData.options, validateOnly: true }));
    
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/validate`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const importVehiclesBulk = async (importData: BulkVehicleImportData): Promise<ApiResponse<BulkVehicleImportResult>> => {
  try {
    const formData = new FormData();
    formData.append('file', importData.file);
    formData.append('options', JSON.stringify(importData.options));
    
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/import`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Status Updates
export const bulkUpdateVehicleStatus = async (updateData: BulkVehicleStatusUpdate): Promise<ApiResponse<BulkStatusUpdateResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/status`, updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewStatusUpdate = async (updateData: BulkVehicleStatusUpdate): Promise<ApiResponse<{ affectedVehicles: Vehicle[]; warnings: string[] }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/status/preview`, updateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Vehicle Assignment
export const bulkAssignVehicles = async (assignmentData: BulkVehicleAssignment): Promise<ApiResponse<BulkAssignmentResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/assign`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewVehicleAssignment = async (assignmentData: BulkVehicleAssignment): Promise<ApiResponse<{ conflicts: any[]; validAssignments: any[] }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/assign/preview`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const bulkUnassignVehicles = async (vehicleIds: number[], reason?: string): Promise<ApiResponse<BulkAssignmentResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/unassign`, { vehicleIds, reason });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Maintenance Scheduling
export const getMaintenanceTypes = async (): Promise<ApiResponse<any[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/maintenance/types`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const bulkScheduleMaintenance = async (maintenanceData: BulkMaintenanceScheduling): Promise<ApiResponse<BulkMaintenanceResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/maintenance`, maintenanceData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewMaintenanceScheduling = async (maintenanceData: BulkMaintenanceScheduling): Promise<ApiResponse<{ conflicts: any[]; validSchedules: any[] }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/maintenance/preview`, maintenanceData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Document Updates
export const getDocumentTypes = async (): Promise<ApiResponse<any[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/documents/types`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const bulkUpdateDocuments = async (documentData: BulkDocumentUpdate): Promise<ApiResponse<BulkDocumentResult>> => {
  try {
    const formData = new FormData();
    formData.append('vehicleIds', JSON.stringify(documentData.vehicleIds));
    formData.append('documentType', JSON.stringify(documentData.documentType));
    formData.append('action', documentData.action);
    formData.append('expirationDate', documentData.expirationDate || '');
    formData.append('reminderDays', documentData.reminderDays?.toString() || '');
    formData.append('isRequired', documentData.isRequired.toString());
    formData.append('notifyOnExpiry', documentData.notifyOnExpiry.toString());
    
    if (documentData.documents) {
      documentData.documents.forEach((file, index) => {
        formData.append(`documents[${index}]`, file);
      });
    }
    
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Operations Progress Tracking
export const getBulkOperationProgress = async (operationId: string): Promise<ApiResponse<BulkOperationProgress>> => {
  try {
    const response = await axios.get(`${API_URL}/api/vehicles/bulk/progress/${operationId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const cancelBulkOperation = async (operationId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/cancel/${operationId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkOperationHistory = async (page: number = 1, limit: number = 20): Promise<PaginatedResponse<BulkOperationHistory>> => {
  try {
    const response = await axios.get(`${API_URL}/api/vehicles/bulk/history?page=${page}&limit=${limit}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Export
export const exportVehiclesBulk = async (exportOptions: BulkExportOptions): Promise<ApiResponse<BulkExportResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/export`, exportOptions);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const downloadBulkExport = async (downloadUrl: string, fileName: string): Promise<void> => {
  try {
    const response = await axios.get(downloadUrl, { responseType: 'blob' });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

// Advanced Filtering and Selection
export const getVehiclesWithFilters = async (
  filters: BulkVehicleFilters,
  page: number = 1,
  limit: number = 50
): Promise<PaginatedResponse<Vehicle>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...Object.entries(filters).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== null) {
          acc[key] = Array.isArray(value) ? value.join(',') : value.toString();
        }
        return acc;
      }, {} as Record<string, string>)
    });
    
    const response = await axios.get(`${API_URL}/api/vehicles/filtered?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getVehicleSelectionCount = async (filters: BulkVehicleFilters): Promise<ApiResponse<{ count: number }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/vehicles/bulk/count`, filters);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility Functions
export const validateVehicleData = (vehicleData: Partial<VehicleFormData>): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!vehicleData.make || vehicleData.make.trim().length < 2) {
    errors.push('Make must be at least 2 characters long');
  }
  
  if (!vehicleData.model || vehicleData.model.trim().length < 2) {
    errors.push('Model must be at least 2 characters long');
  }
  
  if (!vehicleData.year || vehicleData.year < 1900 || vehicleData.year > new Date().getFullYear() + 1) {
    errors.push('Year must be between 1900 and next year');
  }
  
  if (!vehicleData.licensePlate || vehicleData.licensePlate.trim().length < 3) {
    errors.push('License plate must be at least 3 characters long');
  }
  
  if (!vehicleData.vin || vehicleData.vin.trim().length !== 17) {
    errors.push('VIN must be exactly 17 characters long');
  }
  
  if (!vehicleData.capacity || vehicleData.capacity <= 0) {
    errors.push('Capacity must be greater than 0');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const formatVehicleForExport = (vehicle: Vehicle): Record<string, any> => {
  return {
    'Vehicle ID': vehicle.id,
    'Type': vehicle.type,
    'Make': vehicle.make,
    'Model': vehicle.model,
    'Year': vehicle.year,
    'License Plate': vehicle.licensePlate,
    'VIN': vehicle.vin,
    'Capacity': vehicle.capacity,
    'Status': vehicle.status,
    'Created Date': new Date(vehicle.createdAt).toLocaleDateString(),
    'Last Updated': new Date(vehicle.updatedAt).toLocaleDateString()
  };
};

export const parseCSVFile = (file: File): Promise<string[][]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split('\n').filter(line => line.trim());
        const data = lines.map(line => {
          // Simple CSV parsing - in production, use a proper CSV parser
          return line.split(',').map(cell => cell.trim().replace(/^"|"$/g, ''));
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

export const generateBulkOperationSummary = (result: any): string => {
  const { successful, failed, total } = result;
  const successRate = total > 0 ? ((successful / total) * 100).toFixed(1) : '0';
  
  return `Operation completed: ${successful}/${total} successful (${successRate}% success rate)${
    failed > 0 ? `, ${failed} failed` : ''
  }`;
};

export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'active':
    case 'available':
    case 'operational':
      return 'success';
    case 'maintenance':
    case 'scheduled':
    case 'pending':
      return 'warning';
    case 'inactive':
    case 'out_of_service':
    case 'retired':
      return 'danger';
    case 'in_transit':
    case 'assigned':
      return 'info';
    default:
      return 'secondary';
  }
};

export const getMaintenancePriorityColor = (priority: string): string => {
  switch (priority.toLowerCase()) {
    case 'critical':
      return 'danger';
    case 'high':
      return 'warning';
    case 'medium':
      return 'info';
    case 'low':
      return 'success';
    default:
      return 'secondary';
  }
};