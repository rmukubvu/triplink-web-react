import React, { useState, useEffect } from 'react';
import {
  Package,
  Truck,
  Target,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  MapPin,
  DollarSign,
  Zap,
  AlertTriangle,
  CheckCircle,
  Award,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  ArrowUp,
  ArrowDown,
  Calendar,
  Users,
  Route,
  Settings,
  FileText,
  Lightbulb,
  Timer,
  ShieldCheck,
  User
} from 'lucide-react';

interface MatchingMetrics {
  totalLoads: number;
  matchedLoads: number;
  matchingRate: number;
  averageMatchTime: number; // hours
  optimalMatches: number;
  suboptimalMatches: number;
  unmatchedLoads: number;
  utilizationRate: number;
  revenueEfficiency: number;
  costEfficiency: number;
  customerSatisfactionImpact: number;
  improvementOpportunity: number; // percentage
}

interface LoadMatchingData {
  loadId: string;
  loadType: 'full_truckload' | 'less_than_truckload' | 'partial' | 'expedited';
  origin: string;
  destination: string;
  weight: number;
  volume: number;
  revenue: number;
  distance: number;
  pickupDate: string;
  deliveryDate: string;
  requiredVehicleType: string;
  specialRequirements: string[];
  status: 'pending' | 'matched' | 'in_transit' | 'delivered' | 'unmatched';
  matchedVehicleId?: string;
  matchedDriverId?: string;
  matchScore: number; // 0-100
  matchTime: number; // hours
  matchQuality: 'optimal' | 'good' | 'acceptable' | 'poor';
  alternativeMatches: number;
  customerPriority: 'low' | 'medium' | 'high' | 'critical';
  profitMargin: number;
}

interface VehicleUtilization {
  vehicleId: string;
  vehicleNumber: string;
  vehicleType: string;
  capacity: number;
  currentLoad: number;
  utilizationRate: number;
  totalAssignments: number;
  optimalAssignments: number;
  revenue: number;
  distance: number;
  matchScore: number;
  efficiency: 'excellent' | 'good' | 'average' | 'poor';
  availableFrom: string;
  location: string;
  specialCapabilities: string[];
}

interface MatchingEfficiencyByRoute {
  routeId: string;
  routeName: string;
  origin: string;
  destination: string;
  distance: number;
  totalLoads: number;
  matchedLoads: number;
  matchingRate: number;
  averageMatchTime: number;
  optimalMatches: number;
  averageUtilization: number;
  revenuePerMile: number;
  competitiveAdvantage: number;
  improvementPotential: number;
  constraints: string[];
  opportunities: string[];
}

interface MatchingPattern {
  patternId: string;
  patternName: string;
  frequency: number;
  successRate: number;
  averageRevenue: number;
  optimalVehicleTypes: string[];
  seasonality: 'high' | 'medium' | 'low';
  demandTrend: 'increasing' | 'stable' | 'decreasing';
  profitability: number;
  competitorActivity: 'high' | 'medium' | 'low';
  marketShare: number;
  growthOpportunity: number;
}

interface OptimizationRecommendation {
  id: string;
  type: 'vehicle_allocation' | 'route_optimization' | 'load_consolidation' | 'pricing_adjustment' | 'capacity_expansion';
  priority: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  currentState: string;
  recommendedAction: string;
  expectedImpact: {
    utilizationImprovement: number;
    revenueIncrease: number;
    costReduction: number;
    matchingRateImprovement: number;
  };
  implementationEffort: 'low' | 'medium' | 'high';
  timeline: string;
  riskLevel: 'low' | 'medium' | 'high';
  dependencies: string[];
  successMetrics: string[];
}

interface MatchingAlert {
  id: string;
  type: 'unmatched_loads' | 'low_utilization' | 'capacity_shortage' | 'route_congestion' | 'customer_complaint';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedLoads: string[];
  affectedVehicles: string[];
  affectedRoutes: string[];
  impact: string;
  recommendation: string;
  createdAt: string;
  status: 'active' | 'acknowledged' | 'resolved';
  escalated: boolean;
}

interface MatchingPerformanceByPeriod {
  period: string;
  totalLoads: number;
  matchedLoads: number;
  matchingRate: number;
  averageMatchTime: number;
  optimalMatches: number;
  utilizationRate: number;
  revenue: number;
  profitMargin: number;
  customerSatisfaction: number;
  trend: 'up' | 'down' | 'stable';
}

const LoadMatchingEfficiency: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('matchScore');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedLoadType, setSelectedLoadType] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [selectedQuality, setSelectedQuality] = useState<string>('');

  const [metrics, setMetrics] = useState<MatchingMetrics | null>(null);
  const [loads, setLoads] = useState<LoadMatchingData[]>([]);
  const [vehicles, setVehicles] = useState<VehicleUtilization[]>([]);
  const [routeEfficiency, setRouteEfficiency] = useState<MatchingEfficiencyByRoute[]>([]);
  const [patterns, setPatterns] = useState<MatchingPattern[]>([]);
  const [recommendations, setRecommendations] = useState<OptimizationRecommendation[]>([]);
  const [alerts, setAlerts] = useState<MatchingAlert[]>([]);
  const [performanceByPeriod, setPerformanceByPeriod] = useState<MatchingPerformanceByPeriod[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMatchingData();
  }, [selectedPeriod]);

  const loadMatchingData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMetrics({
        totalLoads: 847,
        matchedLoads: 692,
        matchingRate: 81.7,
        averageMatchTime: 3.4,
        optimalMatches: 456,
        suboptimalMatches: 236,
        unmatchedLoads: 155,
        utilizationRate: 78.3,
        revenueEfficiency: 87.5,
        costEfficiency: 82.1,
        customerSatisfactionImpact: 4.2,
        improvementOpportunity: 15.8
      });

      setPerformanceByPeriod([
        { period: '2024-07-28', totalLoads: 125, matchedLoads: 98, matchingRate: 78.4, averageMatchTime: 4.2, optimalMatches: 65, utilizationRate: 76.5, revenue: 125000, profitMargin: 23.4, customerSatisfaction: 4.1, trend: 'stable' },
        { period: '2024-07-29', totalLoads: 118, matchedLoads: 94, matchingRate: 79.7, averageMatchTime: 3.8, optimalMatches: 62, utilizationRate: 78.2, revenue: 128000, profitMargin: 24.1, customerSatisfaction: 4.2, trend: 'up' },
        { period: '2024-07-30', totalLoads: 132, matchedLoads: 109, matchingRate: 82.6, averageMatchTime: 3.2, optimalMatches: 74, utilizationRate: 80.1, revenue: 135000, profitMargin: 25.8, customerSatisfaction: 4.3, trend: 'up' },
        { period: '2024-07-31', totalLoads: 121, matchedLoads: 102, matchingRate: 84.3, averageMatchTime: 2.9, optimalMatches: 71, utilizationRate: 81.5, revenue: 142000, profitMargin: 26.2, customerSatisfaction: 4.4, trend: 'up' },
        { period: '2024-08-01', totalLoads: 128, matchedLoads: 107, matchingRate: 83.6, averageMatchTime: 3.1, optimalMatches: 73, utilizationRate: 79.8, revenue: 138000, profitMargin: 25.1, customerSatisfaction: 4.2, trend: 'down' },
        { period: '2024-08-02', totalLoads: 115, matchedLoads: 89, matchingRate: 77.4, averageMatchTime: 4.5, optimalMatches: 58, utilizationRate: 75.3, revenue: 118000, profitMargin: 22.7, customerSatisfaction: 3.9, trend: 'down' },
        { period: '2024-08-03', totalLoads: 108, matchedLoads: 93, matchingRate: 86.1, averageMatchTime: 2.7, optimalMatches: 67, utilizationRate: 83.2, revenue: 148000, profitMargin: 27.3, customerSatisfaction: 4.5, trend: 'up' }
      ]);

      setLoads([
        {
          loadId: 'LD001',
          loadType: 'full_truckload',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          weight: 42000,
          volume: 2800,
          revenue: 3200,
          distance: 372,
          pickupDate: '2024-08-04T08:00:00Z',
          deliveryDate: '2024-08-04T18:00:00Z',
          requiredVehicleType: 'Dry Van',
          specialRequirements: ['Expedited', 'GPS Tracking'],
          status: 'matched',
          matchedVehicleId: 'VH001',
          matchedDriverId: 'DR001',
          matchScore: 92,
          matchTime: 1.5,
          matchQuality: 'optimal',
          alternativeMatches: 3,
          customerPriority: 'high',
          profitMargin: 28.5
        },
        {
          loadId: 'LD002',
          loadType: 'less_than_truckload',
          origin: 'San Francisco, CA',
          destination: 'Sacramento, CA',
          weight: 8500,
          volume: 450,
          revenue: 850,
          distance: 87,
          pickupDate: '2024-08-04T10:00:00Z',
          deliveryDate: '2024-08-04T14:00:00Z',
          requiredVehicleType: 'Box Truck',
          specialRequirements: ['Fragile Handling'],
          status: 'pending',
          matchScore: 65,
          matchTime: 8.2,
          matchQuality: 'acceptable',
          alternativeMatches: 1,
          customerPriority: 'medium',
          profitMargin: 15.3
        },
        {
          loadId: 'LD003',
          loadType: 'expedited',
          origin: 'Portland, OR',
          destination: 'Seattle, WA',
          weight: 12000,
          volume: 800,
          revenue: 1800,
          distance: 173,
          pickupDate: '2024-08-04T06:00:00Z',
          deliveryDate: '2024-08-04T12:00:00Z',
          requiredVehicleType: 'Refrigerated',
          specialRequirements: ['Temperature Control', 'Rush Delivery'],
          status: 'unmatched',
          matchScore: 0,
          matchTime: 12.5,
          matchQuality: 'poor',
          alternativeMatches: 0,
          customerPriority: 'critical',
          profitMargin: 0
        }
      ]);

      setVehicles([
        {
          vehicleId: 'VH001',
          vehicleNumber: 'TL-001',
          vehicleType: 'Dry Van',
          capacity: 45000,
          currentLoad: 42000,
          utilizationRate: 93.3,
          totalAssignments: 23,
          optimalAssignments: 21,
          revenue: 68000,
          distance: 12500,
          matchScore: 89,
          efficiency: 'excellent',
          availableFrom: '2024-08-04T19:00:00Z',
          location: 'Phoenix, AZ',
          specialCapabilities: ['GPS Tracking', 'Electronic Logging']
        },
        {
          vehicleId: 'VH002',
          vehicleNumber: 'TL-002',
          vehicleType: 'Box Truck',
          capacity: 15000,
          currentLoad: 8500,
          utilizationRate: 56.7,
          totalAssignments: 18,
          optimalAssignments: 12,
          revenue: 28000,
          distance: 8200,
          matchScore: 62,
          efficiency: 'average',
          availableFrom: '2024-08-04T15:00:00Z',
          location: 'Sacramento, CA',
          specialCapabilities: ['Lift Gate', 'Inside Delivery']
        },
        {
          vehicleId: 'VH003',
          vehicleNumber: 'TL-003',
          vehicleType: 'Refrigerated',
          capacity: 35000,
          currentLoad: 0,
          utilizationRate: 45.2,
          totalAssignments: 12,
          optimalAssignments: 8,
          revenue: 22000,
          distance: 6800,
          matchScore: 45,
          efficiency: 'poor',
          availableFrom: '2024-08-04T08:00:00Z',
          location: 'Seattle, WA',
          specialCapabilities: ['Temperature Control', 'Multi-Temperature Zones']
        }
      ]);

      setRouteEfficiency([
        {
          routeId: 'RT001',
          routeName: 'LA-Phoenix Corridor',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          distance: 372,
          totalLoads: 145,
          matchedLoads: 132,
          matchingRate: 91.0,
          averageMatchTime: 2.1,
          optimalMatches: 98,
          averageUtilization: 87.5,
          revenuePerMile: 8.6,
          competitiveAdvantage: 12.3,
          improvementPotential: 8.5,
          constraints: ['Limited vehicle availability during peak hours'],
          opportunities: ['Expand dry van fleet', 'Add dedicated expedited service']
        },
        {
          routeId: 'RT002',
          routeName: 'SF Bay Area Network',
          origin: 'San Francisco, CA',
          destination: 'Oakland, CA',
          distance: 25,
          totalLoads: 89,
          matchedLoads: 67,
          matchingRate: 75.3,
          averageMatchTime: 5.8,
          optimalMatches: 42,
          averageUtilization: 68.2,
          revenuePerMile: 15.4,
          competitiveAdvantage: -3.2,
          improvementPotential: 24.7,
          constraints: ['Traffic congestion', 'Limited parking', 'High fuel costs'],
          opportunities: ['Implement time-based routing', 'Add smaller vehicles for urban delivery']
        }
      ]);

      setPatterns([
        {
          patternId: 'PT001',
          patternName: 'Monday Morning Express',
          frequency: 45,
          successRate: 92.3,
          averageRevenue: 2800,
          optimalVehicleTypes: ['Dry Van', 'Flatbed'],
          seasonality: 'high',
          demandTrend: 'increasing',
          profitability: 28.5,
          competitorActivity: 'medium',
          marketShare: 34.2,
          growthOpportunity: 15.8
        },
        {
          patternId: 'PT002',
          patternName: 'Friday Retail Rush',
          frequency: 67,
          successRate: 88.1,
          averageRevenue: 1950,
          optimalVehicleTypes: ['Box Truck', 'Straight Truck'],
          seasonality: 'medium',
          demandTrend: 'stable',
          profitability: 22.1,
          competitorActivity: 'high',
          marketShare: 28.7,
          growthOpportunity: 8.3
        }
      ]);

      setRecommendations([
        {
          id: 'RC001',
          type: 'vehicle_allocation',
          priority: 'high',
          title: 'Optimize Refrigerated Fleet Utilization',
          description: 'Refrigerated vehicles showing consistently low utilization rates',
          currentState: 'Average utilization: 45.2%, Revenue efficiency: 62%',
          recommendedAction: 'Reallocate refrigerated vehicles to temperature-sensitive routes and consider subletting excess capacity',
          expectedImpact: {
            utilizationImprovement: 18.5,
            revenueIncrease: 24000,
            costReduction: 8500,
            matchingRateImprovement: 12.3
          },
          implementationEffort: 'medium',
          timeline: '2-3 weeks',
          riskLevel: 'low',
          dependencies: ['Driver training for temperature-controlled loads', 'Customer agreement modifications'],
          successMetrics: ['Utilization rate >70%', 'Revenue per mile >$12', 'Customer satisfaction >4.0']
        },
        {
          id: 'RC002',
          type: 'load_consolidation',
          priority: 'medium',
          title: 'Improve LTL Consolidation Efficiency',
          description: 'Multiple LTL loads on similar routes not being consolidated effectively',
          currentState: 'LTL matching rate: 65%, Average load factor: 58%',
          recommendedAction: 'Implement advanced consolidation algorithms and extend matching time windows',
          expectedImpact: {
            utilizationImprovement: 22.1,
            revenueIncrease: 35000,
            costReduction: 12000,
            matchingRateImprovement: 15.7
          },
          implementationEffort: 'high',
          timeline: '4-6 weeks',
          riskLevel: 'medium',
          dependencies: ['System upgrade', 'Customer notification process', 'Staff training'],
          successMetrics: ['LTL matching rate >80%', 'Load factor >75%', 'Cost per mile <$1.85']
        }
      ]);

      setAlerts([
        {
          id: 'MA001',
          type: 'unmatched_loads',
          severity: 'high',
          title: 'Critical Load Unmatched for 12+ Hours',
          description: 'Expedited load LD003 remains unmatched despite critical priority',
          affectedLoads: ['LD003'],
          affectedVehicles: [],
          affectedRoutes: ['RT005'],
          impact: 'Customer SLA breach risk, potential $5,000 penalty',
          recommendation: 'Consider emergency subcontracting or vehicle repositioning',
          createdAt: '2024-08-03T20:30:00Z',
          status: 'active',
          escalated: true
        },
        {
          id: 'MA002',
          type: 'low_utilization',
          severity: 'medium',
          title: 'Multiple Vehicles Below 60% Utilization',
          description: '5 vehicles consistently showing low utilization rates',
          affectedLoads: [],
          affectedVehicles: ['VH003', 'VH007', 'VH012', 'VH018', 'VH024'],
          affectedRoutes: ['RT002', 'RT008'],
          impact: 'Reduced profitability, increased cost per mile',
          recommendation: 'Review route assignments and consider fleet optimization',
          createdAt: '2024-08-03T14:15:00Z',
          status: 'acknowledged',
          escalated: false
        }
      ]);

    } catch (error) {
      console.error('Error loading matching data:', error);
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

  const formatTime = (hours: number): string => {
    if (hours < 1) {
      return `${Math.round(hours * 60)}m`;
    }
    return `${hours.toFixed(1)}h`;
  };

  const getMatchQualityColor = (quality: string): string => {
    switch (quality) {
      case 'optimal': return 'text-success';
      case 'good': return 'text-info';
      case 'acceptable': return 'text-warning';
      case 'poor': return 'text-danger';
      default: return 'text-muted';
    }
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

  const getPriorityBadgeClass = (priority: string): string => {
    switch (priority) {
      case 'low': return 'badge bg-secondary';
      case 'medium': return 'badge bg-warning';
      case 'high': return 'badge bg-danger';
      case 'critical': return 'badge bg-dark';
      default: return 'badge bg-secondary';
    }
  };

  const getStatusBadgeClass = (status: string): string => {
    switch (status) {
      case 'pending': return 'badge bg-warning';
      case 'matched': return 'badge bg-success';
      case 'in_transit': return 'badge bg-info';
      case 'delivered': return 'badge bg-primary';
      case 'unmatched': return 'badge bg-danger';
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

  if (loading) {
    return (
      <div className="container-fluid py-4">
        <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted">Loading load matching analytics...</p>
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
            <Target className="me-2" size={28} />
            Load Matching Efficiency
          </h2>
          <p className="text-muted">Analyze load-to-vehicle matching performance and optimization opportunities</p>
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
          <button className="btn btn-outline-secondary btn-sm me-2" onClick={loadMatchingData}>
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
                    <p className="card-text text-muted mb-1">Matching Rate</p>
                    <h4 className="mb-1 text-primary">
                      {formatPercentage(metrics.matchingRate)}
                    </h4>
                    <small className="text-muted">
                      {metrics.matchedLoads} of {metrics.totalLoads} loads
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
                    <p className="card-text text-muted mb-1">Avg Match Time</p>
                    <h4 className="mb-1">{formatTime(metrics.averageMatchTime)}</h4>
                    <small className="text-muted">
                      {metrics.optimalMatches} optimal matches
                    </small>
                  </div>
                  <div className="text-info">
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
                    <p className="card-text text-muted mb-1">Utilization Rate</p>
                    <h4 className="mb-1">{formatPercentage(metrics.utilizationRate)}</h4>
                    <small className="text-muted">
                      Fleet efficiency
                    </small>
                  </div>
                  <div className="text-success">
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
                    <p className="card-text text-muted mb-1">Revenue Efficiency</p>
                    <h4 className="mb-1">{formatPercentage(metrics.revenueEfficiency)}</h4>
                    <small className="text-success">
                      <ArrowUp size={14} /> +{metrics.improvementOpportunity}% potential
                    </small>
                  </div>
                  <div className="text-warning">
                    <DollarSign size={24} />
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
                  Matching Alerts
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
                className={`nav-link ${selectedTab === 'loads' ? 'active' : ''}`}
                onClick={() => setSelectedTab('loads')}
              >
                <Package size={16} className="me-1" />
                Load Analysis
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'vehicles' ? 'active' : ''}`}
                onClick={() => setSelectedTab('vehicles')}
              >
                <Truck size={16} className="me-1" />
                Vehicle Utilization
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'routes' ? 'active' : ''}`}
                onClick={() => setSelectedTab('routes')}
              >
                <Route size={16} className="me-1" />
                Route Efficiency
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'patterns' ? 'active' : ''}`}
                onClick={() => setSelectedTab('patterns')}
              >
                <BarChart3 size={16} className="me-1" />
                Load Patterns
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'recommendations' ? 'active' : ''}`}
                onClick={() => setSelectedTab('recommendations')}
              >
                <Lightbulb size={16} className="me-1" />
                Recommendations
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
                <h6 className="mb-0">Matching Performance Trend</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Matched</th>
                        <th>Rate</th>
                        <th>Avg Time</th>
                        <th>Utilization</th>
                        <th>Revenue</th>
                        <th>Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {performanceByPeriod.map(period => (
                        <tr key={period.period}>
                          <td>{new Date(period.period).toLocaleDateString()}</td>
                          <td>{period.totalLoads}</td>
                          <td>{period.matchedLoads}</td>
                          <td className="text-primary">
                            {formatPercentage(period.matchingRate)}
                          </td>
                          <td>{formatTime(period.averageMatchTime)}</td>
                          <td>{formatPercentage(period.utilizationRate)}</td>
                          <td>{formatCurrency(period.revenue)}</td>
                          <td>
                            {period.trend === 'up' && <ArrowUp size={16} className="text-success" />}
                            {period.trend === 'down' && <ArrowDown size={16} className="text-danger" />}
                            {period.trend === 'stable' && <span className="text-muted">—</span>}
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
                <h6 className="mb-0">Match Quality Distribution</h6>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-success">Optimal</span>
                    <span>{metrics?.optimalMatches || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${((metrics?.optimalMatches || 0) / (metrics?.matchedLoads || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-warning">Suboptimal</span>
                    <span>{metrics?.suboptimalMatches || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-warning"
                      style={{ width: `${((metrics?.suboptimalMatches || 0) / (metrics?.matchedLoads || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-danger">Unmatched</span>
                    <span>{metrics?.unmatchedLoads || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-danger"
                      style={{ width: `${((metrics?.unmatchedLoads || 0) / (metrics?.totalLoads || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'loads' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Load Matching Analysis</h6>
                <div className="d-flex gap-2">
                  <select
                    className="form-select form-select-sm"
                    value={selectedLoadType}
                    onChange={(e) => setSelectedLoadType(e.target.value)}
                    style={{ width: '150px' }}
                  >
                    <option value="">All Load Types</option>
                    <option value="full_truckload">Full Truckload</option>
                    <option value="less_than_truckload">LTL</option>
                    <option value="partial">Partial</option>
                    <option value="expedited">Expedited</option>
                  </select>
                  <select
                    className="form-select form-select-sm"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    style={{ width: '120px' }}
                  >
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="matched">Matched</option>
                    <option value="unmatched">Unmatched</option>
                  </select>
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search loads..."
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
                        <th>Load ID</th>
                        <th>Type</th>
                        <th>Route</th>
                        <th>Weight/Volume</th>
                        <th>Revenue</th>
                        <th>Priority</th>
                        <th>Match Score</th>
                        <th>Match Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loads
                        .filter(load => 
                          (!searchTerm || load.loadId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           load.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           load.destination.toLowerCase().includes(searchTerm.toLowerCase())) &&
                          (!selectedLoadType || load.loadType === selectedLoadType) &&
                          (!selectedStatus || load.status === selectedStatus)
                        )
                        .map(load => (
                        <tr key={load.loadId}>
                          <td>
                            <strong>{load.loadId}</strong>
                          </td>
                          <td>
                            <span className="badge bg-info">
                              {load.loadType.replace('_', ' ').toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <MapPin size={14} className="me-1 text-muted" />
                              <div className="small">
                                {load.origin} →<br />
                                {load.destination}
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="small">
                              {(load.weight / 1000).toFixed(1)}k lbs<br />
                              {load.volume} ft³
                            </div>
                          </td>
                          <td>{formatCurrency(load.revenue)}</td>
                          <td>
                            <span className={getPriorityBadgeClass(load.customerPriority)}>
                              {load.customerPriority.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className={`progress-bar ${
                                    load.matchScore >= 80 ? 'bg-success' :
                                    load.matchScore >= 60 ? 'bg-warning' :
                                    'bg-danger'
                                  }`}
                                  style={{ width: `${load.matchScore}%` }}
                                ></div>
                              </div>
                              {load.matchScore}
                            </div>
                          </td>
                          <td>{formatTime(load.matchTime)}</td>
                          <td>
                            <span className={getStatusBadgeClass(load.status)}>
                              {load.status.toUpperCase()}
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

      {selectedTab === 'vehicles' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Vehicle Utilization Analysis</h6>
                <div className="d-flex gap-2">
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
                        <th>Capacity</th>
                        <th>Current Load</th>
                        <th>Utilization</th>
                        <th>Assignments</th>
                        <th>Revenue</th>
                        <th>Efficiency</th>
                        <th>Available From</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles
                        .filter(vehicle => 
                          !searchTerm || 
                          vehicle.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vehicle.vehicleType.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(vehicle => (
                        <tr key={vehicle.vehicleId}>
                          <td>
                            <strong>{vehicle.vehicleNumber}</strong>
                          </td>
                          <td>{vehicle.vehicleType}</td>
                          <td>{(vehicle.capacity / 1000).toFixed(1)}k lbs</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className={`progress-bar ${
                                    vehicle.utilizationRate >= 80 ? 'bg-success' :
                                    vehicle.utilizationRate >= 60 ? 'bg-warning' :
                                    'bg-danger'
                                  }`}
                                  style={{ width: `${vehicle.utilizationRate}%` }}
                                ></div>
                              </div>
                              {(vehicle.currentLoad / 1000).toFixed(1)}k
                            </div>
                          </td>
                          <td className={
                            vehicle.utilizationRate >= 80 ? 'text-success' :
                            vehicle.utilizationRate >= 60 ? 'text-warning' :
                            'text-danger'
                          }>
                            {formatPercentage(vehicle.utilizationRate)}
                          </td>
                          <td>
                            <div className="small">
                              Total: {vehicle.totalAssignments}<br />
                              Optimal: {vehicle.optimalAssignments}
                            </div>
                          </td>
                          <td>{formatCurrency(vehicle.revenue)}</td>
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
                            <div className="small">
                              {new Date(vehicle.availableFrom).toLocaleString()}<br />
                              <MapPin size={12} className="me-1" />
                              {vehicle.location}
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
                <h6 className="mb-0">Route Matching Efficiency</h6>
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
                        <th>Loads</th>
                        <th>Matching Rate</th>
                        <th>Avg Match Time</th>
                        <th>Utilization</th>
                        <th>Revenue/Mile</th>
                        <th>vs Competitors</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {routeEfficiency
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
                          <td>
                            <div className="small">
                              Total: {route.totalLoads}<br />
                              Matched: {route.matchedLoads}
                            </div>
                          </td>
                          <td className={
                            route.matchingRate >= 90 ? 'text-success' :
                            route.matchingRate >= 75 ? 'text-warning' :
                            'text-danger'
                          }>
                            {formatPercentage(route.matchingRate)}
                          </td>
                          <td>{formatTime(route.averageMatchTime)}</td>
                          <td>{formatPercentage(route.averageUtilization)}</td>
                          <td>${route.revenuePerMile.toFixed(2)}</td>
                          <td>
                            <span className={route.competitiveAdvantage >= 0 ? 'text-success' : 'text-danger'}>
                              {route.competitiveAdvantage >= 0 ? '+' : ''}{route.competitiveAdvantage.toFixed(1)}%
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
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Load Matching Patterns</h6>
                <div className="d-flex gap-2">
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search patterns..."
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
                        <th>Pattern Name</th>
                        <th>Frequency</th>
                        <th>Success Rate</th>
                        <th>Avg Revenue</th>
                        <th>Vehicle Types</th>
                        <th>Seasonality</th>
                        <th>Demand Trend</th>
                        <th>Market Share</th>
                        <th>Growth Opportunity</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patterns
                        .filter(pattern => 
                          !searchTerm || 
                          pattern.patternName.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(pattern => (
                        <tr key={pattern.patternId}>
                          <td>
                            <strong>{pattern.patternName}</strong>
                          </td>
                          <td>{pattern.frequency}</td>
                          <td className="text-success">
                            {formatPercentage(pattern.successRate)}
                          </td>
                          <td>{formatCurrency(pattern.averageRevenue)}</td>
                          <td>
                            <div className="small">
                              {pattern.optimalVehicleTypes.map((type, index) => (
                                <span key={index} className="badge bg-secondary me-1">
                                  {type}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td>
                            <span className={`badge ${
                              pattern.seasonality === 'high' ? 'bg-danger' :
                              pattern.seasonality === 'medium' ? 'bg-warning' :
                              'bg-success'
                            }`}>
                              {pattern.seasonality.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              pattern.demandTrend === 'increasing' ? 'bg-success' :
                              pattern.demandTrend === 'stable' ? 'bg-info' :
                              'bg-warning'
                            }`}>
                              {pattern.demandTrend}
                            </span>
                          </td>
                          <td>{formatPercentage(pattern.marketShare)}</td>
                          <td className="text-primary">
                            {formatPercentage(pattern.growthOpportunity)}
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

      {selectedTab === 'recommendations' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Optimization Recommendations</h6>
              </div>
              <div className="card-body">
                {recommendations.map(rec => (
                  <div key={rec.id} className="card mb-3">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-2">
                            <span className={getPriorityBadgeClass(rec.priority)}>{rec.priority}</span>
                            <h6 className="mb-0 ms-2">{rec.title}</h6>
                          </div>
                          <p className="text-muted mb-2">{rec.description}</p>
                          <div className="row">
                            <div className="col-md-6">
                              <small className="text-muted">
                                <strong>Current State:</strong> {rec.currentState}
                              </small>
                            </div>
                            <div className="col-md-6">
                              <small className="text-muted">
                                <strong>Recommended Action:</strong> {rec.recommendedAction}
                              </small>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <div className="small text-muted">
                            Timeline: {rec.timeline}<br />
                            Risk: <span className={`badge ${
                              rec.riskLevel === 'low' ? 'bg-success' :
                              rec.riskLevel === 'medium' ? 'bg-warning' :
                              'bg-danger'
                            }`}>{rec.riskLevel}</span>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              +{formatPercentage(rec.expectedImpact.utilizationImprovement)}
                            </div>
                            <small className="text-muted">Utilization</small>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              {formatCurrency(rec.expectedImpact.revenueIncrease)}
                            </div>
                            <small className="text-muted">Revenue</small>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              {formatCurrency(rec.expectedImpact.costReduction)}
                            </div>
                            <small className="text-muted">Cost Savings</small>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="text-center">
                            <div className="h6 text-success mb-0">
                              +{formatPercentage(rec.expectedImpact.matchingRateImprovement)}
                            </div>
                            <small className="text-muted">Matching Rate</small>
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
    </div>
  );
};

export default LoadMatchingEfficiency;