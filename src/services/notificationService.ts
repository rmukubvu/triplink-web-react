import axios from 'axios';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

export interface NotificationChannel {
  id: string;
  name: string;
  type: 'email' | 'sms' | 'push' | 'webhook' | 'slack';
  isEnabled: boolean;
  configuration: any;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  type: 'email' | 'sms' | 'push';
  category: string;
  variables: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationRule {
  id: string;
  name: string;
  description?: string;
  event: string;
  conditions: any;
  channels: string[];
  template: string;
  recipients: {
    type: 'role' | 'user' | 'custom';
    values: string[];
  };
  isActive: boolean;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  updatedAt: string;
}

export interface NotificationLog {
  id: string;
  ruleId: string;
  ruleName: string;
  channel: string;
  recipient: string;
  subject: string;
  content: string;
  status: 'pending' | 'sent' | 'failed' | 'delivered' | 'read';
  error?: string;
  sentAt?: string;
  deliveredAt?: string;
  readAt?: string;
  createdAt: string;
}

export interface NotificationStats {
  totalSent: number;
  totalDelivered: number;
  totalFailed: number;
  deliveryRate: number;
  readRate: number;
  channelStats: { channel: string; sent: number; delivered: number; failed: number }[];
  recentActivity: { date: string; sent: number; delivered: number }[];
  topFailureReasons: { reason: string; count: number }[];
}

export interface NotificationPreferences {
  userId: number;
  emailEnabled: boolean;
  smsEnabled: boolean;
  pushEnabled: boolean;
  categories: {
    [category: string]: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
  };
  quietHours: {
    enabled: boolean;
    startTime: string;
    endTime: string;
    timezone: string;
  };
  frequency: {
    immediate: boolean;
    daily: boolean;
    weekly: boolean;
  };
}

// Channel Management
export const getNotificationChannels = async (): Promise<ApiResponse<NotificationChannel[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/notifications/channels`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createNotificationChannel = async (channelData: Omit<NotificationChannel, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<NotificationChannel>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/notifications/channels`, channelData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateNotificationChannel = async (id: string, channelData: Partial<NotificationChannel>): Promise<ApiResponse<NotificationChannel>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/notifications/channels/${id}`, channelData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteNotificationChannel = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/notifications/channels/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const testNotificationChannel = async (id: string, testData: { recipient: string; message: string }): Promise<ApiResponse<{ success: boolean; message: string }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/notifications/channels/${id}/test`, testData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Template Management
export const getNotificationTemplates = async (): Promise<ApiResponse<NotificationTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/notifications/templates`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createNotificationTemplate = async (templateData: Omit<NotificationTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<NotificationTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/notifications/templates`, templateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateNotificationTemplate = async (id: string, templateData: Partial<NotificationTemplate>): Promise<ApiResponse<NotificationTemplate>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/notifications/templates/${id}`, templateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteNotificationTemplate = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/notifications/templates/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const previewNotificationTemplate = async (id: string, variables: { [key: string]: any }): Promise<ApiResponse<{ subject: string; content: string }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/notifications/templates/${id}/preview`, { variables });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Rule Management
export const getNotificationRules = async (): Promise<ApiResponse<NotificationRule[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/notifications/rules`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createNotificationRule = async (ruleData: Omit<NotificationRule, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<NotificationRule>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/notifications/rules`, ruleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateNotificationRule = async (id: string, ruleData: Partial<NotificationRule>): Promise<ApiResponse<NotificationRule>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/notifications/rules/${id}`, ruleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteNotificationRule = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/notifications/rules/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Notification Logs
export const getNotificationLogs = async (
  page: number = 1,
  limit: number = 20,
  filters?: { status?: string; channel?: string; dateFrom?: string; dateTo?: string }
): Promise<PaginatedResponse<NotificationLog>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...filters
    });
    const response = await axios.get(`${API_URL}/api/admin/notifications/logs?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const retryFailedNotification = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/notifications/logs/${id}/retry`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Statistics
export const getNotificationStats = async (dateFrom?: string, dateTo?: string): Promise<ApiResponse<NotificationStats>> => {
  try {
    const params = new URLSearchParams();
    if (dateFrom) params.append('dateFrom', dateFrom);
    if (dateTo) params.append('dateTo', dateTo);
    
    const response = await axios.get(`${API_URL}/api/admin/notifications/stats?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// User Preferences
export const getUserNotificationPreferences = async (userId?: number): Promise<ApiResponse<NotificationPreferences>> => {
  try {
    const url = userId 
      ? `${API_URL}/api/admin/users/${userId}/notification-preferences`
      : `${API_URL}/api/user/notification-preferences`;
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateUserNotificationPreferences = async (preferences: Partial<NotificationPreferences>, userId?: number): Promise<ApiResponse<NotificationPreferences>> => {
  try {
    const url = userId 
      ? `${API_URL}/api/admin/users/${userId}/notification-preferences`
      : `${API_URL}/api/user/notification-preferences`;
    const response = await axios.put(url, preferences);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Bulk Operations
export const sendBulkNotification = async (data: {
  recipients: { type: 'role' | 'user' | 'email'; values: string[] };
  template: string;
  variables?: { [key: string]: any };
  channels: string[];
  scheduledAt?: string;
}): Promise<ApiResponse<{ queued: number; estimated: string }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/notifications/bulk`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility functions
export const getChannelIcon = (type: string): string => {
  switch (type) {
    case 'email': return 'fa-envelope';
    case 'sms': return 'fa-sms';
    case 'push': return 'fa-bell';
    case 'webhook': return 'fa-link';
    case 'slack': return 'fa-slack';
    default: return 'fa-bell';
  }
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'sent': return 'success';
    case 'delivered': return 'info';
    case 'read': return 'primary';
    case 'failed': return 'danger';
    case 'pending': return 'warning';
    default: return 'secondary';
  }
};

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'urgent': return 'danger';
    case 'high': return 'warning';
    case 'medium': return 'info';
    case 'low': return 'secondary';
    default: return 'secondary';
  }
};

export const formatNotificationContent = (content: string, variables: { [key: string]: any }): string => {
  let formatted = content;
  Object.entries(variables).forEach(([key, value]) => {
    formatted = formatted.replace(new RegExp(`{{${key}}}`, 'g'), String(value));
  });
  return formatted;
};