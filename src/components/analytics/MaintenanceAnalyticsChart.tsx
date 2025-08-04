import React from 'react';
import { Card } from 'react-bootstrap';
import { FaWrench } from 'react-icons/fa';
import { FleetAnalyticsFilters, TimePeriod } from '../../types/fleetAnalytics';

interface MaintenanceAnalyticsChartProps {
  filters: FleetAnalyticsFilters;
  period: TimePeriod;
}

const MaintenanceAnalyticsChart: React.FC<MaintenanceAnalyticsChartProps> = ({
  filters,
  period
}) => {
  return (
    <Card className="h-100">
      <Card.Header>
        <h6 className="mb-0">
          <FaWrench className="me-2" />
          Maintenance Analytics
        </h6>
      </Card.Header>
      <Card.Body className="d-flex align-items-center justify-content-center">
        <div className="text-center">
          <FaWrench size={48} className="text-muted mb-3" />
          <p className="text-muted">
            Maintenance cost analytics, predictive maintenance alerts, and maintenance efficiency metrics will be displayed here.
          </p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MaintenanceAnalyticsChart;