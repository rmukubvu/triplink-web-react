import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Target,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  MapPin,
  Truck,
  User,
  Route,
  Timer,
  Award,
  AlertCircle,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  ArrowUp,
  ArrowDown,
  FileText,
  Users,
  Package,
  Zap
} from 'lucide-react';

interface DeliveryMetrics {
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimePercentage: number;
  averageDelay: number; // minutes
  earlyDeliveries: number;
  lateDeliveries: number;
  criticalDelays: number; // delays > 2 hours
  averageDeliveryTime: number; // hours
  customerSatisfactionScore: number;
  onTimeImprovement: number; // percentage change
  delayTrend: 'improving' | 'declining' | 'stable';
}

interface DeliveryPerformanceByPeriod {
  period: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimePercentage: number;
  averageDelay: number;
  earlyCount: number;
  lateCount: number;
  trend: 'up' | 'down' | 'stable';
}

interface DeliveryPerformanceByRoute {
  routeId: string;
  routeName: string;
  origin: string;
  destination: string;
  distance: number;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimePercentage: number;
  averageDelay: number;
  plannedTime: number; // hours
  actualTime: number; // hours
  delayFactors: DelayFactor[];
  improvement: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

interface DeliveryPerformanceByDriver {
  driverId: string;
  driverName: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimePercentage: number;
  averageDelay: number;
  earlyDeliveries: number;
  lateDeliveries: number;
  performanceRating: number;
  improvementTrend: 'up' | 'down' | 'stable';
  trainingRecommended: boolean;
  bestRoutes: string[];
  challengingRoutes: string[];
}

interface DeliveryPerformanceByCustomer {
  customerId: string;
  customerName: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimePercentage: number;
  averageDelay: number;
  serviceLevel: 'standard' | 'priority' | 'express' | 'critical';
  satisfactionScore: number;
  complaintCount: number;
  retentionRisk: 'low' | 'medium' | 'high';
  preferredTimeWindows: string[];
  specialRequirements: string[];
}

interface DelayFactor {
  factor: 'traffic' | 'weather' | 'vehicle' | 'driver' | 'customer' | 'loading' | 'documentation' | 'other';
  frequency: number;
  averageImpact: number; // minutes
  percentage: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  mitigation: string;
}

interface DeliveryTimeWindow {
  windowId: string;
  windowName: string;
  startTime: string;
  endTime: string;
  deliveryCount: number;
  onTimeCount: number;
  onTimePercentage: number;
  averageDelay: number;
  utilizationRate: number;
  customerPreference: number;
}

interface PerformanceAlert {
  id: string;
  type: 'route_declining' | 'driver_performance' | 'customer_complaint' | 'system_issue' | 'weather_impact';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  affectedRoutes: string[];
  affectedDrivers: string[];
  impact: string;
  recommendation: string;
  createdAt: string;
  status: 'active' | 'acknowledged' | 'resolved';
}

const OnTimeDeliveryMetrics: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('onTimePercentage');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<string>('');
  const [selectedDriver, setSelectedDriver] = useState<string>('');
  const [selectedCustomer, setSelectedCustomer] = useState<string>('');

  const [metrics, setMetrics] = useState<DeliveryMetrics | null>(null);
  const [performanceByPeriod, setPerformanceByPeriod] = useState<DeliveryPerformanceByPeriod[]>([]);
  const [performanceByRoute, setPerformanceByRoute] = useState<DeliveryPerformanceByRoute[]>([]);
  const [performanceByDriver, setPerformanceByDriver] = useState<DeliveryPerformanceByDriver[]>([]);
  const [performanceByCustomer, setPerformanceByCustomer] = useState<DeliveryPerformanceByCustomer[]>([]);
  const [delayFactors, setDelayFactors] = useState<DelayFactor[]>([]);
  const [timeWindows, setTimeWindows] = useState<DeliveryTimeWindow[]>([]);
  const [alerts, setAlerts] = useState<PerformanceAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDeliveryMetrics();
  }, [selectedPeriod]);

  const loadDeliveryMetrics = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMetrics({
        totalDeliveries: 1247,
        onTimeDeliveries: 1089,
        onTimePercentage: 87.3,
        averageDelay: 23,
        earlyDeliveries: 89,
        lateDeliveries: 158,
        criticalDelays: 12,
        averageDeliveryTime: 4.2,
        customerSatisfactionScore: 4.2,
        onTimeImprovement: 2.8,
        delayTrend: 'improving'
      });

      setPerformanceByPeriod([
        { period: '2024-07-28', totalDeliveries: 42, onTimeDeliveries: 38, onTimePercentage: 90.5, averageDelay: 18, earlyCount: 3, lateCount: 4, trend: 'up' },
        { period: '2024-07-29', totalDeliveries: 45, onTimeDeliveries: 39, onTimePercentage: 86.7, averageDelay: 25, earlyCount: 2, lateCount: 6, trend: 'down' },
        { period: '2024-07-30', totalDeliveries: 48, onTimeDeliveries: 43, onTimePercentage: 89.6, averageDelay: 20, earlyCount: 4, lateCount: 5, trend: 'up' },
        { period: '2024-07-31', totalDeliveries: 41, onTimeDeliveries: 36, onTimePercentage: 87.8, averageDelay: 22, earlyCount: 3, lateCount: 5, trend: 'stable' },
        { period: '2024-08-01', totalDeliveries: 44, onTimeDeliveries: 40, onTimePercentage: 90.9, averageDelay: 15, earlyCount: 5, lateCount: 4, trend: 'up' },
        { period: '2024-08-02', totalDeliveries: 47, onTimeDeliveries: 41, onTimePercentage: 87.2, averageDelay: 28, earlyCount: 2, lateCount: 6, trend: 'down' },
        { period: '2024-08-03', totalDeliveries: 43, onTimeDeliveries: 39, onTimePercentage: 90.7, averageDelay: 17, earlyCount: 4, lateCount: 4, trend: 'up' }
      ]);

      setPerformanceByRoute([
        {
          routeId: 'RT001',
          routeName: 'LA-Phoenix Express',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          distance: 372,
          totalDeliveries: 95,
          onTimeDeliveries: 87,
          onTimePercentage: 91.6,
          averageDelay: 12,
          plannedTime: 5.5,
          actualTime: 5.7,
          delayFactors: [
            { factor: 'traffic', frequency: 8, averageImpact: 35, percentage: 45.2, trend: 'stable', mitigation: 'Adjust departure times' }
          ],
          improvement: 3.2,
          riskLevel: 'low'
        },
        {
          routeId: 'RT002',
          routeName: 'SF-Sacramento',
          origin: 'San Francisco, CA',
          destination: 'Sacramento, CA',
          distance: 87,
          totalDeliveries: 78,
          onTimeDeliveries: 65,
          onTimePercentage: 83.3,
          averageDelay: 28,
          plannedTime: 2.0,
          actualTime: 2.5,
          delayFactors: [
            { factor: 'traffic', frequency: 12, averageImpact: 45, percentage: 58.3, trend: 'increasing', mitigation: 'Route optimization needed' }
          ],
          improvement: -1.8,
          riskLevel: 'medium'
        }
      ]);

      setPerformanceByDriver([
        {
          driverId: 'DR001',
          driverName: 'John Smith',
          totalDeliveries: 89,
          onTimeDeliveries: 83,
          onTimePercentage: 93.3,
          averageDelay: 8,
          earlyDeliveries: 12,
          lateDeliveries: 6,
          performanceRating: 4.8,
          improvementTrend: 'up',
          trainingRecommended: false,
          bestRoutes: ['LA-Phoenix Express', 'Vegas-Reno'],
          challengingRoutes: []
        },
        {
          driverId: 'DR002',
          driverName: 'Sarah Johnson',
          totalDeliveries: 76,
          onTimeDeliveries: 61,
          onTimePercentage: 80.3,
          averageDelay: 35,
          earlyDeliveries: 3,
          lateDeliveries: 15,
          performanceRating: 3.4,
          improvementTrend: 'down',
          trainingRecommended: true,
          bestRoutes: ['Local Sacramento'],
          challengingRoutes: ['SF-Sacramento', 'Bay Area Express']
        }
      ]);

      setPerformanceByCustomer([
        {
          customerId: 'CU001',
          customerName: 'ABC Logistics',
          totalDeliveries: 156,
          onTimeDeliveries: 148,
          onTimePercentage: 94.9,
          averageDelay: 8,
          serviceLevel: 'priority',
          satisfactionScore: 4.7,
          complaintCount: 1,
          retentionRisk: 'low',
          preferredTimeWindows: ['08:00-10:00', '14:00-16:00'],
          specialRequirements: ['Dock appointment required', 'Photo proof of delivery']
        },
        {
          customerId: 'CU002',
          customerName: 'XYZ Distribution',
          totalDeliveries: 89,
          onTimeDeliveries: 72,
          onTimePercentage: 80.9,
          averageDelay: 42,
          serviceLevel: 'standard',
          satisfactionScore: 3.2,
          complaintCount: 8,
          retentionRisk: 'high',
          preferredTimeWindows: ['10:00-12:00'],
          specialRequirements: ['Inside delivery', 'Signature required']
        }
      ]);

      setDelayFactors([
        { factor: 'traffic', frequency: 45, averageImpact: 38, percentage: 32.1, trend: 'stable', mitigation: 'Real-time traffic routing' },
        { factor: 'weather', frequency: 23, averageImpact: 52, percentage: 16.4, trend: 'seasonal', mitigation: 'Weather contingency planning' },
        { factor: 'loading', frequency: 34, averageImpact: 28, percentage: 24.3, trend: 'decreasing', mitigation: 'Loading dock efficiency improvements' },
        { factor: 'customer', frequency: 18, averageImpact: 35, percentage: 12.9, trend: 'stable', mitigation: 'Customer communication protocols' },
        { factor: 'vehicle', frequency: 12, averageImpact: 95, percentage: 8.6, trend: 'decreasing', mitigation: 'Preventive maintenance schedule' },
        { factor: 'documentation', frequency: 8, averageImpact: 22, percentage: 5.7, trend: 'decreasing', mitigation: 'Digital documentation system' }
      ]);

      setTimeWindows([
        {
          windowId: 'TW001',
          windowName: 'Morning Rush',
          startTime: '06:00',
          endTime: '10:00',
          deliveryCount: 312,
          onTimeCount: 289,
          onTimePercentage: 92.6,
          averageDelay: 12,
          utilizationRate: 78.5,
          customerPreference: 85.2
        },
        {
          windowId: 'TW002',
          windowName: 'Midday',
          startTime: '10:00',
          endTime: '14:00',
          deliveryCount: 245,
          onTimeCount: 208,
          onTimePercentage: 84.9,
          averageDelay: 28,
          utilizationRate: 61.7,
          customerPreference: 92.1
        },
        {
          windowId: 'TW003',
          windowName: 'Afternoon',
          startTime: '14:00',
          endTime: '18:00',
          deliveryCount: 398,
          onTimeCount: 342,
          onTimePercentage: 85.9,
          averageDelay: 32,
          utilizationRate: 89.3,
          customerPreference: 76.8
        },
        {
          windowId: 'TW004',
          windowName: 'Evening',
          startTime: '18:00',
          endTime: '22:00',
          deliveryCount: 186,
          onTimeCount: 168,
          onTimePercentage: 90.3,
          averageDelay: 18,
          utilizationRate: 45.2,
          customerPreference: 45.7
        }
      ]);

      setAlerts([
        {
          id: 'AL001',
          type: 'route_declining',
          severity: 'medium',
          title: 'SF-Sacramento Route Performance Declining',
          description: 'On-time delivery rate has dropped 3.2% over the past week',
          affectedRoutes: ['RT002'],
          affectedDrivers: ['DR002', 'DR005'],
          impact: 'Customer satisfaction at risk',
          recommendation: 'Review traffic patterns and consider route optimization',
          createdAt: '2024-08-03T08:30:00Z',
          status: 'active'
        },
        {
          id: 'AL002',
          type: 'driver_performance',
          severity: 'high',
          title: 'Driver Training Required',
          description: 'Sarah Johnson showing consistent performance issues',
          affectedRoutes: ['RT002', 'RT007'],
          affectedDrivers: ['DR002'],
          impact: 'Multiple customer complaints received',
          recommendation: 'Schedule defensive driving and time management training',
          createdAt: '2024-08-02T14:15:00Z',
          status: 'acknowledged'
        }
      ]);

    } catch (error) {
      console.error('Error loading delivery metrics:', error);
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

  const getPerformanceColor = (percentage: number): string => {
    if (percentage >= 95) return 'text-success';
    if (percentage >= 90) return 'text-warning';
    if (percentage >= 85) return 'text-info';
    return 'text-danger';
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

  if (loading) {
    return (
      <div className="container-fluid py-4">
        <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted">Loading delivery metrics...</p>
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
            <Clock className="me-2" size={28} />
            On-Time Delivery Metrics
          </h2>
          <p className="text-muted">Monitor delivery performance and identify improvement opportunities</p>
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
          <button className="btn btn-outline-secondary btn-sm me-2" onClick={loadDeliveryMetrics}>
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
                    <p className="card-text text-muted mb-1">On-Time Delivery Rate</p>
                    <h4 className={`mb-1 ${getPerformanceColor(metrics.onTimePercentage)}`}>
                      {formatPercentage(metrics.onTimePercentage)}
                    </h4>
                    <small className="text-success">
                      <ArrowUp size={14} /> +{metrics.onTimeImprovement}% vs last period
                    </small>
                  </div>
                  <div className="text-primary">
                    <CheckCircle size={24} />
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
                    <p className="card-text text-muted mb-1">Average Delay</p>
                    <h4 className="mb-1">{formatTime(metrics.averageDelay)}</h4>
                    <small className="text-muted">
                      {metrics.totalDeliveries} total deliveries
                    </small>
                  </div>
                  <div className="text-warning">
                    <Timer size={24} />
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
                    <p className="card-text text-muted mb-1">Critical Delays</p>
                    <h4 className="mb-1 text-danger">{metrics.criticalDelays}</h4>
                    <small className="text-muted">
                      Delays > 2 hours
                    </small>
                  </div>
                  <div className="text-danger">
                    <AlertTriangle size={24} />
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
                    <p className="card-text text-muted mb-1">Customer Satisfaction</p>
                    <h4 className="mb-1">{metrics.customerSatisfactionScore.toFixed(1)}/5.0</h4>
                    <small className="text-muted">
                      Based on delivery performance
                    </small>
                  </div>
                  <div className="text-success">
                    <Award size={24} />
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
                  <AlertCircle size={18} className="me-2" />
                  Performance Alerts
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
                className={`nav-link ${selectedTab === 'routes' ? 'active' : ''}`}
                onClick={() => setSelectedTab('routes')}
              >
                <Route size={16} className="me-1" />
                By Route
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
                className={`nav-link ${selectedTab === 'customers' ? 'active' : ''}`}
                onClick={() => setSelectedTab('customers')}
              >
                <Users size={16} className="me-1" />
                By Customer
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'factors' ? 'active' : ''}`}
                onClick={() => setSelectedTab('factors')}
              >
                <BarChart3 size={16} className="me-1" />
                Delay Factors
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${selectedTab === 'windows' ? 'active' : ''}`}
                onClick={() => setSelectedTab('windows')}
              >
                <Clock size={16} className="me-1" />
                Time Windows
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
                <h6 className="mb-0">Daily Performance Trend</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Total</th>
                        <th>On-Time</th>
                        <th>Rate</th>
                        <th>Avg Delay</th>
                        <th>Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {performanceByPeriod.map(period => (
                        <tr key={period.period}>
                          <td>{new Date(period.period).toLocaleDateString()}</td>
                          <td>{period.totalDeliveries}</td>
                          <td>{period.onTimeDeliveries}</td>
                          <td className={getPerformanceColor(period.onTimePercentage)}>
                            {formatPercentage(period.onTimePercentage)}
                          </td>
                          <td>{formatTime(period.averageDelay)}</td>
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
                <h6 className="mb-0">Delivery Distribution</h6>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-success">On-Time</span>
                    <span>{metrics?.onTimeDeliveries || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${metrics?.onTimePercentage || 0}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-warning">Early</span>
                    <span>{metrics?.earlyDeliveries || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-warning"
                      style={{ width: `${((metrics?.earlyDeliveries || 0) / (metrics?.totalDeliveries || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-danger">Late</span>
                    <span>{metrics?.lateDeliveries || 0}</span>
                  </div>
                  <div className="progress mb-2" style={{ height: '8px' }}>
                    <div
                      className="progress-bar bg-danger"
                      style={{ width: `${((metrics?.lateDeliveries || 0) / (metrics?.totalDeliveries || 1)) * 100}%` }}
                    ></div>
                  </div>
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
                <h6 className="mb-0">Route Performance Analysis</h6>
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
                        <th>Deliveries</th>
                        <th>On-Time Rate</th>
                        <th>Avg Delay</th>
                        <th>Risk Level</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {performanceByRoute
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
                          <td>{route.totalDeliveries}</td>
                          <td className={getPerformanceColor(route.onTimePercentage)}>
                            {formatPercentage(route.onTimePercentage)}
                          </td>
                          <td>{formatTime(route.averageDelay)}</td>
                          <td>
                            <span className={getRiskBadgeClass(route.riskLevel)}>
                              {route.riskLevel.toUpperCase()}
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

      {selectedTab === 'drivers' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Driver Performance Analysis</h6>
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
                        <th>Deliveries</th>
                        <th>On-Time Rate</th>
                        <th>Avg Delay</th>
                        <th>Rating</th>
                        <th>Trend</th>
                        <th>Training</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {performanceByDriver
                        .filter(driver => 
                          !searchTerm || 
                          driver.driverName.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(driver => (
                        <tr key={driver.driverId}>
                          <td>
                            <strong>{driver.driverName}</strong>
                          </td>
                          <td>{driver.totalDeliveries}</td>
                          <td className={getPerformanceColor(driver.onTimePercentage)}>
                            {formatPercentage(driver.onTimePercentage)}
                          </td>
                          <td>{formatTime(driver.averageDelay)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Star size={14} className="text-warning me-1" />
                              {driver.performanceRating.toFixed(1)}
                            </div>
                          </td>
                          <td>
                            {driver.improvementTrend === 'up' && <ArrowUp size={16} className="text-success" />}
                            {driver.improvementTrend === 'down' && <ArrowDown size={16} className="text-danger" />}
                            {driver.improvementTrend === 'stable' && <span className="text-muted">—</span>}
                          </td>
                          <td>
                            {driver.trainingRecommended ? (
                              <span className="badge bg-warning">Required</span>
                            ) : (
                              <span className="badge bg-success">Up to Date</span>
                            )}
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

      {selectedTab === 'customers' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Customer Delivery Performance</h6>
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
                        <th>Service Level</th>
                        <th>Deliveries</th>
                        <th>On-Time Rate</th>
                        <th>Satisfaction</th>
                        <th>Complaints</th>
                        <th>Retention Risk</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {performanceByCustomer
                        .filter(customer => 
                          !searchTerm || 
                          customer.customerName.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map(customer => (
                        <tr key={customer.customerId}>
                          <td>
                            <strong>{customer.customerName}</strong>
                          </td>
                          <td>
                            <span className={`badge ${
                              customer.serviceLevel === 'critical' ? 'bg-dark' :
                              customer.serviceLevel === 'priority' ? 'bg-warning' :
                              customer.serviceLevel === 'express' ? 'bg-info' :
                              'bg-secondary'
                            }`}>
                              {customer.serviceLevel.toUpperCase()}
                            </span>
                          </td>
                          <td>{customer.totalDeliveries}</td>
                          <td className={getPerformanceColor(customer.onTimePercentage)}>
                            {formatPercentage(customer.onTimePercentage)}
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Star size={14} className="text-warning me-1" />
                              {customer.satisfactionScore.toFixed(1)}
                            </div>
                          </td>
                          <td>
                            {customer.complaintCount > 0 ? (
                              <span className="text-danger">{customer.complaintCount}</span>
                            ) : (
                              <span className="text-success">0</span>
                            )}
                          </td>
                          <td>
                            <span className={getRiskBadgeClass(customer.retentionRisk)}>
                              {customer.retentionRisk.toUpperCase()}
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

      {selectedTab === 'factors' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Delay Factor Analysis</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Factor</th>
                        <th>Frequency</th>
                        <th>Avg Impact</th>
                        <th>% of Delays</th>
                        <th>Trend</th>
                        <th>Mitigation Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      {delayFactors.map(factor => (
                        <tr key={factor.factor}>
                          <td>
                            <span className="text-capitalize">
                              <Package size={16} className="me-2 text-muted" />
                              {factor.factor.replace('_', ' ')}
                            </span>
                          </td>
                          <td>{factor.frequency}</td>
                          <td>{formatTime(factor.averageImpact)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className="progress-bar bg-primary"
                                  style={{ width: `${factor.percentage}%` }}
                                ></div>
                              </div>
                              {formatPercentage(factor.percentage)}
                            </div>
                          </td>
                          <td>
                            <span className={`badge ${
                              factor.trend === 'increasing' ? 'bg-danger' :
                              factor.trend === 'decreasing' ? 'bg-success' :
                              'bg-secondary'
                            }`}>
                              {factor.trend}
                            </span>
                          </td>
                          <td className="text-muted small">{factor.mitigation}</td>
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

      {selectedTab === 'windows' && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Delivery Time Window Analysis</h6>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Time Window</th>
                        <th>Hours</th>
                        <th>Deliveries</th>
                        <th>On-Time Rate</th>
                        <th>Avg Delay</th>
                        <th>Utilization</th>
                        <th>Customer Preference</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timeWindows.map(window => (
                        <tr key={window.windowId}>
                          <td>
                            <strong>{window.windowName}</strong>
                          </td>
                          <td>
                            <Clock size={14} className="me-1 text-muted" />
                            {window.startTime} - {window.endTime}
                          </td>
                          <td>{window.deliveryCount}</td>
                          <td className={getPerformanceColor(window.onTimePercentage)}>
                            {formatPercentage(window.onTimePercentage)}
                          </td>
                          <td>{formatTime(window.averageDelay)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className="progress-bar bg-info"
                                  style={{ width: `${window.utilizationRate}%` }}
                                ></div>
                              </div>
                              {formatPercentage(window.utilizationRate)}
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                                <div
                                  className="progress-bar bg-success"
                                  style={{ width: `${window.customerPreference}%` }}
                                ></div>
                              </div>
                              {formatPercentage(window.customerPreference)}
                            </div>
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

export default OnTimeDeliveryMetrics;