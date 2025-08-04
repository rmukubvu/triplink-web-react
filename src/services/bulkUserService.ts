import axios from 'axios';
import {
  BulkUserImport,
  BulkUserRoleAssignment,
  BulkUserStatusUpdate,
  BulkNotificationSending,
  BulkUserPermissionUpdate,
  BulkUserOperationResult,
  BulkUserOperationPreview,
  UserImportTemplate,
  BulkUserImportFormData,
  BulkUserRoleAssignmentFormData,
  BulkUserStatusUpdateFormData,
  BulkNotificationSendingFormData,
  BulkUserPermissionUpdateFormData,
  BulkUserOperationType,
  BulkOperationStatus,
  UserRole,
  UserStatus
} from '../types/bulkUserOperations';
import { User } from '../types/user';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

// Bulk User Import Operations
export const uploadUserFile = async (formData: BulkUserImportFormData): Promise<ApiResponse<BulkUserImport>> => {
  try {
    const data = new FormData();
    data.append('file', formData.file);
    data.append('templateId', formData.templateId || '');
    data.append('skipFirstRow', formData.skipFirstRow.toString());
    data.append('validateOnly', formData.validateOnly.toString());
    data.append('overwriteExisting', formData.overwriteExisting.toString());
    data.append('sendWelcomeEmails', formData.sendWelcomeEmails.toString());
    data.append('generatePasswords', formData.generatePasswords.toString());
    data.append('defaultRole', formData.defaultRole);
    data.append('fieldMappings', JSON.stringify(formData.fieldMappings));

    const response = await axios.post(`${API_URL}/api/users/bulk/import`, data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkUserImports = async (
  page: number = 1,
  limit: number = 20
): Promise<PaginatedResponse<BulkUserImport>> => {
  try {
    const response = await axios.get(`${API_URL}/api/users/bulk/imports`, {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkUserImportById = async (id: string): Promise<ApiResponse<BulkUserImport>> => {
  try {
    const response = await axios.get(`${API_URL}/api/users/bulk/imports/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const cancelBulkUserImport = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/imports/${id}/cancel`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const downloadUserImportTemplate = async (templateId?: string): Promise<void> => {
  try {
    const response = await axios.get(`${API_URL}/api/users/bulk/template`, {
      params: { templateId },
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'user-import-template.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

// Bulk User Export Operations
export const exportUsers = async (filters?: any): Promise<void> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/export`, filters, {
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `users-export-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

// Bulk Role Assignment Operations
export const bulkAssignRoles = async (assignmentData: BulkUserRoleAssignmentFormData): Promise<ApiResponse<BulkUserOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/roles/assign`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkRoleAssignment = async (assignmentData: BulkUserRoleAssignmentFormData): Promise<ApiResponse<BulkUserOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/roles/assign/preview`, assignmentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Status Update Operations
export const bulkUpdateUserStatus = async (statusData: BulkUserStatusUpdateFormData): Promise<ApiResponse<BulkUserOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/status`, statusData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkStatusUpdate = async (statusData: BulkUserStatusUpdateFormData): Promise<ApiResponse<BulkUserOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/status/preview`, statusData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Notification Operations
export const bulkSendNotifications = async (notificationData: BulkNotificationSendingFormData): Promise<ApiResponse<BulkUserOperationResult>> => {
  try {
    const formData = new FormData();
    formData.append('recipientIds', JSON.stringify(notificationData.recipientIds));
    formData.append('recipientType', notificationData.recipientType);
    formData.append('notificationType', notificationData.notificationType);
    formData.append('subject', notificationData.subject);
    formData.append('message', notificationData.message);
    formData.append('priority', notificationData.priority);
    formData.append('channels', JSON.stringify(notificationData.channels));
    formData.append('trackDelivery', notificationData.trackDelivery.toString());
    formData.append('requireAcknowledgment', notificationData.requireAcknowledgment.toString());
    
    if (notificationData.scheduledAt) {
      formData.append('scheduledAt', notificationData.scheduledAt);
    }
    
    if (notificationData.templateId) {
      formData.append('templateId', notificationData.templateId);
    }
    
    if (notificationData.attachments) {
      notificationData.attachments.forEach((file, index) => {
        formData.append(`attachments[${index}]`, file);
      });
    }

    const response = await axios.post(`${API_URL}/api/users/bulk/notifications`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkNotifications = async (notificationData: BulkNotificationSendingFormData): Promise<ApiResponse<BulkUserOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/notifications/preview`, notificationData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Permission Update Operations
export const bulkUpdatePermissions = async (permissionData: BulkUserPermissionUpdateFormData): Promise<ApiResponse<BulkUserOperationResult>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/permissions`, permissionData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewBulkPermissionUpdate = async (permissionData: BulkUserPermissionUpdateFormData): Promise<ApiResponse<BulkUserOperationPreview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/permissions/preview`, permissionData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Operation Management
export const getBulkUserOperations = async (
  page: number = 1,
  limit: number = 20,
  type?: BulkUserOperationType,
  status?: BulkOperationStatus
): Promise<PaginatedResponse<BulkUserOperationResult>> => {
  try {
    const response = await axios.get(`${API_URL}/api/users/bulk/operations`, {
      params: { page, limit, type, status }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBulkUserOperationById = async (id: string): Promise<ApiResponse<BulkUserOperationResult>> => {
  try {
    const response = await axios.get(`${API_URL}/api/users/bulk/operations/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const cancelBulkUserOperation = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/operations/${id}/cancel`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// User Import Templates
export const getUserImportTemplates = async (): Promise<ApiResponse<UserImportTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/users/bulk/templates`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createUserImportTemplate = async (template: Omit<UserImportTemplate, 'id' | 'createdAt' | 'usageCount'>): Promise<ApiResponse<UserImportTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/users/bulk/templates`, template);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility Functions
export const validateUserFile = (file: File): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Check file type
  const allowedTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
  if (!allowedTypes.includes(file.type)) {
    errors.push('File must be CSV or Excel format');
  }
  
  // Check file size (max 10MB)
  const maxSize = 10 * 1024 * 1024;
  if (file.size > maxSize) {
    errors.push('File size must be less than 10MB');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const parseUserCSVHeaders = async (file: File): Promise<string[]> => {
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

export const generateUserFieldMappings = (csvHeaders: string[]): { [csvColumn: string]: string } => {
  const mappings: { [csvColumn: string]: string } = {};
  
  // Common field mappings for users
  const commonMappings: { [key: string]: string } = {
    'email': 'email',
    'first_name': 'firstName',
    'firstname': 'firstName',
    'last_name': 'lastName',
    'lastname': 'lastName',
    'phone': 'phone',
    'role': 'role',
    'department': 'department',
    'position': 'position',
    'status': 'status',
    'company_id': 'companyId',
    'manager_id': 'managerId',
    'license_number': 'licenseNumber',
    'license_type': 'licenseType',
    'license_expiry': 'licenseExpiry',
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

export const validateUserData = (userData: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Required fields validation
  if (!userData.email) errors.push('Email is required');
  if (!userData.firstName) errors.push('First name is required');
  if (!userData.lastName) errors.push('Last name is required');
  if (!userData.role) errors.push('Role is required');
  
  // Email validation
  if (userData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
    errors.push('Invalid email format');
  }
  
  // Phone validation
  if (userData.phone && !/^\+?[\d\s\-\(\)]+$/.test(userData.phone)) {
    errors.push('Invalid phone format');
  }
  
  // Role validation
  if (userData.role && !Object.values(UserRole).includes(userData.role)) {
    errors.push('Invalid role specified');
  }
  
  // Status validation
  if (userData.status && !Object.values(UserStatus).includes(userData.status)) {
    errors.push('Invalid status specified');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const formatBulkUserOperationType = (type: BulkUserOperationType): string => {
  switch (type) {
    case BulkUserOperationType.IMPORT: return 'Import';
    case BulkUserOperationType.EXPORT: return 'Export';
    case BulkUserOperationType.ROLE_ASSIGNMENT: return 'Role Assignment';
    case BulkUserOperationType.STATUS_UPDATE: return 'Status Update';
    case BulkUserOperationType.NOTIFICATION_SENDING: return 'Notification Sending';
    case BulkUserOperationType.PERMISSION_UPDATE: return 'Permission Update';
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

export const generateSecurePassword = (): string => {
  const length = 12;
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
};

export const validateSecurityImpact = (operation: any): { riskLevel: string; warnings: string[] } => {
  const warnings: string[] = [];
  let riskLevel = 'low';
  
  // Check for admin role assignments
  if (operation.roleId === UserRole.ADMIN) {
    warnings.push('Admin role assignment requires additional approval');
    riskLevel = 'high';
  }
  
  // Check for bulk permission grants
  if (operation.permissionAction === 'grant' && operation.permissions?.length > 5) {
    warnings.push('Granting multiple permissions may pose security risks');
    riskLevel = 'medium';
  }
  
  // Check for bulk status changes
  if (operation.status === UserStatus.SUSPENDED && operation.userIds?.length > 10) {
    warnings.push('Suspending many users simultaneously may impact operations');
    riskLevel = 'medium';
  }
  
  return { riskLevel, warnings };
};