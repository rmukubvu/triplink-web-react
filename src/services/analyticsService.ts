import axios from 'axios';
import { ApiResponse } from '../types';
import { API_URL } from '../config';

export interface FleetMetrics {
  totalVehicles: number;
  activeVehicles: number;
  utilizationRate: number;
  averageFuelConsumption: number;
  totalMileage: number;
  maintenanceCosts: number;
}

export interface VehicleUtilization {
  vehicleId: number;
  vehicleName: string;
  utilizationRate: number;
  totalTrips: number;
  totalMileage: number;
  activeHours: number;
  idleHours: number;
}

export interface FuelConsumption {
  vehicleId: number;
  vehicleName: string;
  fuelConsumed: number;
  mileage: number;
  fuelEfficiency: number;
  fuelCost: number;
  period: string;
}

export interface MaintenanceCost {
  vehicleId: number;
  vehicleName: string;
  totalCost: number;
  preventiveCost: number;
  repairCost: number;
  lastMaintenanceDate: string;
  nextMaintenanceDate: string;
}

export interface DriverPerformance {
  driverId: number;
  driverName: string;
  totalTrips: number;
  onTimeDeliveries: number;
  onTimeRate: number;
  fuelEfficiency: number;
  safetyScore: number;
  customerRating: number;
}

export interface RouteEfficiency {
  routeId: number;
  routeName: string;
  averageTime: number;
  plannedTime: number;
  efficiencyRate: number;
  fuelConsumption: number;
  totalTrips: number;
  delays: number;
}

export interface AnalyticsFilters {
  startDate?: string;
  endDate?: string;
  vehicleIds?: number[];
  driverIds?: number[];
  routeIds?: number[];
}

// Get fleet overview metrics
export const getFleetMetrics = async (filters?: AnalyticsFilters): Promise<ApiResponse<FleetMetrics>> => {
  try {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.vehicleIds?.length) {
      filters.vehicleIds.forEach(id => params.append('vehicleIds', id.toString()));
    }
    
    const response = await axios.get(`${API_URL}/api/analytics/fleet/metrics?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get vehicle utilization data
export const getVehicleUtilization = async (filters?: AnalyticsFilters): Promise<ApiResponse<VehicleUtilization[]>> => {
  try {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.vehicleIds?.length) {
      filters.vehicleIds.forEach(id => params.append('vehicleIds', id.toString()));
    }
    
    const response = await axios.get(`${API_URL}/api/analytics/fleet/utilization?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get fuel consumption analytics
export const getFuelConsumption = async (filters?: AnalyticsFilters): Promise<ApiResponse<FuelConsumption[]>> => {
  try {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.vehicleIds?.length) {
      filters.vehicleIds.forEach(id => params.append('vehicleIds', id.toString()));
    }
    
    const response = await axios.get(`${API_URL}/api/analytics/fleet/fuel-consumption?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get maintenance cost analytics
export const getMaintenanceCosts = async (filters?: AnalyticsFilters): Promise<ApiResponse<MaintenanceCost[]>> => {
  try {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.vehicleIds?.length) {
      filters.vehicleIds.forEach(id => params.append('vehicleIds', id.toString()));
    }
    
    const response = await axios.get(`${API_URL}/api/analytics/fleet/maintenance-costs?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get driver performance metrics
export const getDriverPerformance = async (filters?: AnalyticsFilters): Promise<ApiResponse<DriverPerformance[]>> => {
  try {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.driverIds?.length) {
      filters.driverIds.forEach(id => params.append('driverIds', id.toString()));
    }
    
    const response = await axios.get(`${API_URL}/api/analytics/fleet/driver-performance?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get route efficiency analytics
export const getRouteEfficiency = async (filters?: AnalyticsFilters): Promise<ApiResponse<RouteEfficiency[]>> => {
  try {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.routeIds?.length) {
      filters.routeIds.forEach(id => params.append('routeIds', id.toString()));
    }
    
    const response = await axios.get(`${API_URL}/api/analytics/fleet/route-efficiency?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get fleet performance trends over time
export const getFleetTrends = async (
  period: 'daily' | 'weekly' | 'monthly',
  filters?: AnalyticsFilters
): Promise<ApiResponse<any[]>> => {
  try {
    const params = new URLSearchParams({ period });
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    
    const response = await axios.get(`${API_URL}/api/analytics/fleet/trends?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};