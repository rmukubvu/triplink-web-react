// User Types
export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

// Auth Types
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
}

// Vehicle Types
export interface Vehicle {
  id: number;
  userId: number;
  type: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  vin: string;
  capacity: number;
  status: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VehicleFormData {
  type: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  vin: string;
  capacity: number;
  status: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  message?: string;
}

// Dashboard Types
export interface DashboardStats {
  totalVehicles: number;
  activeVehicles: number;
  inactiveVehicles: number;
  recentlyAdded: number;
}

// Image Upload Types
export interface ImageUploadResponse {
  success: boolean;
  imageUrl: string;
  message?: string;
}

// User Management Types
export interface UserRole {
  id: number;
  name: string;
  description: string;
  permissions: Permission[];
}

export interface Permission {
  id: number;
  name: string;
  resource: string;
  action: string;
  description: string;
}

export interface UserWithRole extends User {
  roles: UserRole[];
  isActive: boolean;
  lastLogin: string | null;
  createdBy: number;
  updatedBy: number;
}

export interface CreateUserData {
  email: string;
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
  roleIds: number[];
  isActive: boolean;
  sendWelcomeEmail: boolean;
}

export interface UpdateUserData {
  firstName?: string;
  lastName?: string;
  company?: string;
  phone?: string;
  roleIds?: number[];
  isActive?: boolean;
}

export interface UserFilters {
  search?: string;
  role?: string;
  status?: 'active' | 'inactive' | 'all';
  company?: string;
  dateFrom?: string;
  dateTo?: string;
}

// Context Types
export interface AuthContextType {
  authState: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

// Route Types
export interface PrivateRouteProps {
  children: React.ReactNode;
}

export interface PublicRouteProps {
  children: React.ReactNode;
}