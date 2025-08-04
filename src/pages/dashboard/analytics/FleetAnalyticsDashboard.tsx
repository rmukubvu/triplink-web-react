import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Dropdown, Alert, Badge, ProgressBar } from 'react-bootstrap';
import { FaTruck, FaGasPump, FaWrench, FaUser, FaRoute, FaChartLine, FaDownload, FaCog, FaExclamationTriangle, FaBell } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getFleetOverview,
  getFleetKPIs,
  getFleetAlerts,
  getFleetPerformanceMetrics,
  exportFleetReport,
  getTimePeriodLabel,
  formatCurrency,
  formatPercentage,
  formatDistance,
  getAlertSeverityColor,
  getTrendIcon
} from '../../../services/fleetAnalyticsService';
import {
  FleetOverview,
  FleetKPI,
  FleetAlert,
  FleetPerformanceMetrics,
  TimePeriod,
  FleetAnalyticsFilters
} from '../../../types/fleetAnalytics';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import VehicleUtilizationChart from '../../../components/analytics/VehicleUtilizationChart';
import FuelAnalyticsChart from '../../../components/analytics/FuelAnalyticsChart';
import MaintenanceAnalyticsChart from '../../../components/analytics/MaintenanceAnalyticsChart';
import DriverPerformanceChart from '../../../components/analytics/DriverPerformanceChart';
import RouteEfficiencyChart from '../../../components/analytics/RouteEfficiencyChart';
import FleetAlertsPanel from '../../../components/analytics/FleetAlertsPanel';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const FleetAnalyticsDashboard: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>(TimePeriod.MONTH);
  const [refreshInterval, setRefreshInterval] = useState<number>(300000); // 5 minutes
  
  // Data states
  const [fleetOverview, setFleetOverview] = useState<FleetOverview | null>(null);
  const [fleetKPIs, setFleetKPIs] = useState<FleetKPI[]>([]);
  const [fleetAlerts, setFleetAlerts] = useState<FleetAlert[]>([]);
  const [performanceMetrics, setPerformanceMetrics] = useState<FleetPerformanceMetrics | null>(null);
  
  // Filter states
  const [filters, setFilters] = useState<FleetAnalyticsFilters>({
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date().toISOString()
    }
  });

  useEffect(() => {
    fetchDashboardData();
    
    // Set up auto-refresh
    const interval = setInterval(fetchDashboardData, refreshInterval);
    return () => clearInterval(interval);
  }, [selectedPeriod, filters, refreshInterval]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const [overviewRes, kpisRes, alertsRes, metricsRes] = await Promise.all([
        getFleetOverview(filters),
        getFleetKPIs(),
        getFleetAlerts(10, true),
        getFleetPerformanceMetrics(selectedPeriod)
      ]);
      
      setFleetOverview(overviewRes.data);
      setFleetKPIs(kpisRes.data);
      setFleetAlerts(alertsRes.data);
      setPerformanceMetrics(metricsRes.data);
    } catch (error: any) {
      toast.error('Failed to load fleet analytics data');
    } finally {
      setLoading(false);
    }
  };

  const handlePeriodChange = (period: TimePeriod) => {
    setSelectedPeriod(period);
    // Update filters based on period
    const now = new Date();
    const start = new Date();
    
    switch (period) {
      case TimePeriod.TODAY:
        start.setHours(0, 0, 0, 0);
        break;
      case TimePeriod.WEEK:
        start.setDate(start.getDate() - 7);
        break;
      case TimePeriod.MONTH:
        start.setMonth(start.getMonth() - 1);
        break;
      case TimePeriod.QUARTER:
        start.setMonth(start.getMonth() - 3);
        break;
      case TimePeriod.YEAR:
        start.setFullYear(start.getFullYear() - 1);
        break;
    }
    
    setFilters(prev => ({
      ...prev,
      dateRange: {
        start: start.toISOString(),
        end: now.toISOString()
      }
    }));
  };

  const handleExportReport = async (reportType: string) => {
    try {
      await exportFleetReport(reportType, filters, 'pdf');
      toast.success('Report exported successfully');
    } catch (error: any) {
      toast.error('Failed to export report');
    }
  };

  const renderFleetOverview = () => {
    if (!fleetOverview) return null;

    return (
      <Row className="mb-4">
        <Col md={3}>
          <Card className="h-100">
            <Card.Body className="text-center">
              <FaTruck size={32} className="text-primary mb-2" />
              <h3 className="mb-1">{fleetOverview.totalVehicles}</h3>
              <p className="text-muted mb-0">Total Vehicles</p>
              <small className="text-success">
                {fleetOverview.activeVehicles} active
              </small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100">
            <Card.Body className="text-center">
              <FaChartLine size={32} className="text-success mb-2" />
              <h3 className="mb-1">{formatPercentage(fleetOverview.utilizationRate)}</h3>
              <p className="text-muted mb-0">Fleet Utilization</p>
              <small className="text-info">
                {fleetOverview.availableVehicles} available
              </small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100">
            <Card.Body className="text-center">
              <FaGasPump size={32} className="text-warning mb-2" />
              <h3 className="mb-1">{fleetOverview.averageFuelEfficiency.toFixed(1)} mpg</h3>
              <p className="text-muted mb-0">Avg Fuel Efficiency</p>
              <small className="text-success">
                {formatDistance(fleetOverview.totalMileage)} total
              </small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100">
            <Card.Body className="text-center">
              <FaWrench size={32} className="text-danger mb-2" />
              <h3 className="mb-1">{formatCurrency(fleetOverview.maintenanceCosts)}</h3>
              <p className="text-muted mb-0">Maintenance Costs</p>
              <small className="text-warning">
                {fleetOverview.inMaintenanceVehicles} in maintenance
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    );
  };

  const renderKPICards = () => {
    if (fleetKPIs.length === 0) return null;

    return (
      <Row className="mb-4">
        {fleetKPIs.slice(0, 4).map((kpi, index) => (
          <Col md={3} key={index}>
            <Card className="h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="text-muted">{kpi.name}</h6>
                    <h4 className="mb-1">
                      {kpi.value.toLocaleString()} {kpi.unit}
                    </h4>
                    {kpi.target && (
                      <small className="text-muted">
                        Target: {kpi.target.toLocaleString()} {kpi.unit}
                      </small>
                    )}
                  </div>
                  <div className="text-end">
                    <Badge bg={kpi.status === 'good' ? 'success' : kpi.status === 'warning' ? 'warning' : 'danger'}>
                      {kpi.status}
                    </Badge>
                    <div className="mt-1">
                      <span className={`small ${kpi.trend === 'up' ? 'text-success' : kpi.trend === 'down' ? 'text-danger' : 'text-muted'}`}>
                        {getTrendIcon(kpi.trend)} {Math.abs(kpi.trendPercentage)}%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <small className="text-muted">{kpi.description}</small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  const renderAlertsPanel = () => {
    if (fleetAlerts.length === 0) return null;

    return (
      <Card className="mb-4">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">
            <FaBell className="me-2" />
            Fleet Alerts
            {fleetAlerts.length > 0 && (
              <Badge bg="danger" className="ms-2">{fleetAlerts.length}</Badge>
            )}
          </h6>
          <Button variant="outline-primary" size="sm">
            View All
          </Button>
        </Card.Header>
        <Card.Body>
          {fleetAlerts.slice(0, 5).map((alert) => (
            <Alert 
              key={alert.id} 
              variant={getAlertSeverityColor(alert.severity)}
              className="mb-2"
            >
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <strong>{alert.title}</strong>
                  <p className="mb-1 small">{alert.description}</p>
                  <small className="text-muted">
                    {new Date(alert.timestamp).toLocaleString()}
                  </small>
                </div>
                {alert.actionRequired && (
                  <Badge bg="warning">Action Required</Badge>
                )}
              </div>
            </Alert>
          ))}
        </Card.Body>
      </Card>
    );
  };

  const renderPerformanceMetrics = () => {
    if (!performanceMetrics) return null;

    return (
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Fleet Performance - {getTimePeriodLabel(selectedPeriod)}</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={3}>
              <div className="text-center">
                <h4 className="text-success">{formatCurrency(performanceMetrics.totalRevenue)}</h4>
                <p className="text-muted mb-0">Total Revenue</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <h4 className="text-danger">{formatCurrency(performanceMetrics.totalCosts)}</h4>
                <p className="text-muted mb-0">Total Costs</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <h4 className="text-primary">{formatPercentage(performanceMetrics.profitMargin)}</h4>
                <p className="text-muted mb-0">Profit Margin</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <h4 className="text-info">{formatPercentage(performanceMetrics.onTimeDeliveryRate)}</h4>
                <p className="text-muted mb-0">On-Time Delivery</p>
              </div>
            </Col>
          </Row>
          <hr />
          <Row>
            <Col md={6}>
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>Vehicle Utilization</span>
                  <span>{formatPercentage(performanceMetrics.vehicleUtilizationAverage)}</span>
                </div>
                <ProgressBar 
                  now={performanceMetrics.vehicleUtilizationAverage} 
                  variant="primary"
                />
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>Customer Satisfaction</span>
                  <span>{performanceMetrics.customerSatisfactionScore.toFixed(1)}/5.0</span>
                </div>
                <ProgressBar 
                  now={(performanceMetrics.customerSatisfactionScore / 5) * 100} 
                  variant="success"
                />
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>Fuel Efficiency</span>
                  <span>{performanceMetrics.fuelEfficiencyAverage.toFixed(1)} mpg</span>
                </div>
                <ProgressBar 
                  now={Math.min((performanceMetrics.fuelEfficiencyAverage / 30) * 100, 100)} 
                  variant="warning"
                />
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>Safety Score</span>
                  <span>{formatPercentage(performanceMetrics.safetyScore)}</span>
                </div>
                <ProgressBar 
                  now={performanceMetrics.safetyScore} 
                  variant="info"
                />
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    );
  };

  return (
    <ProtectedRoute requiredPermission="analytics.fleet">
      <div>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Fleet Analytics Dashboard</h1>
          <div className="d-flex gap-2">
            <Dropdown>
              <Dropdown.Toggle variant="outline-secondary" size="sm">
                {getTimePeriodLabel(selectedPeriod)}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => handlePeriodChange(TimePeriod.TODAY)}>
                  Today
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handlePeriodChange(TimePeriod.WEEK)}>
                  This Week
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handlePeriodChange(TimePeriod.MONTH)}>
                  This Month
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handlePeriodChange(TimePeriod.QUARTER)}>
                  This Quarter
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handlePeriodChange(TimePeriod.YEAR)}>
                  This Year
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            <Dropdown>
              <Dropdown.Toggle variant="outline-primary" size="sm">
                <FaDownload className="me-1" />
                Export
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => handleExportReport('overview')}>
                  Fleet Overview Report
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handleExportReport('utilization')}>
                  Utilization Report
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handleExportReport('fuel')}>
                  Fuel Analytics Report
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handleExportReport('maintenance')}>
                  Maintenance Report
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handleExportReport('performance')}>
                  Performance Report
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            <Button variant="outline-secondary" size="sm" onClick={fetchDashboardData}>
              <FaCog className="me-1" />
              Refresh
            </Button>
          </div>
        </div>

        {loading && (
          <div className="text-center py-3">
            <LoadingSpinner />
          </div>
        )}

        {/* Fleet Overview Cards */}
        {renderFleetOverview()}

        {/* KPI Cards */}
        {renderKPICards()}

        {/* Alerts Panel */}
        {renderAlertsPanel()}

        {/* Performance Metrics */}
        {renderPerformanceMetrics()}

        {/* Analytics Charts */}
        <Row className="mb-4">
          <Col md={6}>
            <VehicleUtilizationChart 
              filters={filters}
              period={selectedPeriod}
            />
          </Col>
          <Col md={6}>
            <FuelAnalyticsChart 
              filters={filters}
              period={selectedPeriod}
            />
          </Col>
        </Row>

        <Row className="mb-4">
          <Col md={6}>
            <MaintenanceAnalyticsChart 
              filters={filters}
              period={selectedPeriod}
            />
          </Col>
          <Col md={6}>
            <DriverPerformanceChart 
              filters={filters}
              period={selectedPeriod}
            />
          </Col>
        </Row>

        <Row className="mb-4">
          <Col md={12}>
            <RouteEfficiencyChart 
              filters={filters}
              period={selectedPeriod}
            />
          </Col>
        </Row>

        {/* Fleet Alerts Panel */}
        <FleetAlertsPanel 
          alerts={fleetAlerts}
          onRefresh={fetchDashboardData}
        />
      </div>
    </ProtectedRoute>
  );
};

export default FleetAnalyticsDashboard;