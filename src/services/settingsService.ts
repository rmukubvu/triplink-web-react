import axios from 'axios';
import { ApiResponse } from '../types';
import { API_URL } from '../config';

export interface SystemSettings {
  id: string;
  category: string;
  key: string;
  value: any;
  type: 'string' | 'number' | 'boolean' | 'json' | 'array';
  description: string;
  isPublic: boolean;
  isEditable: boolean;
  validationRules?: any;
  createdAt: string;
  updatedAt: string;
}

export interface SettingsCategory {
  name: string;
  label: string;
  description: string;
  icon: string;
  settings: SystemSettings[];
}

export interface UpdateSettingData {
  value: any;
}

export interface BackupData {
  id: string;
  name: string;
  description?: string;
  size: number;
  createdAt: string;
  createdBy: string;
}

// Get all settings grouped by category
export const getSettings = async (): Promise<ApiResponse<SettingsCategory[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/settings`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get settings for a specific category
export const getSettingsByCategory = async (category: string): Promise<ApiResponse<SystemSettings[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/settings/${category}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get a specific setting
export const getSetting = async (key: string): Promise<ApiResponse<SystemSettings>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/settings/key/${key}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update a setting
export const updateSetting = async (key: string, data: UpdateSettingData): Promise<ApiResponse<SystemSettings>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/settings/key/${key}`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update multiple settings at once
export const updateMultipleSettings = async (settings: { [key: string]: any }): Promise<ApiResponse<SystemSettings[]>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/settings/bulk`, { settings });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Reset setting to default value
export const resetSetting = async (key: string): Promise<ApiResponse<SystemSettings>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/settings/key/${key}/reset`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Configuration backup and restore
export const createBackup = async (name: string, description?: string): Promise<ApiResponse<BackupData>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/settings/backup`, { name, description });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBackups = async (): Promise<ApiResponse<BackupData[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/settings/backups`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const restoreBackup = async (backupId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/settings/backup/${backupId}/restore`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteBackup = async (backupId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/settings/backup/${backupId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const downloadBackup = async (backupId: string): Promise<void> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/settings/backup/${backupId}/download`, {
      responseType: 'blob',
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `backup-${backupId}.json`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

// Configuration change tracking
export const getSettingsHistory = async (key?: string): Promise<ApiResponse<any[]>> => {
  try {
    const params = key ? `?key=${key}` : '';
    const response = await axios.get(`${API_URL}/api/admin/settings/history${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Validate setting value
export const validateSetting = async (key: string, value: any): Promise<ApiResponse<{ valid: boolean; errors?: string[] }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/settings/key/${key}/validate`, { value });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Default settings categories and their configurations
export const DEFAULT_SETTINGS_CATEGORIES: SettingsCategory[] = [
  {
    name: 'general',
    label: 'General Settings',
    description: 'Basic application configuration',
    icon: 'fa-cog',
    settings: []
  },
  {
    name: 'authentication',
    label: 'Authentication',
    description: 'User authentication and security settings',
    icon: 'fa-shield-alt',
    settings: []
  },
  {
    name: 'notifications',
    label: 'Notifications',
    description: 'Email and push notification settings',
    icon: 'fa-bell',
    settings: []
  },
  {
    name: 'integrations',
    label: 'Integrations',
    description: 'Third-party service integrations',
    icon: 'fa-plug',
    settings: []
  },
  {
    name: 'storage',
    label: 'Storage & Files',
    description: 'File storage and upload settings',
    icon: 'fa-database',
    settings: []
  },
  {
    name: 'performance',
    label: 'Performance',
    description: 'Caching and performance optimization',
    icon: 'fa-tachometer-alt',
    settings: []
  }
];

// Utility functions
export const formatSettingValue = (setting: SystemSettings): string => {
  switch (setting.type) {
    case 'boolean':
      return setting.value ? 'Enabled' : 'Disabled';
    case 'array':
      return Array.isArray(setting.value) ? setting.value.join(', ') : 'Invalid array';
    case 'json':
      return typeof setting.value === 'object' ? JSON.stringify(setting.value, null, 2) : setting.value;
    default:
      return String(setting.value);
  }
};

export const getSettingIcon = (category: string): string => {
  const categoryConfig = DEFAULT_SETTINGS_CATEGORIES.find(cat => cat.name === category);
  return categoryConfig?.icon || 'fa-cog';
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};