import axios from 'axios';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

export interface UserSession {
  id: string;
  userId: number;
  userEmail: string;
  userName: string;
  ipAddress: string;
  userAgent: string;
  device: string;
  browser: string;
  location?: string;
  isActive: boolean;
  isCurrent: boolean;
  lastActivity: string;
  createdAt: string;
  expiresAt: string;
}

export interface SessionFilters {
  userId?: number;
  isActive?: boolean;
  ipAddress?: string;
  device?: string;
  search?: string;
}

export interface SessionStats {
  totalSessions: number;
  activeSessions: number;
  uniqueUsers: number;
  averageSessionDuration: number;
  topDevices: { device: string; count: number }[];
  topLocations: { location: string; count: number }[];
}

// Get all sessions with pagination and filters
export const getSessions = async (
  page: number = 1,
  limit: number = 20,
  filters?: SessionFilters
): Promise<PaginatedResponse<UserSession>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...filters
    });
    const response = await axios.get(`${API_URL}/api/admin/sessions?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get sessions for a specific user
export const getUserSessions = async (userId: number): Promise<ApiResponse<UserSession[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/users/${userId}/sessions`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get current user's sessions
export const getMyActiveSessions = async (): Promise<ApiResponse<UserSession[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/user/sessions`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Terminate a specific session
export const terminateSession = async (sessionId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/sessions/${sessionId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Terminate all sessions for a user (except current)
export const terminateUserSessions = async (userId: number, excludeCurrent: boolean = true): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/users/${userId}/sessions`, {
      data: { excludeCurrent }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Terminate current user's other sessions
export const terminateMyOtherSessions = async (): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/user/sessions/others`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get session statistics
export const getSessionStats = async (): Promise<ApiResponse<SessionStats>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/sessions/stats`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Force logout all inactive sessions
export const cleanupInactiveSessions = async (): Promise<ApiResponse<{ terminated: number }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/sessions/cleanup`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update session settings
export const updateSessionSettings = async (settings: {
  maxSessionDuration?: number;
  inactivityTimeout?: number;
  maxConcurrentSessions?: number;
}): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/settings/sessions`, settings);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get session settings
export const getSessionSettings = async (): Promise<ApiResponse<{
  maxSessionDuration: number;
  inactivityTimeout: number;
  maxConcurrentSessions: number;
}>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/settings/sessions`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility functions
export const formatSessionDuration = (createdAt: string, lastActivity: string): string => {
  const start = new Date(createdAt);
  const end = new Date(lastActivity);
  const duration = end.getTime() - start.getTime();
  
  const hours = Math.floor(duration / (1000 * 60 * 60));
  const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

export const getDeviceIcon = (device: string): string => {
  const deviceLower = device.toLowerCase();
  if (deviceLower.includes('mobile') || deviceLower.includes('phone')) {
    return 'fa-mobile-alt';
  }
  if (deviceLower.includes('tablet') || deviceLower.includes('ipad')) {
    return 'fa-tablet-alt';
  }
  return 'fa-desktop';
};

export const getBrowserIcon = (browser: string): string => {
  const browserLower = browser.toLowerCase();
  if (browserLower.includes('chrome')) return 'fa-chrome';
  if (browserLower.includes('firefox')) return 'fa-firefox';
  if (browserLower.includes('safari')) return 'fa-safari';
  if (browserLower.includes('edge')) return 'fa-edge';
  return 'fa-globe';
};