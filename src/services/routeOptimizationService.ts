import axios from 'axios';
import { Location, Waypoint, RouteData, TripOptimizationOptions } from '../types/trip';
import { ApiResponse } from '../types';
import { API_URL } from '../config';

export interface OptimizationAlgorithm {
  id: string;
  name: string;
  description: string;
  type: 'distance' | 'time' | 'fuel' | 'cost' | 'hybrid';
  parameters: OptimizationParameter[];
}

export interface OptimizationParameter {
  key: string;
  name: string;
  type: 'number' | 'boolean' | 'select';
  defaultValue: any;
  options?: { value: any; label: string }[];
  min?: number;
  max?: number;
  description: string;
}

export interface RouteComparison {
  id: string;
  name: string;
  algorithm: string;
  route: RouteData;
  metrics: RouteMetrics;
  score: number;
  createdAt: string;
}

export interface RouteMetrics {
  totalDistance: number;
  totalTime: number;
  fuelConsumption: number;
  fuelCost: number;
  tollCosts: number;
  driverCost: number;
  totalCost: number;
  co2Emissions: number;
  trafficDelayMinutes: number;
  routeComplexity: number;
  safetyScore: number;
}

export interface TrafficData {
  segmentId: string;
  currentSpeed: number;
  freeFlowSpeed: number;
  congestionLevel: 'low' | 'medium' | 'high' | 'severe';
  delayMinutes: number;
  incidents: TrafficIncident[];
}

export interface TrafficIncident {
  id: string;
  type: 'accident' | 'construction' | 'closure' | 'weather';
  severity: 'minor' | 'moderate' | 'major';
  description: string;
  location: { lat: number; lng: number };
  estimatedClearTime?: string;
}

export interface FuelCalculation {
  vehicleType: string;
  fuelType: 'diesel' | 'gasoline' | 'electric' | 'hybrid';
  fuelEfficiency: number; // km per liter or kWh per 100km
  fuelPrice: number; // per liter or kWh
  totalConsumption: number;
  totalCost: number;
  co2Emissions: number; // kg
}

export interface RouteShareData {
  id: string;
  routeId: string;
  sharedBy: number;
  sharedWith: number[];
  permissions: ('view' | 'edit' | 'comment')[];
  expiresAt?: string;
  message?: string;
  createdAt: string;
}

// Advanced route optimization
export const optimizeRouteAdvanced = async (
  waypoints: Location[],
  options: TripOptimizationOptions,
  algorithmId?: string,
  parameters?: { [key: string]: any }
): Promise<ApiResponse<RouteData & { metrics: RouteMetrics }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/optimize-advanced`, {
      waypoints,
      options,
      algorithmId,
      parameters
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Multi-algorithm route comparison
export const compareRoutes = async (
  waypoints: Location[],
  options: TripOptimizationOptions,
  algorithms: string[]
): Promise<ApiResponse<RouteComparison[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/compare`, {
      waypoints,
      options,
      algorithms
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get available optimization algorithms
export const getOptimizationAlgorithms = async (): Promise<ApiResponse<OptimizationAlgorithm[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/routes/algorithms`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Traffic-aware routing
export const getTrafficAwareRoute = async (
  waypoints: Location[],
  departureTime: string,
  options: TripOptimizationOptions
): Promise<ApiResponse<RouteData & { trafficData: TrafficData[] }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/traffic-aware`, {
      waypoints,
      departureTime,
      options
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Real-time traffic data
export const getTrafficData = async (
  route: RouteData
): Promise<ApiResponse<TrafficData[]>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/traffic-data`, { route });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Fuel cost calculation
export const calculateFuelCost = async (
  route: RouteData,
  vehicleSpecs: {
    type: string;
    fuelType: 'diesel' | 'gasoline' | 'electric' | 'hybrid';
    fuelEfficiency: number;
    weight: number;
  },
  fuelPrices?: { [fuelType: string]: number }
): Promise<ApiResponse<FuelCalculation>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/fuel-cost`, {
      route,
      vehicleSpecs,
      fuelPrices
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Route sharing
export const shareRoute = async (
  routeId: string,
  shareData: Omit<RouteShareData, 'id' | 'createdAt'>
): Promise<ApiResponse<RouteShareData>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/${routeId}/share`, shareData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getSharedRoutes = async (): Promise<ApiResponse<RouteShareData[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/routes/shared`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateRouteShare = async (
  shareId: string,
  updates: Partial<RouteShareData>
): Promise<ApiResponse<RouteShareData>> => {
  try {
    const response = await axios.put(`${API_URL}/api/routes/shares/${shareId}`, updates);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const revokeRouteShare = async (shareId: string): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/routes/shares/${shareId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Route analytics and insights
export const getRouteInsights = async (
  route: RouteData,
  historicalData?: boolean
): Promise<ApiResponse<{
  efficiency: number;
  safetyScore: number;
  environmentalImpact: number;
  costOptimization: number;
  suggestions: string[];
  alternatives: RouteData[];
}>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/insights`, {
      route,
      historicalData
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Save optimized route
export const saveOptimizedRoute = async (
  routeData: RouteData & { metrics: RouteMetrics },
  name: string,
  description?: string
): Promise<ApiResponse<{ id: string }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/routes/save`, {
      routeData,
      name,
      description
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get saved routes
export const getSavedRoutes = async (): Promise<ApiResponse<Array<{
  id: string;
  name: string;
  description?: string;
  route: RouteData;
  metrics: RouteMetrics;
  createdAt: string;
}>>> => {
  try {
    const response = await axios.get(`${API_URL}/api/routes/saved`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility functions
export const calculateRouteScore = (metrics: RouteMetrics, priorities: {
  time: number;
  cost: number;
  fuel: number;
  safety: number;
}): number => {
  const normalizedTime = Math.max(0, 100 - (metrics.totalTime / 60)); // Normalize to 0-100
  const normalizedCost = Math.max(0, 100 - (metrics.totalCost / 10)); // Normalize to 0-100
  const normalizedFuel = Math.max(0, 100 - (metrics.fuelConsumption / 5)); // Normalize to 0-100
  const normalizedSafety = metrics.safetyScore;

  return (
    (normalizedTime * priorities.time +
     normalizedCost * priorities.cost +
     normalizedFuel * priorities.fuel +
     normalizedSafety * priorities.safety) /
    (priorities.time + priorities.cost + priorities.fuel + priorities.safety)
  );
};

export const getTrafficColor = (congestionLevel: string): string => {
  switch (congestionLevel) {
    case 'low': return 'success';
    case 'medium': return 'warning';
    case 'high': return 'danger';
    case 'severe': return 'dark';
    default: return 'secondary';
  }
};

export const formatFuelConsumption = (consumption: number, fuelType: string): string => {
  switch (fuelType) {
    case 'electric':
      return `${consumption.toFixed(1)} kWh`;
    default:
      return `${consumption.toFixed(1)} L`;
  }
};

export const formatEmissions = (co2: number): string => {
  if (co2 < 1000) {
    return `${co2.toFixed(1)} kg CO₂`;
  }
  return `${(co2 / 1000).toFixed(2)} t CO₂`;
};

export const getOptimizationRecommendation = (
  comparisons: RouteComparison[],
  priorities: { time: number; cost: number; fuel: number; safety: number }
): RouteComparison => {
  return comparisons.reduce((best, current) => {
    const bestScore = calculateRouteScore(best.metrics, priorities);
    const currentScore = calculateRouteScore(current.metrics, priorities);
    return currentScore > bestScore ? current : best;
  });
};

// Default optimization algorithms
export const DEFAULT_ALGORITHMS: OptimizationAlgorithm[] = [
  {
    id: 'fastest',
    name: 'Fastest Route',
    description: 'Optimizes for minimum travel time',
    type: 'time',
    parameters: [
      {
        key: 'avoidTraffic',
        name: 'Avoid Traffic',
        type: 'boolean',
        defaultValue: true,
        description: 'Consider real-time traffic conditions'
      },
      {
        key: 'maxDetour',
        name: 'Max Detour (%)',
        type: 'number',
        defaultValue: 20,
        min: 0,
        max: 100,
        description: 'Maximum detour percentage to avoid traffic'
      }
    ]
  },
  {
    id: 'shortest',
    name: 'Shortest Distance',
    description: 'Optimizes for minimum distance traveled',
    type: 'distance',
    parameters: [
      {
        key: 'allowHighways',
        name: 'Allow Highways',
        type: 'boolean',
        defaultValue: true,
        description: 'Use highways for shorter routes'
      }
    ]
  },
  {
    id: 'fuel_efficient',
    name: 'Fuel Efficient',
    description: 'Optimizes for minimum fuel consumption',
    type: 'fuel',
    parameters: [
      {
        key: 'vehicleWeight',
        name: 'Vehicle Weight (kg)',
        type: 'number',
        defaultValue: 15000,
        min: 1000,
        max: 40000,
        description: 'Total vehicle weight including load'
      },
      {
        key: 'fuelType',
        name: 'Fuel Type',
        type: 'select',
        defaultValue: 'diesel',
        options: [
          { value: 'diesel', label: 'Diesel' },
          { value: 'gasoline', label: 'Gasoline' },
          { value: 'electric', label: 'Electric' },
          { value: 'hybrid', label: 'Hybrid' }
        ],
        description: 'Type of fuel used by the vehicle'
      }
    ]
  },
  {
    id: 'cost_optimized',
    name: 'Cost Optimized',
    description: 'Optimizes for minimum total cost including fuel, tolls, and time',
    type: 'cost',
    parameters: [
      {
        key: 'driverHourlyRate',
        name: 'Driver Hourly Rate',
        type: 'number',
        defaultValue: 25,
        min: 10,
        max: 100,
        description: 'Driver cost per hour'
      },
      {
        key: 'avoidTolls',
        name: 'Avoid Tolls',
        type: 'boolean',
        defaultValue: false,
        description: 'Avoid toll roads when possible'
      }
    ]
  },
  {
    id: 'balanced',
    name: 'Balanced Route',
    description: 'Balances time, cost, and fuel efficiency',
    type: 'hybrid',
    parameters: [
      {
        key: 'timeWeight',
        name: 'Time Priority',
        type: 'number',
        defaultValue: 40,
        min: 0,
        max: 100,
        description: 'Weight given to time optimization (0-100)'
      },
      {
        key: 'costWeight',
        name: 'Cost Priority',
        type: 'number',
        defaultValue: 35,
        min: 0,
        max: 100,
        description: 'Weight given to cost optimization (0-100)'
      },
      {
        key: 'fuelWeight',
        name: 'Fuel Priority',
        type: 'number',
        defaultValue: 25,
        min: 0,
        max: 100,
        description: 'Weight given to fuel optimization (0-100)'
      }
    ]
  }
];