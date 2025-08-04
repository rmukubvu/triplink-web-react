import axios from 'axios';
import { Role, Permission, UserRole, ROLE_DEFINITIONS } from '../types/permissions';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

export interface CreateRoleData {
  name: string;
  description: string;
  permissions: string[];
}

export interface UpdateRoleData {
  name?: string;
  description?: string;
  permissions?: string[];
}

export interface AssignRoleData {
  userId: number;
  roleIds: string[];
}

// Role management
export const getRoles = async (): Promise<ApiResponse<Role[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/roles`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getRoleById = async (id: string): Promise<ApiResponse<Role>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/roles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createRole = async (roleData: CreateRoleData): Promise<ApiResponse<Role>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/roles`, roleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateRole = async (id: string, roleData: UpdateRoleData): Promise<ApiResponse<Role>> => {
  try {
    const response = await axios.put(`${API_URL}/api/admin/roles/${id}`, roleData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteRole = async (id: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/roles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Permission management
export const getPermissions = async (): Promise<ApiResponse<Permission[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/permissions`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// User role assignment
export const getUserRoles = async (userId: number): Promise<ApiResponse<Role[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/admin/users/${userId}/roles`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const assignUserRoles = async (userId: number, roleIds: string[]): Promise<ApiResponse<UserRole[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/admin/users/${userId}/roles`, { roleIds });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const removeUserRole = async (userId: number, roleId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/admin/users/${userId}/roles/${roleId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Permission checking utilities
export const hasPermission = (userRoles: Role[], requiredPermission: string): boolean => {
  return userRoles.some(role => 
    role.permissions.some(permission => permission.id === requiredPermission)
  );
};

export const hasAnyPermission = (userRoles: Role[], requiredPermissions: string[]): boolean => {
  return requiredPermissions.some(permission => hasPermission(userRoles, permission));
};

export const hasAllPermissions = (userRoles: Role[], requiredPermissions: string[]): boolean => {
  return requiredPermissions.every(permission => hasPermission(userRoles, permission));
};

export const canAccessResource = (userRoles: Role[], resource: string, action: string): boolean => {
  const permissionId = `${resource}.${action}`;
  return hasPermission(userRoles, permissionId) || hasPermission(userRoles, `${resource}.manage`);
};

// Get available roles for assignment (excluding system roles for non-admins)
export const getAssignableRoles = (currentUserRoles: Role[]): Role[] => {
  const isAdmin = hasAnyPermission(currentUserRoles, ['users.manage', 'settings.update']);
  
  if (isAdmin) {
    return ROLE_DEFINITIONS.map(role => ({
      ...role,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));
  }
  
  // Non-admins can only assign non-system roles or basic roles
  return ROLE_DEFINITIONS
    .filter(role => !role.isSystem || ['carrier_driver', 'shipper_user', 'viewer'].includes(role.id))
    .map(role => ({
      ...role,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));
};

// Initialize default roles (for development/setup)
export const initializeDefaultRoles = async (): Promise<void> => {
  try {
    const existingRoles = await getRoles();
    const existingRoleIds = existingRoles.data.map(role => role.id);
    
    for (const roleDefinition of ROLE_DEFINITIONS) {
      if (!existingRoleIds.includes(roleDefinition.id)) {
        await createRole({
          name: roleDefinition.name,
          description: roleDefinition.description,
          permissions: roleDefinition.permissions.map(p => p.id)
        });
      }
    }
  } catch (error) {
    console.error('Failed to initialize default roles:', error);
  }
};