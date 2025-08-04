// API URL
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

// Vehicle Types
export const VEHICLE_TYPES = [
  { value: 'semi', label: 'Semi-Truck' },
  { value: 'box', label: 'Box Truck' },
  { value: 'flatbed', label: 'Flatbed' },
  { value: 'refrigerated', label: 'Refrigerated' },
  { value: 'tanker', label: 'Tanker' },
  { value: 'other', label: 'Other' }
];

// Vehicle Status Options
export const VEHICLE_STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'maintenance', label: 'In Maintenance' },
  { value: 'inactive', label: 'Inactive' }
];

// Image Upload Config
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/jpg'];

// Pagination Default Values
export const DEFAULT_PAGE_SIZE = 10;