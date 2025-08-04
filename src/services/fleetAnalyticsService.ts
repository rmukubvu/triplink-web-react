import axios from 'axios';
import {
  FleetOverview,
  VehicleUtilization,
  FuelAnalytics,
  MaintenanceAnalytics,
  DriverPerformance,
  RouteEfficiency,
  FleetPerformanceMetrics,
  FleetAlert,
  FleetKPI,
  FleetComparison,
  VehicleHealthScore,
  FleetBenchmark,
  FleetAnalyticsFilters,
  FleetAnalyticsQuery,
  DashboardWidget,
  TimePeriod
} from '../types/fleetAnalytics';
import { ApiResponse } from '../types';
import { API_URL } from '../config';

// Fleet Overview
export const getFleetOverview = async (filters?: FleetAnalyticsFilters): Promise<ApiResponse<FleetOverview>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/overview`, { filters });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Vehicle Utilization Analytics
export const getVehicleUtilization = async (
  filters?: FleetAnalyticsFilters,
  limit: number = 50
): Promise<ApiResponse<VehicleUtilization[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/utilization`, { 
      filters, 
      limit 
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getVehicleUtilizationById = async (
  vehicleId: string,
  period: TimePeriod = TimePeriod.MONTH
): Promise<ApiResponse<VehicleUtilization>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/utilization/${vehicleId}`, {
      params: { period }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fuel Analytics
export const getFuelAnalytics = async (
  filters?: FleetAnalyticsFilters
): Promise<ApiResponse<FuelAnalytics[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/fuel`, { filters });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFuelTrends = async (
  period: TimePeriod = TimePeriod.MONTH,
  vehicleIds?: string[]
): Promise<ApiResponse<any>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/fuel/trends`, {
      period,
      vehicleIds
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFuelEfficiencyComparison = async (): Promise<ApiResponse<FleetComparison[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/fuel/comparison`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Maintenance Analytics
export const getMaintenanceAnalytics = async (
  filters?: FleetAnalyticsFilters
): Promise<ApiResponse<MaintenanceAnalytics[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/maintenance`, { filters });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getMaintenanceCostTrends = async (
  period: TimePeriod = TimePeriod.YEAR
): Promise<ApiResponse<any>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/maintenance/trends`, {
      params: { period }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getPredictiveMaintenance = async (): Promise<ApiResponse<VehicleHealthScore[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/maintenance/predictive`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Driver Performance Analytics
export const getDriverPerformance = async (
  filters?: FleetAnalyticsFilters
): Promise<ApiResponse<DriverPerformance[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/drivers`, { filters });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getDriverPerformanceById = async (
  driverId: number,
  period: TimePeriod = TimePeriod.MONTH
): Promise<ApiResponse<DriverPerformance>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/drivers/${driverId}`, {
      params: { period }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getDriverLeaderboard = async (
  metric: string = 'efficiency',
  limit: number = 10
): Promise<ApiResponse<DriverPerformance[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/drivers/leaderboard`, {
      params: { metric, limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Route Efficiency Analytics
export const getRouteEfficiency = async (
  filters?: FleetAnalyticsFilters
): Promise<ApiResponse<RouteEfficiency[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/routes`, { filters });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getRouteOptimizationOpportunities = async (): Promise<ApiResponse<RouteEfficiency[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/routes/optimization`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fleet Performance Metrics
export const getFleetPerformanceMetrics = async (
  period: TimePeriod = TimePeriod.MONTH
): Promise<ApiResponse<FleetPerformanceMetrics>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/performance`, {
      params: { period }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFleetKPIs = async (): Promise<ApiResponse<FleetKPI[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/kpis`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFleetBenchmarks = async (): Promise<ApiResponse<FleetBenchmark[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/benchmarks`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fleet Alerts
export const getFleetAlerts = async (
  limit: number = 20,
  unreadOnly: boolean = false
): Promise<ApiResponse<FleetAlert[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/alerts`, {
      params: { limit, unreadOnly }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const markAlertAsRead = async (alertId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.put(`${API_URL}/api/analytics/fleet/alerts/${alertId}/read`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const dismissAlert = async (alertId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/analytics/fleet/alerts/${alertId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Dashboard Management
export const getDashboardWidgets = async (): Promise<ApiResponse<DashboardWidget[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/analytics/fleet/dashboard/widgets`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const saveDashboardLayout = async (widgets: DashboardWidget[]): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.put(`${API_URL}/api/analytics/fleet/dashboard/layout`, { widgets });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addDashboardWidget = async (widget: Omit<DashboardWidget, 'id'>): Promise<ApiResponse<DashboardWidget>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/dashboard/widgets`, widget);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const removeDashboardWidget = async (widgetId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/analytics/fleet/dashboard/widgets/${widgetId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Custom Analytics Queries
export const executeCustomQuery = async (query: FleetAnalyticsQuery): Promise<ApiResponse<any>> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/query`, query);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Export Functions
export const exportFleetReport = async (
  reportType: string,
  filters?: FleetAnalyticsFilters,
  format: 'pdf' | 'excel' | 'csv' = 'pdf'
): Promise<void> => {
  try {
    const response = await axios.post(`${API_URL}/api/analytics/fleet/export`, {
      reportType,
      filters,
      format
    }, {
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `fleet-report-${reportType}-${new Date().toISOString().split('T')[0]}.${format}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

// Utility Functions
export const calculateUtilizationRate = (hoursActive: number, totalHours: number): number => {
  if (totalHours === 0) return 0;
  return Math.round((hoursActive / totalHours) * 100);
};

export const calculateFuelEfficiency = (distance: number, fuelConsumed: number): number => {
  if (fuelConsumed === 0) return 0;
  return Math.round((distance / fuelConsumed) * 100) / 100;
};

export const calculateCostPerMile = (totalCost: number, totalMiles: number): number => {
  if (totalMiles === 0) return 0;
  return Math.round((totalCost / totalMiles) * 100) / 100;
};

export const getEfficiencyRating = (score: number): string => {
  if (score >= 90) return 'excellent';
  if (score >= 80) return 'good';
  if (score >= 70) return 'average';
  if (score >= 60) return 'poor';
  return 'critical';
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const formatPercentage = (value: number): string => {
  return `${Math.round(value * 100) / 100}%`;
};

export const formatDistance = (miles: number): string => {
  return `${Math.round(miles).toLocaleString()} mi`;
};

export const formatFuelEfficiency = (mpg: number): string => {
  return `${Math.round(mpg * 10) / 10} mpg`;
};

export const getTimePeriodLabel = (period: TimePeriod): string => {
  switch (period) {
    case TimePeriod.TODAY: return 'Today';
    case TimePeriod.WEEK: return 'This Week';
    case TimePeriod.MONTH: return 'This Month';
    case TimePeriod.QUARTER: return 'This Quarter';
    case TimePeriod.YEAR: return 'This Year';
    default: return 'Custom Period';
  }
};

export const getAlertSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'info': return 'primary';
    case 'warning': return 'warning';
    case 'error': return 'danger';
    case 'critical': return 'danger';
    default: return 'secondary';
  }
};

export const getTrendIcon = (trend: string): string => {
  switch (trend) {
    case 'up': return '↗️';
    case 'down': return '↘️';
    case 'stable': return '→';
    default: return '—';
  }
};

export const calculateTrendPercentage = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return Math.round(((current - previous) / previous) * 100);
};

export const generateDateRange = (period: TimePeriod): { start: string; end: string } => {
  const end = new Date();
  const start = new Date();
  
  switch (period) {
    case TimePeriod.TODAY:
      start.setHours(0, 0, 0, 0);
      break;
    case TimePeriod.WEEK:
      start.setDate(start.getDate() - 7);
      break;
    case TimePeriod.MONTH:
      start.setMonth(start.getMonth() - 1);
      break;
    case TimePeriod.QUARTER:
      start.setMonth(start.getMonth() - 3);
      break;
    case TimePeriod.YEAR:
      start.setFullYear(start.getFullYear() - 1);
      break;
  }
  
  return {
    start: start.toISOString(),
    end: end.toISOString()
  };
};