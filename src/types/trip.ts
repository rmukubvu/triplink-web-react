export interface Trip {
  id: number;
  name: string;
  description?: string;
  status: TripStatus;
  priority: TripPriority;
  origin: Location;
  destination: Location;
  waypoints: Waypoint[];
  distance: number; // in kilometers
  estimatedDuration: number; // in minutes
  actualDuration?: number;
  assignedVehicleId?: number;
  assignedDriverId?: number;
  loads: Load[];
  totalCapacityUsed: number;
  scheduledStartTime: string;
  scheduledEndTime: string;
  actualStartTime?: string;
  actualEndTime?: string;
  route?: RouteData;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id?: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  contactPerson?: string;
  contactPhone?: string;
  notes?: string;
  timeWindow?: TimeWindow;
}

export interface Waypoint extends Location {
  order: number;
  type: 'pickup' | 'delivery' | 'stop';
  estimatedArrival?: string;
  actualArrival?: string;
  serviceTime: number; // minutes needed at this location
  loads: number[]; // load IDs associated with this waypoint
}

export interface Load {
  id: number;
  name: string;
  description?: string;
  weight: number;
  volume: number;
  type: LoadType;
  status: LoadStatus;
  pickupLocation: Location;
  deliveryLocation: Location;
  pickupTimeWindow?: TimeWindow;
  deliveryTimeWindow?: TimeWindow;
  specialRequirements?: string[];
  value?: number;
  customerId: number;
  customerName: string;
  createdAt: string;
}

export interface TimeWindow {
  startTime: string;
  endTime: string;
  isFlexible: boolean;
}

export interface RouteData {
  polyline: string;
  bounds: {
    northeast: { lat: number; lng: number };
    southwest: { lat: number; lng: number };
  };
  legs: RouteLeg[];
  totalDistance: number;
  totalDuration: number;
  optimized: boolean;
}

export interface RouteLeg {
  startLocation: { lat: number; lng: number };
  endLocation: { lat: number; lng: number };
  distance: number;
  duration: number;
  steps: RouteStep[];
}

export interface RouteStep {
  instruction: string;
  distance: number;
  duration: number;
  startLocation: { lat: number; lng: number };
  endLocation: { lat: number; lng: number };
}

export interface TripTemplate {
  id: number;
  name: string;
  description?: string;
  category: string;
  origin: Location;
  destination: Location;
  waypoints: Omit<Waypoint, 'id' | 'estimatedArrival' | 'actualArrival'>[];
  defaultVehicleType?: string;
  estimatedDuration: number;
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
  tags: string[];
  createdBy: number;
  createdAt: string;
  updatedAt: string;
}

export interface RecurringPattern {
  frequency: 'daily' | 'weekly' | 'monthly';
  interval: number; // every N days/weeks/months
  daysOfWeek?: number[]; // 0-6, Sunday = 0
  endDate?: string;
  maxOccurrences?: number;
}

export enum TripStatus {
  DRAFT = 'draft',
  PLANNED = 'planned',
  ASSIGNED = 'assigned',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  DELAYED = 'delayed'
}

export enum TripPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum LoadType {
  GENERAL = 'general',
  FRAGILE = 'fragile',
  HAZARDOUS = 'hazardous',
  REFRIGERATED = 'refrigerated',
  OVERSIZED = 'oversized',
  LIQUID = 'liquid'
}

export enum LoadStatus {
  PENDING = 'pending',
  ASSIGNED = 'assigned',
  PICKED_UP = 'picked_up',
  IN_TRANSIT = 'in_transit',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

export interface TripPlanningFilters {
  status?: TripStatus[];
  priority?: TripPriority[];
  dateFrom?: string;
  dateTo?: string;
  vehicleId?: number;
  driverId?: number;
  customerId?: number;
  search?: string;
}

export interface TripOptimizationOptions {
  optimizeFor: 'distance' | 'time' | 'fuel' | 'cost';
  avoidTolls: boolean;
  avoidHighways: boolean;
  considerTraffic: boolean;
  timeOfDay?: string;
  vehicleRestrictions?: {
    maxWeight: number;
    maxHeight: number;
    maxWidth: number;
    maxLength: number;
  };
}

export interface TripPlanningWizardData {
  step: number;
  tripInfo: {
    name: string;
    description?: string;
    priority: TripPriority;
    scheduledStartTime: string;
  };
  locations: {
    origin: Location;
    destination: Location;
    waypoints: Waypoint[];
  };
  loads: Load[];
  assignments: {
    vehicleId?: number;
    driverId?: number;
  };
  optimization: TripOptimizationOptions;
  review: {
    route?: RouteData;
    estimatedCost?: number;
    warnings?: string[];
  };
}