import React from 'react';
import { Card } from 'react-bootstrap';
import { FaUser } from 'react-icons/fa';
import { FleetAnalyticsFilters, TimePeriod } from '../../types/fleetAnalytics';

interface DriverPerformanceChartProps {
  filters: FleetAnalyticsFilters;
  period: TimePeriod;
}

const DriverPerformanceChart: React.FC<DriverPerformanceChartProps> = ({
  filters,
  period
}) => {
  return (
    <Card className="h-100">
      <Card.Header>
        <h6 className="mb-0">
          <FaUser className="me-2" />
          Driver Performance
        </h6>
      </Card.Header>
      <Card.Body className="d-flex align-items-center justify-content-center">
        <div className="text-center">
          <FaUser size={48} className="text-muted mb-3" />
          <p className="text-muted">
            Driver performance metrics, safety scores, fuel efficiency ratings, and on-time delivery rates will be displayed here.
          </p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default DriverPerformanceChart;