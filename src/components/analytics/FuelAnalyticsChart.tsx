import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Row, Col } from 'react-bootstrap';
import { FaGasPump, FaChartLine, FaTrendUp, FaTrendDown } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getFuelAnalytics,
  getFuelTrends,
  formatCurrency,
  formatFuelEfficiency,
  calculateTrendPercentage
} from '../../services/fleetAnalyticsService';
import {
  FuelAnalytics,
  FleetAnalyticsFilters,
  TimePeriod
} from '../../types/fleetAnalytics';
import LoadingSpinner from '../ui/LoadingSpinner';

interface FuelAnalyticsChartProps {
  filters: FleetAnalyticsFilters;
  period: TimePeriod;
}

const FuelAnalyticsChart: React.FC<FuelAnalyticsChartProps> = ({
  filters,
  period
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<FuelAnalytics[]>([]);
  const [trends, setTrends] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'summary' | 'detailed'>('summary');

  useEffect(() => {
    fetchData();
  }, [filters, period]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, trendsRes] = await Promise.all([
        getFuelAnalytics(filters),
        getFuelTrends(period)
      ]);
      setData(analyticsRes.data);
      setTrends(trendsRes.data);
    } catch (error: any) {
      toast.error('Failed to load fuel analytics data');
    } finally {
      setLoading(false);
    }
  };

  const calculateFleetAverages = () => {
    if (data.length === 0) return null;
    
    return {
      totalFuelConsumed: data.reduce((sum, v) => sum + v.totalFuelConsumed, 0),
      totalFuelCost: data.reduce((sum, v) => sum + v.fuelCostTotal, 0),
      averageEfficiency: data.reduce((sum, v) => sum + v.averageFuelEfficiency, 0) / data.length,
      bestEfficiency: Math.max(...data.map(v => v.averageFuelEfficiency)),
      worstEfficiency: Math.min(...data.map(v => v.averageFuelEfficiency))
    };
  };

  const fleetAverages = calculateFleetAverages();

  const getEfficiencyColor = (efficiency: number, fleetAverage: number): string => {
    if (efficiency > fleetAverage * 1.1) return 'success';
    if (efficiency > fleetAverage * 0.9) return 'primary';
    if (efficiency > fleetAverage * 0.8) return 'warning';
    return 'danger';
  };

  const renderSummaryView = () => {
    if (!fleetAverages) return null;

    return (
      <div>
        <Row className="mb-3">
          <Col md={6}>
            <div className="text-center p-3 border rounded">
              <FaGasPump size={24} className="text-primary mb-2" />
              <h5>{fleetAverages.totalFuelConsumed.toLocaleString()} gal</h5>
              <small className="text-muted">Total Fuel Consumed</small>
            </div>
          </Col>
          <Col md={6}>
            <div className="text-center p-3 border rounded">
              <FaChartLine size={24} className="text-success mb-2" />
              <h5>{formatCurrency(fleetAverages.totalFuelCost)}</h5>
              <small className="text-muted">Total Fuel Cost</small>
            </div>
          </Col>
        </Row>
        
        <Row className="mb-3">
          <Col md={4}>
            <div className="text-center p-2 border rounded">
              <div className="fw-bold text-primary">{formatFuelEfficiency(fleetAverages.averageEfficiency)}</div>
              <small className="text-muted">Fleet Average</small>
            </div>
          </Col>
          <Col md={4}>
            <div className="text-center p-2 border rounded">
              <div className="fw-bold text-success">{formatFuelEfficiency(fleetAverages.bestEfficiency)}</div>
              <small className="text-muted">Best Performer</small>
            </div>
          </Col>
          <Col md={4}>
            <div className="text-center p-2 border rounded">
              <div className="fw-bold text-danger">{formatFuelEfficiency(fleetAverages.worstEfficiency)}</div>
              <small className="text-muted">Needs Improvement</small>
            </div>
          </Col>
        </Row>

        {/* Top/Bottom Performers */}
        <div className="row">
          <div className="col-md-6">
            <h6 className="text-success">Top Performers</h6>
            {data
              .sort((a, b) => b.averageFuelEfficiency - a.averageFuelEfficiency)
              .slice(0, 3)
              .map((vehicle, index) => (
                <div key={vehicle.vehicleId} className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <span className="fw-bold">#{index + 1}</span>
                    <span className="ms-2">{vehicle.licensePlate}</span>
                  </div>
                  <Badge bg="success">{formatFuelEfficiency(vehicle.averageFuelEfficiency)}</Badge>
                </div>
              ))}
          </div>
          <div className="col-md-6">
            <h6 className="text-danger">Needs Attention</h6>
            {data
              .sort((a, b) => a.averageFuelEfficiency - b.averageFuelEfficiency)
              .slice(0, 3)
              .map((vehicle, index) => (
                <div key={vehicle.vehicleId} className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <span className="fw-bold">#{index + 1}</span>
                    <span className="ms-2">{vehicle.licensePlate}</span>
                  </div>
                  <Badge bg="danger">{formatFuelEfficiency(vehicle.averageFuelEfficiency)}</Badge>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  };

  const renderDetailedView = () => (
    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
      <Table responsive hover size="sm">
        <thead>
          <tr>
            <th>Vehicle</th>
            <th>Fuel Type</th>
            <th>Consumed</th>
            <th>Cost</th>
            <th>Efficiency</th>
            <th>vs Fleet Avg</th>
            <th>Trend</th>
          </tr>
        </thead>
        <tbody>
          {data.map((vehicle) => {
            const comparison = fleetAverages ? 
              ((vehicle.averageFuelEfficiency - fleetAverages.averageEfficiency) / fleetAverages.averageEfficiency) * 100 : 0;
            
            return (
              <tr key={vehicle.vehicleId}>
                <td>
                  <div className="fw-bold">{vehicle.licensePlate}</div>
                </td>
                <td>
                  <Badge bg="secondary">{vehicle.fuelType}</Badge>
                </td>
                <td>{vehicle.totalFuelConsumed.toLocaleString()} gal</td>
                <td>{formatCurrency(vehicle.fuelCostTotal)}</td>
                <td>
                  <Badge bg={fleetAverages ? getEfficiencyColor(vehicle.averageFuelEfficiency, fleetAverages.averageEfficiency) : 'secondary'}>
                    {formatFuelEfficiency(vehicle.averageFuelEfficiency)}
                  </Badge>
                </td>
                <td>
                  <span className={comparison > 0 ? 'text-success' : 'text-danger'}>
                    {comparison > 0 ? <FaTrendUp /> : <FaTrendDown />}
                    {Math.abs(comparison).toFixed(1)}%
                  </span>
                </td>
                <td>
                  {vehicle.fuelEfficiencyTrend.length > 1 && (
                    <span className={
                      vehicle.fuelEfficiencyTrend[vehicle.fuelEfficiencyTrend.length - 1].value > 
                      vehicle.fuelEfficiencyTrend[vehicle.fuelEfficiencyTrend.length - 2].value ? 
                      'text-success' : 'text-danger'
                    }>
                      {vehicle.fuelEfficiencyTrend[vehicle.fuelEfficiencyTrend.length - 1].value > 
                       vehicle.fuelEfficiencyTrend[vehicle.fuelEfficiencyTrend.length - 2].value ? 
                       '↗️' : '↘️'}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );

  return (
    <Card className="h-100">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h6 className="mb-0">
          <FaGasPump className="me-2" />
          Fuel Analytics
        </h6>
        <div className="d-flex gap-2">
          <Button
            variant={viewMode === 'summary' ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => setViewMode('summary')}
          >
            Summary
          </Button>
          <Button
            variant={viewMode === 'detailed' ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => setViewMode('detailed')}
          >
            Detailed
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        {loading ? (
          <div className="text-center py-5">
            <LoadingSpinner />
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-5">
            <FaGasPump size={48} className="text-muted mb-3" />
            <p className="text-muted">No fuel analytics data available</p>
          </div>
        ) : (
          <>
            {viewMode === 'summary' ? renderSummaryView() : renderDetailedView()}
          </>
        )}
      </Card.Body>
      {fleetAverages && (
        <Card.Footer className="text-muted small">
          Fleet Average: {formatFuelEfficiency(fleetAverages.averageEfficiency)} • 
          Total Cost: {formatCurrency(fleetAverages.totalFuelCost)}
        </Card.Footer>
      )}
    </Card>
  );
};

export default FuelAnalyticsChart;