import React, { createContext, useContext, useEffect, useState } from 'react';
import { Role } from '../types/permissions';
import { getUserRoles, hasPermission, hasAnyPermission, canAccessResource } from '../services/permissionService';
import { useAuth } from './AuthContext';

interface PermissionContextType {
  userRoles: Role[];
  loading: boolean;
  hasPermission: (permission: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  canAccessResource: (resource: string, action: string) => boolean;
  refreshPermissions: () => Promise<void>;
}

const PermissionContext = createContext<PermissionContextType | undefined>(undefined);

export const usePermissions = (): PermissionContextType => {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error('usePermissions must be used within a PermissionProvider');
  }
  return context;
};

interface PermissionProviderProps {
  children: React.ReactNode;
}

export const PermissionProvider: React.FC<PermissionProviderProps> = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [userRoles, setUserRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchUserRoles = async () => {
    if (!user || !isAuthenticated) {
      setUserRoles([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await getUserRoles(user.id);
      setUserRoles(response.data);
    } catch (error) {
      console.error('Failed to fetch user roles:', error);
      setUserRoles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserRoles();
  }, [user, isAuthenticated]);

  const checkPermission = (permission: string): boolean => {
    return hasPermission(userRoles, permission);
  };

  const checkAnyPermission = (permissions: string[]): boolean => {
    return hasAnyPermission(userRoles, permissions);
  };

  const checkResourceAccess = (resource: string, action: string): boolean => {
    return canAccessResource(userRoles, resource, action);
  };

  const refreshPermissions = async (): Promise<void> => {
    await fetchUserRoles();
  };

  const value: PermissionContextType = {
    userRoles,
    loading,
    hasPermission: checkPermission,
    hasAnyPermission: checkAnyPermission,
    canAccessResource: checkResourceAccess,
    refreshPermissions
  };

  return (
    <PermissionContext.Provider value={value}>
      {children}
    </PermissionContext.Provider>
  );
};

// Higher-order component for protecting routes
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
  requiredPermissions?: string[];
  requireAll?: boolean;
  fallback?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredPermission,
  requiredPermissions = [],
  requireAll = false,
  fallback = <div className="alert alert-warning">You don't have permission to access this resource.</div>
}) => {
  const { hasPermission, hasAnyPermission, loading } = usePermissions();

  if (loading) {
    return <div className="d-flex justify-content-center p-4"><div className="spinner-border" /></div>;
  }

  // Check single permission
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <>{fallback}</>;
  }

  // Check multiple permissions
  if (requiredPermissions.length > 0) {
    const hasAccess = requireAll 
      ? requiredPermissions.every(permission => hasPermission(permission))
      : hasAnyPermission(requiredPermissions);
    
    if (!hasAccess) {
      return <>{fallback}</>;
    }
  }

  return <>{children}</>;
};

// Component for conditionally rendering based on permissions
interface PermissionGateProps {
  children: React.ReactNode;
  permission?: string;
  permissions?: string[];
  requireAll?: boolean;
  fallback?: React.ReactNode;
}

export const PermissionGate: React.FC<PermissionGateProps> = ({
  children,
  permission,
  permissions = [],
  requireAll = false,
  fallback = null
}) => {
  const { hasPermission, hasAnyPermission, loading } = usePermissions();

  if (loading) {
    return null;
  }

  // Check single permission
  if (permission && !hasPermission(permission)) {
    return <>{fallback}</>;
  }

  // Check multiple permissions
  if (permissions.length > 0) {
    const hasAccess = requireAll 
      ? permissions.every(perm => hasPermission(perm))
      : hasAnyPermission(permissions);
    
    if (!hasAccess) {
      return <>{fallback}</>;
    }
  }

  return <>{children}</>;
};