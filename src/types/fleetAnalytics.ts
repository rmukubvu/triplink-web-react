export interface FleetOverview {
  totalVehicles: number;
  activeVehicles: number;
  inMaintenanceVehicles: number;
  availableVehicles: number;
  utilizationRate: number;
  averageFuelEfficiency: number;
  totalMileage: number;
  maintenanceCosts: number;
  revenueGenerated: number;
  lastUpdated: string;
}

export interface VehicleUtilization {
  vehicleId: string;
  licensePlate: string;
  make: string;
  model: string;
  utilizationRate: number;
  hoursActive: number;
  hoursIdle: number;
  milesdriven: number;
  tripsCompleted: number;
  revenueGenerated: number;
  fuelConsumed: number;
  maintenanceCost: number;
  lastTripDate: string;
  status: VehicleStatus;
  efficiency: EfficiencyRating;
}

export interface FuelAnalytics {
  vehicleId: string;
  licensePlate: string;
  fuelType: string;
  totalFuelConsumed: number;
  fuelCostTotal: number;
  averageFuelEfficiency: number; // mpg or km/l
  fuelEfficiencyTrend: TrendData[];
  fuelCostTrend: TrendData[];
  comparisonToFleetAverage: number;
  lastFuelUp: FuelRecord;
  recommendations: string[];
}

export interface FuelRecord {
  date: string;
  amount: number;
  cost: number;
  odometer: number;
  location: string;
  efficiency: number;
}

export interface MaintenanceAnalytics {
  vehicleId: string;
  licensePlate: string;
  totalMaintenanceCost: number;
  scheduledMaintenances: number;
  unscheduledMaintenances: number;
  averageCostPerMaintenance: number;
  maintenanceFrequency: number; // days between maintenance
  upcomingMaintenances: UpcomingMaintenance[];
  maintenanceCostTrend: TrendData[];
  maintenanceTypes: MaintenanceTypeBreakdown[];
  predictedNextMaintenance: string;
  maintenanceEfficiency: EfficiencyRating;
}

export interface UpcomingMaintenance {
  type: string;
  scheduledDate: string;
  estimatedCost: number;
  priority: MaintenancePriority;
  description: string;
}

export interface MaintenanceTypeBreakdown {
  type: string;
  count: number;
  totalCost: number;
  averageCost: number;
  percentage: number;
}

export interface DriverPerformance {
  driverId: number;
  name: string;
  vehiclesAssigned: string[];
  totalMilesDriven: number;
  tripsCompleted: number;
  onTimeDeliveryRate: number;
  fuelEfficiencyRating: number;
  safetyScore: number;
  customerRating: number;
  incidentCount: number;
  revenueGenerated: number;
  performanceTrend: TrendData[];
  strengths: string[];
  improvementAreas: string[];
}

export interface RouteEfficiency {
  routeId: string;
  origin: string;
  destination: string;
  averageDistance: number;
  averageDuration: number;
  averageFuelConsumption: number;
  averageCost: number;
  completionRate: number;
  onTimeRate: number;
  frequencyCount: number;
  efficiencyScore: number;
  optimizationOpportunities: string[];
  alternativeRoutes: AlternativeRoute[];
}

export interface AlternativeRoute {
  description: string;
  distanceSaving: number;
  timeSaving: number;
  fuelSaving: number;
  costSaving: number;
}

export interface FleetPerformanceMetrics {
  period: TimePeriod;
  totalRevenue: number;
  totalCosts: number;
  profitMargin: number;
  vehicleUtilizationAverage: number;
  fuelEfficiencyAverage: number;
  onTimeDeliveryRate: number;
  customerSatisfactionScore: number;
  maintenanceCompliance: number;
  safetyScore: number;
  trends: {
    revenue: TrendData[];
    costs: TrendData[];
    utilization: TrendData[];
    efficiency: TrendData[];
  };
}

export interface TrendData {
  date: string;
  value: number;
  label?: string;
}

export interface FleetAlert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  vehicleId?: string;
  driverId?: number;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  actionRequired: boolean;
  recommendedAction?: string;
}

export interface FleetKPI {
  name: string;
  value: number;
  unit: string;
  target?: number;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
  status: 'good' | 'warning' | 'critical';
  description: string;
}

export interface FleetComparison {
  metric: string;
  currentValue: number;
  previousValue: number;
  industryAverage: number;
  bestInClass: number;
  unit: string;
  trend: 'improving' | 'declining' | 'stable';
}

export interface VehicleHealthScore {
  vehicleId: string;
  overallScore: number;
  mechanical: number;
  electrical: number;
  safety: number;
  performance: number;
  predictedIssues: PredictedIssue[];
  lastInspection: string;
  nextInspection: string;
}

export interface PredictedIssue {
  component: string;
  probability: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  estimatedTimeToFailure: number; // days
  estimatedRepairCost: number;
  preventiveMeasures: string[];
}

export interface FleetBenchmark {
  category: string;
  ourFleet: number;
  industryAverage: number;
  topPerformer: number;
  unit: string;
  ranking: number;
  totalCompanies: number;
  improvementPotential: number;
}

// Enums
export enum VehicleStatus {
  ACTIVE = 'active',
  IDLE = 'idle',
  MAINTENANCE = 'maintenance',
  OUT_OF_SERVICE = 'out_of_service'
}

export enum EfficiencyRating {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  AVERAGE = 'average',
  POOR = 'poor',
  CRITICAL = 'critical'
}

export enum MaintenancePriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum TimePeriod {
  TODAY = 'today',
  WEEK = 'week',
  MONTH = 'month',
  QUARTER = 'quarter',
  YEAR = 'year',
  CUSTOM = 'custom'
}

export enum AlertType {
  MAINTENANCE_DUE = 'maintenance_due',
  FUEL_EFFICIENCY_DROP = 'fuel_efficiency_drop',
  VEHICLE_BREAKDOWN = 'vehicle_breakdown',
  DRIVER_PERFORMANCE = 'driver_performance',
  ROUTE_DELAY = 'route_delay',
  COST_OVERRUN = 'cost_overrun',
  SAFETY_INCIDENT = 'safety_incident',
  COMPLIANCE_ISSUE = 'compliance_issue'
}

export enum AlertSeverity {
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
  CRITICAL = 'critical'
}

// Filter and Query Types
export interface FleetAnalyticsFilters {
  dateRange: {
    start: string;
    end: string;
  };
  vehicleIds?: string[];
  driverIds?: number[];
  vehicleTypes?: string[];
  departments?: string[];
  routes?: string[];
  status?: VehicleStatus[];
}

export interface FleetAnalyticsQuery {
  filters: FleetAnalyticsFilters;
  metrics: string[];
  groupBy?: string[];
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  limit?: number;
}

// Dashboard Configuration
export interface DashboardWidget {
  id: string;
  type: WidgetType;
  title: string;
  size: WidgetSize;
  position: WidgetPosition;
  config: WidgetConfig;
  isVisible: boolean;
  refreshInterval?: number; // seconds
}

export interface WidgetPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WidgetConfig {
  dataSource: string;
  filters?: FleetAnalyticsFilters;
  chartType?: ChartType;
  displayOptions?: {
    showLegend?: boolean;
    showGrid?: boolean;
    showTooltips?: boolean;
    colorScheme?: string;
  };
}

export enum WidgetType {
  KPI_CARD = 'kpi_card',
  LINE_CHART = 'line_chart',
  BAR_CHART = 'bar_chart',
  PIE_CHART = 'pie_chart',
  TABLE = 'table',
  MAP = 'map',
  GAUGE = 'gauge',
  HEATMAP = 'heatmap'
}

export enum WidgetSize {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
  EXTRA_LARGE = 'extra_large'
}

export enum ChartType {
  LINE = 'line',
  BAR = 'bar',
  AREA = 'area',
  PIE = 'pie',
  DONUT = 'donut',
  SCATTER = 'scatter',
  GAUGE = 'gauge'
}