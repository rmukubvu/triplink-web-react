import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Users,
  Truck,
  Route,
  Calendar,
  MapPin,
  Clock,
  Award,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  AlertTriangle,
  Zap,
  Star,
  ThumbsUp,
  FileText,
  Timer,
  CreditCard
} from 'lucide-react';

interface RevenueMetrics {
  totalRevenue: number;
  revenueGrowth: number;
  averageRevenuePerTrip: number;
  averageRevenuePerMile: number;
  averageRevenuePerCustomer: number;
  averageRevenuePerVehicle: number;
  revenuePerDriver: number;
  recurringRevenue: number;
  newCustomerRevenue: number;
  customerRetentionRate: number;
  averageContractValue: number;
  seasonalityFactor: number;
}

interface RevenueByPeriod {
  period: string;
  revenue: number;
  trips: number;
  customers: number;
  growth: number;
  averageTrip: number;
  trend: 'up' | 'down' | 'stable';
}

interface RevenueByCustomer {
  customerId: string;
  customerName: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  totalRevenue: number;
  trips: number;
  averageTrip: number;
  growth: number;
  lastTrip: string;
  contractValue: number;
  paymentTerms: number;
  satisfactionScore: number;
  retentionRisk: 'low' | 'medium' | 'high';
  lifetime: number;
}

interface RevenueByVehicle {
  vehicleId: string;
  vehicleNumber: string;
  make: string;
  model: string;
  totalRevenue: number;
  trips: number;
  miles: number;
  utilizationRate: number;
  revenuePerMile: number;
  revenuePerTrip: number;
  revenuePerHour: number;
  efficiency: number;
  seasonality: number;
}

interface RevenueByRoute {
  routeId: string;
  routeName: string;
  origin: string;
  destination: string;
  distance: number;
  totalRevenue: number;
  trips: number;
  averageRevenue: number;
  revenuePerMile: number;
  demand: 'low' | 'medium' | 'high';
  competition: number;
  profitability: number;
  seasonality: number;
  growth: number;
}

interface RevenueByDriver {
  driverId: string;
  driverName: string;
  totalRevenue: number;
  trips: number;
  miles: number;
  hours: number;
  revenuePerTrip: number;
  revenuePerMile: number;
  revenuePerHour: number;
  customerRating: number;
  efficiency: number;
  bonus: number;
}

interface RevenueByService {
  serviceType: string;
  revenue: number;
  trips: number;
  averagePrice: number;
  margin: number;
  demand: number;
  growth: number;
  marketShare: number;
}

interface RevenueOpportunity {
  id: string;
  type: 'pricing' | 'volume' | 'service' | 'market' | 'retention';
  title: string;
  description: string;
  currentRevenue: number;
  potentialRevenue: number;
  revenueIncrease: number;
  probability: number;
  timeframe: string;
  effort: 'low' | 'medium' | 'high';
  priority: 'low' | 'medium' | 'high' | 'critical';
  requirements: string[];
  risks: string[];
  expectedROI: number;
  status: 'identified' | 'analyzing' | 'approved' | 'implementing' | 'completed';
}

interface RevenueForecasting {
  period: string;
  forecastRevenue: number;
  confidence: number;
  factors: {
    seasonal: number;
    trend: number;
    market: number;
    capacity: number;
  };
  scenarios: {
    optimistic: number;
    realistic: number;
    pessimistic: number;
  };
}

const RevenueAnalytics: React.FC = () => {
  const [metrics, setMetrics] = useState<RevenueMetrics | null>(null);
  const [periodRevenue, setPeriodRevenue] = useState<RevenueByPeriod[]>([]);
  const [customerRevenue, setCustomerRevenue] = useState<RevenueByCustomer[]>([]);
  const [vehicleRevenue, setVehicleRevenue] = useState<RevenueByVehicle[]>([]);
  const [routeRevenue, setRouteRevenue] = useState<RevenueByRoute[]>([]);
  const [driverRevenue, setDriverRevenue] = useState<RevenueByDriver[]>([]);
  const [serviceRevenue, setServiceRevenue] = useState<RevenueByService[]>([]);
  const [opportunities, setOpportunities] = useState<RevenueOpportunity[]>([]);
  const [forecasting, setForecasting] = useState<RevenueForecasting[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCustomer, setFilterCustomer] = useState<string>('all');
  const [filterVehicle, setFilterVehicle] = useState<string>('all');
  const [filterService, setFilterService] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'customers' | 'vehicles' | 'routes' | 'drivers' | 'services' | 'opportunities' | 'forecast'>('overview');
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().setMonth(new Date().getMonth() - 3)),
    to: new Date()
  });

  useEffect(() => {
    loadRevenueData();
  }, [dateRange]);

  const loadRevenueData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadMetrics(),
        loadPeriodRevenue(),
        loadCustomerRevenue(),
        loadVehicleRevenue(),
        loadRouteRevenue(),
        loadDriverRevenue(),
        loadServiceRevenue(),
        loadOpportunities(),
        loadForecasting()
      ]);
    } catch (error) {
      console.error('Failed to load revenue analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMetrics = async () => {
    const mockMetrics: RevenueMetrics = {
      totalRevenue: 485600,
      revenueGrowth: 12.5,
      averageRevenuePerTrip: 1245.80,
      averageRevenuePerMile: 2.85,
      averageRevenuePerCustomer: 18650.00,
      averageRevenuePerVehicle: 24280.00,
      revenuePerDriver: 22100.00,
      recurringRevenue: 368400,
      newCustomerRevenue: 117200,
      customerRetentionRate: 87.5,
      averageContractValue: 42500,
      seasonalityFactor: 1.15
    };
    setMetrics(mockMetrics);
  };

  const loadPeriodRevenue = async () => {
    const mockPeriods: RevenueByPeriod[] = [
      {
        period: '2024-01',
        revenue: 145680,
        trips: 125,
        customers: 18,
        growth: 8.2,
        averageTrip: 1165.44,
        trend: 'up'
      },
      {
        period: '2024-02',
        revenue: 158920,
        trips: 132,
        customers: 21,
        growth: 9.1,
        averageTrip: 1204.09,
        trend: 'up'
      },
      {
        period: '2024-03',
        revenue: 181000,
        trips: 143,
        customers: 24,
        growth: 13.9,
        averageTrip: 1265.73,
        trend: 'up'
      }
    ];
    setPeriodRevenue(mockPeriods);
  };

  const loadCustomerRevenue = async () => {
    const mockCustomers: RevenueByCustomer[] = [
      {
        customerId: 'CUST-101',
        customerName: 'ABC Logistics Corp',
        tier: 'gold',
        totalRevenue: 85600,
        trips: 45,
        averageTrip: 1902.22,
        growth: 15.8,
        lastTrip: '2024-03-15T00:00:00Z',
        contractValue: 125000,
        paymentTerms: 30,
        satisfactionScore: 4.6,
        retentionRisk: 'low',
        lifetime: 24
      },
      {
        customerId: 'CUST-205',
        customerName: 'XYZ Distribution',
        tier: 'silver',
        totalRevenue: 62400,
        trips: 38,
        averageTrip: 1642.11,
        growth: 8.3,
        lastTrip: '2024-03-12T00:00:00Z',
        contractValue: 85000,
        paymentTerms: 45,
        satisfactionScore: 4.2,
        retentionRisk: 'medium',
        lifetime: 18
      },
      {
        customerId: 'CUST-308',
        customerName: 'FastTrack Shipping',
        tier: 'platinum',
        totalRevenue: 128500,
        trips: 68,
        averageTrip: 1889.71,
        growth: 22.1,
        lastTrip: '2024-03-14T00:00:00Z',
        contractValue: 185000,
        paymentTerms: 15,
        satisfactionScore: 4.8,
        retentionRisk: 'low',
        lifetime: 36
      },
      {
        customerId: 'CUST-412',
        customerName: 'Global Trade Partners',
        tier: 'bronze',
        totalRevenue: 38200,
        trips: 28,
        averageTrip: 1364.29,
        growth: -5.2,
        lastTrip: '2024-03-08T00:00:00Z',
        contractValue: 45000,
        paymentTerms: 60,
        satisfactionScore: 3.8,
        retentionRisk: 'high',
        lifetime: 12
      }
    ];
    setCustomerRevenue(mockCustomers);
  };

  const loadVehicleRevenue = async () => {
    const mockVehicles: RevenueByVehicle[] = [
      {
        vehicleId: 'VH-001',
        vehicleNumber: 'TL-001',
        make: 'Freightliner',
        model: 'Cascadia',
        totalRevenue: 28500,
        trips: 22,
        miles: 12500,
        utilizationRate: 87.5,
        revenuePerMile: 2.28,
        revenuePerTrip: 1295.45,
        revenuePerHour: 38.50,
        efficiency: 92.3,
        seasonality: 1.12
      },
      {
        vehicleId: 'VH-002',
        vehicleNumber: 'TL-002',
        make: 'Peterbilt',
        model: '579',
        totalRevenue: 31200,
        trips: 25,
        miles: 13800,
        utilizationRate: 78.2,
        revenuePerMile: 2.26,
        revenuePerTrip: 1248.00,
        revenuePerHour: 36.80,
        efficiency: 85.1,
        seasonality: 1.08
      },
      {
        vehicleId: 'VH-003',
        vehicleNumber: 'TL-003',
        make: 'Kenworth',
        model: 'T680',
        totalRevenue: 35800,
        trips: 28,
        miles: 15200,
        utilizationRate: 92.1,
        revenuePerMile: 2.36,
        revenuePerTrip: 1278.57,
        revenuePerHour: 42.20,
        efficiency: 96.8,
        seasonality: 1.18
      }
    ];
    setVehicleRevenue(mockVehicles);
  };

  const loadRouteRevenue = async () => {
    const mockRoutes: RevenueByRoute[] = [
      {
        routeId: 'RT-NYC-BOS',
        routeName: 'NYC to Boston Express',
        origin: 'New York, NY',
        destination: 'Boston, MA',
        distance: 215,
        totalRevenue: 42800,
        trips: 18,
        averageRevenue: 2377.78,
        revenuePerMile: 11.06,
        demand: 'high',
        competition: 7.2,
        profitability: 28.5,
        seasonality: 1.25,
        growth: 18.3
      },
      {
        routeId: 'RT-LA-SF',
        routeName: 'LA to San Francisco',
        origin: 'Los Angeles, CA',
        destination: 'San Francisco, CA',
        distance: 382,
        totalRevenue: 38600,
        trips: 15,
        averageRevenue: 2573.33,
        revenuePerMile: 6.73,
        demand: 'medium',
        competition: 8.5,
        profitability: 22.1,
        seasonality: 1.08,
        growth: 12.7
      },
      {
        routeId: 'RT-CHI-DET',
        routeName: 'Chicago to Detroit',
        origin: 'Chicago, IL',
        destination: 'Detroit, MI',
        distance: 282,
        totalRevenue: 35200,
        trips: 16,
        averageRevenue: 2200.00,
        revenuePerMile: 7.80,
        demand: 'medium',
        competition: 6.8,
        profitability: 32.4,
        seasonality: 0.95,
        growth: 8.9
      },
      {
        routeId: 'RT-DAL-HOU',
        routeName: 'Dallas to Houston',
        origin: 'Dallas, TX',
        destination: 'Houston, TX',
        distance: 239,
        totalRevenue: 29400,
        trips: 14,
        averageRevenue: 2100.00,
        revenuePerMile: 8.79,
        demand: 'high',
        competition: 9.2,
        profitability: 26.8,
        seasonality: 1.15,
        growth: 15.2
      }
    ];
    setRouteRevenue(mockRoutes);
  };

  const loadDriverRevenue = async () => {
    const mockDrivers: RevenueByDriver[] = [
      {
        driverId: 'DR-001',
        driverName: 'John Smith',
        totalRevenue: 28500,
        trips: 22,
        miles: 12500,
        hours: 180,
        revenuePerTrip: 1295.45,
        revenuePerMile: 2.28,
        revenuePerHour: 158.33,
        customerRating: 4.8,
        efficiency: 94.2,
        bonus: 1200
      },
      {
        driverId: 'DR-002',
        driverName: 'Mike Johnson',
        totalRevenue: 31200,
        trips: 25,
        miles: 13800,
        hours: 195,
        revenuePerTrip: 1248.00,
        revenuePerMile: 2.26,
        revenuePerHour: 160.00,
        customerRating: 4.6,
        efficiency: 91.8,
        bonus: 1400
      },
      {
        driverId: 'DR-003',
        driverName: 'Sarah Davis',
        totalRevenue: 35800,
        trips: 28,
        miles: 15200,
        hours: 170,
        revenuePerTrip: 1278.57,
        revenuePerMile: 2.36,
        revenuePerHour: 210.59,
        customerRating: 4.9,
        efficiency: 97.5,
        bonus: 1800
      }
    ];
    setDriverRevenue(mockDrivers);
  };

  const loadServiceRevenue = async () => {
    const mockServices: RevenueByService[] = [
      {
        serviceType: 'Express Delivery',
        revenue: 185600,
        trips: 85,
        averagePrice: 2183.53,
        margin: 32.5,
        demand: 95,
        growth: 18.7,
        marketShare: 42.3
      },
      {
        serviceType: 'Standard Delivery',
        revenue: 158400,
        trips: 125,
        averagePrice: 1267.20,
        margin: 28.1,
        demand: 82,
        growth: 8.3,
        marketShare: 38.7
      },
      {
        serviceType: 'Economy Delivery',
        revenue: 94200,
        trips: 95,
        averagePrice: 991.58,
        margin: 22.8,
        demand: 68,
        growth: 5.1,
        marketShare: 15.8
      },
      {
        serviceType: 'White Glove',
        revenue: 47400,
        trips: 12,
        averagePrice: 3950.00,
        margin: 45.2,
        demand: 78,
        growth: 25.4,
        marketShare: 3.2
      }
    ];
    setServiceRevenue(mockServices);
  };

  const loadOpportunities = async () => {
    const mockOpportunities: RevenueOpportunity[] = [
      {
        id: '1',
        type: 'pricing',
        title: 'Premium Route Pricing Optimization',
        description: 'Increase pricing on high-demand routes with low competition',
        currentRevenue: 185600,
        potentialRevenue: 218360,
        revenueIncrease: 17.6,
        probability: 85,
        timeframe: '2 months',
        effort: 'low',
        priority: 'high',
        requirements: [
          'Market analysis validation',
          'Customer communication plan',
          'Competitive positioning review'
        ],
        risks: [
          'Customer price sensitivity',
          'Competitor response',
          'Volume reduction risk'
        ],
        expectedROI: 245,
        status: 'approved'
      },
      {
        id: '2',
        type: 'service',
        title: 'Express Service Expansion',
        description: 'Launch express service on 3 additional high-traffic routes',
        currentRevenue: 485600,
        potentialRevenue: 583200,
        revenueIncrease: 20.1,
        probability: 75,
        timeframe: '4 months',
        effort: 'medium',
        priority: 'high',
        requirements: [
          'Additional vehicle capacity',
          'Route optimization analysis',
          'Customer demand validation',
          'Driver training program'
        ],
        risks: [
          'Capacity constraints',
          'Market acceptance uncertainty',
          'Operational complexity'
        ],
        expectedROI: 185,
        status: 'analyzing'
      },
      {
        id: '3',
        type: 'retention',
        title: 'Customer Loyalty Program',
        description: 'Implement tiered loyalty program to increase customer lifetime value',
        currentRevenue: 485600,
        potentialRevenue: 534160,
        revenueIncrease: 10.0,
        probability: 90,
        timeframe: '3 months',
        effort: 'medium',
        priority: 'medium',
        requirements: [
          'Loyalty program design',
          'Technology platform implementation',
          'Customer communication strategy',
          'Reward fulfillment process'
        ],
        risks: [
          'Program economics validation',
          'Customer adoption rate',
          'Administrative complexity'
        ],
        expectedROI: 156,
        status: 'identified'
      },
      {
        id: '4',
        type: 'market',
        title: 'New Geographic Market Entry',
        description: 'Expand services to Southeast region markets',
        currentRevenue: 485600,
        potentialRevenue: 679240,
        revenueIncrease: 39.9,
        probability: 60,
        timeframe: '8 months',
        effort: 'high',
        priority: 'medium',
        requirements: [
          'Market research and analysis',
          'Regulatory compliance review',
          'Fleet expansion planning',
          'Local partnership development',
          'Operational infrastructure setup'
        ],
        risks: [
          'Market entry barriers',
          'Competition intensity',
          'Capital investment requirements',
          'Operational scaling challenges'
        ],
        expectedROI: 125,
        status: 'identified'
      }
    ];
    setOpportunities(mockOpportunities);
  };

  const loadForecasting = async () => {
    const mockForecasting: RevenueForecasting[] = [
      {
        period: '2024-04',
        forecastRevenue: 195400,
        confidence: 87,
        factors: {
          seasonal: 1.18,
          trend: 1.12,
          market: 1.05,
          capacity: 0.98
        },
        scenarios: {
          optimistic: 215800,
          realistic: 195400,
          pessimistic: 178200
        }
      },
      {
        period: '2024-05',
        forecastRevenue: 203600,
        confidence: 82,
        factors: {
          seasonal: 1.15,
          trend: 1.14,
          market: 1.08,
          capacity: 1.02
        },
        scenarios: {
          optimistic: 228100,
          realistic: 203600,
          pessimistic: 185400
        }
      },
      {
        period: '2024-06',
        forecastRevenue: 218900,
        confidence: 78,
        factors: {
          seasonal: 1.22,
          trend: 1.16,
          market: 1.12,
          capacity: 1.05
        },
        scenarios: {
          optimistic: 248200,
          realistic: 218900,
          pessimistic: 196800
        }
      }
    ];
    setForecasting(mockForecasting);
  };

  const getTierBadge = (tier: string) => {
    const badges = {
      bronze: <span className="badge bg-warning text-dark">Bronze</span>,
      silver: <span className="badge bg-secondary">Silver</span>,
      gold: <span className="badge bg-warning">Gold</span>,
      platinum: <span className="badge bg-dark">Platinum</span>
    };
    return badges[tier as keyof typeof badges];
  };

  const getRiskBadge = (risk: string) => {
    const badges = {
      low: <span className="badge bg-success">Low Risk</span>,
      medium: <span className="badge bg-warning">Medium Risk</span>,
      high: <span className="badge bg-danger">High Risk</span>
    };
    return badges[risk as keyof typeof badges];
  };

  const getDemandBadge = (demand: string) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      medium: <span className="badge bg-primary">Medium</span>,
      high: <span className="badge bg-success">High</span>
    };
    return badges[demand as keyof typeof badges];
  };

  const getPriorityBadge = (priority: string) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      medium: <span className="badge bg-primary">Medium</span>,
      high: <span className="badge bg-warning">High</span>,
      critical: <span className="badge bg-danger">Critical</span>
    };
    return badges[priority as keyof typeof badges];
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      identified: <span className="badge bg-secondary">Identified</span>,
      analyzing: <span className="badge bg-info">Analyzing</span>,
      approved: <span className="badge bg-success">Approved</span>,
      implementing: <span className="badge bg-primary">Implementing</span>,
      completed: <span className="badge bg-dark">Completed</span>
    };
    return badges[status as keyof typeof badges];
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    const icons = {
      up: <TrendingUp className="text-success" size={16} />,
      down: <TrendingDown className="text-danger" size={16} />,
      stable: <Activity className="text-muted" size={16} />
    };
    return icons[trend];
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const filteredCustomers = customerRevenue.filter(customer => {
    const matchesSearch = customer.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const filteredVehicles = vehicleRevenue.filter(vehicle => {
    const matchesSearch = vehicle.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         `${vehicle.make} ${vehicle.model}`.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Revenue Analytics</h1>
          <p className="text-muted mb-0">Comprehensive revenue analysis and growth opportunities</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadRevenueData}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button className="btn btn-outline-info">
            <Download className="me-2" size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      {metrics && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Total Revenue</h6>
                    <h3 className="card-title mb-0">{formatCurrency(metrics.totalRevenue)}</h3>
                  </div>
                  <DollarSign className="text-success" size={32} />
                </div>
                <small className="text-success">
                  <ArrowUp size={12} className="me-1" />
                  +{metrics.revenueGrowth.toFixed(1)}% growth
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Avg Revenue/Trip</h6>
                    <h3 className="card-title mb-0">{formatCurrency(metrics.averageRevenuePerTrip)}</h3>
                  </div>
                  <Route className="text-primary" size={32} />
                </div>
                <small className="text-success">
                  <ArrowUp size={12} className="me-1" />
                  +8.2% vs last period
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Customer Retention</h6>
                    <h3 className="card-title mb-0">{metrics.customerRetentionRate.toFixed(1)}%</h3>
                  </div>
                  <Users className="text-info" size={32} />
                </div>
                <small className="text-success">
                  <ArrowUp size={12} className="me-1" />
                  +2.5% improvement
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Revenue/Mile</h6>
                    <h3 className="card-title mb-0">${metrics.averageRevenuePerMile.toFixed(2)}</h3>
                  </div>
                  <Target className="text-warning" size={32} />
                </div>
                <small className="text-success">
                  <ArrowUp size={12} className="me-1" />
                  +5.8% efficiency gain
                </small>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <BarChart3 className="me-2" size={16} />
            Overview
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => setActiveTab('customers')}
          >
            <Users className="me-2" size={16} />
            Customers ({customerRevenue.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'vehicles' ? 'active' : ''}`}
            onClick={() => setActiveTab('vehicles')}
          >
            <Truck className="me-2" size={16} />
            Vehicles ({vehicleRevenue.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'routes' ? 'active' : ''}`}
            onClick={() => setActiveTab('routes')}
          >
            <Route className="me-2" size={16} />
            Routes ({routeRevenue.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'drivers' ? 'active' : ''}`}
            onClick={() => setActiveTab('drivers')}
          >
            <Users className="me-2" size={16} />
            Drivers ({driverRevenue.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            <Award className="me-2" size={16} />
            Services ({serviceRevenue.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'opportunities' ? 'active' : ''}`}
            onClick={() => setActiveTab('opportunities')}
          >
            <Zap className="me-2" size={16} />
            Opportunities ({opportunities.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            <Activity className="me-2" size={16} />
            Forecast
          </button>
        </li>
      </ul>

      {activeTab === 'overview' && (
        <>
          {/* Revenue Trends */}
          <div className="row mb-4">
            <div className="col-md-8">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Revenue Trends by Period</h5>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Period</th>
                          <th>Revenue</th>
                          <th>Trips</th>
                          <th>Customers</th>
                          <th>Avg/Trip</th>
                          <th>Growth</th>
                          <th>Trend</th>
                        </tr>
                      </thead>
                      <tbody>
                        {periodRevenue.map(period => (
                          <tr key={period.period}>
                            <td className="fw-medium">{period.period}</td>
                            <td className="fw-bold">{formatCurrency(period.revenue)}</td>
                            <td>{period.trips}</td>
                            <td>{period.customers}</td>
                            <td>{formatCurrency(period.averageTrip)}</td>
                            <td>
                              <span className={`badge bg-${period.growth > 0 ? 'success' : 'danger'}`}>
                                {period.growth > 0 ? '+' : ''}{period.growth.toFixed(1)}%
                              </span>
                            </td>
                            <td>{getTrendIcon(period.trend)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Revenue Distribution</h5>
                </div>
                <div className="card-body">
                  <div className="text-center py-4">
                    <PieChart className="mx-auto mb-3 text-muted" size={48} />
                    <p className="text-muted">Revenue breakdown chart would be displayed here.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Revenue Breakdown */}
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Revenue by Service Type</h5>
            </div>
            <div className="card-body">
              <div className="row">
                {serviceRevenue.map(service => (
                  <div key={service.serviceType} className="col-md-3 mb-3">
                    <div className="card">
                      <div className="card-body text-center">
                        <h6 className="card-title">{service.serviceType}</h6>
                        <div className="h4 text-success mb-2">{formatCurrency(service.revenue)}</div>
                        <div className="small text-muted mb-2">
                          {service.trips} trips • Avg: {formatCurrency(service.averagePrice)}
                        </div>
                        <div className="mb-2">
                          <span className="badge bg-primary">{service.margin.toFixed(1)}% margin</span>
                        </div>
                        <div className="d-flex justify-content-between small">
                          <span>Growth:</span>
                          <span className={`text-${service.growth > 0 ? 'success' : 'danger'}`}>
                            {service.growth > 0 ? '+' : ''}{service.growth.toFixed(1)}%
                          </span>
                        </div>
                        <div className="d-flex justify-content-between small">
                          <span>Market Share:</span>
                          <span>{service.marketShare.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'customers' && (
        <>
          {/* Search */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search customers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredCustomers.length} customer{filteredCustomers.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Revenue Table */}
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Tier</th>
                      <th>Total Revenue</th>
                      <th>Trips</th>
                      <th>Avg/Trip</th>
                      <th>Growth</th>
                      <th>Contract Value</th>
                      <th>Satisfaction</th>
                      <th>Risk</th>
                      <th>Last Trip</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map(customer => (
                      <tr key={customer.customerId}>
                        <td>
                          <div>
                            <div className="fw-medium">{customer.customerName}</div>
                            <small className="text-muted">{customer.lifetime} months • {customer.paymentTerms} day terms</small>
                          </div>
                        </td>
                        <td>{getTierBadge(customer.tier)}</td>
                        <td className="fw-bold">{formatCurrency(customer.totalRevenue)}</td>
                        <td>{customer.trips}</td>
                        <td>{formatCurrency(customer.averageTrip)}</td>
                        <td>
                          <span className={`badge bg-${customer.growth > 0 ? 'success' : 'danger'}`}>
                            {customer.growth > 0 ? '+' : ''}{customer.growth.toFixed(1)}%
                          </span>
                        </td>
                        <td>{formatCurrency(customer.contractValue)}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <Star className="text-warning me-1" size={14} />
                            <span>{customer.satisfactionScore.toFixed(1)}</span>
                          </div>
                        </td>
                        <td>{getRiskBadge(customer.retentionRisk)}</td>
                        <td>
                          <small className="text-muted">
                            {formatDate(customer.lastTrip)}
                          </small>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'vehicles' && (
        <>
          {/* Search */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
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
                <div className="col-md-6">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredVehicles.length} vehicle{filteredVehicles.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Revenue Analysis */}
          <div className="row">
            {filteredVehicles.map(vehicle => (
              <div key={vehicle.vehicleId} className="col-md-6 mb-4">
                <div className="card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="card-title mb-1">{vehicle.vehicleNumber}</h6>
                        <small className="text-muted">{vehicle.make} {vehicle.model}</small>
                      </div>
                      <span className={`badge bg-${
                        vehicle.efficiency > 90 ? 'success' :
                        vehicle.efficiency > 80 ? 'warning' : 'danger'
                      }`}>
                        {vehicle.efficiency.toFixed(1)}% efficiency
                      </span>
                    </div>

                    <div className="row mb-3">
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 text-success mb-0">{formatCurrency(vehicle.totalRevenue)}</div>
                          <small className="text-muted">Total Revenue</small>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 text-primary mb-0">${vehicle.revenuePerMile.toFixed(2)}</div>
                          <small className="text-muted">Revenue/Mile</small>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Utilization Rate</span>
                        <span>{vehicle.utilizationRate.toFixed(1)}%</span>
                      </div>
                      <div className="progress mb-2" style={{ height: '4px' }}>
                        <div
                          className="progress-bar bg-primary"
                          style={{ width: `${vehicle.utilizationRate}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="row small">
                      <div className="col-6">
                        <div className="mb-1">
                          <span className="text-muted">Trips:</span>
                          <span className="ms-1 fw-medium">{vehicle.trips}</span>
                        </div>
                        <div>
                          <span className="text-muted">Miles:</span>
                          <span className="ms-1 fw-medium">{vehicle.miles.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-1">
                          <span className="text-muted">Rev/Trip:</span>
                          <span className="ms-1 fw-medium">{formatCurrency(vehicle.revenuePerTrip)}</span>
                        </div>
                        <div>
                          <span className="text-muted">Rev/Hour:</span>
                          <span className="ms-1 fw-medium">${vehicle.revenuePerHour.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-end mt-3">
                      <button className="btn btn-sm btn-outline-primary">
                        <Eye size={14} className="me-1" />
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'routes' && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Route</th>
                    <th>Distance</th>
                    <th>Total Revenue</th>
                    <th>Trips</th>
                    <th>Avg Revenue</th>
                    <th>Rev/Mile</th>
                    <th>Demand</th>
                    <th>Competition</th>
                    <th>Profitability</th>
                    <th>Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {routeRevenue.map(route => (
                    <tr key={route.routeId}>
                      <td>
                        <div>
                          <div className="fw-medium">{route.routeName}</div>
                          <small className="text-muted">{route.origin} → {route.destination}</small>
                        </div>
                      </td>
                      <td>{route.distance} mi</td>
                      <td className="fw-bold">{formatCurrency(route.totalRevenue)}</td>
                      <td>{route.trips}</td>
                      <td>{formatCurrency(route.averageRevenue)}</td>
                      <td>${route.revenuePerMile.toFixed(2)}</td>
                      <td>{getDemandBadge(route.demand)}</td>
                      <td>{route.competition.toFixed(1)}/10</td>
                      <td>
                        <span className={`badge bg-${route.profitability > 30 ? 'success' : route.profitability > 20 ? 'warning' : 'danger'}`}>
                          {route.profitability.toFixed(1)}%
                        </span>
                      </td>
                      <td>
                        <span className={`badge bg-${route.growth > 0 ? 'success' : 'danger'}`}>
                          {route.growth > 0 ? '+' : ''}{route.growth.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'drivers' && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Driver</th>
                    <th>Total Revenue</th>
                    <th>Trips</th>
                    <th>Miles</th>
                    <th>Rev/Trip</th>
                    <th>Rev/Mile</th>
                    <th>Rev/Hour</th>
                    <th>Rating</th>
                    <th>Efficiency</th>
                    <th>Bonus</th>
                  </tr>
                </thead>
                <tbody>
                  {driverRevenue.map(driver => (
                    <tr key={driver.driverId}>
                      <td className="fw-medium">{driver.driverName}</td>
                      <td className="fw-bold">{formatCurrency(driver.totalRevenue)}</td>
                      <td>{driver.trips}</td>
                      <td>{driver.miles.toLocaleString()}</td>
                      <td>{formatCurrency(driver.revenuePerTrip)}</td>
                      <td>${driver.revenuePerMile.toFixed(2)}</td>
                      <td>${driver.revenuePerHour.toFixed(2)}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Star className="text-warning me-1" size={14} />
                          <span>{driver.customerRating.toFixed(1)}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge bg-${driver.efficiency > 90 ? 'success' : driver.efficiency > 85 ? 'warning' : 'danger'}`}>
                          {driver.efficiency.toFixed(1)}%
                        </span>
                      </td>
                      <td className="text-success">{formatCurrency(driver.bonus)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'services' && (
        <div className="row">
          {serviceRevenue.map(service => (
            <div key={service.serviceType} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h6 className="card-title">{service.serviceType}</h6>
                    <span className="badge bg-primary">{service.marketShare.toFixed(1)}% share</span>
                  </div>

                  <div className="row mb-3">
                    <div className="col-6">
                      <div className="text-center">
                        <div className="h4 text-success mb-0">{formatCurrency(service.revenue)}</div>
                        <small className="text-muted">Total Revenue</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center">
                        <div className="h4 text-primary mb-0">{formatCurrency(service.averagePrice)}</div>
                        <small className="text-muted">Avg Price</small>
                      </div>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-4">
                      <div className="text-center">
                        <div className="fw-bold">{service.trips}</div>
                        <small className="text-muted">Trips</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="text-center">
                        <div className="fw-bold">{service.margin.toFixed(1)}%</div>
                        <small className="text-muted">Margin</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="text-center">
                        <div className="fw-bold">{service.demand}</div>
                        <small className="text-muted">Demand</small>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center">
                    <span className="small text-muted">Growth Rate</span>
                    <span className={`badge bg-${service.growth > 0 ? 'success' : 'danger'}`}>
                      {service.growth > 0 ? '+' : ''}{service.growth.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'opportunities' && (
        <>
          {/* Search */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search opportunities..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredOpportunities.length} opportunit{filteredOpportunities.length !== 1 ? 'ies' : 'y'} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Opportunities */}
          <div className="row">
            {filteredOpportunities.map(opp => (
              <div key={opp.id} className="col-md-6 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="card-title mb-1">{opp.title}</h6>
                        <small className="text-muted text-capitalize">{opp.type} opportunity</small>
                      </div>
                      <div className="d-flex gap-2">
                        {getPriorityBadge(opp.priority)}
                        {getStatusBadge(opp.status)}
                      </div>
                    </div>

                    <p className="card-text text-muted mb-3">{opp.description}</p>

                    <div className="row mb-3">
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 text-success mb-0">{formatCurrency(opp.potentialRevenue - opp.currentRevenue)}</div>
                          <small className="text-muted">Revenue Increase</small>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 text-primary mb-0">{opp.revenueIncrease.toFixed(1)}%</div>
                          <small className="text-muted">Percentage Gain</small>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Success Probability:</span>
                        <span className="fw-medium">{opp.probability}%</span>
                      </div>
                      <div className="progress mb-2" style={{ height: '4px' }}>
                        <div
                          className={`progress-bar bg-${opp.probability > 80 ? 'success' : opp.probability > 60 ? 'warning' : 'danger'}`}
                          style={{ width: `${opp.probability}%` }}
                        ></div>
                      </div>
                      
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Expected ROI:</span>
                        <span className="text-success">{opp.expectedROI}%</span>
                      </div>
                      <div className="d-flex justify-content-between small">
                        <span>Timeframe:</span>
                        <span>{opp.timeframe}</span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <h6 className="small mb-2">Key Requirements:</h6>
                      <ul className="small mb-0">
                        {opp.requirements.slice(0, 3).map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <span className={`badge bg-${
                        opp.effort === 'low' ? 'success' :
                        opp.effort === 'medium' ? 'warning' : 'danger'
                      }`}>
                        {opp.effort} effort
                      </span>
                      <button className="btn btn-sm btn-outline-primary">
                        <Eye size={14} className="me-1" />
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'forecast' && (
        <div className="card">
          <div className="card-header">
            <h5 className="card-title mb-0">Revenue Forecasting</h5>
          </div>
          <div className="card-body">
            <div className="table-responsive mb-4">
              <table className="table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Forecast</th>
                    <th>Confidence</th>
                    <th>Optimistic</th>
                    <th>Realistic</th>
                    <th>Pessimistic</th>
                    <th>Key Factors</th>
                  </tr>
                </thead>
                <tbody>
                  {forecasting.map(forecast => (
                    <tr key={forecast.period}>
                      <td className="fw-medium">{forecast.period}</td>
                      <td className="fw-bold">{formatCurrency(forecast.forecastRevenue)}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="progress me-2" style={{ width: '60px', height: '6px' }}>
                            <div
                              className={`progress-bar bg-${forecast.confidence > 80 ? 'success' : forecast.confidence > 60 ? 'warning' : 'danger'}`}
                              style={{ width: `${forecast.confidence}%` }}
                            ></div>
                          </div>
                          <span className="small">{forecast.confidence}%</span>
                        </div>
                      </td>
                      <td className="text-success">{formatCurrency(forecast.scenarios.optimistic)}</td>
                      <td className="text-primary">{formatCurrency(forecast.scenarios.realistic)}</td>
                      <td className="text-danger">{formatCurrency(forecast.scenarios.pessimistic)}</td>
                      <td>
                        <div className="small">
                          <div>Seasonal: {forecast.factors.seasonal.toFixed(2)}x</div>
                          <div>Market: {forecast.factors.market.toFixed(2)}x</div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center py-4">
              <Activity className="mx-auto mb-3 text-muted" size={48} />
              <p className="text-muted">Interactive forecasting chart showing revenue projections and scenarios would be displayed here.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RevenueAnalytics;