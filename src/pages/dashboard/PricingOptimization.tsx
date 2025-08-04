import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  BarChart3,
  PieChart,
  Calculator,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Download,
  Settings,
  Search,
  Filter,
  ArrowUp,
  ArrowDown,
  Activity,
  Users,
  MapPin,
  Calendar,
  Clock,
  Truck,
  Route,
  Zap,
  Award,
  Plus,
  Edit3,
  Eye
} from 'lucide-react';

interface PricingRecommendation {
  id: string;
  type: 'route_pricing' | 'customer_pricing' | 'service_pricing' | 'dynamic_pricing' | 'seasonal_pricing';
  title: string;
  description: string;
  currentPrice: number;
  recommendedPrice: number;
  potentialImpact: {
    revenueChange: number;
    volumeChange: number;
    profitChange: number;
    competitiveness: number;
  };
  confidence: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  affectedRoutes: string[];
  affectedCustomers: string[];
  marketData: {
    competitorAverage: number;
    marketDemand: 'low' | 'medium' | 'high';
    seasonality: number;
  };
  riskFactors: string[];
  implementationEffort: 'low' | 'medium' | 'high';
  expectedROI: number;
  validUntil: string;
  createdAt: string;
  status: 'pending' | 'approved' | 'implemented' | 'rejected';
}

interface PricingAnalysis {
  routeAnalysis: RoutePrice[];
  customerAnalysis: CustomerPrice[];
  competitorAnalysis: CompetitorPrice[];
  demandAnalysis: DemandPrice[];
  seasonalAnalysis: SeasonalPrice[];
  performanceMetrics: PricingMetrics;
}

interface RoutePrice {
  routeId: string;
  routeName: string;
  origin: string;
  destination: string;
  distance: number;
  currentPrice: number;
  suggestedPrice: number;
  competitorPrice: number;
  demandLevel: 'low' | 'medium' | 'high';
  profitMargin: number;
  utilizationRate: number;
  lastPriceChange: string;
  priceElasticity: number;
}

interface CustomerPrice {
  customerId: string;
  customerName: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  currentPricing: number;
  suggestedPricing: number;
  volume: number;
  profitability: number;
  paymentTerms: number;
  loyaltyScore: number;
  pricesensitivity: number;
  competitorOffering: number;
}

interface CompetitorPrice {
  competitor: string;
  service: string;
  price: number;
  marketShare: number;
  serviceQuality: number;
  reliability: number;
  lastUpdated: string;
}

interface DemandPrice {
  timeSlot: string;
  demand: number;
  currentPrice: number;
  optimalPrice: number;
  elasticity: number;
  competition: number;
}

interface SeasonalPrice {
  period: string;
  demandFactor: number;
  costFactor: number;
  recommendedAdjustment: number;
  historicalPerformance: number;
}

interface PricingMetrics {
  averageMargin: number;
  priceRealization: number;
  competitiveIndex: number;
  demandVariance: number;
  revenueOptimization: number;
  customerSatisfaction: number;
}

interface PricingScenario {
  id: string;
  name: string;
  description: string;
  priceChanges: Array<{
    entityType: 'route' | 'customer' | 'service';
    entityId: string;
    currentPrice: number;
    newPrice: number;
    change: number;
  }>;
  projectedImpact: {
    revenueChange: number;
    volumeChange: number;
    profitChange: number;
    marketShareChange: number;
  };
  riskScore: number;
  implementationDate: string;
}

const PricingOptimization: React.FC = () => {
  const [recommendations, setRecommendations] = useState<PricingRecommendation[]>([]);
  const [analysis, setAnalysis] = useState<PricingAnalysis | null>(null);
  const [scenarios, setScenarios] = useState<PricingScenario[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'recommendations' | 'analysis' | 'scenarios' | 'competitors'>('recommendations');
  const [selectedRecommendation, setSelectedRecommendation] = useState<PricingRecommendation | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    loadPricingData();
  }, []);

  const loadPricingData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadRecommendations(),
        loadAnalysis(),
        loadScenarios()
      ]);
    } catch (error) {
      console.error('Failed to load pricing data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadRecommendations = async () => {
    const mockRecommendations: PricingRecommendation[] = [
      {
        id: '1',
        type: 'route_pricing',
        title: 'NYC to Boston Route Premium Pricing',
        description: 'High-demand route with low competition suggests opportunity for 15% price increase',
        currentPrice: 850,
        recommendedPrice: 977,
        potentialImpact: {
          revenueChange: 12.8,
          volumeChange: -3.2,
          profitChange: 18.5,
          competitiveness: 92
        },
        confidence: 87,
        priority: 'high',
        category: 'Route Optimization',
        affectedRoutes: ['NYC-BOS-001', 'NYC-BOS-002'],
        affectedCustomers: ['CUST-101', 'CUST-205', 'CUST-308'],
        marketData: {
          competitorAverage: 920,
          marketDemand: 'high',
          seasonality: 1.15
        },
        riskFactors: [
          'Customer price sensitivity in enterprise segment',
          'Potential competitor response',
          'Seasonal demand fluctuation'
        ],
        implementationEffort: 'low',
        expectedROI: 245,
        validUntil: '2024-04-15T23:59:59Z',
        createdAt: '2024-03-15T10:30:00Z',
        status: 'pending'
      },
      {
        id: '2',
        type: 'customer_pricing',
        title: 'Premium Customer Tier Discount Adjustment',
        description: 'Gold tier customers showing price sensitivity; small discount could increase volume significantly',
        currentPrice: 750,
        recommendedPrice: 712,
        potentialImpact: {
          revenueChange: 8.3,
          volumeChange: 15.7,
          profitChange: 11.2,
          competitiveness: 85
        },
        confidence: 92,
        priority: 'high',
        category: 'Customer Retention',
        affectedRoutes: ['Multiple'],
        affectedCustomers: ['Gold Tier (45 customers)'],
        marketData: {
          competitorAverage: 695,
          marketDemand: 'medium',
          seasonality: 1.0
        },
        riskFactors: [
          'Margin compression',
          'Setting precedent for other tiers',
          'Contract renegotiation complexity'
        ],
        implementationEffort: 'medium',
        expectedROI: 156,
        validUntil: '2024-04-30T23:59:59Z',
        createdAt: '2024-03-15T09:15:00Z',
        status: 'approved'
      },
      {
        id: '3',
        type: 'dynamic_pricing',
        title: 'Off-Peak Hours Incentive Pricing',
        description: 'Implement 20% discount for shipments scheduled during low-demand hours (2-6 AM)',
        currentPrice: 650,
        recommendedPrice: 520,
        potentialImpact: {
          revenueChange: 6.7,
          volumeChange: 28.4,
          profitChange: 9.1,
          competitiveness: 78
        },
        confidence: 81,
        priority: 'medium',
        category: 'Capacity Optimization',
        affectedRoutes: ['All routes'],
        affectedCustomers: ['Flexible schedule customers'],
        marketData: {
          competitorAverage: 580,
          marketDemand: 'low',
          seasonality: 1.0
        },
        riskFactors: [
          'Operational complexity',
          'Customer confusion',
          'Revenue cannibalization from peak hours'
        ],
        implementationEffort: 'high',
        expectedROI: 89,
        validUntil: '2024-05-15T23:59:59Z',
        createdAt: '2024-03-15T08:45:00Z',
        status: 'pending'
      },
      {
        id: '4',
        type: 'seasonal_pricing',
        title: 'Holiday Season Surge Pricing',
        description: 'Apply 25% premium during peak holiday shipping season (Nov 15 - Jan 15)',
        currentPrice: 800,
        recommendedPrice: 1000,
        potentialImpact: {
          revenueChange: 22.5,
          volumeChange: -8.1,
          profitChange: 31.2,
          competitiveness: 88
        },
        confidence: 94,
        priority: 'critical',
        category: 'Seasonal Strategy',
        affectedRoutes: ['High-volume routes'],
        affectedCustomers: ['Retail and e-commerce customers'],
        marketData: {
          competitorAverage: 975,
          marketDemand: 'high',
          seasonality: 1.35
        },
        riskFactors: [
          'Customer pushback',
          'Long-term relationship impact',
          'Competitor undercutting'
        ],
        implementationEffort: 'low',
        expectedROI: 312,
        validUntil: '2024-10-01T23:59:59Z',
        createdAt: '2024-03-15T07:20:00Z',
        status: 'pending'
      },
      {
        id: '5',
        type: 'service_pricing',
        title: 'Express Delivery Premium Adjustment',
        description: 'Express service significantly underpriced compared to value delivered and market rates',
        currentPrice: 150,
        recommendedPrice: 195,
        potentialImpact: {
          revenueChange: 16.2,
          volumeChange: -5.8,
          profitChange: 23.7,
          competitiveness: 91
        },
        confidence: 89,
        priority: 'high',
        category: 'Service Optimization',
        affectedRoutes: ['Express service routes'],
        affectedCustomers: ['Time-sensitive customers'],
        marketData: {
          competitorAverage: 185,
          marketDemand: 'high',
          seasonality: 1.1
        },
        riskFactors: [
          'Service differentiation clarity',
          'Customer expectation management',
          'Operational cost validation'
        ],
        implementationEffort: 'low',
        expectedROI: 178,
        validUntil: '2024-04-30T23:59:59Z',
        createdAt: '2024-03-15T11:00:00Z',
        status: 'pending'
      }
    ];
    setRecommendations(mockRecommendations);
  };

  const loadAnalysis = async () => {
    const mockAnalysis: PricingAnalysis = {
      routeAnalysis: [
        {
          routeId: 'RT-001',
          routeName: 'NYC to Boston Express',
          origin: 'New York, NY',
          destination: 'Boston, MA',
          distance: 215,
          currentPrice: 850,
          suggestedPrice: 920,
          competitorPrice: 875,
          demandLevel: 'high',
          profitMargin: 28.5,
          utilizationRate: 89.2,
          lastPriceChange: '2024-01-15',
          priceElasticity: -0.7
        },
        {
          routeId: 'RT-002',
          routeName: 'LA to San Francisco',
          origin: 'Los Angeles, CA',
          destination: 'San Francisco, CA',
          distance: 382,
          currentPrice: 1200,
          suggestedPrice: 1150,
          competitorPrice: 1180,
          demandLevel: 'medium',
          profitMargin: 22.8,
          utilizationRate: 76.4,
          lastPriceChange: '2024-02-01',
          priceElasticity: -1.2
        }
      ],
      customerAnalysis: [
        {
          customerId: 'CUST-101',
          customerName: 'ABC Logistics Corp',
          tier: 'gold',
          currentPricing: 750,
          suggestedPricing: 780,
          volume: 145,
          profitability: 32.1,
          paymentTerms: 30,
          loyaltyScore: 8.5,
          pricesensitivity: 0.6,
          competitorOffering: 765
        },
        {
          customerId: 'CUST-205',
          customerName: 'XYZ Distribution',
          tier: 'silver',
          currentPricing: 820,
          suggestedPricing: 795,
          volume: 89,
          profitability: 28.7,
          paymentTerms: 45,
          loyaltyScore: 7.2,
          pricesensitivity: 0.9,
          competitorOffering: 800
        }
      ],
      competitorAnalysis: [
        {
          competitor: 'FastTrack Logistics',
          service: 'Express Delivery',
          price: 875,
          marketShare: 18.5,
          serviceQuality: 8.2,
          reliability: 92.5,
          lastUpdated: '2024-03-10'
        },
        {
          competitor: 'QuickShip Solutions',
          service: 'Standard Delivery',
          price: 720,
          marketShare: 15.2,
          serviceQuality: 7.8,
          reliability: 89.1,
          lastUpdated: '2024-03-12'
        }
      ],
      demandAnalysis: [
        {
          timeSlot: '06:00-12:00',
          demand: 85,
          currentPrice: 850,
          optimalPrice: 920,
          elasticity: -0.8,
          competition: 7.2
        },
        {
          timeSlot: '12:00-18:00',
          demand: 92,
          currentPrice: 850,
          optimalPrice: 950,
          elasticity: -0.6,
          competition: 8.1
        }
      ],
      seasonalAnalysis: [
        {
          period: 'Q1 2024',
          demandFactor: 0.85,
          costFactor: 1.05,
          recommendedAdjustment: -8,
          historicalPerformance: 0.92
        },
        {
          period: 'Q4 2023',
          demandFactor: 1.35,
          costFactor: 1.15,
          recommendedAdjustment: 18,
          historicalPerformance: 1.28
        }
      ],
      performanceMetrics: {
        averageMargin: 26.8,
        priceRealization: 94.2,
        competitiveIndex: 87.5,
        demandVariance: 15.3,
        revenueOptimization: 78.9,
        customerSatisfaction: 8.1
      }
    };
    setAnalysis(mockAnalysis);
  };

  const loadScenarios = async () => {
    const mockScenarios: PricingScenario[] = [
      {
        id: '1',
        name: 'Conservative Optimization',
        description: 'Small price adjustments to minimize risk while improving margins',
        priceChanges: [
          { entityType: 'route', entityId: 'RT-001', currentPrice: 850, newPrice: 880, change: 3.5 },
          { entityType: 'customer', entityId: 'CUST-101', currentPrice: 750, newPrice: 765, change: 2.0 }
        ],
        projectedImpact: {
          revenueChange: 4.2,
          volumeChange: -1.8,
          profitChange: 6.5,
          marketShareChange: -0.5
        },
        riskScore: 2.1,
        implementationDate: '2024-04-01'
      },
      {
        id: '2',
        name: 'Aggressive Growth',
        description: 'Significant price increases to maximize revenue and profitability',
        priceChanges: [
          { entityType: 'route', entityId: 'RT-001', currentPrice: 850, newPrice: 950, change: 11.8 },
          { entityType: 'route', entityId: 'RT-002', currentPrice: 1200, newPrice: 1300, change: 8.3 }
        ],
        projectedImpact: {
          revenueChange: 15.7,
          volumeChange: -8.9,
          profitChange: 22.3,
          marketShareChange: -2.8
        },
        riskScore: 7.8,
        implementationDate: '2024-05-01'
      }
    ];
    setScenarios(mockScenarios);
  };

  const approveRecommendation = async (recommendationId: string) => {
    try {
      setRecommendations(prev => prev.map(rec => 
        rec.id === recommendationId 
          ? { ...rec, status: 'approved' }
          : rec
      ));
    } catch (error) {
      console.error('Failed to approve recommendation:', error);
    }
  };

  const rejectRecommendation = async (recommendationId: string) => {
    try {
      setRecommendations(prev => prev.map(rec => 
        rec.id === recommendationId 
          ? { ...rec, status: 'rejected' }
          : rec
      ));
    } catch (error) {
      console.error('Failed to reject recommendation:', error);
    }
  };

  const implementRecommendation = async (recommendationId: string) => {
    try {
      setRecommendations(prev => prev.map(rec => 
        rec.id === recommendationId 
          ? { ...rec, status: 'implemented' }
          : rec
      ));
    } catch (error) {
      console.error('Failed to implement recommendation:', error);
    }
  };

  const getTypeIcon = (type: PricingRecommendation['type']) => {
    const icons = {
      route_pricing: <Route className="text-blue-500" size={16} />,
      customer_pricing: <Users className="text-green-500" size={16} />,
      service_pricing: <Truck className="text-purple-500" size={16} />,
      dynamic_pricing: <Activity className="text-orange-500" size={16} />,
      seasonal_pricing: <Calendar className="text-red-500" size={16} />
    };
    return icons[type];
  };

  const getPriorityBadge = (priority: PricingRecommendation['priority']) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      medium: <span className="badge bg-primary">Medium</span>,
      high: <span className="badge bg-warning">High</span>,
      critical: <span className="badge bg-danger">Critical</span>
    };
    return badges[priority];
  };

  const getStatusBadge = (status: PricingRecommendation['status']) => {
    const badges = {
      pending: <span className="badge bg-warning">Pending</span>,
      approved: <span className="badge bg-info">Approved</span>,
      implemented: <span className="badge bg-success">Implemented</span>,
      rejected: <span className="badge bg-danger">Rejected</span>
    };
    return badges[status];
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 75) return 'text-warning';
    return 'text-danger';
  };

  const getDemandColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-success';
      case 'medium': return 'text-warning';
      case 'low': return 'text-danger';
      default: return 'text-muted';
    }
  };

  const filteredRecommendations = recommendations.filter(rec => {
    const matchesSearch = rec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rec.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rec.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || rec.type === filterType;
    const matchesPriority = filterPriority === 'all' || rec.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || rec.status === filterStatus;
    
    return matchesSearch && matchesType && matchesPriority && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Pricing Optimization</h1>
          <p className="text-muted mb-0">AI-powered pricing recommendations and market analysis</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadPricingData}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button className="btn btn-outline-info">
            <Download className="me-2" size={16} />
            Export Report
          </button>
          <button className="btn btn-primary">
            <Plus className="me-2" size={16} />
            Create Scenario
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      {analysis && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Avg Profit Margin</h6>
                    <h3 className="card-title mb-0">{analysis.performanceMetrics.averageMargin.toFixed(1)}%</h3>
                  </div>
                  <Target className="text-success" size={32} />
                </div>
                <small className="text-success">
                  <ArrowUp size={12} className="me-1" />
                  +2.3% vs last quarter
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Price Realization</h6>
                    <h3 className="card-title mb-0">{analysis.performanceMetrics.priceRealization.toFixed(1)}%</h3>
                  </div>
                  <Calculator className="text-primary" size={32} />
                </div>
                <small className="text-danger">
                  <ArrowDown size={12} className="me-1" />
                  -1.2% vs target
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Competitive Index</h6>
                    <h3 className="card-title mb-0">{analysis.performanceMetrics.competitiveIndex.toFixed(1)}</h3>
                  </div>
                  <Award className="text-warning" size={32} />
                </div>
                <small className="text-success">
                  <ArrowUp size={12} className="me-1" />
                  Above market average
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Revenue Optimization</h6>
                    <h3 className="card-title mb-0">{analysis.performanceMetrics.revenueOptimization.toFixed(1)}%</h3>
                  </div>
                  <TrendingUp className="text-info" size={32} />
                </div>
                <small className="text-warning">
                  21.1% potential upside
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
            className={`nav-link ${activeTab === 'recommendations' ? 'active' : ''}`}
            onClick={() => setActiveTab('recommendations')}
          >
            <Lightbulb className="me-2" size={16} />
            Recommendations ({recommendations.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'analysis' ? 'active' : ''}`}
            onClick={() => setActiveTab('analysis')}
          >
            <BarChart3 className="me-2" size={16} />
            Market Analysis
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'scenarios' ? 'active' : ''}`}
            onClick={() => setActiveTab('scenarios')}
          >
            <Calculator className="me-2" size={16} />
            Scenarios ({scenarios.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'competitors' ? 'active' : ''}`}
            onClick={() => setActiveTab('competitors')}
          >
            <Target className="me-2" size={16} />
            Competitor Analysis
          </button>
        </li>
      </ul>

      {activeTab === 'recommendations' && (
        <>
          {/* Filters */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-3">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search recommendations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="all">All Types</option>
                    <option value="route_pricing">Route Pricing</option>
                    <option value="customer_pricing">Customer</option>
                    <option value="service_pricing">Service</option>
                    <option value="dynamic_pricing">Dynamic</option>
                    <option value="seasonal_pricing">Seasonal</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                  >
                    <option value="all">All Priorities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="implemented">Implemented</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredRecommendations.length} recommendation{filteredRecommendations.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations List */}
          <div className="row">
            {filteredRecommendations.map(recommendation => (
              <div key={recommendation.id} className="col-md-6 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="d-flex align-items-center">
                        {getTypeIcon(recommendation.type)}
                        <h6 className="card-title mb-0 ms-2">{recommendation.title}</h6>
                      </div>
                      <div className="d-flex gap-2">
                        {getPriorityBadge(recommendation.priority)}
                        {getStatusBadge(recommendation.status)}
                      </div>
                    </div>

                    <p className="card-text text-muted mb-3">{recommendation.description}</p>

                    <div className="row mb-3">
                      <div className="col-6">
                        <div className="text-center">
                          <small className="text-muted">Current Price</small>
                          <div className="fw-bold">${recommendation.currentPrice.toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="text-center">
                          <small className="text-muted">Recommended</small>
                          <div className="fw-bold text-primary">${recommendation.recommendedPrice.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-6">
                        <div className="small">
                          <div className="d-flex justify-content-between">
                            <span>Revenue Impact:</span>
                            <span className={recommendation.potentialImpact.revenueChange > 0 ? 'text-success' : 'text-danger'}>
                              {recommendation.potentialImpact.revenueChange > 0 ? '+' : ''}{recommendation.potentialImpact.revenueChange.toFixed(1)}%
                            </span>
                          </div>
                          <div className="d-flex justify-content-between">
                            <span>Volume Impact:</span>
                            <span className={recommendation.potentialImpact.volumeChange > 0 ? 'text-success' : 'text-danger'}>
                              {recommendation.potentialImpact.volumeChange > 0 ? '+' : ''}{recommendation.potentialImpact.volumeChange.toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="small">
                          <div className="d-flex justify-content-between">
                            <span>Profit Impact:</span>
                            <span className={recommendation.potentialImpact.profitChange > 0 ? 'text-success' : 'text-danger'}>
                              {recommendation.potentialImpact.profitChange > 0 ? '+' : ''}{recommendation.potentialImpact.profitChange.toFixed(1)}%
                            </span>
                          </div>
                          <div className="d-flex justify-content-between">
                            <span>Confidence:</span>
                            <span className={getConfidenceColor(recommendation.confidence)}>
                              {recommendation.confidence}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <small className="text-muted">Market Position</small>
                        <small className="text-muted">
                          Competitor Avg: ${recommendation.marketData.competitorAverage.toLocaleString()}
                        </small>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">
                          Demand: <span className={getDemandColor(recommendation.marketData.marketDemand)}>
                            {recommendation.marketData.marketDemand}
                          </span>
                        </small>
                        <small className="text-muted">
                          Expected ROI: <span className="text-success">{recommendation.expectedROI}%</span>
                        </small>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => {
                            setSelectedRecommendation(recommendation);
                            setShowDetailModal(true);
                          }}
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        {recommendation.status === 'pending' && (
                          <>
                            <button
                              className="btn btn-sm btn-success"
                              onClick={() => approveRecommendation(recommendation.id)}
                              title="Approve"
                            >
                              <CheckCircle size={14} />
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => rejectRecommendation(recommendation.id)}
                              title="Reject"
                            >
                              <XCircle size={14} />
                            </button>
                          </>
                        )}
                        {recommendation.status === 'approved' && (
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => implementRecommendation(recommendation.id)}
                            title="Implement"
                          >
                            <Zap size={14} />
                          </button>
                        )}
                      </div>
                      <small className="text-muted">
                        Valid until {new Date(recommendation.validUntil).toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'analysis' && analysis && (
        <div className="row">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Route Performance</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Route</th>
                        <th>Current</th>
                        <th>Suggested</th>
                        <th>Demand</th>
                        <th>Margin</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.routeAnalysis.map(route => (
                        <tr key={route.routeId}>
                          <td>
                            <div>
                              <div className="fw-medium">{route.routeName}</div>
                              <small className="text-muted">{route.distance} miles</small>
                            </div>
                          </td>
                          <td>${route.currentPrice}</td>
                          <td className="text-primary">${route.suggestedPrice}</td>
                          <td>
                            <span className={getDemandColor(route.demandLevel)}>
                              {route.demandLevel}
                            </span>
                          </td>
                          <td>{route.profitMargin.toFixed(1)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Customer Analysis</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Tier</th>
                        <th>Current</th>
                        <th>Suggested</th>
                        <th>Loyalty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.customerAnalysis.map(customer => (
                        <tr key={customer.customerId}>
                          <td>
                            <div>
                              <div className="fw-medium">{customer.customerName}</div>
                              <small className="text-muted">Vol: {customer.volume}</small>
                            </div>
                          </td>
                          <td>
                            <span className={`badge bg-${
                              customer.tier === 'platinum' ? 'dark' :
                              customer.tier === 'gold' ? 'warning' :
                              customer.tier === 'silver' ? 'secondary' : 'light'
                            }`}>
                              {customer.tier}
                            </span>
                          </td>
                          <td>${customer.currentPricing}</td>
                          <td className="text-primary">${customer.suggestedPricing}</td>
                          <td>{customer.loyaltyScore.toFixed(1)}</td>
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

      {activeTab === 'scenarios' && (
        <div className="row">
          {scenarios.map(scenario => (
            <div key={scenario.id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h6 className="card-title">{scenario.name}</h6>
                    <span className={`badge bg-${
                      scenario.riskScore < 3 ? 'success' :
                      scenario.riskScore < 6 ? 'warning' : 'danger'
                    }`}>
                      Risk: {scenario.riskScore.toFixed(1)}
                    </span>
                  </div>
                  
                  <p className="card-text text-muted mb-3">{scenario.description}</p>
                  
                  <div className="row mb-3">
                    <div className="col-6">
                      <div className="small">
                        <div className="d-flex justify-content-between">
                          <span>Revenue:</span>
                          <span className="text-success">+{scenario.projectedImpact.revenueChange.toFixed(1)}%</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span>Volume:</span>
                          <span className={scenario.projectedImpact.volumeChange > 0 ? 'text-success' : 'text-danger'}>
                            {scenario.projectedImpact.volumeChange > 0 ? '+' : ''}{scenario.projectedImpact.volumeChange.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="small">
                        <div className="d-flex justify-content-between">
                          <span>Profit:</span>
                          <span className="text-success">+{scenario.projectedImpact.profitChange.toFixed(1)}%</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span>Market Share:</span>
                          <span className={scenario.projectedImpact.marketShareChange > 0 ? 'text-success' : 'text-danger'}>
                            {scenario.projectedImpact.marketShareChange > 0 ? '+' : ''}{scenario.projectedImpact.marketShareChange.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      {scenario.priceChanges.length} price changes
                    </small>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary">
                        <Eye size={14} />
                      </button>
                      <button className="btn btn-sm btn-primary">
                        <Play size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'competitors' && analysis && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Competitor</th>
                    <th>Service</th>
                    <th>Price</th>
                    <th>Market Share</th>
                    <th>Quality Score</th>
                    <th>Reliability</th>
                    <th>Last Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {analysis.competitorAnalysis.map((competitor, index) => (
                    <tr key={index}>
                      <td className="fw-medium">{competitor.competitor}</td>
                      <td>{competitor.service}</td>
                      <td>${competitor.price.toLocaleString()}</td>
                      <td>{competitor.marketShare.toFixed(1)}%</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="me-1">★</span>
                          <span>{competitor.serviceQuality.toFixed(1)}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge bg-${
                          competitor.reliability > 95 ? 'success' :
                          competitor.reliability > 85 ? 'warning' : 'danger'
                        }`}>
                          {competitor.reliability.toFixed(1)}%
                        </span>
                      </td>
                      <td>
                        <small className="text-muted">
                          {new Date(competitor.lastUpdated).toLocaleDateString()}
                        </small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Recommendation Detail Modal */}
      {showDetailModal && selectedRecommendation && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedRecommendation.title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDetailModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-4">
                  <div className="col-md-6">
                    <h6>Price Change</h6>
                    <div className="d-flex justify-content-between align-items-center">
                      <span>Current: ${selectedRecommendation.currentPrice.toLocaleString()}</span>
                      <ArrowRight className="text-muted" size={16} />
                      <span className="text-primary fw-bold">
                        ${selectedRecommendation.recommendedPrice.toLocaleString()}
                      </span>
                    </div>
                    <small className="text-muted">
                      Change: {(((selectedRecommendation.recommendedPrice - selectedRecommendation.currentPrice) / selectedRecommendation.currentPrice) * 100).toFixed(1)}%
                    </small>
                  </div>
                  <div className="col-md-6">
                    <h6>Market Context</h6>
                    <div className="small">
                      <div>Competitor Average: ${selectedRecommendation.marketData.competitorAverage.toLocaleString()}</div>
                      <div>Market Demand: <span className={getDemandColor(selectedRecommendation.marketData.marketDemand)}>
                        {selectedRecommendation.marketData.marketDemand}
                      </span></div>
                      <div>Seasonality Factor: {selectedRecommendation.marketData.seasonality.toFixed(2)}x</div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h6>Expected Impact</h6>
                  <div className="row">
                    <div className="col-md-3">
                      <div className="text-center">
                        <div className={`h4 ${selectedRecommendation.potentialImpact.revenueChange > 0 ? 'text-success' : 'text-danger'}`}>
                          {selectedRecommendation.potentialImpact.revenueChange > 0 ? '+' : ''}{selectedRecommendation.potentialImpact.revenueChange.toFixed(1)}%
                        </div>
                        <small className="text-muted">Revenue</small>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="text-center">
                        <div className={`h4 ${selectedRecommendation.potentialImpact.volumeChange > 0 ? 'text-success' : 'text-danger'}`}>
                          {selectedRecommendation.potentialImpact.volumeChange > 0 ? '+' : ''}{selectedRecommendation.potentialImpact.volumeChange.toFixed(1)}%
                        </div>
                        <small className="text-muted">Volume</small>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="text-center">
                        <div className={`h4 ${selectedRecommendation.potentialImpact.profitChange > 0 ? 'text-success' : 'text-danger'}`}>
                          {selectedRecommendation.potentialImpact.profitChange > 0 ? '+' : ''}{selectedRecommendation.potentialImpact.profitChange.toFixed(1)}%
                        </div>
                        <small className="text-muted">Profit</small>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="text-center">
                        <div className="h4 text-info">{selectedRecommendation.potentialImpact.competitiveness}</div>
                        <small className="text-muted">Competitiveness</small>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h6>Risk Factors</h6>
                  <ul>
                    {selectedRecommendation.riskFactors.map((risk, index) => (
                      <li key={index}>{risk}</li>
                    ))}
                  </ul>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <h6>Implementation</h6>
                    <div className="small">
                      <div>Effort: <span className={`badge bg-${
                        selectedRecommendation.implementationEffort === 'low' ? 'success' :
                        selectedRecommendation.implementationEffort === 'medium' ? 'warning' : 'danger'
                      }`}>
                        {selectedRecommendation.implementationEffort}
                      </span></div>
                      <div className="mt-2">Expected ROI: <span className="text-success">{selectedRecommendation.expectedROI}%</span></div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <h6>Affected Entities</h6>
                    <div className="small">
                      <div>Routes: {selectedRecommendation.affectedRoutes.length}</div>
                      <div>Customers: {selectedRecommendation.affectedCustomers.length}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <span className={`badge ${getConfidenceColor(selectedRecommendation.confidence)} me-auto`}>
                  {selectedRecommendation.confidence}% Confidence
                </span>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDetailModal(false)}
                >
                  Close
                </button>
                {selectedRecommendation.status === 'pending' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => {
                        rejectRecommendation(selectedRecommendation.id);
                        setShowDetailModal(false);
                      }}
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={() => {
                        approveRecommendation(selectedRecommendation.id);
                        setShowDetailModal(false);
                      }}
                    >
                      Approve
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingOptimization;