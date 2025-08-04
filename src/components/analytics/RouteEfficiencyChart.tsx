import React from 'react';
import { Card } from 'react-bootstrap';
import { FaRoute } from 'react-icons/fa';
import { FleetAnalyticsFilters, TimePeriod } from '../../types/fleetAnalytics';

interface RouteEfficiencyChartProps {
  filters: FleetAnalyticsFilters;
  period: TimePeriod;
}

const RouteEfficiencyChart: React.FC<RouteEfficiencyChartProps> = ({
  filters,
  period
}) => {
  return (
    <Card className="h-100">
      <Card.Header>
        <h6 className="mb-0">
          <FaRoute className="me-2" />
          Route Efficiency Analysis
        </h6>
      </Card.Header>
      <Card.Body className="d-flex align-items-center justify-content-center">
        <div className="text-center">
          <FaRoute size={48} className="text-muted mb-3" />
          <p className="text-muted">
            Route efficiency metrics, optimization opportunities, fuel consumption by route, and alternative route suggestions will be displayed here.
          </p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default RouteEfficiencyChart;