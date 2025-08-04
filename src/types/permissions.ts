// Permission types and role definitions
export interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  isSystem: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserRole {
  userId: number;
  roleId: string;
  assignedAt: string;
  assignedBy: number;
}

// Permission resources
export enum PermissionResource {
  USERS = 'users',
  VEHICLES = 'vehicles',
  TRIPS = 'trips',
  LOADS = 'loads',
  ANALYTICS = 'analytics',
  DOCUMENTS = 'documents',
  SETTINGS = 'settings',
  BILLING = 'billing'
}

// Permission actions
export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  MANAGE = 'manage',
  EXPORT = 'export',
  APPROVE = 'approve'
}

// Predefined system roles
export const SYSTEM_ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  CARRIER_MANAGER: 'carrier_manager',
  CARRIER_DRIVER: 'carrier_driver',
  SHIPPER_MANAGER: 'shipper_manager',
  SHIPPER_USER: 'shipper_user',
  VIEWER: 'viewer'
} as const;

// Permission definitions
export const PERMISSIONS: Permission[] = [
  // User management permissions
  {
    id: 'users.create',
    name: 'Create Users',
    description: 'Create new user accounts',
    resource: PermissionResource.USERS,
    action: PermissionAction.CREATE
  },
  {
    id: 'users.read',
    name: 'View Users',
    description: 'View user information',
    resource: PermissionResource.USERS,
    action: PermissionAction.READ
  },
  {
    id: 'users.update',
    name: 'Update Users',
    description: 'Edit user information',
    resource: PermissionResource.USERS,
    action: PermissionAction.UPDATE
  },
  {
    id: 'users.delete',
    name: 'Delete Users',
    description: 'Delete user accounts',
    resource: PermissionResource.USERS,
    action: PermissionAction.DELETE
  },
  {
    id: 'users.manage',
    name: 'Manage Users',
    description: 'Full user management access',
    resource: PermissionResource.USERS,
    action: PermissionAction.MANAGE
  },
  
  // Vehicle management permissions
  {
    id: 'vehicles.create',
    name: 'Create Vehicles',
    description: 'Add new vehicles to fleet',
    resource: PermissionResource.VEHICLES,
    action: PermissionAction.CREATE
  },
  {
    id: 'vehicles.read',
    name: 'View Vehicles',
    description: 'View vehicle information',
    resource: PermissionResource.VEHICLES,
    action: PermissionAction.READ
  },
  {
    id: 'vehicles.update',
    name: 'Update Vehicles',
    description: 'Edit vehicle information',
    resource: PermissionResource.VEHICLES,
    action: PermissionAction.UPDATE
  },
  {
    id: 'vehicles.delete',
    name: 'Delete Vehicles',
    description: 'Remove vehicles from fleet',
    resource: PermissionResource.VEHICLES,
    action: PermissionAction.DELETE
  },
  
  // Trip management permissions
  {
    id: 'trips.create',
    name: 'Create Trips',
    description: 'Create new trips',
    resource: PermissionResource.TRIPS,
    action: PermissionAction.CREATE
  },
  {
    id: 'trips.read',
    name: 'View Trips',
    description: 'View trip information',
    resource: PermissionResource.TRIPS,
    action: PermissionAction.READ
  },
  {
    id: 'trips.update',
    name: 'Update Trips',
    description: 'Edit trip information',
    resource: PermissionResource.TRIPS,
    action: PermissionAction.UPDATE
  },
  {
    id: 'trips.delete',
    name: 'Delete Trips',
    description: 'Cancel or delete trips',
    resource: PermissionResource.TRIPS,
    action: PermissionAction.DELETE
  },
  
  // Analytics permissions
  {
    id: 'analytics.read',
    name: 'View Analytics',
    description: 'Access analytics dashboards',
    resource: PermissionResource.ANALYTICS,
    action: PermissionAction.READ
  },
  {
    id: 'analytics.export',
    name: 'Export Analytics',
    description: 'Export analytics data',
    resource: PermissionResource.ANALYTICS,
    action: PermissionAction.EXPORT
  },
  
  // Settings permissions
  {
    id: 'settings.read',
    name: 'View Settings',
    description: 'View system settings',
    resource: PermissionResource.SETTINGS,
    action: PermissionAction.READ
  },
  {
    id: 'settings.update',
    name: 'Update Settings',
    description: 'Modify system settings',
    resource: PermissionResource.SETTINGS,
    action: PermissionAction.UPDATE
  }
];

// Role definitions with permissions
export const ROLE_DEFINITIONS: Omit<Role, 'createdAt' | 'updatedAt'>[] = [
  {
    id: SYSTEM_ROLES.SUPER_ADMIN,
    name: 'Super Administrator',
    description: 'Full system access with all permissions',
    isSystem: true,
    permissions: PERMISSIONS // All permissions
  },
  {
    id: SYSTEM_ROLES.ADMIN,
    name: 'Administrator',
    description: 'Administrative access with most permissions',
    isSystem: true,
    permissions: PERMISSIONS.filter(p => !p.id.includes('settings.update'))
  },
  {
    id: SYSTEM_ROLES.CARRIER_MANAGER,
    name: 'Carrier Manager',
    description: 'Manage carrier operations, vehicles, and trips',
    isSystem: true,
    permissions: PERMISSIONS.filter(p => 
      p.resource === PermissionResource.VEHICLES ||
      p.resource === PermissionResource.TRIPS ||
      p.resource === PermissionResource.ANALYTICS ||
      (p.resource === PermissionResource.USERS && p.action !== PermissionAction.DELETE)
    )
  },
  {
    id: SYSTEM_ROLES.CARRIER_DRIVER,
    name: 'Carrier Driver',
    description: 'Driver access to assigned trips and vehicles',
    isSystem: true,
    permissions: PERMISSIONS.filter(p => 
      (p.resource === PermissionResource.TRIPS && p.action === PermissionAction.READ) ||
      (p.resource === PermissionResource.VEHICLES && p.action === PermissionAction.READ)
    )
  },
  {
    id: SYSTEM_ROLES.SHIPPER_MANAGER,
    name: 'Shipper Manager',
    description: 'Manage shipping operations and loads',
    isSystem: true,
    permissions: PERMISSIONS.filter(p => 
      p.resource === PermissionResource.LOADS ||
      p.resource === PermissionResource.TRIPS ||
      p.resource === PermissionResource.ANALYTICS ||
      (p.resource === PermissionResource.USERS && p.action !== PermissionAction.DELETE)
    )
  },
  {
    id: SYSTEM_ROLES.SHIPPER_USER,
    name: 'Shipper User',
    description: 'Basic shipper access to create and track loads',
    isSystem: true,
    permissions: PERMISSIONS.filter(p => 
      (p.resource === PermissionResource.LOADS && p.action !== PermissionAction.DELETE) ||
      (p.resource === PermissionResource.TRIPS && p.action === PermissionAction.READ)
    )
  },
  {
    id: SYSTEM_ROLES.VIEWER,
    name: 'Viewer',
    description: 'Read-only access to basic information',
    isSystem: true,
    permissions: PERMISSIONS.filter(p => p.action === PermissionAction.READ)
  }
];