import {
  FleetMetrics,
  VehicleUtilization,
  FuelConsumption,
  MaintenanceCost,
  DriverPerformance,
  RouteEfficiency
} from '../services/analyticsService';

// Mock data generator for testing analytics dashboard
export const generateMockFleetMetrics = (): FleetMetrics => ({
  totalVehicles: 25,
  activeVehicles: 22,
  utilizationRate: 78.5,
  averageFuelConsumption: 7.2,
  totalMileage: 45680,
  maintenanceCosts: 28500
});

export const generateMockVehicleUtilization = (): VehicleUtilization[] => [
  {
    vehicleId: 1,
    vehicleName: 'Truck-001',
    utilizationRate: 85.2,
    totalTrips: 45,
    totalMileage: 2850,
    activeHours: 180,
    idleHours: 25
  },
  {
    vehicleId: 2,
    vehicleName: 'Truck-002',
    utilizationRate: 92.1,
    totalTrips: 52,
    totalMileage: 3200,
    activeHours: 195,
    idleHours: 18
  },
  {
    vehicleId: 3,
    vehicleName: 'Van-003',
    utilizationRate: 67.8,
    totalTrips: 38,
    totalMileage: 1950,
    activeHours: 145,
    idleHours: 42
  },
  {
    vehicleId: 4,
    vehicleName: 'Truck-004',
    utilizationRate: 78.9,
    totalTrips: 41,
    totalMileage: 2650,
    activeHours: 165,
    idleHours: 28
  },
  {
    vehicleId: 5,
    vehicleName: 'Van-005',
    utilizationRate: 55.3,
    totalTrips: 29,
    totalMileage: 1450,
    activeHours: 120,
    idleHours: 55
  }
];

export const generateMockFuelConsumption = (): FuelConsumption[] => [
  {
    vehicleId: 1,
    vehicleName: 'Truck-001',
    fuelConsumed: 395.5,
    mileage: 2850,
    fuelEfficiency: 7.2,
    fuelCost: 1582.0,
    period: 'Last 30 days'
  },
  {
    vehicleId: 2,
    vehicleName: 'Truck-002',
    fuelConsumed: 421.0,
    mileage: 3200,
    fuelEfficiency: 7.6,
    fuelCost: 1684.0,
    period: 'Last 30 days'
  },
  {
    vehicleId: 3,
    vehicleName: 'Van-003',
    fuelConsumed: 216.1,
    mileage: 1950,
    fuelEfficiency: 9.0,
    fuelCost: 864.4,
    period: 'Last 30 days'
  },
  {
    vehicleId: 4,
    vehicleName: 'Truck-004',
    fuelConsumed: 368.1,
    mileage: 2650,
    fuelEfficiency: 7.2,
    fuelCost: 1472.4,
    period: 'Last 30 days'
  },
  {
    vehicleId: 5,
    vehicleName: 'Van-005',
    fuelConsumed: 161.1,
    mileage: 1450,
    fuelEfficiency: 9.0,
    fuelCost: 644.4,
    period: 'Last 30 days'
  }
];

export const generateMockMaintenanceCosts = (): MaintenanceCost[] => [
  {
    vehicleId: 1,
    vehicleName: 'Truck-001',
    totalCost: 3250,
    preventiveCost: 1800,
    repairCost: 1450,
    lastMaintenanceDate: '2025-01-15',
    nextMaintenanceDate: '2025-04-15'
  },
  {
    vehicleId: 2,
    vehicleName: 'Truck-002',
    totalCost: 2890,
    preventiveCost: 2100,
    repairCost: 790,
    lastMaintenanceDate: '2025-01-20',
    nextMaintenanceDate: '2025-04-20'
  },
  {
    vehicleId: 3,
    vehicleName: 'Van-003',
    totalCost: 1650,
    preventiveCost: 1200,
    repairCost: 450,
    lastMaintenanceDate: '2025-01-10',
    nextMaintenanceDate: '2025-04-10'
  },
  {
    vehicleId: 4,
    vehicleName: 'Truck-004',
    totalCost: 4100,
    preventiveCost: 1950,
    repairCost: 2150,
    lastMaintenanceDate: '2025-01-25',
    nextMaintenanceDate: '2025-04-25'
  },
  {
    vehicleId: 5,
    vehicleName: 'Van-005',
    totalCost: 1890,
    preventiveCost: 1400,
    repairCost: 490,
    lastMaintenanceDate: '2025-01-05',
    nextMaintenanceDate: '2025-04-05'
  }
];

export const generateMockDriverPerformance = (): DriverPerformance[] => [
  {
    driverId: 1,
    driverName: 'John Smith',
    totalTrips: 45,
    onTimeDeliveries: 42,
    onTimeRate: 93.3,
    fuelEfficiency: 7.8,
    safetyScore: 95.2,
    customerRating: 4.7
  },
  {
    driverId: 2,
    driverName: 'Maria Garcia',
    totalTrips: 52,
    onTimeDeliveries: 48,
    onTimeRate: 92.3,
    fuelEfficiency: 8.1,
    safetyScore: 97.8,
    customerRating: 4.9
  },
  {
    driverId: 3,
    driverName: 'David Johnson',
    totalTrips: 38,
    onTimeDeliveries: 32,
    onTimeRate: 84.2,
    fuelEfficiency: 7.2,
    safetyScore: 88.5,
    customerRating: 4.2
  },
  {
    driverId: 4,
    driverName: 'Sarah Wilson',
    totalTrips: 41,
    onTimeDeliveries: 39,
    onTimeRate: 95.1,
    fuelEfficiency: 8.3,
    safetyScore: 96.7,
    customerRating: 4.8
  },
  {
    driverId: 5,
    driverName: 'Mike Brown',
    totalTrips: 29,
    onTimeDeliveries: 24,
    onTimeRate: 82.8,
    fuelEfficiency: 6.9,
    safetyScore: 85.3,
    customerRating: 4.0
  }
];

export const generateMockRouteEfficiency = (): RouteEfficiency[] => [
  {
    routeId: 1,
    routeName: 'NYC to Boston',
    averageTime: 285,
    plannedTime: 270,
    efficiencyRate: 94.7,
    fuelConsumption: 45.2,
    totalTrips: 15,
    delays: 2
  },
  {
    routeId: 2,
    routeName: 'Boston to Philadelphia',
    averageTime: 350,
    plannedTime: 330,
    efficiencyRate: 94.3,
    fuelConsumption: 52.8,
    totalTrips: 18,
    delays: 1
  },
  {
    routeId: 3,
    routeName: 'Philadelphia to Washington DC',
    averageTime: 195,
    plannedTime: 180,
    efficiencyRate: 92.3,
    fuelConsumption: 28.5,
    totalTrips: 22,
    delays: 3
  },
  {
    routeId: 4,
    routeName: 'NYC to Washington DC',
    averageTime: 320,
    plannedTime: 300,
    efficiencyRate: 93.8,
    fuelConsumption: 48.7,
    totalTrips: 12,
    delays: 1
  },
  {
    routeId: 5,
    routeName: 'Boston to Hartford',
    averageTime: 125,
    plannedTime: 120,
    efficiencyRate: 96.0,
    fuelConsumption: 18.2,
    totalTrips: 25,
    delays: 1
  }
];