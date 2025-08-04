import React, { useState, useEffect } from 'react';
import {
  Star,
  TrendingUp,
  TrendingDown,
  Users,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  CheckCircle,
  Heart,
  Award,
  Target,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  MapPin,
  Truck,
  User,
  Clock,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  ArrowUp,
  ArrowDown,
  FileText,
  Phone,
  Mail,
  Send,
  Edit3,
  Settings,
  Zap
} from 'lucide-react';

interface SatisfactionMetrics {
  overallScore: number;
  totalResponses: number;
  responseRate: number;
  scoreImprovement: number;
  npsScore: number;
  satisfiedCustomers: number;
  neutralCustomers: number;
  dissatisfiedCustomers: number;
  retentionRate: number;
  churnRate: number;
  averageResponseTime: number;
  resolutionRate: number;
}

interface SatisfactionByPeriod {
  period: string;
  score: number;
  responses: number;
  nps: number;
  complaints: number;
  compliments: number;
  trend: 'up' | 'down' | 'stable';
}

interface CustomerFeedback {
  feedbackId: string;
  customerId: string;
  customerName: string;
  tripId: string;
  routeName: string;
  driverName: string;
  rating: number;
  category: 'delivery' | 'communication' | 'driver' | 'vehicle' | 'pricing' | 'general';
  sentiment: 'positive' | 'neutral' | 'negative';
  comment: string;
  submittedAt: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'escalated';
  priority: 'low' | 'medium' | 'high' | 'critical';
  responseTime: number; // hours
  resolved: boolean;
  resolutionNotes?: string;
  followUpRequired: boolean;
}

interface SatisfactionByCustomer {
  customerId: string;
  customerName: string;
  averageRating: number;
  totalFeedbacks: number;
  positiveFeedbacks: number;
  negativeFeedbacks: number;
  lastFeedbackDate: string;
  satisfactionTrend: 'improving' | 'declining' | 'stable';
  npsScore: number;
  retentionRisk: 'low' | 'medium' | 'high' | 'critical';
  keyIssues: string[];
  strongPoints: string[];
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  lifetime: number; // months
}

interface SatisfactionByDriver {
  driverId: string;
  driverName: string;
  averageRating: number;
  totalFeedbacks: number;
  positiveFeedbacks: number;
  negativeFeedbacks: number;
  communicationScore: number;
  professionalismScore: number;
  punctualityScore: number;
  improvementTrend: 'up' | 'down' | 'stable';
  trainingNeeded: boolean;
  commendations: number;
  complaints: number;
  topStrengths: string[];
  improvementAreas: string[];
}

interface SatisfactionByRoute {
  routeId: string;
  routeName: string;
  origin: string;
  destination: string;
  averageRating: number;
  totalFeedbacks: number;
  commonIssues: IssueFrequency[];
  satisfactionTrend: 'improving' | 'declining' | 'stable';
  competitorComparison: number;
  improvementOpportunities: string[];
}

interface IssueFrequency {
  issue: string;
  frequency: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  trend: 'increasing' | 'decreasing' | 'stable';
  resolution: string;
}

interface SatisfactionAlert {
  id: string;
  type: 'low_rating' | 'complaint_spike' | 'customer_churn' | 'driver_issue' | 'route_problem';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedCustomers: string[];
  affectedDrivers: string[];
  affectedRoutes: string[];
  impact: string;
  recommendation: string;
  createdAt: string;
  status: 'active' | 'acknowledged' | 'resolved';
  escalated: boolean;
}

interface SurveyResponse {
  responseId: string;
  customerId: string;
  customerName: string;
  surveyType: 'post_delivery' | 'monthly' | 'annual' | 'issue_followup';
  responses: {
    question: string;
    answer: string | number;
    category: string;
  }[];
  overallScore: number;
  npsScore: number;
  submittedAt: string;
  completionTime: number; // seconds
}

const CustomerSatisfactionAnalytics: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('averageRating');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSentiment, setSelectedSentiment] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');

  const [metrics, setMetrics] = useState<SatisfactionMetrics | null>(null);
  const [satisfactionByPeriod, setSatisfactionByPeriod] = useState<SatisfactionByPeriod[]>([]);
  const [customerFeedbacks, setCustomerFeedbacks] = useState<CustomerFeedback[]>([]);
  const [satisfactionByCustomer, setSatisfactionByCustomer] = useState<SatisfactionByCustomer[]>([]);
  const [satisfactionByDriver, setSatisfactionByDriver] = useState<SatisfactionByDriver[]>([]);
  const [satisfactionByRoute, setSatisfactionByRoute] = useState<SatisfactionByRoute[]>([]);
  const [alerts, setAlerts] = useState<SatisfactionAlert[]>([]);
  const [surveys, setSurveys] = useState<SurveyResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSatisfactionData();
  }, [selectedPeriod]);

  const loadSatisfactionData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMetrics({
        overallScore: 4.2,
        totalResponses: 1247,
        responseRate: 78.5,
        scoreImprovement: 0.3,
        npsScore: 42,
        satisfiedCustomers: 892,
        neutralCustomers: 248,
        dissatisfiedCustomers: 107,
        retentionRate: 94.2,
        churnRate: 5.8,
        averageResponseTime: 2.4,
        resolutionRate: 87.3
      });

      setSatisfactionByPeriod([
        { period: '2024-07-28', score: 4.1, responses: 45, nps: 38, complaints: 3, compliments: 8, trend: 'up' },
        { period: '2024-07-29', score: 4.0, responses: 52, nps: 35, complaints: 5, compliments: 6, trend: 'down' },
        { period: '2024-07-30', score: 4.3, responses: 48, nps: 45, complaints: 2, compliments: 12, trend: 'up' },
        { period: '2024-07-31', score: 4.2, responses: 41, nps: 42, complaints: 3, compliments: 9, trend: 'stable' },
        { period: '2024-08-01', score: 4.4, responses: 44, nps: 48, complaints: 1, compliments: 11, trend: 'up' },
        { period: '2024-08-02', score: 4.1, responses: 39, nps: 39, complaints: 4, compliments: 7, trend: 'down' },
        { period: '2024-08-03', score: 4.3, responses: 43, nps: 44, complaints: 2, compliments: 10, trend: 'up' }
      ]);

      setCustomerFeedbacks([
        {
          feedbackId: 'FB001',
          customerId: 'CU001',
          customerName: 'ABC Logistics',
          tripId: 'TR001',
          routeName: 'LA-Phoenix Express',
          driverName: 'John Smith',
          rating: 5,
          category: 'driver',
          sentiment: 'positive',
          comment: 'Excellent service! Driver was very professional and delivery was on time.',
          submittedAt: '2024-08-03T14:30:00Z',
          status: 'reviewed',
          priority: 'low',
          responseTime: 1.5,
          resolved: true,
          followUpRequired: false
        },
        {
          feedbackId: 'FB002',
          customerId: 'CU002',
          customerName: 'XYZ Distribution',
          tripId: 'TR002',
          routeName: 'SF-Sacramento',
          driverName: 'Sarah Johnson',
          rating: 2,
          category: 'delivery',
          sentiment: 'negative',
          comment: 'Package arrived 3 hours late and driver was difficult to reach.',
          submittedAt: '2024-08-03T09:15:00Z',
          status: 'escalated',
          priority: 'high',
          responseTime: 12.5,
          resolved: false,
          resolutionNotes: 'Escalated to operations manager for review',
          followUpRequired: true
        },
        {
          feedbackId: 'FB003',
          customerId: 'CU003',
          customerName: 'Fast Freight Co',
          tripId: 'TR003',
          routeName: 'Portland-Seattle',
          driverName: 'Mike Wilson',
          rating: 4,
          category: 'communication',
          sentiment: 'positive',
          comment: 'Good communication throughout the trip. Only minor delay due to traffic.',
          submittedAt: '2024-08-02T16:45:00Z',
          status: 'resolved',
          priority: 'medium',
          responseTime: 3.2,
          resolved: true,
          followUpRequired: false
        }
      ]);

      setSatisfactionByCustomer([
        {
          customerId: 'CU001',
          customerName: 'ABC Logistics',
          averageRating: 4.6,
          totalFeedbacks: 23,
          positiveFeedbacks: 21,
          negativeFeedbacks: 2,
          lastFeedbackDate: '2024-08-03',
          satisfactionTrend: 'improving',
          npsScore: 78,
          retentionRisk: 'low',
          keyIssues: [],
          strongPoints: ['Professional drivers', 'On-time delivery', 'Good communication'],
          tier: 'platinum',
          lifetime: 36
        },
        {
          customerId: 'CU002',
          customerName: 'XYZ Distribution',
          averageRating: 3.1,
          totalFeedbacks: 18,
          positiveFeedbacks: 6,
          negativeFeedbacks: 12,
          lastFeedbackDate: '2024-08-03',
          satisfactionTrend: 'declining',
          npsScore: -25,
          retentionRisk: 'critical',
          keyIssues: ['Late deliveries', 'Poor communication', 'Vehicle condition'],
          strongPoints: ['Competitive pricing'],
          tier: 'bronze',
          lifetime: 8
        }
      ]);

      setSatisfactionByDriver([
        {
          driverId: 'DR001',
          driverName: 'John Smith',
          averageRating: 4.7,
          totalFeedbacks: 45,
          positiveFeedbacks: 42,
          negativeFeedbacks: 3,
          communicationScore: 4.8,
          professionalismScore: 4.9,
          punctualityScore: 4.6,
          improvementTrend: 'up',
          trainingNeeded: false,
          commendations: 12,
          complaints: 1,
          topStrengths: ['Professional demeanor', 'Excellent communication', 'Always on time'],
          improvementAreas: []
        },
        {
          driverId: 'DR002',
          driverName: 'Sarah Johnson',
          averageRating: 3.2,
          totalFeedbacks: 28,
          positiveFeedbacks: 8,
          negativeFeedbacks: 20,
          communicationScore: 2.8,
          professionalismScore: 3.4,
          punctualityScore: 3.0,
          improvementTrend: 'down',
          trainingNeeded: true,
          commendations: 2,
          complaints: 15,
          topStrengths: ['Vehicle maintenance'],
          improvementAreas: ['Communication skills', 'Time management', 'Customer service']
        }
      ]);

      setSatisfactionByRoute([
        {
          routeId: 'RT001',
          routeName: 'LA-Phoenix Express',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          averageRating: 4.4,
          totalFeedbacks: 67,
          commonIssues: [
            { issue: 'Traffic delays', frequency: 12, severity: 'medium', trend: 'stable', resolution: 'Route optimization' }
          ],
          satisfactionTrend: 'improving',
          competitorComparison: 1.2,
          improvementOpportunities: ['Real-time traffic updates', 'Earlier departure times']
        },
        {
          routeId: 'RT002',
          routeName: 'SF-Sacramento',
          origin: 'San Francisco, CA',
          destination: 'Sacramento, CA',
          averageRating: 3.4,
          totalFeedbacks: 34,
          commonIssues: [
            { issue: 'Consistent delays', frequency: 18, severity: 'high', trend: 'increasing', resolution: 'Route analysis needed' },
            { issue: 'Poor communication', frequency: 8, severity: 'medium', trend: 'stable', resolution: 'Driver training' }
          ],
          satisfactionTrend: 'declining',
          competitorComparison: -0.8,
          improvementOpportunities: ['Alternative route planning', 'Driver communication training', 'Schedule adjustments']
        }
      ]);

      setAlerts([
        {
          id: 'SA001',
          type: 'customer_churn',
          severity: 'critical',
          title: 'High-Value Customer at Risk',
          description: 'XYZ Distribution showing declining satisfaction and increased complaints',
          affectedCustomers: ['CU002'],
          affectedDrivers: ['DR002'],
          affectedRoutes: ['RT002'],
          impact: 'Potential loss of $150K annual revenue',
          recommendation: 'Immediate customer success intervention and driver retraining',
          createdAt: '2024-08-03T10:00:00Z',
          status: 'active',
          escalated: true
        },
        {
          id: 'SA002',
          type: 'driver_issue',
          severity: 'high',
          title: 'Driver Performance Issues',
          description: 'Sarah Johnson receiving multiple negative feedbacks',
          affectedCustomers: ['CU002', 'CU005', 'CU008'],
          affectedDrivers: ['DR002'],
          affectedRoutes: ['RT002', 'RT007'],
          impact: 'Multiple customer complaints and satisfaction decline',
          recommendation: 'Immediate performance review and comprehensive retraining',
          createdAt: '2024-08-02T15:30:00Z',
          status: 'acknowledged',
          escalated: false
        }
      ]);

      setSurveys([
        {
          responseId: 'SR001',
          customerId: 'CU001',
          customerName: 'ABC Logistics',
          surveyType: 'post_delivery',
          responses: [
            { question: 'Overall satisfaction', answer: 5, category: 'overall' },
            { question: 'Driver professionalism', answer: 5, category: 'driver' },
            { question: 'On-time delivery', answer: 4, category: 'delivery' },
            { question: 'Communication quality', answer: 5, category: 'communication' }
          ],
          overallScore: 4.8,
          npsScore: 9,
          submittedAt: '2024-08-03T14:30:00Z',
          completionTime: 120
        }
      ]);

    } catch (error) {
      console.error('Error loading satisfaction data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPercentage = (value: number): string => {
    return `${value.toFixed(1)}%`;
  };

  const formatRating = (rating: number): string => {
    return `${rating.toFixed(1)}/5.0`;
  };

  const getRatingColor = (rating: number): string => {
    if (rating >= 4.5) return 'text-success';
    if (rating >= 4.0) return 'text-info';
    if (rating >= 3.5) return 'text-warning';
    return 'text-danger';
  };

  const getSentimentColor = (sentiment: string): string => {
    switch (sentiment) {
      case 'positive': return 'text-success';
      case 'neutral': return 'text-info';
      case 'negative': return 'text-danger';
      default: return 'text-muted';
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

  const getSeverityBadgeClass = (severity: string): string => {
    switch (severity) {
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
      case 'reviewed': return 'badge bg-info';
      case 'resolved': return 'badge bg-success';
      case 'escalated': return 'badge bg-danger';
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
            <p className="text-muted">Loading satisfaction analytics...</p>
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
            <Heart className="me-2" size={28} />
            Customer Satisfaction Analytics
          </h2>
          <p className="text-muted">Monitor and analyze customer satisfaction and feedback</p>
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
          <button className="btn btn-outline-secondary btn-sm me-2" onClick={loadSatisfactionData}>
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
                    <p className="card-text text-muted mb-1">Overall Satisfaction</p>
                    <h4 className={`mb-1 ${getRatingColor(metrics.overallScore)}`}>
                      {formatRating(metrics.overallScore)}
                    </h4>
                    <small className="text-success">
                      <ArrowUp size={14} /> +{metrics.scoreImprovement} vs last period
                    </small>
                  </div>
                  <div className="text-warning">
                    <Star size={24} />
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
                    <p className="card-text text-muted mb-1">NPS Score</p>
                    <h4 className="mb-1">{metrics.npsScore}</h4>
                    <small className="text-muted">
                      {metrics.totalResponses} responses
                    </small>
                  </div>
                  <div className="text-info">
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
                    <p className="card-text text-muted mb-1">Response Rate</p>
                    <h4 className="mb-1">{formatPercentage(metrics.responseRate)}</h4>
                    <small className="text-muted">
                      Customer engagement
                    </small>
                  </div>
                  <div className="text-primary">
                    <MessageCircle size={24} />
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
                    <p className="card-text text-muted mb-1">Resolution Rate</p>
                    <h4 className="mb-1">{formatPercentage(metrics.resolutionRate)}</h4>
                    <small className="text-muted">
                      Avg response: {metrics.averageResponseTime}h
                    </small>
                  </div>
                  <div className="text-success">
                    <CheckCircle size={24} />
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
                  Satisfaction Alerts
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
                className={`nav-link ${selectedTab === 'feedback' ? 'active' : ''}`}
                onClick={() => setSelectedTab('feedback')}
              >
                <MessageCircle size={16} className="me-1" />
                Feedback
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'customers' ? 'active' : ''}`}
                onClick={() => setSelectedTab('customers')}
              >
                <Users size={16} className="me-1" />
                By Customer
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'drivers' ? 'active' : ''}`}
                onClick={() => setSelectedTab('drivers')}
              >
                <User size={16} className="me-1" />
                By Driver
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'routes' ? 'active' : ''}`}
                onClick={() => setSelectedTab('routes')}
              >
                <MapPin size={16} className="me-1" />
                By Route
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'surveys' ? 'active' : ''}`}
                onClick={() => setSelectedTab('surveys')}
              >
                <FileText size={16} className="me-1" />
                Surveys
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
                <h6 className="mb-0">Satisfaction Trend</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Score</th>
                        <th>Responses</th>
                        <th>NPS</th>
                        <th>Complaints</th>
                        <th>Compliments</th>
                        <th>Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {satisfactionByPeriod.map(period => (
                        <tr key={period.period}>
                          <td>{new Date(period.period).toLocaleDateString()}</td>
                          <td className={getRatingColor(period.score)}>
                            {formatRating(period.score)}
                          </td>
                          <td>{period.responses}</td>
                          <td>{period.nps}</td>
                          <td>
                            {period.complaints > 0 ? (
                              <span className="text-danger">{period.complaints}</span>
                            ) : (
                              <span className="text-success">0</span>
                            )}
                          </td>
                          <td>
                            <span className="text-success">{period.compliments}</span>
                          </td>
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
                <h6 className="mb-0">Customer Sentiment</h6>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-success">Satisfied</span>
                    <span>{metrics?.satisfiedCustomers || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${((metrics?.satisfiedCustomers || 0) / (metrics?.totalResponses || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-warning">Neutral</span>
                    <span>{metrics?.neutralCustomers || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-warning"
                      style={{ width: `${((metrics?.neutralCustomers || 0) / (metrics?.totalResponses || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-danger">Dissatisfied</span>
                    <span>{metrics?.dissatisfiedCustomers || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-danger"
                      style={{ width: `${((metrics?.dissatisfiedCustomers || 0) / (metrics?.totalResponses || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'feedback' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Customer Feedback</h6>
                <div className="d-flex gap-2">
                  <select
                    className="form-select form-select-sm"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    style={{ width: '120px' }}
                  >
                    <option value="">All Categories</option>
                    <option value="delivery">Delivery</option>
                    <option value="driver">Driver</option>
                    <option value="communication">Communication</option>
                    <option value="vehicle">Vehicle</option>
                    <option value="pricing">Pricing</option>
                  </select>
                  <select
                    className="form-select form-select-sm"
                    value={selectedSentiment}
                    onChange={(e) => setSelectedSentiment(e.target.value)}
                    style={{ width: '120px' }}
                  >
                    <option value="">All Sentiment</option>
                    <option value="positive">Positive</option>
                    <option value="neutral">Neutral</option>
                    <option value="negative">Negative</option>
                  </select>
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search feedback..."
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
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Trip</th>
                        <th>Rating</th>
                        <th>Category</th>
                        <th>Sentiment</th>
                        <th>Comment</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customerFeedbacks
                        .filter(feedback => 
                          (!searchTerm || 
                           feedback.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           feedback.comment.toLowerCase().includes(searchTerm.toLowerCase())) &&
                          (!selectedCategory || feedback.category === selectedCategory) &&
                          (!selectedSentiment || feedback.sentiment === selectedSentiment)
                        )
                        .map(feedback => (
                        <tr key={feedback.feedbackId}>
                          <td>{new Date(feedback.submittedAt).toLocaleDateString()}</td>
                          <td>
                            <strong>{feedback.customerName}</strong>
                          </td>
                          <td>
                            <div className="small text-muted">
                              {feedback.routeName}<br />
                              Driver: {feedback.driverName}
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Star size={14} className="text-warning me-1" />
                              <span className={getRatingColor(feedback.rating)}>
                                {feedback.rating}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-secondary">
                              {feedback.category}
                            </span>
                          </td>
                          <td>
                            <span className={getSentimentColor(feedback.sentiment)}>
                              {feedback.sentiment}
                            </span>
                          </td>
                          <td className="text-truncate" style={{ maxWidth: '200px' }}>
                            {feedback.comment}
                          </td>
                          <td>
                            <span className={getStatusBadgeClass(feedback.status)}>
                              {feedback.status}
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary me-1">
                              <Eye size={14} />
                            </button>
                            <button className="btn btn-sm btn-outline-secondary">
                              <Send size={14} />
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

      {selectedTab === 'customers' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Customer Satisfaction Analysis</h6>
                <div className="d-flex gap-2">
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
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
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Tier</th>
                        <th>Avg Rating</th>
                        <th>Feedbacks</th>
                        <th>NPS Score</th>
                        <th>Trend</th>
                        <th>Retention Risk</th>
                        <th>Last Feedback</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {satisfactionByCustomer
                        .filter(customer => 
                          !searchTerm || 
                          customer.customerName.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(customer => (
                        <tr key={customer.customerId}>
                          <td>
                            <strong>{customer.customerName}</strong>
                            <div className="small text-muted">
                              Customer for {customer.lifetime} months
                            </div>
                          </td>
                          <td>
                            <span className={`badge ${
                              customer.tier === 'platinum' ? 'bg-dark' :
                              customer.tier === 'gold' ? 'bg-warning' :
                              customer.tier === 'silver' ? 'bg-secondary' :
                              'bg-light text-dark'
                            }`}>
                              {customer.tier.toUpperCase()}
                            </span>
                          </td>
                          <td className={getRatingColor(customer.averageRating)}>
                            {formatRating(customer.averageRating)}
                          </td>
                          <td>
                            <div className="small">
                              Total: {customer.totalFeedbacks}<br />
                              <span className="text-success">+{customer.positiveFeedbacks}</span> |{' '}
                              <span className="text-danger">-{customer.negativeFeedbacks}</span>
                            </div>
                          </td>
                          <td>
                            <span className={customer.npsScore >= 0 ? 'text-success' : 'text-danger'}>
                              {customer.npsScore}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              customer.satisfactionTrend === 'improving' ? 'bg-success' :
                              customer.satisfactionTrend === 'declining' ? 'bg-danger' :
                              'bg-secondary'
                            }`}>
                              {customer.satisfactionTrend}
                            </span>
                          </td>
                          <td>
                            <span className={getRiskBadgeClass(customer.retentionRisk)}>
                              {customer.retentionRisk.toUpperCase()}
                            </span>
                          </td>
                          <td>{new Date(customer.lastFeedbackDate).toLocaleDateString()}</td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary me-1">
                              <Eye size={14} />
                            </button>
                            <button className="btn btn-sm btn-outline-secondary">
                              <Phone size={14} />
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

      {selectedTab === 'drivers' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Driver Satisfaction Analysis</h6>
                <div className="d-flex gap-2">
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search drivers..."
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
                        <th>Driver</th>
                        <th>Avg Rating</th>
                        <th>Feedbacks</th>
                        <th>Performance Scores</th>
                        <th>Trend</th>
                        <th>Training</th>
                        <th>Commendations</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {satisfactionByDriver
                        .filter(driver => 
                          !searchTerm || 
                          driver.driverName.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(driver => (
                        <tr key={driver.driverId}>
                          <td>
                            <strong>{driver.driverName}</strong>
                          </td>
                          <td className={getRatingColor(driver.averageRating)}>
                            {formatRating(driver.averageRating)}
                          </td>
                          <td>
                            <div className="small">
                              Total: {driver.totalFeedbacks}<br />
                              <span className="text-success">+{driver.positiveFeedbacks}</span> |{' '}
                              <span className="text-danger">-{driver.negativeFeedbacks}</span>
                            </div>
                          </td>
                          <td>
                            <div className="small">
                              Communication: {formatRating(driver.communicationScore)}<br />
                              Professional: {formatRating(driver.professionalismScore)}<br />
                              Punctuality: {formatRating(driver.punctualityScore)}
                            </div>
                          </td>
                          <td>
                            {driver.improvementTrend === 'up' && <ArrowUp size={16} className="text-success" />}
                            {driver.improvementTrend === 'down' && <ArrowDown size={16} className="text-danger" />}
                            {driver.improvementTrend === 'stable' && <span className="text-muted">—</span>}
                          </td>
                          <td>
                            {driver.trainingNeeded ? (
                              <span className="badge bg-warning">Required</span>
                            ) : (
                              <span className="badge bg-success">Up to Date</span>
                            )}
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Award size={14} className="text-warning me-1" />
                              {driver.commendations}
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

      {selectedTab === 'routes' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Route Satisfaction Analysis</h6>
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
                        <th>Avg Rating</th>
                        <th>Feedbacks</th>
                        <th>Trend</th>
                        <th>vs Competitors</th>
                        <th>Common Issues</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {satisfactionByRoute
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
                          <td className={getRatingColor(route.averageRating)}>
                            {formatRating(route.averageRating)}
                          </td>
                          <td>{route.totalFeedbacks}</td>
                          <td>
                            <span className={`badge ${
                              route.satisfactionTrend === 'improving' ? 'bg-success' :
                              route.satisfactionTrend === 'declining' ? 'bg-danger' :
                              'bg-secondary'
                            }`}>
                              {route.satisfactionTrend}
                            </span>
                          </td>
                          <td>
                            <span className={route.competitorComparison >= 0 ? 'text-success' : 'text-danger'}>
                              {route.competitorComparison >= 0 ? '+' : ''}{route.competitorComparison.toFixed(1)}
                            </span>
                          </td>
                          <td>
                            <div className="small">
                              {route.commonIssues.slice(0, 2).map((issue, index) => (
                                <div key={index}>
                                  <span className={`badge ${
                                    issue.severity === 'high' ? 'bg-danger' :
                                    issue.severity === 'medium' ? 'bg-warning' :
                                    'bg-secondary'
                                  } me-1`}>
                                    {issue.severity}
                                  </span>
                                  {issue.issue} ({issue.frequency})
                                </div>
                              ))}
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

      {selectedTab === 'surveys' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Survey Responses</h6>
                <div className="d-flex gap-2">
                  <select
                    className="form-select form-select-sm"
                    style={{ width: '150px' }}
                  >
                    <option value="">All Survey Types</option>
                    <option value="post_delivery">Post Delivery</option>
                    <option value="monthly">Monthly</option>
                    <option value="annual">Annual</option>
                    <option value="issue_followup">Issue Follow-up</option>
                  </select>
                  <div className="input-group input-group-sm" style={{ width: '200px' }}>
                    <span className="input-group-text">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search surveys..."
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
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Survey Type</th>
                        <th>Overall Score</th>
                        <th>NPS Score</th>
                        <th>Completion Time</th>
                        <th>Questions</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {surveys
                        .filter(survey => 
                          !searchTerm || 
                          survey.customerName.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(survey => (
                        <tr key={survey.responseId}>
                          <td>{new Date(survey.submittedAt).toLocaleDateString()}</td>
                          <td>
                            <strong>{survey.customerName}</strong>
                          </td>
                          <td>
                            <span className="badge bg-info">
                              {survey.surveyType.replace('_', ' ')}
                            </span>
                          </td>
                          <td className={getRatingColor(survey.overallScore)}>
                            {formatRating(survey.overallScore)}
                          </td>
                          <td>
                            <span className={survey.npsScore >= 7 ? 'text-success' : survey.npsScore >= 5 ? 'text-warning' : 'text-danger'}>
                              {survey.npsScore}/10
                            </span>
                          </td>
                          <td>{Math.floor(survey.completionTime / 60)}:{(survey.completionTime % 60).toString().padStart(2, '0')}</td>
                          <td>{survey.responses.length}</td>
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
    </div>
  );
};

export default CustomerSatisfactionAnalytics;