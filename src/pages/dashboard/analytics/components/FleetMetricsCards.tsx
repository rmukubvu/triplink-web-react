import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { FaTruck, FaGasPump, FaWrench, FaRoute, FaChartLine } from 'react-icons/fa';
import { FleetMetrics } from '../../../../services/analyticsService';

interface FleetMetricsCardsProps {
  metrics: FleetMetrics;
  className?: string;
}

const FleetMetricsCards: React.FC<FleetMetricsCardsProps> = ({ metrics, className }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatNumber = (num: number, decimals: number = 0) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  };

  const formatPercentage = (num: number) => {
    return `${formatNumber(num, 1)}%`;
  };

  const getUtilizationColor = (rate: number) => {
    if (rate >= 80) return 'success';
    if (rate >= 60) return 'warning';
    return 'danger';
  };

  return (
    <Row className={className}>
      <Col lg={2} md={4} sm={6} className="mb-3">
        <Card className="h-100">
          <Card.Body className="text-center">
            <div className="mb-3">
              <FaTruck size={32} className="text-primary" />
            </div>
            <h3 className="mb-1">{formatNumber(metrics.totalVehicles)}</h3>
            <p className="text-muted mb-0">Total Vehicles</p>
            <small className="text-success">
              {formatNumber(metrics.activeVehicles)} active
            </small>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={2} md={4} sm={6} className="mb-3">
        <Card className="h-100">
          <Card.Body className="text-center">
            <div className="mb-3">
              <FaChartLine size={32} className={`text-${getUtilizationColor(metrics.utilizationRate)}`} />
            </div>
            <h3 className="mb-1">{formatPercentage(metrics.utilizationRate)}</h3>
            <p className="text-muted mb-0">Utilization Rate</p>
            <small className={`text-${getUtilizationColor(metrics.utilizationRate)}`}>
              {metrics.utilizationRate >= 80 ? 'Excellent' : 
               metrics.utilizationRate >= 60 ? 'Good' : 'Needs Improvement'}
            </small>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={2} md={4} sm={6} className="mb-3">
        <Card className="h-100">
          <Card.Body className="text-center">
            <div className="mb-3">
              <FaGasPump size={32} className="text-warning" />
            </div>
            <h3 className="mb-1">{formatNumber(metrics.averageFuelConsumption, 1)}</h3>
            <p className="text-muted mb-0">Avg Fuel (MPG)</p>
            <small className="text-info">
              Fleet average
            </small>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={2} md={4} sm={6} className="mb-3">
        <Card className="h-100">
          <Card.Body className="text-center">
            <div className="mb-3">
              <FaRoute size={32} className="text-info" />
            </div>
            <h3 className="mb-1">{formatNumber(metrics.totalMileage)}</h3>
            <p className="text-muted mb-0">Total Miles</p>
            <small className="text-muted">
              This period
            </small>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={2} md={4} sm={6} className="mb-3">
        <Card className="h-100">
          <Card.Body className="text-center">
            <div className="mb-3">
              <FaWrench size={32} className="text-danger" />
            </div>
            <h3 className="mb-1">{formatCurrency(metrics.maintenanceCosts)}</h3>
            <p className="text-muted mb-0">Maintenance</p>
            <small className="text-muted">
              Total costs
            </small>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={2} md={4} sm={6} className="mb-3">
        <Card className="h-100">
          <Card.Body className="text-center">
            <div className="mb-3">
              <FaChartLine size={32} className="text-success" />
            </div>
            <h3 className="mb-1">{formatCurrency(metrics.maintenanceCosts / metrics.totalVehicles)}</h3>
            <p className="text-muted mb-0">Cost per Vehicle</p>
            <small className="text-muted">
              Average
            </small>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default FleetMetricsCards;