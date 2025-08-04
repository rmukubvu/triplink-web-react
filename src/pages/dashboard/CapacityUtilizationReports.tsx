import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Truck,
  Package,
  Users,
  Calendar,
  Clock,
  MapPin,
  Activity,
  Target,
  AlertTriangle,
  CheckCircle,
  Award,
  Zap,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  ArrowUp,
  ArrowDown,
  Settings,
  FileText,
  PieChart,
  Route,
  Timer,
  DollarSign,
  Lightbulb,
  User
} from 'lucide-react';

interface CapacityMetrics {
  totalCapacity: number; // Total fleet capacity in lbs
  utilizedCapacity: number; // Currently utilized capacity
  utilizationRate: number; // Percentage of capacity being used
  availableCapacity: number; // Unused capacity
  peakUtilization: number; // Highest utilization in period
  averageUtilization: number; // Average utilization in period
  capacityEfficiency: number; // How efficiently capacity is being used
  revenuePerCapacityUnit: number; // Revenue generated per capacity unit
  costPerCapacityUnit: number; // Cost per capacity unit
  capacityTrend: 'increasing' | 'decreasing' | 'stable';
  demandVsCapacity: number; // Demand as percentage of capacity
  forecastedDemand: number; // Predicted demand for next period
}

interface VehicleCapacityData {
  vehicleId: string;
  vehicleNumber: string;
  vehicleType: string;
  maxCapacity: number; // lbs
  maxVolume: number; // cubic feet
  currentLoad: number; // lbs
  currentVolume: number; // cubic feet
  weightUtilization: number; // percentage
  volumeUtilization: number; // percentage
  overallUtilization: number; // combined utilization
  trips: number;
  revenue: number;
  operatingCosts: number;
  profitability: number;
  efficiency: 'excellent' | 'good' | 'average' | 'poor';
  location: string;
  status: 'active' | 'idle' | 'maintenance' | 'unavailable';
  lastUpdated: string;
  utilizationTrend: 'up' | 'down' | 'stable';
  specialCapabilities: string[];
}

interface RouteCapacityAnalysis {
  routeId: string;
  routeName: string;
  origin: string;
  destination: string;
  distance: number;
  totalCapacityDeployed: number;
  averageUtilization: number;
  peakUtilization: number;
  lowUtilization: number;
  demandLevel: 'low' | 'medium' | 'high' | 'critical';
  seasonalVariation: number;
  capacityConstraints: string[];
  expansionOpportunities: string[];
  revenuePerMile: number;
  profitMargin: number;
  competitivePosition: 'leading' | 'competitive' | 'lagging';
  utilizationTrend: 'improving' | 'declining' | 'stable';
}

interface TimeBasedUtilization {
  timeSlot: string;
  hour: number;
  dayOfWeek: string;
  utilizationRate: number;
  activeVehicles: number;
  totalCapacity: number;
  utilizatedCapacity: number;
  demandLevel: number;
  peakIndicator: boolean;
  constraintFactors: string[];
  optimizationOpportunity: number; // percentage improvement possible
}

interface CapacityForecast {
  forecastDate: string;
  predictedDemand: number;
  requiredCapacity: number;
  currentCapacity: number;
  capacityGap: number; // positive means shortage, negative means excess
  confidence: number; // forecast confidence percentage
  seasonalAdjustment: number;
  marketFactors: string[];
  recommendations: string[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

interface CapacityOptimization {
  optimizationId: string;
  type: 'reallocation' | 'expansion' | 'consolidation' | 'scheduling' | 'routing';
  title: string;
  description: string;
  currentUtilization: number;
  projectedUtilization: number;
  impactAnalysis: {
    utilizationImprovement: number;
    revenueIncrease: number;
    costReduction: number;
    serviceImprovement: number;
  };
  implementationCost: number;
  paybackPeriod: number; // months
  riskAssessment: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  timeline: string;
  resourcesRequired: string[];
  successMetrics: string[];
}

interface UtilizationAlert {
  id: string;
  type: 'low_utilization' | 'capacity_shortage' | 'imbalance' | 'maintenance_impact' | 'seasonal_spike';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedVehicles: string[];
  affectedRoutes: string[];
  currentUtilization: number;
  targetUtilization: number;
  impact: string;
  recommendation: string;
  createdAt: string;
  status: 'active' | 'acknowledged' | 'resolved';
  escalated: boolean;
}

interface CapacityBenchmark {
  metric: string;
  currentValue: number;
  industryAverage: number;
  topPerformer: number;
  variance: number;
  trend: 'above' | 'below' | 'at_average';
  improvementPotential: number;
  benchmarkSource: string;
}

const CapacityUtilizationReports: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('utilizationRate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedVehicleType, setSelectedVehicleType] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [selectedEfficiency, setSelectedEfficiency] = useState<string>('');

  const [metrics, setMetrics] = useState<CapacityMetrics | null>(null);
  const [vehicleCapacity, setVehicleCapacity] = useState<VehicleCapacityData[]>([]);
  const [routeCapacity, setRouteCapacity] = useState<RouteCapacityAnalysis[]>([]);
  const [timeBasedData, setTimeBasedData] = useState<TimeBasedUtilization[]>([]);
  const [forecasts, setForecasts] = useState<CapacityForecast[]>([]);
  const [optimizations, setOptimizations] = useState<CapacityOptimization[]>([]);
  const [alerts, setAlerts] = useState<UtilizationAlert[]>([]);
  const [benchmarks, setBenchmarks] = useState<CapacityBenchmark[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCapacityData();
  }, [selectedPeriod]);

  const loadCapacityData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMetrics({
        totalCapacity: 2250000, // lbs
        utilizedCapacity: 1765000,
        utilizationRate: 78.4,
        availableCapacity: 485000,
        peakUtilization: 94.2,
        averageUtilization: 76.8,
        capacityEfficiency: 82.1,
        revenuePerCapacityUnit: 1.85, // per lb
        costPerCapacityUnit: 1.32,
        capacityTrend: 'increasing',
        demandVsCapacity: 85.7,
        forecastedDemand: 1920000
      });

      setVehicleCapacity([
        {
          vehicleId: 'VH001',
          vehicleNumber: 'TL-001',
          vehicleType: 'Dry Van',
          maxCapacity: 45000,
          maxVolume: 3500,
          currentLoad: 42000,
          currentVolume: 3200,
          weightUtilization: 93.3,
          volumeUtilization: 91.4,
          overallUtilization: 92.4,
          trips: 23,
          revenue: 68000,
          operatingCosts: 45000,
          profitability: 33.8,
          efficiency: 'excellent',
          location: 'Phoenix, AZ',
          status: 'active',
          lastUpdated: '2024-08-03T18:30:00Z',
          utilizationTrend: 'up',
          specialCapabilities: ['GPS Tracking', 'Temperature Monitoring']
        },
        {
          vehicleId: 'VH002',
          vehicleNumber: 'TL-002',
          vehicleType: 'Refrigerated',
          maxCapacity: 35000,
          maxVolume: 2800,
          currentLoad: 18000,
          currentVolume: 1400,
          weightUtilization: 51.4,
          volumeUtilization: 50.0,
          overallUtilization: 50.7,
          trips: 12,
          revenue: 28000,
          operatingCosts: 22000,
          profitability: 21.4,
          efficiency: 'poor',
          location: 'Sacramento, CA',
          status: 'idle',
          lastUpdated: '2024-08-03T16:15:00Z',
          utilizationTrend: 'down',
          specialCapabilities: ['Multi-Temperature Zones', 'Humidity Control']
        },
        {
          vehicleId: 'VH003',
          vehicleNumber: 'TL-003',
          vehicleType: 'Flatbed',
          maxCapacity: 48000,
          maxVolume: 4000,
          currentLoad: 38000,
          currentVolume: 3100,
          weightUtilization: 79.2,
          volumeUtilization: 77.5,
          overallUtilization: 78.4,
          trips: 18,
          revenue: 54000,
          operatingCosts: 38000,
          profitability: 29.6,
          efficiency: 'good',
          location: 'Los Angeles, CA',
          status: 'active',
          lastUpdated: '2024-08-03T19:45:00Z',
          utilizationTrend: 'stable',
          specialCapabilities: ['Crane Operation', 'Oversized Load']
        }
      ]);

      setRouteCapacity([
        {
          routeId: 'RT001',
          routeName: 'LA-Phoenix Corridor',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          distance: 372,
          totalCapacityDeployed: 450000,
          averageUtilization: 87.5,
          peakUtilization: 96.2,
          lowUtilization: 68.3,
          demandLevel: 'high',
          seasonalVariation: 15.8,
          capacityConstraints: ['Limited loading dock availability', 'Peak hour congestion'],
          expansionOpportunities: ['Add weekend service', 'Increase fleet size by 2 vehicles'],
          revenuePerMile: 8.6,
          profitMargin: 28.4,
          competitivePosition: 'leading',
          utilizationTrend: 'improving'
        },
        {
          routeId: 'RT002',
          routeName: 'SF Bay Network',
          origin: 'San Francisco, CA',
          destination: 'Oakland, CA',
          distance: 25,
          totalCapacityDeployed: 180000,
          averageUtilization: 62.1,
          peakUtilization: 78.9,
          lowUtilization: 45.2,
          demandLevel: 'medium',
          seasonalVariation: 22.3,
          capacityConstraints: ['Traffic congestion', 'Parking limitations', 'Height restrictions'],
          expansionOpportunities: ['Smaller vehicle deployment', 'Off-peak scheduling'],
          revenuePerMile: 12.4,
          profitMargin: 18.7,
          competitivePosition: 'competitive',
          utilizationTrend: 'stable'
        }
      ]);

      setTimeBasedData([
        {
          timeSlot: '06:00-08:00',
          hour: 7,
          dayOfWeek: 'Monday',
          utilizationRate: 92.3,
          activeVehicles: 28,
          totalCapacity: 1260000,
          utilizatedCapacity: 1163000,
          demandLevel: 95.2,
          peakIndicator: true,
          constraintFactors: ['Traffic congestion', 'Limited dock availability'],
          optimizationOpportunity: 5.8
        },
        {
          timeSlot: '10:00-12:00',
          hour: 11,
          dayOfWeek: 'Monday',
          utilizationRate: 78.6,
          activeVehicles: 24,
          totalCapacity: 1080000,
          utilizatedCapacity: 849000,
          demandLevel: 82.1,
          peakIndicator: false,
          constraintFactors: ['Route optimization needed'],
          optimizationOpportunity: 12.4
        },
        {
          timeSlot: '14:00-16:00',
          hour: 15,
          dayOfWeek: 'Monday',
          utilizationRate: 85.1,
          activeVehicles: 26,
          totalCapacity: 1170000,
          utilizatedCapacity: 995000,
          demandLevel: 88.7,
          peakIndicator: false,
          constraintFactors: ['Customer scheduling conflicts'],
          optimizationOpportunity: 8.2
        }
      ]);

      setForecasts([
        {
          forecastDate: '2024-08-10',
          predictedDemand: 1920000,
          requiredCapacity: 2100000,
          currentCapacity: 2250000,
          capacityGap: -150000, // excess capacity
          confidence: 87.3,
          seasonalAdjustment: 8.5,
          marketFactors: ['Back-to-school season', 'Economic growth', 'New customer acquisition'],
          recommendations: ['Maintain current fleet size', 'Consider temporary capacity leasing'],
          riskLevel: 'low'
        },
        {
          forecastDate: '2024-08-17',
          predictedDemand: 2180000,
          requiredCapacity: 2380000,
          currentCapacity: 2250000,
          capacityGap: 130000, // capacity shortage
          confidence: 82.1,
          seasonalAdjustment: 12.3,
          marketFactors: ['Peak shipping season', 'Holiday preparation', 'Inventory restocking'],
          recommendations: ['Add 3 additional vehicles', 'Consider subcontracting', 'Optimize load consolidation'],
          riskLevel: 'medium'
        },
        {
          forecastDate: '2024-08-24',
          predictedDemand: 2420000,
          requiredCapacity: 2640000,
          currentCapacity: 2250000,
          capacityGap: 390000, // significant shortage
          confidence: 79.8,
          seasonalAdjustment: 18.7,
          marketFactors: ['Holiday rush', 'Supply chain acceleration', 'E-commerce growth'],
          recommendations: ['Emergency capacity expansion', 'Partner network activation', 'Premium pricing strategy'],
          riskLevel: 'high'
        }
      ]);

      setOptimizations([
        {
          optimizationId: 'OPT001',
          type: 'reallocation',
          title: 'Refrigerated Vehicle Reallocation',
          description: 'Reallocate underutilized refrigerated vehicles to high-demand temperature-sensitive routes',
          currentUtilization: 51.4,
          projectedUtilization: 78.6,
          impactAnalysis: {
            utilizationImprovement: 27.2,
            revenueIncrease: 45000,
            costReduction: 8500,
            serviceImprovement: 15.3
          },
          implementationCost: 12000,
          paybackPeriod: 3,
          riskAssessment: 'Low risk - proven strategy with minimal operational disruption',
          priority: 'high',
          timeline: '2-3 weeks',
          resourcesRequired: ['Driver training', 'Route planning', 'Customer communication'],
          successMetrics: ['Utilization >75%', 'Revenue increase >$40K', 'Customer satisfaction >4.0']
        },
        {
          optimizationId: 'OPT002',
          type: 'consolidation',
          title: 'Load Consolidation Enhancement',
          description: 'Improve load consolidation algorithms to maximize capacity utilization across all vehicle types',
          currentUtilization: 78.4,
          projectedUtilization: 86.2,
          impactAnalysis: {
            utilizationImprovement: 7.8,
            revenueIncrease: 62000,
            costReduction: 18000,
            serviceImprovement: 8.7
          },
          implementationCost: 35000,
          paybackPeriod: 6,
          riskAssessment: 'Medium risk - requires system upgrades and process changes',
          priority: 'medium',
          timeline: '4-6 weeks',
          resourcesRequired: ['System upgrade', 'Staff training', 'Process documentation'],
          successMetrics: ['Utilization >85%', 'Load factor >80%', 'Cost per mile reduction 12%']
        }
      ]);

      setAlerts([
        {
          id: 'CA001',
          type: 'low_utilization',
          severity: 'medium',
          title: 'Refrigerated Fleet Underutilized',
          description: 'Multiple refrigerated vehicles showing consistently low utilization rates',
          affectedVehicles: ['VH002', 'VH008', 'VH015'],
          affectedRoutes: ['RT003', 'RT009'],
          currentUtilization: 52.3,
          targetUtilization: 75.0,
          impact: 'Reduced profitability and increased cost per mile',
          recommendation: 'Consider route reallocation or fleet optimization',
          createdAt: '2024-08-03T14:30:00Z',
          status: 'active',
          escalated: false
        },
        {
          id: 'CA002',
          type: 'capacity_shortage',
          severity: 'high',
          title: 'Projected Capacity Shortage',
          description: 'Forecasted demand exceeds available capacity for next week',
          affectedVehicles: [],
          affectedRoutes: ['RT001', 'RT004', 'RT007'],
          currentUtilization: 78.4,
          targetUtilization: 95.0,
          impact: 'Potential service disruptions and customer dissatisfaction',
          recommendation: 'Consider emergency capacity expansion or subcontracting',
          createdAt: '2024-08-03T09:15:00Z',
          status: 'acknowledged',
          escalated: true
        }
      ]);

      setBenchmarks([
        {
          metric: 'Fleet Utilization Rate',
          currentValue: 78.4,
          industryAverage: 72.8,
          topPerformer: 87.2,
          variance: 5.6,
          trend: 'above',
          improvementPotential: 8.8,
          benchmarkSource: 'Transportation Industry Association'
        },
        {
          metric: 'Revenue per Capacity Unit',
          currentValue: 1.85,
          industryAverage: 1.92,
          topPerformer: 2.34,
          variance: -0.07,
          trend: 'below',
          improvementPotential: 26.5,
          benchmarkSource: 'Logistics Performance Index'
        },
        {
          metric: 'Capacity Efficiency',
          currentValue: 82.1,
          industryAverage: 79.3,
          topPerformer: 91.8,
          variance: 2.8,
          trend: 'above',
          improvementPotential: 9.7,
          benchmarkSource: 'Fleet Management Best Practices'
        }
      ]);

    } catch (error) {
      console.error('Error loading capacity data:', error);
    } finally {
      setLoading(false);
    }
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

  const formatCapacity = (capacity: number): string => {
    if (capacity >= 1000000) {
      return `${(capacity / 1000000).toFixed(1)}M lbs`;
    }
    return `${(capacity / 1000).toFixed(0)}K lbs`;
  };

  const getUtilizationColor = (utilization: number): string => {
    if (utilization >= 85) return 'text-success';
    if (utilization >= 70) return 'text-info';
    if (utilization >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getEfficiencyColor = (efficiency: string): string => {
    switch (efficiency) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-info';
      case 'average': return 'text-warning';
      case 'poor': return 'text-danger';
      default: return 'text-muted';
    }
  };

  const getTrendColor = (trend: string): string => {
    switch (trend) {
      case 'above': return 'text-success';
      case 'below': return 'text-danger';
      case 'at_average': return 'text-info';
      default: return 'text-muted';
    }
  };

  const getStatusBadgeClass = (status: string): string => {
    switch (status) {
      case 'active': return 'badge bg-success';
      case 'idle': return 'badge bg-warning';
      case 'maintenance': return 'badge bg-info';
      case 'unavailable': return 'badge bg-danger';
      default: return 'badge bg-secondary';
    }
  };

  const getPriorityBadgeClass = (priority: string): string => {
    switch (priority) {
      case 'low': return 'badge bg-secondary';
      case 'medium': return 'badge bg-warning';
      case 'high': return 'badge bg-danger';
      case 'critical': return 'badge bg-dark';
      default: return 'badge bg-secondary';
    }
  };

  const getSeverityBadgeClass = (severity: string): string => {
    switch (severity) {
      case 'low': return 'badge bg-secondary';
      case 'medium': return 'badge bg-warning';
      case 'high': return 'badge bg-danger';
      case 'critical': return 'badge bg-dark';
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

  if (loading) {
    return (
      <div className="container-fluid py-4">
        <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted">Loading capacity utilization data...</p>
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
            <BarChart3 className="me-2" size={28} />
            Capacity Utilization Reports
          </h2>
          <p className="text-muted">Monitor and optimize fleet capacity utilization across operations</p>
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
          <button className="btn btn-outline-secondary btn-sm me-2" onClick={loadCapacityData}>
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
                    <p className="card-text text-muted mb-1">Utilization Rate</p>
                    <h4 className={`mb-1 ${getUtilizationColor(metrics.utilizationRate)}`}>
                      {formatPercentage(metrics.utilizationRate)}
                    </h4>
                    <small className="text-muted">
                      {formatCapacity(metrics.utilizedCapacity)} of {formatCapacity(metrics.totalCapacity)}
                    </small>
                  </div>
                  <div className="text-primary">
                    <BarChart3 size={24} />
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
                    <p className="card-text text-muted mb-1">Available Capacity</p>
                    <h4 className="mb-1">{formatCapacity(metrics.availableCapacity)}</h4>
                    <small className="text-muted">
                      Peak: {formatPercentage(metrics.peakUtilization)}
                    </small>
                  </div>
                  <div className="text-info">
                    <Package size={24} />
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
                    <p className="card-text text-muted mb-1">Revenue per Unit</p>
                    <h4 className="mb-1">${metrics.revenuePerCapacityUnit.toFixed(2)}</h4>
                    <small className="text-muted">
                      Cost: ${metrics.costPerCapacityUnit.toFixed(2)}
                    </small>
                  </div>
                  <div className="text-success">
                    <DollarSign size={24} />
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
                    <p className="card-text text-muted mb-1">Efficiency Score</p>
                    <h4 className="mb-1">{formatPercentage(metrics.capacityEfficiency)}</h4>
                    <small className={metrics.capacityTrend === 'increasing' ? 'text-success' : 'text-danger'}>
                      {metrics.capacityTrend === 'increasing' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                      {metrics.capacityTrend}
                    </small>
                  </div>
                  <div className="text-warning">
                    <Target size={24} />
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
                  Capacity Alerts
                </h6>
                <span className="badge bg-danger">{alerts.filter(a => a.status === 'active').length} Active</span>
              </div>
              <div className="card-body">
                {alerts.map(alert => (
                  <div key={alert.id} className="alert alert-dismissible mb-2" role="alert">
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center mb-1">
                          <span className={getSeverityBadgeClass(alert.severity)}>{alert.severity}</span>
                          <strong className="ms-2">{alert.title}</strong>
                          {alert.escalated && <span className="badge bg-warning ms-2">Escalated</span>}
                        </div>
                        <p className="mb-1">{alert.description}</p>
                        <small className="text-muted">
                          <strong>Current:</strong> {formatPercentage(alert.currentUtilization)} | 
                          <strong> Target:</strong> {formatPercentage(alert.targetUtilization)}<br />
                          <strong>Impact:</strong> {alert.impact}<br />
                          <strong>Recommendation:</strong> {alert.recommendation}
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
                className={`nav-link ${selectedTab === 'vehicles' ? 'active' : ''}`}
                onClick={() => setSelectedTab('vehicles')}
              >
                <Truck size={16} className="me-1" />
                Vehicle Analysis
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'routes' ? 'active' : ''}`}
                onClick={() => setSelectedTab('routes')}
              >
                <Route size={16} className="me-1" />
                Route Analysis
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'timebase' ? 'active' : ''}`}
                onClick={() => setSelectedTab('timebase')}
              >
                <Clock size={16} className="me-1" />
                Time-Based
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'forecast' ? 'active' : ''}`}
                onClick={() => setSelectedTab('forecast')}
              >
                <TrendingUp size={16} className="me-1" />
                Forecasting
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'optimization' ? 'active' : ''}`}
                onClick={() => setSelectedTab('optimization')}
              >
                <Lightbulb size={16} className="me-1" />
                Optimization
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'benchmarks' ? 'active' : ''}`}
                onClick={() => setSelectedTab('benchmarks')}
              >
                <Award size={16} className="me-1" />
                Benchmarks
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
                <h6 className="mb-0">Capacity Utilization by Vehicle Type</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Vehicle Type</th>
                        <th>Count</th>
                        <th>Total Capacity</th>
                        <th>Utilized</th>
                        <th>Utilization Rate</th>
                        <th>Efficiency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Dry Van</td>
                        <td>15</td>
                        <td>{formatCapacity(675000)}</td>
                        <td>{formatCapacity(592000)}</td>
                        <td className="text-success">{formatPercentage(87.7)}</td>
                        <td><span className="badge bg-success">Excellent</span></td>
                      </tr>
                      <tr>
                        <td>Refrigerated</td>
                        <td>8</td>
                        <td>{formatCapacity(280000)}</td>
                        <td>{formatCapacity(145000)}</td>
                        <td className="text-danger">{formatPercentage(51.8)}</td>
                        <td><span className="badge bg-danger">Poor</span></td>
                      </tr>
                      <tr>
                        <td>Flatbed</td>
                        <td>12</td>
                        <td>{formatCapacity(576000)}</td>
                        <td>{formatCapacity(451000)}</td>
                        <td className="text-info">{formatPercentage(78.3)}</td>
                        <td><span className="badge bg-info">Good</span></td>
                      </tr>
                      <tr>
                        <td>Box Truck</td>
                        <td>18</td>
                        <td>{formatCapacity(270000)}</td>
                        <td>{formatCapacity(189000)}</td>
                        <td className="text-warning">{formatPercentage(70.0)}</td>
                        <td><span className="badge bg-warning">Average</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Capacity Distribution</h6>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-success">Utilized</span>
                    <span>{formatCapacity(metrics?.utilizedCapacity || 0)}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${metrics?.utilizationRate || 0}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-muted">Available</span>
                    <span>{formatCapacity(metrics?.availableCapacity || 0)}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-secondary"
                      style={{ width: `${100 - (metrics?.utilizationRate || 0)}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-top">
                  <div className="text-center">
                    <div className="h5 mb-1">Demand vs Capacity</div>
                    <div className="h3 text-primary">{formatPercentage(metrics?.demandVsCapacity || 0)}</div>
                    <small className="text-muted">Forecasted demand coverage</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'vehicles' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Vehicle Capacity Analysis</h6>
                <div className="d-flex gap-2">
                  <select
                    className="form-select form-select-sm"
                    value={selectedVehicleType}
                    onChange={(e) => setSelectedVehicleType(e.target.value)}
                    style={{ width: '130px' }}
                  >
                    <option value="">All Types</option>
                    <option value="Dry Van">Dry Van</option>
                    <option value="Refrigerated">Refrigerated</option>
                    <option value="Flatbed">Flatbed</option>
                    <option value="Box Truck">Box Truck</option>
                  </select>
                  <select
                    className="form-select form-select-sm"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    style={{ width: '120px' }}
                  >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="idle">Idle</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search vehicles..."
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
                        <th>Vehicle</th>
                        <th>Type</th>
                        <th>Max Capacity</th>
                        <th>Current Load</th>
                        <th>Utilization</th>
                        <th>Revenue</th>
                        <th>Profitability</th>
                        <th>Efficiency</th>
                        <th>Status</th>
                        <th>Location</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicleCapacity
                        .filter(vehicle => 
                          (!searchTerm || vehicle.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase())) &&
                          (!selectedVehicleType || vehicle.vehicleType === selectedVehicleType) &&
                          (!selectedStatus || vehicle.status === selectedStatus)
                        )
                        .map(vehicle => (
                        <tr key={vehicle.vehicleId}>
                          <td>
                            <strong>{vehicle.vehicleNumber}</strong>
                          </td>
                          <td>{vehicle.vehicleType}</td>
                          <td>
                            <div className="small">
                              {formatCapacity(vehicle.maxCapacity)}<br />
                              {vehicle.maxVolume.toLocaleString()} ft³
                            </div>
                          </td>
                          <td>
                            <div className="small">
                              {formatCapacity(vehicle.currentLoad)}<br />
                              {vehicle.currentVolume.toLocaleString()} ft³
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className={`progress-bar ${
                                    vehicle.overallUtilization >= 85 ? 'bg-success' :
                                    vehicle.overallUtilization >= 70 ? 'bg-info' :
                                    vehicle.overallUtilization >= 60 ? 'bg-warning' :
                                    'bg-danger'
                                  }`}
                                  style={{ width: `${vehicle.overallUtilization}%` }}
                                ></div>
                              </div>
                              <span className={getUtilizationColor(vehicle.overallUtilization)}>
                                {formatPercentage(vehicle.overallUtilization)}
                              </span>
                            </div>
                          </td>
                          <td>{formatCurrency(vehicle.revenue)}</td>
                          <td className={vehicle.profitability > 25 ? 'text-success' : vehicle.profitability > 15 ? 'text-warning' : 'text-danger'}>
                            {formatPercentage(vehicle.profitability)}
                          </td>
                          <td>
                            <span className={`badge ${
                              vehicle.efficiency === 'excellent' ? 'bg-success' :
                              vehicle.efficiency === 'good' ? 'bg-info' :
                              vehicle.efficiency === 'average' ? 'bg-warning' :
                              'bg-danger'
                            }`}>
                              {vehicle.efficiency.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <span className={getStatusBadgeClass(vehicle.status)}>
                              {vehicle.status.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <MapPin size={12} className="me-1 text-muted" />
                              <span className="small">{vehicle.location}</span>
                            </div>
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

      {selectedTab === 'routes' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Route Capacity Analysis</h6>
                <div className="d-flex gap-2">
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search routes..."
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
                        <th>Route</th>
                        <th>Origin → Destination</th>
                        <th>Distance</th>
                        <th>Capacity Deployed</th>
                        <th>Utilization</th>
                        <th>Peak/Low</th>
                        <th>Revenue/Mile</th>
                        <th>Profit Margin</th>
                        <th>Demand Level</th>
                        <th>Position</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {routeCapacity
                        .filter(route => 
                          !searchTerm || 
                          route.routeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          route.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          route.destination.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(route => (
                        <tr key={route.routeId}>
                          <td>
                            <strong>{route.routeName}</strong>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <MapPin size={14} className="me-1 text-muted" />
                              {route.origin} → {route.destination}
                            </div>
                          </td>
                          <td>{route.distance} mi</td>
                          <td>{formatCapacity(route.totalCapacityDeployed)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className={`progress-bar ${getUtilizationColor(route.averageUtilization).includes('success') ? 'bg-success' : 
                                    getUtilizationColor(route.averageUtilization).includes('info') ? 'bg-info' :
                                    getUtilizationColor(route.averageUtilization).includes('warning') ? 'bg-warning' : 'bg-danger'}`}
                                  style={{ width: `${route.averageUtilization}%` }}
                                ></div>
                              </div>
                              <span className={getUtilizationColor(route.averageUtilization)}>
                                {formatPercentage(route.averageUtilization)}
                              </span>
                            </div>
                          </td>
                          <td>
                            <div className="small">
                              Peak: {formatPercentage(route.peakUtilization)}<br />
                              Low: {formatPercentage(route.lowUtilization)}
                            </div>
                          </td>
                          <td>${route.revenuePerMile.toFixed(2)}</td>
                          <td className={route.profitMargin > 25 ? 'text-success' : route.profitMargin > 15 ? 'text-warning' : 'text-danger'}>
                            {formatPercentage(route.profitMargin)}
                          </td>
                          <td>
                            <span className={`badge ${
                              route.demandLevel === 'critical' ? 'bg-dark' :
                              route.demandLevel === 'high' ? 'bg-danger' :
                              route.demandLevel === 'medium' ? 'bg-warning' :
                              'bg-secondary'
                            }`}>
                              {route.demandLevel.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              route.competitivePosition === 'leading' ? 'bg-success' :
                              route.competitivePosition === 'competitive' ? 'bg-info' :
                              'bg-warning'
                            }`}>
                              {route.competitivePosition.toUpperCase()}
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

      {selectedTab === 'timebase' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Time-Based Utilization Analysis</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Time Slot</th>
                        <th>Day</th>
                        <th>Utilization Rate</th>
                        <th>Active Vehicles</th>
                        <th>Total Capacity</th>
                        <th>Demand Level</th>
                        <th>Peak</th>
                        <th>Constraints</th>
                        <th>Optimization</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timeBasedData.map((data, index) => (
                        <tr key={index}>
                          <td>
                            <strong>{data.timeSlot}</strong>
                          </td>
                          <td>{data.dayOfWeek}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className={`progress-bar ${getUtilizationColor(data.utilizationRate).includes('success') ? 'bg-success' : 
                                    getUtilizationColor(data.utilizationRate).includes('info') ? 'bg-info' :
                                    getUtilizationColor(data.utilizationRate).includes('warning') ? 'bg-warning' : 'bg-danger'}`}
                                  style={{ width: `${data.utilizationRate}%` }}
                                ></div>
                              </div>
                              <span className={getUtilizationColor(data.utilizationRate)}>
                                {formatPercentage(data.utilizationRate)}
                              </span>
                            </div>
                          </td>
                          <td>{data.activeVehicles}</td>
                          <td>{formatCapacity(data.totalCapacity)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className="progress-bar bg-info"
                                  style={{ width: `${data.demandLevel}%` }}
                                ></div>
                              </div>
                              {formatPercentage(data.demandLevel)}
                            </div>
                          </td>
                          <td>
                            {data.peakIndicator ? (
                              <span className="badge bg-danger">Peak</span>
                            ) : (
                              <span className="badge bg-secondary">Normal</span>
                            )}
                          </td>
                          <td>
                            <div className="small">
                              {data.constraintFactors.slice(0, 2).map((factor, i) => (
                                <div key={i} className="text-muted">{factor}</div>
                              ))}
                            </div>
                          </td>
                          <td className="text-primary">
                            {formatPercentage(data.optimizationOpportunity)}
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

      {selectedTab === 'forecast' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Capacity Demand Forecasting</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Forecast Date</th>
                        <th>Predicted Demand</th>
                        <th>Required Capacity</th>
                        <th>Current Capacity</th>
                        <th>Capacity Gap</th>
                        <th>Confidence</th>
                        <th>Risk Level</th>
                        <th>Key Factors</th>
                        <th>Recommendations</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {forecasts.map((forecast, index) => (
                        <tr key={index}>
                          <td>
                            <strong>{new Date(forecast.forecastDate).toLocaleDateString()}</strong>
                          </td>
                          <td>{formatCapacity(forecast.predictedDemand)}</td>
                          <td>{formatCapacity(forecast.requiredCapacity)}</td>
                          <td>{formatCapacity(forecast.currentCapacity)}</td>
                          <td>
                            <span className={forecast.capacityGap > 0 ? 'text-danger' : 'text-success'}>
                              {forecast.capacityGap > 0 ? '+' : ''}{formatCapacity(Math.abs(forecast.capacityGap))}
                              {forecast.capacityGap > 0 ? ' shortage' : ' excess'}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className="progress-bar bg-info"
                                  style={{ width: `${forecast.confidence}%` }}
                                ></div>
                              </div>
                              {formatPercentage(forecast.confidence)}
                            </div>
                          </td>
                          <td>
                            <span className={getRiskBadgeClass(forecast.riskLevel)}>
                              {forecast.riskLevel.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <div className="small">
                              {forecast.marketFactors.slice(0, 2).map((factor, i) => (
                                <div key={i} className="text-muted">{factor}</div>
                              ))}
                            </div>
                          </td>
                          <td>
                            <div className="small">
                              {forecast.recommendations.slice(0, 2).map((rec, i) => (
                                <div key={i} className="text-muted">{rec}</div>
                              ))}
                            </div>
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

      {selectedTab === 'optimization' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Capacity Optimization Opportunities</h6>
              </div>
              <div className="card-body">
                {optimizations.map(opt => (
                  <div key={opt.optimizationId} className="card mb-3">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-2">
                            <span className={getPriorityBadgeClass(opt.priority)}>{opt.priority}</span>
                            <h6 className="mb-0 ms-2">{opt.title}</h6>
                          </div>
                          <p className="text-muted mb-2">{opt.description}</p>
                          <div className="row">
                            <div className="col-md-6">
                              <small className="text-muted">
                                <strong>Current Utilization:</strong> {formatPercentage(opt.currentUtilization)}
                              </small>
                            </div>
                            <div className="col-md-6">
                              <small className="text-muted">
                                <strong>Projected Utilization:</strong> {formatPercentage(opt.projectedUtilization)}
                              </small>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <div className="small text-muted">
                            Implementation: {formatCurrency(opt.implementationCost)}<br />
                            Payback: {opt.paybackPeriod} months<br />
                            Timeline: {opt.timeline}
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              +{formatPercentage(opt.impactAnalysis.utilizationImprovement)}
                            </div>
                            <small className="text-muted">Utilization</small>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              {formatCurrency(opt.impactAnalysis.revenueIncrease)}
                            </div>
                            <small className="text-muted">Revenue</small>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              {formatCurrency(opt.impactAnalysis.costReduction)}
                            </div>
                            <small className="text-muted">Cost Savings</small>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              +{formatPercentage(opt.impactAnalysis.serviceImprovement)}
                            </div>
                            <small className="text-muted">Service Level</small>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <button className="btn btn-primary btn-sm me-2">
                          <CheckCircle size={14} className="me-1" />
                          Implement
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

      {selectedTab === 'benchmarks' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Industry Benchmarks</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Current Value</th>
                        <th>Industry Average</th>
                        <th>Top Performer</th>
                        <th>Variance</th>
                        <th>Trend</th>
                        <th>Improvement Potential</th>
                        <th>Source</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {benchmarks.map((benchmark, index) => (
                        <tr key={index}>
                          <td>
                            <strong>{benchmark.metric}</strong>
                          </td>
                          <td>
                            {benchmark.metric.includes('Rate') || benchmark.metric.includes('Efficiency') ? 
                              formatPercentage(benchmark.currentValue) : 
                              benchmark.metric.includes('Revenue') || benchmark.metric.includes('Cost') ?
                              `$${benchmark.currentValue.toFixed(2)}` :
                              benchmark.currentValue.toFixed(1)
                            }
                          </td>
                          <td>
                            {benchmark.metric.includes('Rate') || benchmark.metric.includes('Efficiency') ? 
                              formatPercentage(benchmark.industryAverage) : 
                              benchmark.metric.includes('Revenue') || benchmark.metric.includes('Cost') ?
                              `$${benchmark.industryAverage.toFixed(2)}` :
                              benchmark.industryAverage.toFixed(1)
                            }
                          </td>
                          <td>
                            {benchmark.metric.includes('Rate') || benchmark.metric.includes('Efficiency') ? 
                              formatPercentage(benchmark.topPerformer) : 
                              benchmark.metric.includes('Revenue') || benchmark.metric.includes('Cost') ?
                              `$${benchmark.topPerformer.toFixed(2)}` :
                              benchmark.topPerformer.toFixed(1)
                            }
                          </td>
                          <td>
                            <span className={benchmark.variance >= 0 ? 'text-success' : 'text-danger'}>
                              {benchmark.variance >= 0 ? '+' : ''}{benchmark.variance.toFixed(1)}
                              {benchmark.metric.includes('Rate') || benchmark.metric.includes('Efficiency') ? '%' : ''}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              benchmark.trend === 'above' ? 'bg-success' :
                              benchmark.trend === 'below' ? 'bg-danger' :
                              'bg-info'
                            }`}>
                              {benchmark.trend.replace('_', ' ').toUpperCase()}
                            </span>
                          </td>
                          <td className="text-primary">
                            {formatPercentage(benchmark.improvementPotential)}
                          </td>
                          <td className="small text-muted">
                            {benchmark.benchmarkSource}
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
    </div>
  );
};

export default CapacityUtilizationReports;