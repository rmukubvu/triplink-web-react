import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Clock,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  MapPin,
  Truck,
  User,
  CloudRain,
  Construction,
  Users,
  Package,
  FileText,
  Target,
  Zap,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  ArrowUp,
  ArrowDown,
  Settings,
  Lightbulb,
  CheckCircle,
  XCircle,
  Calendar,
  Timer,
  Route,
  Gauge
} from 'lucide-react';

interface DelayMetrics {
  totalDelays: number;
  averageDelayDuration: number; // minutes
  delayFrequency: number; // delays per 100 trips
  totalDelayTime: number; // total minutes lost
  costOfDelays: number; // estimated cost impact
  customerImpact: number; // affected customer percentage
  onTimePerformance: number; // percentage
  delayTrend: 'improving' | 'worsening' | 'stable';
  recurrentDelays: number; // delays that repeat on same routes/times
  preventableDelays: number; // delays that could be avoided
  mitigatedDelays: number; // delays successfully reduced
  improvementOpportunity: number; // percentage reduction possible
}

interface DelayIncident {
  incidentId: string;
  tripId: string;
  vehicleId: string;
  driverId: string;
  routeId: string;
  origin: string;
  destination: string;
  scheduledDeparture: string;
  actualDeparture: string;
  scheduledArrival: string;
  actualArrival: string;
  delayDuration: number; // minutes
  delayCause: DelayCategory;
  rootCauseAnalysis: RootCause[];
  delayType: 'departure' | 'transit' | 'arrival' | 'loading' | 'unloading';
  severity: 'minor' | 'moderate' | 'major' | 'critical';
  customerNotified: boolean;
  resolutionTime: number; // minutes to resolve
  preventable: boolean;
  recurrent: boolean;
  costImpact: number;
  customerImpact: 'none' | 'low' | 'medium' | 'high' | 'critical';
  mitigationActions: string[];
  status: 'active' | 'resolved' | 'escalated' | 'investigating';
  reportedAt: string;
  resolvedAt?: string;
}

interface DelayCategory {
  category: 'traffic' | 'weather' | 'vehicle' | 'driver' | 'customer' | 'loading' | 'route' | 'external' | 'system';
  subcategory: string;
  frequency: number;
  averageImpact: number; // minutes
  trendDirection: 'increasing' | 'decreasing' | 'stable';
  seasonality: 'high' | 'medium' | 'low';
  predictability: 'predictable' | 'unpredictable' | 'partially_predictable';
  preventability: 'preventable' | 'unpreventable' | 'partially_preventable';
  controlLevel: 'internal' | 'external' | 'shared';
}

interface RootCause {
  causeId: string;
  primaryCause: string;
  contributingFactors: string[];
  analysisMethod: 'five_why' | 'fishbone' | 'fault_tree' | 'investigation';
  confidence: number; // percentage
  evidenceLevel: 'strong' | 'moderate' | 'weak';
  actionRequired: boolean;
  preventionStrategy: string;
  implementationCost: number;
  expectedImpact: number; // percentage reduction in similar delays
  timeline: string;
  responsible: string;
  dependencies: string[];
}

interface DelayPattern {
  patternId: string;
  patternName: string;
  description: string;
  frequency: number; // occurrences
  timePattern: 'hourly' | 'daily' | 'weekly' | 'monthly' | 'seasonal';
  locationPattern: string[];
  vehiclePattern: string[];
  driverPattern: string[];
  averageDelayDuration: number;
  totalImpact: number; // total minutes lost
  predictability: number; // percentage
  seasonalVariation: number;
  weatherCorrelation: number;
  trafficCorrelation: number;
  preventionOpportunity: number; // percentage
  mitigationStrategies: string[];
  successRate: number; // mitigation success rate
}

interface DelayPrediction {
  predictionId: string;
  tripId: string;
  routeId: string;
  scheduledTime: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  probabilityOfDelay: number; // percentage
  predictedDelayDuration: number; // minutes
  primaryRiskFactors: string[];
  weatherRisk: number;
  trafficRisk: number;
  routeRisk: number;
  vehicleRisk: number;
  driverRisk: number;
  confidence: number; // prediction confidence
  recommendedActions: string[];
  mitigationOptions: MitigationOption[];
  alertSent: boolean;
  actualOutcome?: 'on_time' | 'delayed' | 'cancelled';
  actualDelay?: number;
  predictionAccuracy?: number;
}

interface MitigationOption {
  optionId: string;
  strategy: string;
  description: string;
  implementationTime: number; // minutes
  effectiveness: number; // percentage
  cost: number;
  resourcesRequired: string[];
  feasibility: 'high' | 'medium' | 'low';
  sideEffects: string[];
  successRate: number;
}

interface DelayAlert {
  alertId: string;
  type: 'pattern_detected' | 'critical_delay' | 'recurring_issue' | 'prediction_high_risk' | 'mitigation_failed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedTrips: string[];
  affectedRoutes: string[];
  affectedVehicles: string[];
  affectedDrivers: string[];
  potentialImpact: string;
  recommendedActions: string[];
  urgency: 'immediate' | 'today' | 'this_week' | 'this_month';
  escalationLevel: number;
  assignedTo: string;
  createdAt: string;
  status: 'active' | 'acknowledged' | 'investigating' | 'resolved';
  autoResolution: boolean;
}

interface ImprovementInitiative {
  initiativeId: string;
  title: string;
  description: string;
  targetedDelayTypes: string[];
  currentDelayRate: number;
  targetDelayRate: number;
  expectedReduction: number; // percentage
  implementationPlan: string[];
  timeline: string;
  budget: number;
  roi: number; // return on investment
  success: number; // current success rate
  kpis: string[];
  status: 'planning' | 'implementing' | 'monitoring' | 'completed' | 'paused';
  progress: number; // percentage complete
  challenges: string[];
  lessons: string[];
  nextMilestone: string;
}

const DelayAnalysisRootCause: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('delayDuration');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');

  const [metrics, setMetrics] = useState<DelayMetrics | null>(null);
  const [delayIncidents, setDelayIncidents] = useState<DelayIncident[]>([]);
  const [delayCategories, setDelayCategories] = useState<DelayCategory[]>([]);
  const [delayPatterns, setDelayPatterns] = useState<DelayPattern[]>([]);
  const [predictions, setPredictions] = useState<DelayPrediction[]>([]);
  const [alerts, setAlerts] = useState<DelayAlert[]>([]);
  const [initiatives, setInitiatives] = useState<ImprovementInitiative[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDelayAnalysisData();
  }, [selectedPeriod]);

  const loadDelayAnalysisData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMetrics({
        totalDelays: 342,
        averageDelayDuration: 47,
        delayFrequency: 14.8,
        totalDelayTime: 16074, // minutes
        costOfDelays: 85000,
        customerImpact: 23.5,
        onTimePerformance: 87.3,
        delayTrend: 'improving',
        recurrentDelays: 89,
        preventableDelays: 156,
        mitigatedDelays: 67,
        improvementOpportunity: 32.4
      });

      setDelayIncidents([
        {
          incidentId: 'DI001',
          tripId: 'TR001',
          vehicleId: 'VH003',
          driverId: 'DR002',
          routeId: 'RT002',
          origin: 'San Francisco, CA',
          destination: 'Sacramento, CA',
          scheduledDeparture: '2024-08-03T08:00:00Z',
          actualDeparture: '2024-08-03T08:35:00Z',
          scheduledArrival: '2024-08-03T10:30:00Z',
          actualArrival: '2024-08-03T11:45:00Z',
          delayDuration: 110,
          delayCause: {
            category: 'traffic',
            subcategory: 'Highway Construction',
            frequency: 23,
            averageImpact: 65,
            trendDirection: 'increasing',
            seasonality: 'high',
            predictability: 'predictable',
            preventability: 'partially_preventable',
            controlLevel: 'external'
          },
          rootCauseAnalysis: [
            {
              causeId: 'RC001',
              primaryCause: 'Unplanned highway construction on I-80',
              contributingFactors: ['Poor route planning', 'Lack of real-time traffic updates', 'No alternative route identified'],
              analysisMethod: 'five_why',
              confidence: 87,
              evidenceLevel: 'strong',
              actionRequired: true,
              preventionStrategy: 'Implement real-time traffic monitoring and alternative route planning',
              implementationCost: 15000,
              expectedImpact: 45,
              timeline: '2-3 weeks',
              responsible: 'Operations Manager',
              dependencies: ['Traffic monitoring system', 'Route optimization software']
            }
          ],
          delayType: 'transit',
          severity: 'major',
          customerNotified: true,
          resolutionTime: 15,
          preventable: true,
          recurrent: true,
          costImpact: 2800,
          customerImpact: 'high',
          mitigationActions: ['Route adjustment', 'Customer notification', 'ETA updates'],
          status: 'resolved',
          reportedAt: '2024-08-03T09:30:00Z',
          resolvedAt: '2024-08-03T11:45:00Z'
        },
        {
          incidentId: 'DI002',
          tripId: 'TR002',
          vehicleId: 'VH007',
          driverId: 'DR005',
          routeId: 'RT001',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          scheduledDeparture: '2024-08-03T06:00:00Z',
          actualDeparture: '2024-08-03T06:00:00Z',
          scheduledArrival: '2024-08-03T11:30:00Z',
          actualArrival: '2024-08-03T12:15:00Z',
          delayDuration: 45,
          delayCause: {
            category: 'vehicle',
            subcategory: 'Mechanical Failure',
            frequency: 8,
            averageImpact: 95,
            trendDirection: 'decreasing',
            seasonality: 'medium',
            predictability: 'unpredictable',
            preventability: 'preventable',
            controlLevel: 'internal'
          },
          rootCauseAnalysis: [
            {
              causeId: 'RC002',
              primaryCause: 'Brake system malfunction',
              contributingFactors: ['Deferred maintenance', 'High vehicle mileage', 'Inadequate inspection'],
              analysisMethod: 'investigation',
              confidence: 95,
              evidenceLevel: 'strong',
              actionRequired: true,
              preventionStrategy: 'Enhanced preventive maintenance schedule',
              implementationCost: 25000,
              expectedImpact: 78,
              timeline: '1 month',
              responsible: 'Fleet Manager',
              dependencies: ['Maintenance schedule update', 'Inspector training']
            }
          ],
          delayType: 'transit',
          severity: 'moderate',
          customerNotified: true,
          resolutionTime: 45,
          preventable: true,
          recurrent: false,
          costImpact: 1200,
          customerImpact: 'medium',
          mitigationActions: ['Emergency repair', 'Customer communication', 'Backup vehicle dispatch'],
          status: 'resolved',
          reportedAt: '2024-08-03T09:45:00Z',
          resolvedAt: '2024-08-03T12:15:00Z'
        }
      ]);

      setDelayCategories([
        {
          category: 'traffic',
          subcategory: 'Rush Hour Congestion',
          frequency: 89,
          averageImpact: 32,
          trendDirection: 'stable',
          seasonality: 'medium',
          predictability: 'predictable',
          preventability: 'partially_preventable',
          controlLevel: 'external'
        },
        {
          category: 'weather',
          subcategory: 'Heavy Rain',
          frequency: 23,
          averageImpact: 78,
          trendDirection: 'increasing',
          seasonality: 'high',
          predictability: 'partially_predictable',
          preventability: 'unpreventable',
          controlLevel: 'external'
        },
        {
          category: 'vehicle',
          subcategory: 'Mechanical Issues',
          frequency: 15,
          averageImpact: 125,
          trendDirection: 'decreasing',
          seasonality: 'low',
          predictability: 'unpredictable',
          preventability: 'preventable',
          controlLevel: 'internal'
        },
        {
          category: 'driver',
          subcategory: 'Late Start',
          frequency: 45,
          averageImpact: 28,
          trendDirection: 'decreasing',
          seasonality: 'low',
          predictability: 'partially_predictable',
          preventability: 'preventable',
          controlLevel: 'internal'
        },
        {
          category: 'loading',
          subcategory: 'Loading Dock Delays',
          frequency: 67,
          averageImpact: 42,
          trendDirection: 'stable',
          seasonality: 'medium',
          predictability: 'predictable',
          preventability: 'partially_preventable',
          controlLevel: 'shared'
        }
      ]);

      setDelayPatterns([
        {
          patternId: 'DP001',
          patternName: 'Monday Morning Rush',
          description: 'Consistent delays on Monday mornings between 7-9 AM on urban routes',
          frequency: 34,
          timePattern: 'weekly',
          locationPattern: ['SF Bay Area', 'LA Metro', 'Seattle Downtown'],
          vehiclePattern: ['Box Truck', 'Delivery Van'],
          driverPattern: ['New drivers', 'Part-time drivers'],
          averageDelayDuration: 45,
          totalImpact: 1530,
          predictability: 87.5,
          seasonalVariation: 12.3,
          weatherCorrelation: 15.8,
          trafficCorrelation: 92.1,
          preventionOpportunity: 68.2,
          mitigationStrategies: ['Earlier departure times', 'Alternative routes', 'Driver training'],
          successRate: 73.4
        },
        {
          patternId: 'DP002',
          patternName: 'Highway Construction Impact',
          description: 'Recurring delays due to ongoing highway construction projects',
          frequency: 78,
          timePattern: 'daily',
          locationPattern: ['I-80 Corridor', 'US-101 South', 'I-405 North'],
          vehiclePattern: ['All vehicle types'],
          driverPattern: ['All drivers'],
          averageDelayDuration: 52,
          totalImpact: 4056,
          predictability: 95.2,
          seasonalVariation: 8.7,
          weatherCorrelation: 5.2,
          trafficCorrelation: 78.9,
          preventionOpportunity: 85.3,
          mitigationStrategies: ['Real-time route optimization', 'Construction schedule monitoring', 'Customer communication'],
          successRate: 82.1
        }
      ]);

      setPredictions([
        {
          predictionId: 'PR001',
          tripId: 'TR008',
          routeId: 'RT002',
          scheduledTime: '2024-08-04T08:00:00Z',
          riskLevel: 'high',
          probabilityOfDelay: 78.5,
          predictedDelayDuration: 35,
          primaryRiskFactors: ['Traffic congestion', 'Weather conditions', 'Route construction'],
          weatherRisk: 25.8,
          trafficRisk: 67.3,
          routeRisk: 45.2,
          vehicleRisk: 12.1,
          driverRisk: 18.7,
          confidence: 82.4,
          recommendedActions: ['Depart 30 minutes early', 'Use alternative route via I-5', 'Monitor weather updates'],
          mitigationOptions: [
            {
              optionId: 'MO001',
              strategy: 'Early Departure',
              description: 'Depart 30 minutes ahead of schedule to account for predicted delays',
              implementationTime: 0,
              effectiveness: 75,
              cost: 150,
              resourcesRequired: ['Driver coordination', 'Customer notification'],
              feasibility: 'high',
              sideEffects: ['Earlier driver start time', 'Potential early arrival'],
              successRate: 87.2
            }
          ],
          alertSent: true
        }
      ]);

      setAlerts([
        {
          alertId: 'AL001',
          type: 'pattern_detected',
          severity: 'medium',
          title: 'Recurring Delay Pattern Identified',
          description: 'Monday morning delays increasing by 15% over past month',
          affectedTrips: ['TR001', 'TR003', 'TR005'],
          affectedRoutes: ['RT002', 'RT004'],
          affectedVehicles: [],
          affectedDrivers: [],
          potentialImpact: 'Customer satisfaction decline, increased operational costs',
          recommendedActions: ['Adjust Monday morning schedules', 'Implement alternative routing', 'Driver briefing'],
          urgency: 'this_week',
          escalationLevel: 2,
          assignedTo: 'Operations Manager',
          createdAt: '2024-08-03T10:30:00Z',
          status: 'acknowledged',
          autoResolution: false
        },
        {
          alertId: 'AL002',
          type: 'critical_delay',
          severity: 'critical',
          title: 'Multiple Critical Delays on RT001',
          description: 'Three critical delays exceeding 2 hours on LA-Phoenix route today',
          affectedTrips: ['TR007', 'TR009', 'TR011'],
          affectedRoutes: ['RT001'],
          affectedVehicles: ['VH002', 'VH005', 'VH008'],
          affectedDrivers: ['DR003', 'DR007'],
          potentialImpact: 'SLA breaches, potential customer contract violations',
          recommendedActions: ['Immediate investigation', 'Customer communication', 'Alternative routing assessment'],
          urgency: 'immediate',
          escalationLevel: 4,
          assignedTo: 'Fleet Director',
          createdAt: '2024-08-03T14:15:00Z',
          status: 'investigating',
          autoResolution: false
        }
      ]);

      setInitiatives([
        {
          initiativeId: 'IN001',
          title: 'Predictive Delay Prevention System',
          description: 'Implement AI-powered system to predict and prevent delays before they occur',
          targetedDelayTypes: ['traffic', 'weather', 'route'],
          currentDelayRate: 14.8,
          targetDelayRate: 8.5,
          expectedReduction: 42.6,
          implementationPlan: [
            'Deploy traffic monitoring sensors',
            'Integrate weather prediction APIs',
            'Train ML models on historical data',
            'Implement real-time alerting system',
            'Train operations team on new system'
          ],
          timeline: '6 months',
          budget: 125000,
          roi: 3.2,
          success: 23.5,
          kpis: ['Delay reduction %', 'Prediction accuracy', 'Cost savings', 'Customer satisfaction'],
          status: 'implementing',
          progress: 35,
          challenges: ['Data quality issues', 'System integration complexity', 'Staff training requirements'],
          lessons: ['Importance of clean historical data', 'Need for gradual rollout approach'],
          nextMilestone: 'Complete ML model training and validation'
        },
        {
          initiativeId: 'IN002',
          title: 'Enhanced Vehicle Maintenance Program',
          description: 'Preventive maintenance program to reduce vehicle-related delays',
          targetedDelayTypes: ['vehicle'],
          currentDelayRate: 3.2,
          targetDelayRate: 1.1,
          expectedReduction: 65.6,
          implementationPlan: [
            'Implement predictive maintenance sensors',
            'Update maintenance schedules',
            'Train maintenance staff',
            'Deploy mobile maintenance units',
            'Establish parts inventory management'
          ],
          timeline: '4 months',
          budget: 85000,
          roi: 4.1,
          success: 67.8,
          kpis: ['Vehicle uptime', 'Maintenance costs', 'Delay incidents', 'Customer complaints'],
          status: 'monitoring',
          progress: 78,
          challenges: ['Parts procurement delays', 'Technician availability'],
          lessons: ['Importance of supplier relationships', 'Value of preventive vs reactive approach'],
          nextMilestone: 'Deploy mobile maintenance units'
        }
      ]);

    } catch (error) {
      console.error('Error loading delay analysis data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (minutes: number): string => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const formatPercentage = (value: number): string => {
    return `${value.toFixed(1)}%`;
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getSeverityColor = (severity: string): string => {
    switch (severity) {
      case 'minor': return 'text-info';
      case 'moderate': return 'text-warning';
      case 'major': return 'text-danger';
      case 'critical': return 'text-dark';
      default: return 'text-muted';
    }
  };

  const getSeverityBadgeClass = (severity: string): string => {
    switch (severity) {
      case 'minor': return 'badge bg-info';
      case 'moderate': return 'badge bg-warning';
      case 'major': return 'badge bg-danger';
      case 'critical': return 'badge bg-dark';
      default: return 'badge bg-secondary';
    }
  };

  const getStatusBadgeClass = (status: string): string => {
    switch (status) {
      case 'active': return 'badge bg-danger';
      case 'resolved': return 'badge bg-success';
      case 'escalated': return 'badge bg-warning';
      case 'investigating': return 'badge bg-info';
      default: return 'badge bg-secondary';
    }
  };

  const getRiskBadgeClass = (risk: string): string => {
    switch (risk) {
      case 'low': return 'badge bg-success';
      case 'medium': return 'badge bg-warning';
      case 'high': return 'badge bg-danger';
      case 'critical': return 'badge bg-dark';
      default: return 'badge bg-secondary';
    }
  };

  const getTrendColor = (trend: string): string => {
    switch (trend) {
      case 'improving': return 'text-success';
      case 'worsening': return 'text-danger';
      case 'stable': return 'text-info';
      default: return 'text-muted';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'traffic': return <MapPin size={16} />;
      case 'weather': return <CloudRain size={16} />;
      case 'vehicle': return <Truck size={16} />;
      case 'driver': return <User size={16} />;
      case 'loading': return <Package size={16} />;
      case 'route': return <Route size={16} />;
      case 'construction': return <Construction size={16} />;
      default: return <AlertTriangle size={16} />;
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-4">
        <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted">Loading delay analysis data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row mb-4">
        <div className="col-md-6">
          <h2 className="mb-1">
            <AlertTriangle className="me-2" size={28} />
            Delay Analysis & Root Cause
          </h2>
          <p className="text-muted">Identify, analyze, and prevent operational delays through root cause analysis</p>
        </div>
        <div className="col-md-6 text-end">
          <div className="btn-group me-2">
            <button
              className={`btn ${selectedPeriod === '24h' ? 'btn-primary' : 'btn-outline-primary'} btn-sm`}
              onClick={() => setSelectedPeriod('24h')}
            >
              24H
            </button>
            <button
              className={`btn ${selectedPeriod === '7d' ? 'btn-primary' : 'btn-outline-primary'} btn-sm`}
              onClick={() => setSelectedPeriod('7d')}
            >
              7D
            </button>
            <button
              className={`btn ${selectedPeriod === '30d' ? 'btn-primary' : 'btn-outline-primary'} btn-sm`}
              onClick={() => setSelectedPeriod('30d')}
            >
              30D
            </button>
          </div>
          <button className="btn btn-outline-secondary btn-sm me-2" onClick={loadDelayAnalysisData}>
            <RefreshCw size={16} className="me-1" />
            Refresh
          </button>
          <button className="btn btn-outline-primary btn-sm">
            <Download size={16} className="me-1" />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      {metrics && (
        <div className="row mb-4">
          <div className="col-lg-3 col-md-6 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <p className="card-text text-muted mb-1">Total Delays</p>
                    <h4 className="mb-1 text-danger">{metrics.totalDelays}</h4>
                    <small className="text-muted">
                      {formatTime(metrics.averageDelayDuration)} avg duration
                    </small>
                  </div>
                  <div className="text-danger">
                    <Clock size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <p className="card-text text-muted mb-1">On-Time Performance</p>
                    <h4 className="mb-1 text-primary">
                      {formatPercentage(metrics.onTimePerformance)}
                    </h4>
                    <small className={getTrendColor(metrics.delayTrend)}>
                      {metrics.delayTrend === 'improving' && <ArrowUp size={14} />}
                      {metrics.delayTrend === 'worsening' && <ArrowDown size={14} />}
                      {metrics.delayTrend}
                    </small>
                  </div>
                  <div className="text-primary">
                    <Target size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <p className="card-text text-muted mb-1">Preventable Delays</p>
                    <h4 className="mb-1 text-warning">{metrics.preventableDelays}</h4>
                    <small className="text-muted">
                      {formatPercentage((metrics.preventableDelays / metrics.totalDelays) * 100)} of total
                    </small>
                  </div>
                  <div className="text-warning">
                    <Lightbulb size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <p className="card-text text-muted mb-1">Cost Impact</p>
                    <h4 className="mb-1">{formatCurrency(metrics.costOfDelays)}</h4>
                    <small className="text-success">
                      {formatPercentage(metrics.improvementOpportunity)}% improvement possible
                    </small>
                  </div>
                  <div className="text-success">
                    <Gauge size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Alerts Section */}
      {alerts.length > 0 && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">
                  <AlertTriangle size={18} className="me-2" />
                  Delay Alerts
                </h6>
                <span className="badge bg-danger">{alerts.filter(a => a.status === 'active').length} Active</span>
              </div>
              <div className="card-body">
                {alerts.map(alert => (
                  <div key={alert.alertId} className="alert alert-dismissible mb-2" role="alert">
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center mb-1">
                          <span className={getSeverityBadgeClass(alert.severity)}>{alert.severity}</span>
                          <strong className="ms-2">{alert.title}</strong>
                          <span className="badge bg-info ms-2">{alert.urgency}</span>
                        </div>
                        <p className="mb-1">{alert.description}</p>
                        <small className="text-muted">
                          <strong>Impact:</strong> {alert.potentialImpact}<br />
                          <strong>Actions:</strong> {alert.recommendedActions.join(', ')}
                        </small>
                      </div>
                      <button type="button" className="btn-close" aria-label="Close"></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="row mb-4">
        <div className="col-12">
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'overview' ? 'active' : ''}`}
                onClick={() => setSelectedTab('overview')}
              >
                <Activity size={16} className="me-1" />
                Overview
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'incidents' ? 'active' : ''}`}
                onClick={() => setSelectedTab('incidents')}
              >
                <AlertTriangle size={16} className="me-1" />
                Incidents
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'categories' ? 'active' : ''}`}
                onClick={() => setSelectedTab('categories')}
              >
                <BarChart3 size={16} className="me-1" />
                Categories
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'patterns' ? 'active' : ''}`}
                onClick={() => setSelectedTab('patterns')}
              >
                <PieChart size={16} className="me-1" />
                Patterns
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'predictions' ? 'active' : ''}`}
                onClick={() => setSelectedTab('predictions')}
              >
                <TrendingUp size={16} className="me-1" />
                Predictions
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'initiatives' ? 'active' : ''}`}
                onClick={() => setSelectedTab('initiatives')}
              >
                <Target size={16} className="me-1" />
                Initiatives
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Tab Content */}
      {selectedTab === 'overview' && (
        <div className="row">
          <div className="col-lg-8">
            <div className="card mb-4">
              <div className="card-header">
                <h6 className="mb-0">Delay Categories Overview</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Frequency</th>
                        <th>Avg Impact</th>
                        <th>Trend</th>
                        <th>Preventability</th>
                        <th>Control</th>
                      </tr>
                    </thead>
                    <tbody>
                      {delayCategories.map(category => (
                        <tr key={category.category}>
                          <td>
                            <div className="d-flex align-items-center">
                              {getCategoryIcon(category.category)}
                              <span className="ms-2 text-capitalize">{category.category}</span>
                            </div>
                          </td>
                          <td>{category.frequency}</td>
                          <td>{formatTime(category.averageImpact)}</td>
                          <td>
                            <span className={`badge ${
                              category.trendDirection === 'increasing' ? 'bg-danger' :
                              category.trendDirection === 'decreasing' ? 'bg-success' :
                              'bg-info'
                            }`}>
                              {category.trendDirection}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              category.preventability === 'preventable' ? 'bg-success' :
                              category.preventability === 'partially_preventable' ? 'bg-warning' :
                              'bg-danger'
                            }`}>
                              {category.preventability.replace('_', ' ')}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              category.controlLevel === 'internal' ? 'bg-success' :
                              category.controlLevel === 'shared' ? 'bg-warning' :
                              'bg-info'
                            }`}>
                              {category.controlLevel}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Delay Distribution</h6>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-success">Prevented</span>
                    <span>{metrics?.mitigatedDelays || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${((metrics?.mitigatedDelays || 0) / (metrics?.totalDelays || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-warning">Preventable</span>
                    <span>{(metrics?.preventableDelays || 0) - (metrics?.mitigatedDelays || 0)}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-warning"
                      style={{ width: `${(((metrics?.preventableDelays || 0) - (metrics?.mitigatedDelays || 0)) / (metrics?.totalDelays || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-danger">Unavoidable</span>
                    <span>{(metrics?.totalDelays || 0) - (metrics?.preventableDelays || 0)}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-danger"
                      style={{ width: `${(((metrics?.totalDelays || 0) - (metrics?.preventableDelays || 0)) / (metrics?.totalDelays || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'incidents' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Delay Incidents Analysis</h6>
                <div className="d-flex gap-2">
                  <select
                    className="form-select form-select-sm"
                    value={selectedSeverity}
                    onChange={(e) => setSelectedSeverity(e.target.value)}
                    style={{ width: '120px' }}
                  >
                    <option value="">All Severity</option>
                    <option value="minor">Minor</option>
                    <option value="moderate">Moderate</option>
                    <option value="major">Major</option>
                    <option value="critical">Critical</option>
                  </select>
                  <select
                    className="form-select form-select-sm"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    style={{ width: '120px' }}
                  >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="resolved">Resolved</option>
                    <option value="investigating">Investigating</option>
                  </select>
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search incidents..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Incident ID</th>
                        <th>Route</th>
                        <th>Delay Duration</th>
                        <th>Cause</th>
                        <th>Severity</th>
                        <th>Preventable</th>
                        <th>Cost Impact</th>
                        <th>Customer Impact</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {delayIncidents
                        .filter(incident => 
                          (!searchTerm || incident.incidentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           incident.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           incident.destination.toLowerCase().includes(searchTerm.toLowerCase())) &&
                          (!selectedSeverity || incident.severity === selectedSeverity) &&
                          (!selectedStatus || incident.status === selectedStatus)
                        )
                        .map(incident => (
                        <tr key={incident.incidentId}>
                          <td>
                            <strong>{incident.incidentId}</strong>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <MapPin size={14} className="me-1 text-muted" />
                              <div className="small">
                                {incident.origin} →<br />
                                {incident.destination}
                              </div>
                            </div>
                          </td>
                          <td className={getSeverityColor(incident.severity)}>
                            {formatTime(incident.delayDuration)}
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              {getCategoryIcon(incident.delayCause.category)}
                              <div className="ms-2 small">
                                <div className="text-capitalize">{incident.delayCause.category}</div>
                                <div className="text-muted">{incident.delayCause.subcategory}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={getSeverityBadgeClass(incident.severity)}>
                              {incident.severity.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            {incident.preventable ? (
                              <CheckCircle size={16} className="text-success" />
                            ) : (
                              <XCircle size={16} className="text-danger" />
                            )}
                          </td>
                          <td>{formatCurrency(incident.costImpact)}</td>
                          <td>
                            <span className={`badge ${
                              incident.customerImpact === 'none' ? 'bg-success' :
                              incident.customerImpact === 'low' ? 'bg-info' :
                              incident.customerImpact === 'medium' ? 'bg-warning' :
                              incident.customerImpact === 'high' ? 'bg-danger' :
                              'bg-dark'
                            }`}>
                              {incident.customerImpact.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <span className={getStatusBadgeClass(incident.status)}>
                              {incident.status.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary me-1">
                              <Eye size={14} />
                            </button>
                            <button className="btn btn-sm btn-outline-secondary">
                              <FileText size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'categories' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Delay Categories Analysis</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Subcategory</th>
                        <th>Frequency</th>
                        <th>Average Impact</th>
                        <th>Trend</th>
                        <th>Seasonality</th>
                        <th>Predictability</th>
                        <th>Preventability</th>
                        <th>Control Level</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {delayCategories.map((category, index) => (
                        <tr key={index}>
                          <td>
                            <div className="d-flex align-items-center">
                              {getCategoryIcon(category.category)}
                              <span className="ms-2 text-capitalize">{category.category}</span>
                            </div>
                          </td>
                          <td>{category.subcategory}</td>
                          <td>{category.frequency}</td>
                          <td>{formatTime(category.averageImpact)}</td>
                          <td>
                            <span className={`badge ${
                              category.trendDirection === 'increasing' ? 'bg-danger' :
                              category.trendDirection === 'decreasing' ? 'bg-success' :
                              'bg-info'
                            }`}>
                              {category.trendDirection}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              category.seasonality === 'high' ? 'bg-danger' :
                              category.seasonality === 'medium' ? 'bg-warning' :
                              'bg-success'
                            }`}>
                              {category.seasonality}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              category.predictability === 'predictable' ? 'bg-success' :
                              category.predictability === 'partially_predictable' ? 'bg-warning' :
                              'bg-danger'
                            }`}>
                              {category.predictability.replace('_', ' ')}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              category.preventability === 'preventable' ? 'bg-success' :
                              category.preventability === 'partially_preventable' ? 'bg-warning' :
                              'bg-danger'
                            }`}>
                              {category.preventability.replace('_', ' ')}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              category.controlLevel === 'internal' ? 'bg-success' :
                              category.controlLevel === 'shared' ? 'bg-warning' :
                              'bg-info'
                            }`}>
                              {category.controlLevel}
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary me-1">
                              <Eye size={14} />
                            </button>
                            <button className="btn btn-sm btn-outline-secondary">
                              <Settings size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'patterns' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Delay Patterns Analysis</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Pattern Name</th>
                        <th>Description</th>
                        <th>Frequency</th>
                        <th>Avg Duration</th>
                        <th>Total Impact</th>
                        <th>Predictability</th>
                        <th>Prevention Opportunity</th>
                        <th>Success Rate</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {delayPatterns.map(pattern => (
                        <tr key={pattern.patternId}>
                          <td>
                            <strong>{pattern.patternName}</strong>
                          </td>
                          <td className="text-muted small">
                            {pattern.description}
                          </td>
                          <td>{pattern.frequency}</td>
                          <td>{formatTime(pattern.averageDelayDuration)}</td>
                          <td>{formatTime(pattern.totalImpact)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className="progress-bar bg-info"
                                  style={{ width: `${pattern.predictability}%` }}
                                ></div>
                              </div>
                              {formatPercentage(pattern.predictability)}
                            </div>
                          </td>
                          <td className="text-primary">
                            {formatPercentage(pattern.preventionOpportunity)}
                          </td>
                          <td className="text-success">
                            {formatPercentage(pattern.successRate)}
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary me-1">
                              <Eye size={14} />
                            </button>
                            <button className="btn btn-sm btn-outline-secondary">
                              <Target size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'predictions' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Delay Predictions</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Trip ID</th>
                        <th>Route</th>
                        <th>Scheduled Time</th>
                        <th>Risk Level</th>
                        <th>Delay Probability</th>
                        <th>Predicted Duration</th>
                        <th>Primary Risk Factors</th>
                        <th>Confidence</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {predictions.map(prediction => (
                        <tr key={prediction.predictionId}>
                          <td>
                            <strong>{prediction.tripId}</strong>
                          </td>
                          <td>{prediction.routeId}</td>
                          <td>{new Date(prediction.scheduledTime).toLocaleString()}</td>
                          <td>
                            <span className={getRiskBadgeClass(prediction.riskLevel)}>
                              {prediction.riskLevel.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className={`progress-bar ${
                                    prediction.probabilityOfDelay >= 75 ? 'bg-danger' :
                                    prediction.probabilityOfDelay >= 50 ? 'bg-warning' :
                                    'bg-success'
                                  }`}
                                  style={{ width: `${prediction.probabilityOfDelay}%` }}
                                ></div>
                              </div>
                              {formatPercentage(prediction.probabilityOfDelay)}
                            </div>
                          </td>
                          <td>{formatTime(prediction.predictedDelayDuration)}</td>
                          <td>
                            <div className="small">
                              {prediction.primaryRiskFactors.slice(0, 2).map((factor, index) => (
                                <div key={index} className="text-muted">{factor}</div>
                              ))}
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className="progress-bar bg-info"
                                  style={{ width: `${prediction.confidence}%` }}
                                ></div>
                              </div>
                              {formatPercentage(prediction.confidence)}
                            </div>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary me-1">
                              <Eye size={14} />
                            </button>
                            <button className="btn btn-sm btn-outline-warning">
                              <Zap size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'initiatives' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Improvement Initiatives</h6>
              </div>
              <div className="card-body">
                {initiatives.map(initiative => (
                  <div key={initiative.initiativeId} className="card mb-3">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-2">
                            <span className={`badge ${
                              initiative.status === 'implementing' ? 'bg-warning' :
                              initiative.status === 'monitoring' ? 'bg-info' :
                              initiative.status === 'completed' ? 'bg-success' :
                              'bg-secondary'
                            }`}>
                              {initiative.status}
                            </span>
                            <h6 className="mb-0 ms-2">{initiative.title}</h6>
                          </div>
                          <p className="text-muted mb-2">{initiative.description}</p>
                          <div className="row">
                            <div className="col-md-6">
                              <small className="text-muted">
                                <strong>Current Delay Rate:</strong> {formatPercentage(initiative.currentDelayRate)}<br />
                                <strong>Target Rate:</strong> {formatPercentage(initiative.targetDelayRate)}
                              </small>
                            </div>
                            <div className="col-md-6">
                              <small className="text-muted">
                                <strong>Budget:</strong> {formatCurrency(initiative.budget)}<br />
                                <strong>ROI:</strong> {initiative.roi.toFixed(1)}x
                              </small>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <div className="small text-muted">
                            Progress: {formatPercentage(initiative.progress)}<br />
                            Timeline: {initiative.timeline}<br />
                            Success Rate: {formatPercentage(initiative.success)}
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="progress">
                          <div
                            className="progress-bar bg-info"
                            style={{ width: `${initiative.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              -{formatPercentage(initiative.expectedReduction)}
                            </div>
                            <small className="text-muted">Expected Reduction</small>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="text-center">
                            <div className="h6 text-info mb-0">
                              {formatPercentage(initiative.success)}
                            </div>
                            <small className="text-muted">Current Success</small>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="text-center">
                            <div className="h6 text-primary mb-0">
                              {initiative.roi.toFixed(1)}x
                            </div>
                            <small className="text-muted">ROI</small>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <button className="btn btn-primary btn-sm me-2">
                          <Target size={14} className="me-1" />
                          Track Progress
                        </button>
                        <button className="btn btn-outline-secondary btn-sm">
                          <FileText size={14} className="me-1" />
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DelayAnalysisRootCause;