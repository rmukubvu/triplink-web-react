import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Form, Button, Badge, Tab, Tabs, Table, ProgressBar } from 'react-bootstrap';
import { FaClock, FaSmile, FaTruck, FaChartLine, FaExclamationTriangle, FaDownload, FaFilter } from 'react-icons/fa';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import { toast } from 'react-toastify';
import {
  getOnTimeDeliveryMetrics,
  getCustomerSatisfactionMetrics,
  getLoadMatchingEfficiency,
  getCapacityUtilizationReport,
  getDelayAnalysis,
  getOperationalKPIs,
  exportOperationalReport,
  OnTimeDeliveryMetrics,
  CustomerSatisfactionMetrics,
  LoadMatchingEfficiency,
  CapacityUtilizationReport,
  DelayAnalysis,
  OperationalKPIs,
  OperationalFilters,
  getPerformanceColor,
  getDelayImpactLevel,
  formatDuration,
  calculateNPSCategory,
  getUtilizationStatus
} from '../../../services/operationalAnalyticsService';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const OperationalAnalytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState<OperationalFilters>({
    dateFrom: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    dateTo: new Date().toISOString().split('T')[0]
  });

  // Data states
  const [kpis, setKpis] = useState<OperationalKPIs | null>(null);
  const [onTimeMetrics, setOnTimeMetrics] = useState<OnTimeDeliveryMetrics | null>(null);
  const [satisfactionMetrics, setSatisfactionMetrics] = useState<CustomerSatisfactionMetrics | null>(null);
  const [loadMatching, setLoadMatching] = useState<LoadMatchingEfficiency | null>(null);
  const [capacityReport, setCapacityReport] = useState<CapacityUtilizationReport | null>(null);
  const [delayAnalysis, setDelayAnalysis] = useState<DelayAnalysis | null>(null);

  useEffect(() => {
    fetchAllData();
  }, [filters]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [
        kpisResponse,
        onTimeResponse,
        satisfactionResponse,
        loadMatchingResponse,
        capacityResponse,
        delayResponse
      ] = await Promise.all([
        getOperationalKPIs(filters),
        getOnTimeDeliveryMetrics(filters),
        getCustomerSatisfactionMetrics(filters),
        getLoadMatchingEfficiency(filters),
        getCapacityUtilizationReport(filters),
        getDelayAnalysis(filters)
      ]);

      setKpis(kpisResponse.data);
      setOnTimeMetrics(onTimeResponse.data);
      setSatisfactionMetrics(satisfactionResponse.data);
      setLoadMatching(loadMatchingResponse.data);
      setCapacityReport(capacityResponse.data);
      setDelayAnalysis(delayResponse.data);
    } catch (error: any) {
      toast.error('Failed to load operational analytics');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: keyof OperationalFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleExport = async (reportType: 'on-time' | 'satisfaction' | 'capacity' | 'delays' | 'comprehensive', format: 'pdf' | 'excel' | 'csv') => {
    try {
      await exportOperationalReport(reportType, format, filters);
      toast.success('Report export started');
    } catch (error: any) {
      toast.error('Failed to export report');
    }
  };

  const renderKPICard = (title: string, value: string | number, icon: React.ReactNode, color: string, subtitle?: string) => (
    <Card className="h-100">
      <Card.Body className="text-center">
        <div className={`text-${color} mb-2`} style={{ fontSize: '2rem' }}>
          {icon}
        </div>
        <h3 className={`text-${color} mb-1`}>{value}</h3>
        <p className="mb-0 fw-bold">{title}</p>
        {subtitle && <small className="text-muted">{subtitle}</small>}
      </Card.Body>
    </Card>
  );

  const renderOverviewTab = () => (
    <Row>
      {/* KPI Cards */}
      <Col md={3} className="mb-4">
        {renderKPICard(
          'On-Time Delivery',
          `${kpis?.deliveryPerformance.onTimeRate || 0}%`,
          <FaClock />,
          getPerformanceColor(kpis?.deliveryPerformance.onTimeRate || 0)
        )}
      </Col>
      <Col md={3} className="mb-4">
        {renderKPICard(
          'Customer Satisfaction',
          `${kpis?.deliveryPerformance.customerSatisfaction || 0}/5`,
          <FaSmile />,
          'info',
          'Average Rating'
        )}
      </Col>
      <Col md={3} className="mb-4">
        {renderKPICard(
          'Capacity Utilization',
          `${kpis?.efficiency.capacityUtilization || 0}%`,
          <FaTruck />,
          getUtilizationStatus(kpis?.efficiency.capacityUtilization || 0).color
        )}
      </Col>
      <Col md={3} className="mb-4">
        {renderKPICard(
          'Load Matching Rate',
          `${kpis?.efficiency.loadMatchingRate || 0}%`,
          <FaChartLine />,
          getPerformanceColor(kpis?.efficiency.loadMatchingRate || 0)
        )}
      </Col>

      {/* Charts */}
      <Col lg={6} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">On-Time Delivery Trend</h6>
          </Card.Header>
          <Card.Body>
            {onTimeMetrics && (
              <Line
                data={{
                  labels: onTimeMetrics.trendData.map(d => new Date(d.date).toLocaleDateString()),
                  datasets: [{
                    label: 'On-Time Percentage',
                    data: onTimeMetrics.trendData.map(d => d.onTimePercentage),
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
                  }]
                }}
                options={{
                  responsive: true,
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100
                    }
                  }
                }}
              />
            )}
          </Card.Body>
        </Card>
      </Col>

      <Col lg={6} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">Capacity Utilization Trend</h6>
          </Card.Header>
          <Card.Body>
            {capacityReport && (
              <Line
                data={{
                  labels: capacityReport.trendData.map(d => new Date(d.date).toLocaleDateString()),
                  datasets: [{
                    label: 'Utilization %',
                    data: capacityReport.trendData.map(d => d.utilizationPercentage),
                    borderColor: 'rgb(255, 99, 132)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    tension: 0.1
                  }]
                }}
                options={{
                  responsive: true,
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100
                    }
                  }
                }}
              />
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  const renderOnTimeDeliveryTab = () => (
    <Row>
      <Col lg={8} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">On-Time Performance by Route</h6>
          </Card.Header>
          <Card.Body>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Total Deliveries</th>
                  <th>On-Time Rate</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                {onTimeMetrics?.byRoute.map((route, index) => (
                  <tr key={index}>
                    <td>{route.routeName}</td>
                    <td>{route.totalDeliveries}</td>
                    <td>{route.onTimePercentage.toFixed(1)}%</td>
                    <td>
                      <ProgressBar
                        now={route.onTimePercentage}
                        variant={getPerformanceColor(route.onTimePercentage)}
                        style={{ height: '20px' }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={4} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">Delivery Performance Summary</h6>
          </Card.Header>
          <Card.Body>
            {onTimeMetrics && (
              <Doughnut
                data={{
                  labels: ['On Time', 'Late', 'Early'],
                  datasets: [{
                    data: [
                      onTimeMetrics.onTimeDeliveries,
                      onTimeMetrics.lateDeliveries,
                      onTimeMetrics.earlyDeliveries
                    ],
                    backgroundColor: [
                      'rgba(75, 192, 192, 0.8)',
                      'rgba(255, 99, 132, 0.8)',
                      'rgba(255, 205, 86, 0.8)'
                    ]
                  }]
                }}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: 'bottom'
                    }
                  }
                }}
              />
            )}
            <div className="mt-3 text-center">
              <p className="mb-1">
                <strong>Average Delay: </strong>
                {formatDuration(onTimeMetrics?.averageDelayMinutes || 0)}
              </p>
              <Badge bg={getPerformanceColor(onTimeMetrics?.onTimePercentage || 0)}>
                {onTimeMetrics?.onTimePercentage.toFixed(1)}% On-Time
              </Badge>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  const renderCustomerSatisfactionTab = () => (
    <Row>
      <Col lg={6} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">Customer Satisfaction Trend</h6>
          </Card.Header>
          <Card.Body>
            {satisfactionMetrics && (
              <Line
                data={{
                  labels: satisfactionMetrics.trendData.map(d => new Date(d.date).toLocaleDateString()),
                  datasets: [{
                    label: 'Average Rating',
                    data: satisfactionMetrics.trendData.map(d => d.averageRating),
                    borderColor: 'rgb(54, 162, 235)',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    tension: 0.1
                  }]
                }}
                options={{
                  responsive: true,
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 5
                    }
                  }
                }}
              />
            )}
          </Card.Body>
        </Card>
      </Col>

      <Col lg={6} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">Rating Distribution</h6>
          </Card.Header>
          <Card.Body>
            {satisfactionMetrics && (
              <Bar
                data={{
                  labels: satisfactionMetrics.ratingDistribution.map(r => `${r.rating} Stars`),
                  datasets: [{
                    label: 'Count',
                    data: satisfactionMetrics.ratingDistribution.map(r => r.count),
                    backgroundColor: 'rgba(75, 192, 192, 0.8)'
                  }]
                }}
                options={{
                  responsive: true,
                  scales: {
                    y: {
                      beginAtZero: true
                    }
                  }
                }}
              />
            )}
            <div className="mt-3 text-center">
              <h4>{satisfactionMetrics?.averageRating.toFixed(1)}/5</h4>
              <p className="mb-1">Average Rating</p>
              <Badge bg={calculateNPSCategory(satisfactionMetrics?.npsScore || 0).color}>
                NPS: {satisfactionMetrics?.npsScore}
              </Badge>
            </div>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={12} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">Top Customer Complaints</h6>
          </Card.Header>
          <Card.Body>
            <Table responsive>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Count</th>
                  <th>Percentage</th>
                  <th>Impact</th>
                </tr>
              </thead>
              <tbody>
                {satisfactionMetrics?.topComplaints.map((complaint, index) => (
                  <tr key={index}>
                    <td>{complaint.category}</td>
                    <td>{complaint.count}</td>
                    <td>{complaint.percentage.toFixed(1)}%</td>
                    <td>
                      <ProgressBar
                        now={complaint.percentage}
                        variant="warning"
                        style={{ height: '20px' }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  const renderDelayAnalysisTab = () => (
    <Row>
      <Col lg={8} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">Delay Root Causes</h6>
          </Card.Header>
          <Card.Body>
            <Table responsive>
              <thead>
                <tr>
                  <th>Root Cause</th>
                  <th>Frequency</th>
                  <th>Avg Impact</th>
                  <th>Total Cost</th>
                  <th>Priority</th>
                </tr>
              </thead>
              <tbody>
                {delayAnalysis?.rootCauses.map((cause, index) => (
                  <tr key={index}>
                    <td>{cause.cause}</td>
                    <td>
                      <Badge bg="secondary">{cause.count}</Badge>
                      <small className="text-muted ms-2">({cause.percentage.toFixed(1)}%)</small>
                    </td>
                    <td>{formatDuration(cause.averageImpact)}</td>
                    <td>${cause.count * 50}</td> {/* Simplified cost calculation */}
                    <td>
                      <Badge bg={getDelayImpactLevel(cause.averageImpact).color}>
                        {getDelayImpactLevel(cause.averageImpact).level}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={4} className="mb-4">
        <Card>
          <Card.Header>
            <h6 className="mb-0">Delay Impact Summary</h6>
          </Card.Header>
          <Card.Body className="text-center">
            <div className="mb-3">
              <h3 className="text-danger">{delayAnalysis?.totalDelays || 0}</h3>
              <p className="mb-0">Total Delays</p>
            </div>
            <div className="mb-3">
              <h4 className="text-warning">
                {formatDuration(delayAnalysis?.averageDelayMinutes || 0)}
              </h4>
              <p className="mb-0">Average Delay</p>
            </div>
            <div className="mb-3">
              <h4 className="text-info">{delayAnalysis?.totalDelayHours.toFixed(1) || 0}h</h4>
              <p className="mb-0">Total Delay Hours</p>
            </div>
            <div>
              <h4 className="text-danger">
                ${delayAnalysis?.costImpact[0]?.totalCost.toLocaleString() || 0}
              </h4>
              <p className="mb-0">Estimated Cost Impact</p>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="analytics.read">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Operational Analytics</h1>
          <div className="d-flex gap-2">
            <Button
              variant="outline-primary"
              onClick={() => handleExport('comprehensive', 'pdf')}
            >
              <FaDownload className="me-2" /> Export PDF
            </Button>
            <Button
              variant="outline-success"
              onClick={() => handleExport('comprehensive', 'excel')}
            >
              <FaDownload className="me-2" /> Export Excel
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-4">
          <Card.Body>
            <Row className="align-items-end">
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Date From</Form.Label>
                  <Form.Control
                    type="date"
                    value={filters.dateFrom || ''}
                    onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Date To</Form.Label>
                  <Form.Control
                    type="date"
                    value={filters.dateTo || ''}
                    onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Button variant="primary" onClick={fetchAllData}>
                  <FaFilter className="me-2" /> Apply Filters
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Analytics Tabs */}
        <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k || 'overview')} className="mb-4">
          <Tab eventKey="overview" title="Overview">
            {renderOverviewTab()}
          </Tab>
          <Tab eventKey="on-time" title="On-Time Delivery">
            {renderOnTimeDeliveryTab()}
          </Tab>
          <Tab eventKey="satisfaction" title="Customer Satisfaction">
            {renderCustomerSatisfactionTab()}
          </Tab>
          <Tab eventKey="delays" title="Delay Analysis">
            {renderDelayAnalysisTab()}
          </Tab>
        </Tabs>
      </div>
    </ProtectedRoute>
  );
};

export default OperationalAnalytics;