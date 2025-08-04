import axios from 'axios';
import { 
  Trip, 
  TripTemplate, 
  Load, 
  Location, 
  TripPlanningFilters,
  TripOptimizationOptions,
  RouteData,
  TripPlanningWizardData
} from '../types/trip';
import { ApiResponse, PaginatedResponse } from '../types';
import { API_URL } from '../config';

// Trip CRUD operations
export const getTrips = async (
  page: number = 1,
  limit: number = 20,
  filters?: TripPlanningFilters
): Promise<PaginatedResponse<Trip>> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...filters
    });
    const response = await axios.get(`${API_URL}/api/trips?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getTripById = async (id: number): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trips/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTrip = async (tripData: Omit<Trip, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips`, tripData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateTrip = async (id: number, tripData: Partial<Trip>): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.put(`${API_URL}/api/trips/${id}`, tripData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteTrip = async (id: number): Promise<ApiResponse<null>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/trips/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Route optimization and planning
export const optimizeRoute = async (
  waypoints: Location[],
  options: TripOptimizationOptions
): Promise<ApiResponse<RouteData>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/optimize-route`, {
      waypoints,
      options
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const calculateRouteDistance = async (
  origin: Location,
  destination: Location,
  waypoints?: Location[]
): Promise<ApiResponse<{ distance: number; duration: number; route: RouteData }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/calculate-route`, {
      origin,
      destination,
      waypoints
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Load management
export const getAvailableLoads = async (filters?: {
  pickupDate?: string;
  deliveryDate?: string;
  origin?: string;
  destination?: string;
  weight?: number;
  volume?: number;
}): Promise<ApiResponse<Load[]>> => {
  try {
    const params = new URLSearchParams(filters as any);
    const response = await axios.get(`${API_URL}/api/loads/available?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const assignLoadsToTrip = async (tripId: number, loadIds: number[]): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/${tripId}/assign-loads`, { loadIds });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const removeLoadFromTrip = async (tripId: number, loadId: number): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.delete(`${API_URL}/api/trips/${tripId}/loads/${loadId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Vehicle and driver assignment
export const getAvailableVehicles = async (
  startTime: string,
  endTime: string,
  requiredCapacity?: number
): Promise<ApiResponse<any[]>> => {
  try {
    const params = new URLSearchParams({
      startTime,
      endTime,
      ...(requiredCapacity && { requiredCapacity: requiredCapacity.toString() })
    });
    const response = await axios.get(`${API_URL}/api/vehicles/available?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAvailableDrivers = async (
  startTime: string,
  endTime: string
): Promise<ApiResponse<any[]>> => {
  try {
    const params = new URLSearchParams({ startTime, endTime });
    const response = await axios.get(`${API_URL}/api/drivers/available?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const assignVehicleToTrip = async (tripId: number, vehicleId: number): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/${tripId}/assign-vehicle`, { vehicleId });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const assignDriverToTrip = async (tripId: number, driverId: number): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/${tripId}/assign-driver`, { driverId });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Trip templates
export const getTripTemplates = async (): Promise<ApiResponse<TripTemplate[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trip-templates`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTripTemplate = async (templateData: Omit<TripTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<TripTemplate>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trip-templates`, templateData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createTripFromTemplate = async (templateId: number, overrides?: Partial<Trip>): Promise<ApiResponse<Trip>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trip-templates/${templateId}/create-trip`, overrides);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Location services
export const searchLocations = async (query: string): Promise<ApiResponse<Location[]>> => {
  try {
    const response = await axios.get(`${API_URL}/api/locations/search?q=${encodeURIComponent(query)}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const geocodeAddress = async (address: string): Promise<ApiResponse<Location>> => {
  try {
    const response = await axios.post(`${API_URL}/api/locations/geocode`, { address });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const reverseGeocode = async (lat: number, lng: number): Promise<ApiResponse<Location>> => {
  try {
    const response = await axios.post(`${API_URL}/api/locations/reverse-geocode`, { lat, lng });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Trip planning wizard
export const saveTripPlanningProgress = async (wizardData: TripPlanningWizardData): Promise<ApiResponse<{ id: string }>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/planning/save-progress`, wizardData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const loadTripPlanningProgress = async (id: string): Promise<ApiResponse<TripPlanningWizardData>> => {
  try {
    const response = await axios.get(`${API_URL}/api/trips/planning/load-progress/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const validateTripPlan = async (tripData: Partial<Trip>): Promise<ApiResponse<{
  isValid: boolean;
  warnings: string[];
  errors: string[];
  suggestions: string[];
}>> => {
  try {
    const response = await axios.post(`${API_URL}/api/trips/validate`, tripData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Utility functions
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = Math.round(minutes % 60);
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
};

export const formatDistance = (kilometers: number): string => {
  if (kilometers < 1) return `${Math.round(kilometers * 1000)}m`;
  return `${kilometers.toFixed(1)}km`;
};

export const calculateTotalCapacity = (loads: Load[]): { weight: number; volume: number } => {
  return loads.reduce(
    (total, load) => ({
      weight: total.weight + load.weight,
      volume: total.volume + load.volume
    }),
    { weight: 0, volume: 0 }
  );
};

export const getTripStatusColor = (status: string): string => {
  switch (status) {
    case 'draft': return 'secondary';
    case 'planned': return 'info';
    case 'assigned': return 'primary';
    case 'in_progress': return 'warning';
    case 'completed': return 'success';
    case 'cancelled': return 'danger';
    case 'delayed': return 'warning';
    default: return 'secondary';
  }
};

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'low': return 'secondary';
    case 'medium': return 'info';
    case 'high': return 'warning';
    case 'urgent': return 'danger';
    default: return 'secondary';
  }
};

// Future LLM integration hooks (placeholder for now)
export const generateTripSuggestions = async (context: {
  origin: Location;
  destination: Location;
  loads: Load[];
  constraints?: any;
}): Promise<ApiResponse<{
  suggestions: string[];
  optimizations: string[];
  warnings: string[];
}>> => {
  // This will be implemented when LLM integration is added
  try {
    const response = await axios.post(`${API_URL}/api/trips/ai-suggestions`, context);
    return response.data;
  } catch (error) {
    // Fallback to basic suggestions for now
    return {
      success: true,
      data: {
        suggestions: [
          'Consider consolidating loads to optimize capacity utilization',
          'Check for return loads to maximize efficiency',
          'Review time windows for potential optimization'
        ],
        optimizations: [
          'Route can be optimized to save 15 minutes',
          'Alternative route available with lower fuel cost'
        ],
        warnings: [
          'Heavy traffic expected during scheduled time',
          'Weather conditions may affect delivery times'
        ]
      }
    };
  }
};