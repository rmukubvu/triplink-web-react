export interface TripTemplate {
  id: string;
  name: string;
  description?: string;
  category: TemplateCategory;
  tags: string[];
  isPublic: boolean;
  isActive: boolean;
  
  // Template data
  templateData: {
    locations: {
      origin: Location;
      destination: Location;
      waypoints: Location[];
    };
    loads: LoadTemplate[];
    vehicleRequirements: VehicleRequirements;
    driverRequirements: DriverRequirements;
    optimization: OptimizationSettings;
    timeConstraints: TimeConstraints;
    specialInstructions?: string;
  };
  
  // Metadata
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  lastUsed?: string;
  usageCount: number;
  version: number;
  
  // Recurring settings (if applicable)
  recurringSettings?: RecurringSettings;
}

export interface Location {
  address: string;
  lat: number;
  lng: number;
  name?: string;
  contactInfo?: ContactInfo;
  specialInstructions?: string;
}

export interface ContactInfo {
  name: string;
  phone: string;
  email?: string;
  notes?: string;
}

export interface LoadTemplate {
  id: string;
  name: string;
  type: LoadType;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  value?: number;
  specialHandling: string[];
  hazardous: boolean;
  temperature?: {
    min: number;
    max: number;
    unit: 'celsius' | 'fahrenheit';
  };
}

export interface VehicleRequirements {
  vehicleType: VehicleType[];
  minCapacity: number;
  maxCapacity?: number;
  specialEquipment: string[];
  certifications: string[];
  ageRestriction?: number;
}

export interface DriverRequirements {
  licenseType: LicenseType[];
  experience: ExperienceLevel;
  certifications: string[];
  languages?: string[];
  specialSkills: string[];
}

export interface OptimizationSettings {
  optimizeFor: 'time' | 'distance' | 'fuel' | 'cost';
  avoidTolls: boolean;
  avoidHighways: boolean;
  considerTraffic: boolean;
  maxDrivingHours?: number;
  preferredDepartureTime?: string;
}

export interface TimeConstraints {
  estimatedDuration?: number;
  maxDuration?: number;
  preferredDepartureTime?: string;
  deliveryWindows: DeliveryWindow[];
  restBreaks: RestBreak[];
}

export interface DeliveryWindow {
  locationId: string;
  startTime: string;
  endTime: string;
  isFlexible: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface RestBreak {
  afterHours: number;
  duration: number;
  type: 'mandatory' | 'optional';
}

export interface RecurringSettings {
  isRecurring: boolean;
  frequency: RecurringFrequency;
  interval: number; // e.g., every 2 weeks
  daysOfWeek?: number[]; // 0-6, Sunday = 0
  daysOfMonth?: number[]; // 1-31
  startDate: string;
  endDate?: string;
  maxOccurrences?: number;
  timezone: string;
  
  // Advanced settings
  skipHolidays: boolean;
  holidayCalendar?: string;
  autoAssign: boolean;
  notificationSettings: RecurringNotificationSettings;
}

export interface RecurringNotificationSettings {
  notifyBeforeCreation: number; // days
  notifyOnCreation: boolean;
  notifyOnFailure: boolean;
  recipients: string[]; // email addresses
}

export interface TemplateVersion {
  id: string;
  templateId: string;
  version: number;
  changes: string;
  templateData: any;
  createdBy: number;
  createdAt: string;
  isActive: boolean;
}

export interface TemplateUsage {
  id: string;
  templateId: string;
  tripId: string;
  usedBy: number;
  usedAt: string;
  modifications?: string[];
}

export interface BulkTripCreation {
  templateId: string;
  count: number;
  startDate: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  modifications?: {
    [key: string]: any;
  };
  assignmentStrategy: 'auto' | 'manual' | 'round_robin';
}

export interface TemplateFilter {
  search?: string;
  category?: TemplateCategory;
  tags?: string[];
  createdBy?: number;
  isPublic?: boolean;
  isActive?: boolean;
  hasRecurring?: boolean;
  dateRange?: {
    start: string;
    end: string;
  };
  sortBy?: 'name' | 'created' | 'updated' | 'usage' | 'category';
  sortOrder?: 'asc' | 'desc';
}

export interface TemplateStats {
  totalTemplates: number;
  activeTemplates: number;
  publicTemplates: number;
  recurringTemplates: number;
  totalUsage: number;
  topCategories: { category: TemplateCategory; count: number }[];
  recentActivity: TemplateActivity[];
}

export interface TemplateActivity {
  id: string;
  type: 'created' | 'updated' | 'used' | 'deleted' | 'shared';
  templateId: string;
  templateName: string;
  userId: number;
  userName: string;
  timestamp: string;
  details?: string;
}

// Enums
export enum TemplateCategory {
  DELIVERY = 'delivery',
  PICKUP = 'pickup',
  ROUND_TRIP = 'round_trip',
  MULTI_STOP = 'multi_stop',
  LONG_HAUL = 'long_haul',
  LOCAL = 'local',
  SPECIALIZED = 'specialized',
  EMERGENCY = 'emergency',
  CUSTOM = 'custom'
}

export enum LoadType {
  GENERAL = 'general',
  FRAGILE = 'fragile',
  HAZARDOUS = 'hazardous',
  REFRIGERATED = 'refrigerated',
  OVERSIZED = 'oversized',
  LIQUID = 'liquid',
  BULK = 'bulk',
  CONTAINER = 'container'
}

export enum VehicleType {
  TRUCK = 'truck',
  VAN = 'van',
  TRAILER = 'trailer',
  FLATBED = 'flatbed',
  REFRIGERATED = 'refrigerated',
  TANKER = 'tanker',
  SPECIALIZED = 'specialized'
}

export enum LicenseType {
  STANDARD = 'standard',
  CDL_A = 'cdl_a',
  CDL_B = 'cdl_b',
  CDL_C = 'cdl_c',
  MOTORCYCLE = 'motorcycle',
  HAZMAT = 'hazmat'
}

export enum ExperienceLevel {
  ENTRY = 'entry',
  INTERMEDIATE = 'intermediate',
  EXPERIENCED = 'experienced',
  EXPERT = 'expert'
}

export enum RecurringFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
  CUSTOM = 'custom'
}

// Form data types
export interface CreateTemplateData {
  name: string;
  description?: string;
  category: TemplateCategory;
  tags: string[];
  isPublic: boolean;
  templateData: TripTemplate['templateData'];
  recurringSettings?: RecurringSettings;
}

export interface UpdateTemplateData {
  name?: string;
  description?: string;
  category?: TemplateCategory;
  tags?: string[];
  isPublic?: boolean;
  isActive?: boolean;
  templateData?: Partial<TripTemplate['templateData']>;
  recurringSettings?: RecurringSettings;
}

export interface DuplicateTemplateData {
  name: string;
  description?: string;
  modifications?: {
    [key: string]: any;
  };
}