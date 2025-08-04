import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Tab, Tabs } from 'react-bootstrap';
import { FaTruck, FaGasPump, FaWrench, FaUser, FaRoute, FaCalendarAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getFleetMetrics,
  getVehicleUtilization,
  getFuelConsumption,
  getMaintenanceCosts,
  getDriverPerformance,
  getRouteEfficiency,
  FleetMetrics,
  VehicleUtilization,
  FuelConsumption,
  MaintenanceCost,
  DriverPerformance,
  RouteEfficiency,
  AnalyticsFilters
} from '../../../services/analyticsService';
import {
  generateMockFleetMetrics,
  generateMockVehicleUtilization,
  generateMockFuelConsumption,
  generateMockMaintenanceCosts,
  generateMockDriverPerformance,
  generateMockRouteEfficiency
} from '../../../utils/mockAnalyticsData';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import FleetMetricsCards from './components/FleetMetricsCards';
import VehicleUtilizationChart from './components/VehicleUtilizationChart';
import FuelConsumptionChart from './components/FuelConsumptionChart';
import MaintenanceCostChart from './components/MaintenanceCostChart';
import DriverPerformanceTable from './components/DriverPerformanceTable';
import RouteEfficiencyTable from './components/RouteEfficiencyTable';

const FleetAnalytics: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('overview');
  
  // Data states
  const [fleetMetrics, setFleetMetrics] = useState<FleetMetrics | null>(null);
  const [vehicleUtilization, setVehicleUtilization] = useState<VehicleUtilization[]>([]);
  const [fuelConsumption, setFuelConsumption] = useState<FuelConsumption[]>([]);
  const [maintenanceCosts, setMaintenanceCosts] = useState<MaintenanceCost[]>([]);
  const [driverPerformance, setDriverPerformance] = useState<DriverPerformance[]>([]);
  const [routeEfficiency, setRouteEfficiency] = useState<RouteEfficiency[]>([]);
  
  // Filter states
  const [filters, setFilters] = useState<AnalyticsFilters>({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days ago
    endDate: new Date().toISOString().split('T')[0] // today
  });

  useEffect(() => {
    fetchAnalyticsData();
  }, [filters]);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      setError(null);

      // For demo purposes, use mock data
      // In production, uncomment the API calls below
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use mock data
      setFleetMetrics(generateMockFleetMetrics());
      setVehicleUtilization(generateMockVehicleUtilization());
      setFuelConsumption(generateMockFuelConsumption());
      setMaintenanceCosts(generateMockMaintenanceCosts());
      setDriverPerformance(generateMockDriverPerformance());
      setRouteEfficiency(generateMockRouteEfficiency());

      /* Production API calls:
      const [
        metricsResponse,
        utilizationResponse,
        fuelResponse,
        maintenanceResponse,
        driverResponse,
        routeResponse
      ] = await Promise.all([
        getFleetMetrics(filters),
        getVehicleUtilization(filters),
        getFuelConsumption(filters),
        getMaintenanceCosts(filters),
        getDriverPerformance(filters),
        getRouteEfficiency(filters)
      ]);

      setFleetMetrics(metricsResponse.data);
      setVehicleUtilization(utilizationResponse.data);
      setFuelConsumption(fuelResponse.data);
      setMaintenanceCosts(maintenanceResponse.data);
      setDriverPerformance(driverResponse.data);
      setRouteEfficiency(routeResponse.data);
      */
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics data');
      toast.error('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: keyof AnalyticsFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleDateRangePreset = (preset: string) => {
    const today = new Date();
    let startDate: Date;

    switch (preset) {
      case 'today':
        startDate = new Date(today);
        break;
      case 'week':
        startDate = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'quarter':
        startDate = new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case 'year':
        startDate = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        return;
    }

    setFilters(prev => ({
      ...prev,
      startDate: startDate.toISOString().split('T')[0],
      endDate: today.toISOString().split('T')[0]
    }));
  };

  if (loading && !fleetMetrics) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Fleet Analytics</h1>
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex gap-2">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => handleDateRangePreset('today')}
            >
              Today
            </Button>
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => handleDateRangePreset('week')}
            >
              7 Days
            </Button>
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => handleDateRangePreset('month')}
            >
              30 Days
            </Button>
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => handleDateRangePreset('quarter')}
            >
              90 Days
            </Button>
          </div>
          <Form.Control
            type="date"
            value={filters.startDate}
            onChange={(e) => handleFilterChange('startDate', e.target.value)}
            style={{ width: '150px' }}
          />
          <span>to</span>
          <Form.Control
            type="date"
            value={filters.endDate}
            onChange={(e) => handleFilterChange('endDate', e.target.value)}
            style={{ width: '150px' }}
          />
          <Button variant="primary" onClick={fetchAnalyticsData} disabled={loading}>
            {loading ? <LoadingSpinner size="sm" /> : <><FaCalendarAlt className="me-2" /> Refresh</>}
          </Button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Fleet Metrics Overview */}
      {fleetMetrics && (
        <FleetMetricsCards metrics={fleetMetrics} className="mb-4" />
      )}

      {/* Analytics Tabs */}
      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k || 'overview')}
        className="mb-4"
      >
        <Tab eventKey="overview" title={<><FaTruck className="me-2" />Overview</>}>
          <Row>
            <Col lg={6} className="mb-4">
              <Card>
                <Card.Header>
                  <h5 className="mb-0">Vehicle Utilization</h5>
                </Card.Header>
                <Card.Body>
                  <VehicleUtilizationChart data={vehicleUtilization} />
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6} className="mb-4">
              <Card>
                <Card.Header>
                  <h5 className="mb-0">Fuel Consumption</h5>
                </Card.Header>
                <Card.Body>
                  <FuelConsumptionChart data={fuelConsumption} />
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Tab>

        <Tab eventKey="utilization" title={<><FaTruck className="me-2" />Utilization</>}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Vehicle Utilization Analysis</h5>
            </Card.Header>
            <Card.Body>
              <VehicleUtilizationChart data={vehicleUtilization} detailed />
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="fuel" title={<><FaGasPump className="me-2" />Fuel</>}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Fuel Consumption Analysis</h5>
            </Card.Header>
            <Card.Body>
              <FuelConsumptionChart data={fuelConsumption} detailed />
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="maintenance" title={<><FaWrench className="me-2" />Maintenance</>}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Maintenance Cost Analysis</h5>
            </Card.Header>
            <Card.Body>
              <MaintenanceCostChart data={maintenanceCosts} />
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="drivers" title={<><FaUser className="me-2" />Drivers</>}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Driver Performance Analysis</h5>
            </Card.Header>
            <Card.Body>
              <DriverPerformanceTable data={driverPerformance} />
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="routes" title={<><FaRoute className="me-2" />Routes</>}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Route Efficiency Analysis</h5>
            </Card.Header>
            <Card.Body>
              <RouteEfficiencyTable data={routeEfficiency} />
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
};

export default FleetAnalytics;