export interface OperationalAnalytics {
  onTimeDeliveryMetrics: OnTimeDeliveryMetrics;
  customerSatisfactionAnalytics: CustomerSatisfactionAnalytics;
  driverPerformanceMetrics: DriverPerformanceMetrics;
  routeEfficiencyAnalytics: RouteEfficiencyAnalytics;
  loadUtilizationMetrics: LoadUtilizationMetrics;
  serviceQualityMetrics: ServiceQualityMetrics;
  operationalKPIs: OperationalKPI[];
  performanceTrends: PerformanceTrend[];
}

export interface OnTimeDeliveryMetrics {
  overallOnTimeRate: number;
  onTimeRateChange: number;
  deliveryPerformanceByPeriod: DeliveryPerformanceData[];
  onTimeRateByRoute: RouteDeliveryPerformance[];
  onTimeRateByDriver: DriverDeliveryPerformance[];
  onTimeRateByVehicle: VehicleDeliveryPerformance[];
  delayAnalysis: DelayAnalysis;
  deliveryTimeDistribution: DeliveryTimeDistribution[];
  seasonalDeliveryTrends: SeasonalDeliveryTrend[];
  benchmarkComparison: BenchmarkComparison;
}

export interface DeliveryPerformanceData {
  date: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimeRate: number;
  averageDelay: number;
  earlyDeliveries: number;
  lateDeliveries: number;
}

export interface RouteDeliveryPerformance {
  routeId: string;
  origin: string;
  destination: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimeRate: number;
  averageDeliveryTime: number;
  averageDelay: number;
  reliabilityScore: number;
  trafficImpact: TrafficImpact;
  weatherImpact: WeatherImpact;
}

export interface DriverDeliveryPerformance {
  driverId: number;
  driverName: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimeRate: number;
  averageDeliveryTime: number;
  punctualityScore: number;
  consistencyRating: ConsistencyRating;
  improvementTrend: number;
  performanceRank: number;
}

export interface VehicleDeliveryPerformance {
  vehicleId: string;
  licensePlate: string;
  make: string;
  model: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimeRate: number;
  reliabilityScore: number;
  maintenanceImpact: MaintenanceImpact;
  performanceConsistency: number;
}

export interface DelayAnalysis {
  totalDelays: number;
  averageDelayTime: number;
  delaysByCategory: DelayCategory[];
  delaysByTimeOfDay: DelayTimeDistribution[];
  delaysByDayOfWeek: DelayDayDistribution[];
  delayTrends: DelayTrend[];
  delayReasons: DelayReason[];
  delayImpactAnalysis: DelayImpact;
}

export interface DelayCategory {
  category: DelayType;
  count: number;
  percentage: number;
  averageDelayTime: number;
  totalDelayTime: number;
  trend: number;
}

export interface DelayTimeDistribution {
  timeSlot: string;
  delayCount: number;
  averageDelay: number;
  delayRate: number;
}

export interface DelayDayDistribution {
  dayOfWeek: string;
  delayCount: number;
  averageDelay: number;
  delayRate: number;
}

export interface DelayTrend {
  date: string;
  delayCount: number;
  averageDelay: number;
  delayRate: number;
}

export interface DelayReason {
  reason: string;
  count: number;
  percentage: number;
  averageImpact: number;
  preventable: boolean;
  category: DelayType;
}

export interface DelayImpact {
  customerSatisfactionImpact: number;
  revenueImpact: number;
  costImpact: number;
  reputationImpact: ReputationImpact;
}

export interface DeliveryTimeDistribution {
  timeRange: string;
  count: number;
  percentage: number;
  category: DeliveryTimeCategory;
}

export interface SeasonalDeliveryTrend {
  month: string;
  onTimeRate: number;
  averageDeliveryTime: number;
  seasonalFactor: number;
  weatherImpact: number;
}

export interface BenchmarkComparison {
  industryAverage: number;
  competitorAverage: number;
  bestInClass: number;
  ourPerformance: number;
  performanceGap: number;
  improvementOpportunity: number;
}

export interface CustomerSatisfactionAnalytics {
  overallSatisfactionScore: number;
  satisfactionChange: number;
  satisfactionByPeriod: SatisfactionData[];
  satisfactionByCustomer: CustomerSatisfactionData[];
  satisfactionByService: ServiceSatisfactionData[];
  satisfactionByDriver: DriverSatisfactionData[];
  feedbackAnalysis: FeedbackAnalysis;
  complaintAnalysis: ComplaintAnalysis;
  npsAnalysis: NPSAnalysis;
  satisfactionDrivers: SatisfactionDriver[];
}

export interface SatisfactionData {
  date: string;
  averageScore: number;
  responseCount: number;
  npsScore: number;
  satisfactionRate: number;
}

export interface CustomerSatisfactionData {
  customerId: number;
  customerName: string;
  averageScore: number;
  responseCount: number;
  npsScore: number;
  satisfactionTrend: number;
  lastFeedbackDate: string;
  riskLevel: SatisfactionRiskLevel;
  keyIssues: string[];
}

export interface ServiceSatisfactionData {
  serviceType: string;
  averageScore: number;
  responseCount: number;
  satisfactionRate: number;
  improvementAreas: string[];
  strengthAreas: string[];
}

export interface DriverSatisfactionData {
  driverId: number;
  driverName: string;
  averageScore: number;
  responseCount: number;
  satisfactionRate: number;
  customerFeedbackSummary: string;
  improvementAreas: string[];
  strengths: string[];
}

export interface FeedbackAnalysis {
  totalFeedback: number;
  positivePercentage: number;
  neutralPercentage: number;
  negativePercentage: number;
  commonThemes: FeedbackTheme[];
  sentimentAnalysis: SentimentAnalysis;
  feedbackTrends: FeedbackTrend[];
}

export interface FeedbackTheme {
  theme: string;
  count: number;
  percentage: number;
  sentiment: SentimentType;
  impact: ImpactLevel;
}

export interface SentimentAnalysis {
  positiveScore: number;
  neutralScore: number;
  negativeScore: number;
  overallSentiment: SentimentType;
  sentimentTrend: number;
}

export interface FeedbackTrend {
  date: string;
  positiveCount: number;
  neutralCount: number;
  negativeCount: number;
  averageScore: number;
}

export interface ComplaintAnalysis {
  totalComplaints: number;
  complaintRate: number;
  complaintsByCategory: ComplaintCategory[];
  complaintsByPriority: ComplaintPriority[];
  resolutionMetrics: ComplaintResolution;
  complaintTrends: ComplaintTrend[];
  repeatComplaints: RepeatComplaint[];
}

export interface ComplaintCategory {
  category: string;
  count: number;
  percentage: number;
  averageResolutionTime: number;
  resolutionRate: number;
  severity: ComplaintSeverity;
}

export interface ComplaintPriority {
  priority: PriorityLevel;
  count: number;
  percentage: number;
  averageResolutionTime: number;
  escalationRate: number;
}

export interface ComplaintResolution {
  averageResolutionTime: number;
  resolutionRate: number;
  firstCallResolutionRate: number;
  escalationRate: number;
  customerSatisfactionAfterResolution: number;
}

export interface ComplaintTrend {
  date: string;
  complaintCount: number;
  resolutionTime: number;
  resolutionRate: number;
}

export interface RepeatComplaint {
  customerId: number;
  customerName: string;
  complaintCount: number;
  categories: string[];
  totalImpact: number;
  riskLevel: ComplaintRiskLevel;
}

export interface NPSAnalysis {
  npsScore: number;
  npsChange: number;
  promoterPercentage: number;
  passivePercentage: number;
  detractorPercentage: number;
  npsBySegment: NPSSegment[];
  npsDrivers: NPSDriver[];
  npsTrends: NPSTrend[];
}

export interface NPSSegment {
  segment: string;
  npsScore: number;
  promoterCount: number;
  passiveCount: number;
  detractorCount: number;
  responseCount: number;
}

export interface NPSDriver {
  driver: string;
  impact: number;
  correlation: number;
  improvementPotential: number;
}

export interface NPSTrend {
  date: string;
  npsScore: number;
  promoterPercentage: number;
  detractorPercentage: number;
  responseCount: number;
}

export interface SatisfactionDriver {
  factor: string;
  importance: number;
  performance: number;
  gap: number;
  improvementPriority: PriorityLevel;
  actionItems: string[];
}

export interface DriverPerformanceMetrics {
  overallPerformanceScore: number;
  performanceDistribution: PerformanceDistribution[];
  topPerformers: TopPerformer[];
  performanceByMetric: PerformanceMetric[];
  driverRankings: DriverRanking[];
  performanceImprovementOpportunities: PerformanceImprovement[];
  trainingEffectiveness: TrainingEffectiveness;
  performanceTrends: DriverPerformanceTrend[];
}

export interface PerformanceDistribution {
  performanceRange: string;
  driverCount: number;
  percentage: number;
  averageScore: number;
}

export interface TopPerformer {
  driverId: number;
  driverName: string;
  overallScore: number;
  rank: number;
  strengths: string[];
  achievements: Achievement[];
  performanceConsistency: number;
}

export interface Achievement {
  type: AchievementType;
  description: string;
  dateAchieved: string;
  impact: string;
}

export interface PerformanceMetric {
  metricName: string;
  averageScore: number;
  benchmarkScore: number;
  performanceGap: number;
  improvementTrend: number;
  topPerformers: string[];
}

export interface DriverRanking {
  driverId: number;
  driverName: string;
  overallRank: number;
  safetyRank: number;
  efficiencyRank: number;
  customerServiceRank: number;
  reliabilityRank: number;
  overallScore: number;
  rankChange: number;
}

export interface PerformanceImprovement {
  driverId: number;
  driverName: string;
  currentScore: number;
  targetScore: number;
  improvementAreas: ImprovementArea[];
  recommendedActions: string[];
  estimatedTimeframe: string;
  potentialImpact: number;
}

export interface ImprovementArea {
  area: string;
  currentScore: number;
  targetScore: number;
  priority: PriorityLevel;
  trainingRequired: boolean;
}

export interface TrainingEffectiveness {
  trainingPrograms: TrainingProgram[];
  overallEffectiveness: number;
  completionRate: number;
  performanceImprovement: number;
  roi: number;
}

export interface TrainingProgram {
  programName: string;
  participantCount: number;
  completionRate: number;
  averageScoreImprovement: number;
  effectiveness: number;
  cost: number;
  roi: number;
}

export interface DriverPerformanceTrend {
  date: string;
  averagePerformanceScore: number;
  topPerformerScore: number;
  improvementRate: number;
  trainingParticipation: number;
}

export interface RouteEfficiencyAnalytics {
  overallEfficiencyScore: number;
  efficiencyByRoute: RouteEfficiency[];
  fuelEfficiencyMetrics: FuelEfficiencyMetrics;
  timeEfficiencyMetrics: TimeEfficiencyMetrics;
  routeOptimizationOpportunities: RouteOptimization[];
  trafficImpactAnalysis: TrafficImpactAnalysis;
  routePerformanceComparison: RoutePerformanceComparison[];
  efficiencyTrends: EfficiencyTrend[];
}

export interface RouteEfficiency {
  routeId: string;
  origin: string;
  destination: string;
  distance: number;
  averageTime: number;
  fuelEfficiency: number;
  timeEfficiency: number;
  overallEfficiency: number;
  utilizationRate: number;
  optimizationPotential: number;
  constraints: RouteConstraint[];
}

export interface FuelEfficiencyMetrics {
  averageMPG: number;
  fuelEfficiencyTrend: number;
  fuelEfficiencyByRoute: RouteFuelEfficiency[];
  fuelEfficiencyByVehicle: VehicleFuelEfficiency[];
  fuelSavingOpportunities: FuelSavingOpportunity[];
  fuelCostAnalysis: FuelCostAnalysis;
}

export interface RouteFuelEfficiency {
  routeId: string;
  route: string;
  averageMPG: number;
  fuelCostPerMile: number;
  efficiencyRating: EfficiencyRating;
  improvementPotential: number;
}

export interface VehicleFuelEfficiency {
  vehicleId: string;
  licensePlate: string;
  make: string;
  model: string;
  averageMPG: number;
  fuelCostPerMile: number;
  efficiencyRank: number;
  maintenanceImpact: number;
}

export interface FuelSavingOpportunity {
  opportunity: string;
  potentialSavings: number;
  implementationCost: number;
  paybackPeriod: number;
  difficulty: DifficultyLevel;
  impact: ImpactLevel;
}

export interface FuelCostAnalysis {
  totalFuelCost: number;
  costPerMile: number;
  costTrend: number;
  costByRoute: RouteFuelCost[];
  costOptimizationPotential: number;
}

export interface RouteFuelCost {
  routeId: string;
  route: string;
  totalCost: number;
  costPerMile: number;
  costPerTrip: number;
  optimizationPotential: number;
}

export interface TimeEfficiencyMetrics {
  averageDeliveryTime: number;
  timeEfficiencyTrend: number;
  timeEfficiencyByRoute: RouteTimeEfficiency[];
  drivingTimeAnalysis: DrivingTimeAnalysis;
  idleTimeAnalysis: IdleTimeAnalysis;
  timeOptimizationOpportunities: TimeOptimization[];
}

export interface RouteTimeEfficiency {
  routeId: string;
  route: string;
  plannedTime: number;
  actualTime: number;
  timeVariance: number;
  efficiencyScore: number;
  bottlenecks: string[];
}

export interface DrivingTimeAnalysis {
  totalDrivingTime: number;
  averageDrivingSpeed: number;
  drivingTimeDistribution: DrivingTimeDistribution[];
  speedAnalysis: SpeedAnalysis;
}

export interface DrivingTimeDistribution {
  timeRange: string;
  percentage: number;
  efficiency: number;
}

export interface SpeedAnalysis {
  averageSpeed: number;
  optimalSpeedRange: SpeedRange;
  speedVariance: number;
  speedEfficiencyScore: number;
}

export interface SpeedRange {
  min: number;
  max: number;
  optimal: number;
}

export interface IdleTimeAnalysis {
  totalIdleTime: number;
  idleTimePercentage: number;
  idleTimeByReason: IdleTimeReason[];
  idleTimeReduction: IdleTimeReduction[];
}

export interface IdleTimeReason {
  reason: string;
  time: number;
  percentage: number;
  avoidable: boolean;
  cost: number;
}

export interface IdleTimeReduction {
  opportunity: string;
  currentIdleTime: number;
  potentialReduction: number;
  savings: number;
  implementation: string;
}

export interface TimeOptimization {
  area: string;
  currentTime: number;
  optimizedTime: number;
  timeSavings: number;
  costSavings: number;
  feasibility: FeasibilityLevel;
}

export interface RouteOptimization {
  routeId: string;
  currentRoute: string;
  optimizedRoute: string;
  distanceSavings: number;
  timeSavings: number;
  fuelSavings: number;
  costSavings: number;
  implementationComplexity: ComplexityLevel;
}

export interface TrafficImpactAnalysis {
  overallTrafficImpact: number;
  trafficImpactByRoute: RouteTrafficImpact[];
  trafficImpactByTime: TimeTrafficImpact[];
  trafficOptimizationStrategies: TrafficOptimizationStrategy[];
}

export interface RouteTrafficImpact {
  routeId: string;
  route: string;
  trafficImpact: number;
  delayTime: number;
  trafficScore: number;
  alternativeRoutes: AlternativeRoute[];
}

export interface AlternativeRoute {
  routeDescription: string;
  distanceDifference: number;
  timeDifference: number;
  trafficScore: number;
  recommendation: boolean;
}

export interface TimeTrafficImpact {
  timeSlot: string;
  trafficLevel: TrafficLevel;
  averageDelay: number;
  impactScore: number;
}

export interface TrafficOptimizationStrategy {
  strategy: string;
  potentialImprovement: number;
  implementationCost: number;
  feasibility: FeasibilityLevel;
  timeline: string;
}

export interface RoutePerformanceComparison {
  routeId: string;
  route: string;
  currentPerformance: RoutePerformanceMetrics;
  benchmarkPerformance: RoutePerformanceMetrics;
  performanceGap: RoutePerformanceGap;
  improvementRecommendations: string[];
}

export interface RoutePerformanceMetrics {
  efficiency: number;
  reliability: number;
  cost: number;
  customerSatisfaction: number;
  overallScore: number;
}

export interface RoutePerformanceGap {
  efficiencyGap: number;
  reliabilityGap: number;
  costGap: number;
  satisfactionGap: number;
  priorityArea: string;
}

export interface EfficiencyTrend {
  date: string;
  overallEfficiency: number;
  fuelEfficiency: number;
  timeEfficiency: number;
  costEfficiency: number;
}

export interface LoadUtilizationMetrics {
  overallUtilizationRate: number;
  utilizationTrend: number;
  utilizationByVehicle: VehicleUtilization[];
  utilizationByRoute: RouteUtilization[];
  capacityAnalysis: CapacityAnalysis;
  loadOptimizationOpportunities: LoadOptimization[];
  utilizationBenchmarks: UtilizationBenchmark[];
}

export interface VehicleUtilization {
  vehicleId: string;
  licensePlate: string;
  capacity: number;
  averageLoad: number;
  utilizationRate: number;
  emptyMiles: number;
  loadFactor: number;
  revenuePerMile: number;
}

export interface RouteUtilization {
  routeId: string;
  route: string;
  averageUtilization: number;
  loadVariability: number;
  seasonalPatterns: SeasonalPattern[];
  optimizationPotential: number;
}

export interface SeasonalPattern {
  period: string;
  utilizationRate: number;
  demandLevel: DemandLevel;
  adjustmentFactor: number;
}

export interface CapacityAnalysis {
  totalCapacity: number;
  utilizedCapacity: number;
  unutilizedCapacity: number;
  capacityConstraints: CapacityConstraint[];
  capacityExpansionOpportunities: CapacityExpansion[];
}

export interface CapacityConstraint {
  constraint: string;
  impact: number;
  frequency: number;
  mitigation: string[];
}

export interface CapacityExpansion {
  opportunity: string;
  additionalCapacity: number;
  investment: number;
  roi: number;
  timeline: string;
}

export interface LoadOptimization {
  opportunity: string;
  currentUtilization: number;
  optimizedUtilization: number;
  revenueImpact: number;
  implementationSteps: string[];
}

export interface UtilizationBenchmark {
  benchmark: string;
  value: number;
  comparison: number;
  performanceLevel: PerformanceLevel;
}

export interface ServiceQualityMetrics {
  overallQualityScore: number;
  qualityTrend: number;
  qualityByService: ServiceQuality[];
  qualityByCustomer: CustomerServiceQuality[];
  serviceStandards: ServiceStandard[];
  qualityIssues: QualityIssue[];
  improvementInitiatives: QualityImprovement[];
}

export interface ServiceQuality {
  serviceType: string;
  qualityScore: number;
  performanceMetrics: ServicePerformanceMetric[];
  customerFeedback: number;
  complianceRate: number;
  improvementAreas: string[];
}

export interface ServicePerformanceMetric {
  metric: string;
  value: number;
  target: number;
  variance: number;
  trend: number;
}

export interface CustomerServiceQuality {
  customerId: number;
  customerName: string;
  qualityScore: number;
  serviceLevel: ServiceLevel;
  issueCount: number;
  resolutionTime: number;
  satisfactionScore: number;
}

export interface ServiceStandard {
  standard: string;
  target: number;
  actual: number;
  compliance: number;
  importance: number;
  status: ComplianceStatus;
}

export interface QualityIssue {
  issue: string;
  frequency: number;
  severity: IssueSeverity;
  impact: number;
  rootCause: string;
  correctionActions: string[];
}

export interface QualityImprovement {
  initiative: string;
  currentScore: number;
  targetScore: number;
  timeline: string;
  resources: string[];
  expectedImpact: number;
}

export interface OperationalKPI {
  name: string;
  value: number;
  unit: string;
  target?: number;
  benchmark?: number;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
  status: 'good' | 'warning' | 'critical';
  description: string;
  category: OperationalKPICategory;
  lastUpdated: string;
}

export interface PerformanceTrend {
  date: string;
  onTimeDeliveryRate: number;
  customerSatisfactionScore: number;
  driverPerformanceScore: number;
  routeEfficiencyScore: number;
  loadUtilizationRate: number;
  serviceQualityScore: number;
}

// Supporting Types and Enums
export interface TrafficImpact {
  level: TrafficLevel;
  delayMinutes: number;
  impactScore: number;
  peakHours: string[];
}

export interface WeatherImpact {
  severity: WeatherSeverity;
  delayMinutes: number;
  impactScore: number;
  seasonalFactor: number;
}

export interface MaintenanceImpact {
  downtimeHours: number;
  impactScore: number;
  preventiveRatio: number;
  costImpact: number;
}

export interface ReputationImpact {
  score: number;
  trend: number;
  riskLevel: RiskLevel;
  mitigationActions: string[];
}

// Enums
export enum DelayType {
  TRAFFIC = 'traffic',
  WEATHER = 'weather',
  MECHANICAL = 'mechanical',
  DRIVER = 'driver',
  CUSTOMER = 'customer',
  LOADING = 'loading',
  DOCUMENTATION = 'documentation',
  OTHER = 'other'
}

export enum DeliveryTimeCategory {
  EARLY = 'early',
  ON_TIME = 'on_time',
  SLIGHTLY_LATE = 'slightly_late',
  LATE = 'late',
  VERY_LATE = 'very_late'
}

export enum ConsistencyRating {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  AVERAGE = 'average',
  POOR = 'poor',
  INCONSISTENT = 'inconsistent'
}

export enum SatisfactionRiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum SentimentType {
  POSITIVE = 'positive',
  NEUTRAL = 'neutral',
  NEGATIVE = 'negative'
}

export enum ImpactLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum ComplaintSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum PriorityLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum ComplaintRiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum AchievementType {
  SAFETY = 'safety',
  EFFICIENCY = 'efficiency',
  CUSTOMER_SERVICE = 'customer_service',
  RELIABILITY = 'reliability',
  INNOVATION = 'innovation'
}

export enum EfficiencyRating {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  AVERAGE = 'average',
  POOR = 'poor',
  CRITICAL = 'critical'
}

export enum DifficultyLevel {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
  VERY_HARD = 'very_hard'
}

export enum FeasibilityLevel {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
  NOT_FEASIBLE = 'not_feasible'
}

export enum ComplexityLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  VERY_HIGH = 'very_high'
}

export enum TrafficLevel {
  LIGHT = 'light',
  MODERATE = 'moderate',
  HEAVY = 'heavy',
  SEVERE = 'severe'
}

export enum WeatherSeverity {
  CLEAR = 'clear',
  LIGHT = 'light',
  MODERATE = 'moderate',
  SEVERE = 'severe',
  EXTREME = 'extreme'
}

export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum DemandLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  PEAK = 'peak'
}

export enum PerformanceLevel {
  EXCELLENT = 'excellent',
  ABOVE_AVERAGE = 'above_average',
  AVERAGE = 'average',
  BELOW_AVERAGE = 'below_average',
  POOR = 'poor'
}

export enum ServiceLevel {
  PREMIUM = 'premium',
  STANDARD = 'standard',
  BASIC = 'basic',
  ECONOMY = 'economy'
}

export enum ComplianceStatus {
  COMPLIANT = 'compliant',
  NON_COMPLIANT = 'non_compliant',
  PARTIALLY_COMPLIANT = 'partially_compliant',
  UNDER_REVIEW = 'under_review'
}

export enum IssueSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum OperationalKPICategory {
  DELIVERY = 'delivery',
  CUSTOMER_SATISFACTION = 'customer_satisfaction',
  DRIVER_PERFORMANCE = 'driver_performance',
  ROUTE_EFFICIENCY = 'route_efficiency',
  LOAD_UTILIZATION = 'load_utilization',
  SERVICE_QUALITY = 'service_quality'
}

// Filter and Query Types
export interface OperationalAnalyticsFilters {
  dateRange: {
    start: string;
    end: string;
  };
  driverIds?: number[];
  vehicleIds?: string[];
  routeIds?: string[];
  customerIds?: number[];
  serviceTypes?: string[];
}

export interface OperationalReportConfig {
  reportType: OperationalReportType;
  filters: OperationalAnalyticsFilters;
  metrics: string[];
  groupBy?: string[];
  format: 'pdf' | 'excel' | 'csv';
  includeCharts: boolean;
  includeRecommendations: boolean;
}

export enum OperationalReportType {
  ON_TIME_DELIVERY = 'on_time_delivery',
  CUSTOMER_SATISFACTION = 'customer_satisfaction',
  DRIVER_PERFORMANCE = 'driver_performance',
  ROUTE_EFFICIENCY = 'route_efficiency',
  LOAD_UTILIZATION = 'load_utilization',
  SERVICE_QUALITY = 'service_quality',
  OPERATIONAL_OVERVIEW = 'operational_overview'
}