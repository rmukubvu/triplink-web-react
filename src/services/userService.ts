import axios from 'axios';
import { 
  UserWithRole, 
  CreateUserData, 
  UpdateUserData, 
  UserFilters, 
  UserRole, 
  Permission,
  ApiResponse, 
  PaginatedResponse 
} from '../types';
import { API_URL } from '../config';

// Get all users with pagination and filters
export const getUsers = async (
  page: number = 1, 
  limit: number = 10, 
  filters: UserFilters = {}
): Promise<PaginatedResponse<UserWithRole>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== undefined && value !== '')
      )
    });
    
    const response = await axios.get(`${API_URL}/api/admin/users?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get user by ID
export const getUserById = async (id: number): Promise<ApiResponse<UserWithRole>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/users/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Create new user
export const createUser = async (userData: CreateUserData): Promise<ApiResponse<UserWithRole>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/users`, userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update user
export const updateUser = async (id: number, userData: UpdateUserData): Promise<ApiResponse<UserWithRole>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/users/${id}`, userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete user (soft delete)
export const deleteUser = async (id: number): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/users/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Activate/Deactivate user
export const toggleUserStatus = async (id: number, isActive: boolean): Promise<ApiResponse<UserWithRole>> => {
  try {
    const response = await axios.patch(`${API_URL}/api/admin/users/${id}/status`, { isActive });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Reset user password
export const resetUserPassword = async (id: number): Promise<ApiResponse<{ temporaryPassword: string }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/users/${id}/reset-password`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get all roles
export const getRoles = async (): Promise<ApiResponse<UserRole[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/roles`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get role by ID
export const getRoleById = async (id: number): Promise<ApiResponse<UserRole>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/roles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Create new role
export const createRole = async (roleData: Omit<UserRole, 'id'>): Promise<ApiResponse<UserRole>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/roles`, roleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update role
export const updateRole = async (id: number, roleData: Partial<UserRole>): Promise<ApiResponse<UserRole>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/roles/${id}`, roleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete role
export const deleteRole = async (id: number): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/roles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get all permissions
export const getPermissions = async (): Promise<ApiResponse<Permission[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/permissions`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get user activity logs
export const getUserActivityLogs = async (
  userId: number, 
  page: number = 1, 
  limit: number = 10
): Promise<PaginatedResponse<any>> => {
  try {
    const response = await axios.get(
      `${API_URL}/api/admin/users/${userId}/activity?page=${page}&limit=${limit}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get user statistics
export const getUserStats = async (): Promise<ApiResponse<any>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/users/stats`);
    return response.data;
  } catch (error) {
    throw error;
  }
};