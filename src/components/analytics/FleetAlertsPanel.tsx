import React from 'react';
import { Card, Alert, Badge, Button } from 'react-bootstrap';
import { FaBell, FaExclamationTriangle } from 'react-icons/fa';
import { FleetAlert } from '../../types/fleetAnalytics';
import { getAlertSeverityColor } from '../../services/fleetAnalyticsService';

interface FleetAlertsPanelProps {
  alerts: FleetAlert[];
  onRefresh: () => void;
}

const FleetAlertsPanel: React.FC<FleetAlertsPanelProps> = ({
  alerts,
  onRefresh
}) => {
  if (alerts.length === 0) {
    return (
      <Card>
        <Card.Header>
          <h6 className="mb-0">
            <FaBell className="me-2" />
            Fleet Alerts
          </h6>
        </Card.Header>
        <Card.Body className="text-center py-5">
          <FaBell size={48} className="text-muted mb-3" />
          <p className="text-muted">No active alerts</p>
          <p className="small text-muted">Your fleet is operating smoothly!</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h6 className="mb-0">
          <FaBell className="me-2" />
          Fleet Alerts
          <Badge bg="danger" className="ms-2">{alerts.length}</Badge>
        </h6>
        <Button variant="outline-primary" size="sm" onClick={onRefresh}>
          Refresh
        </Button>
      </Card.Header>
      <Card.Body>
        {alerts.map((alert) => (
          <Alert 
            key={alert.id} 
            variant={getAlertSeverityColor(alert.severity)}
            className="mb-3"
          >
            <div className="d-flex justify-content-between align-items-start">
              <div className="flex-grow-1">
                <div className="d-flex align-items-center mb-2">
                  <FaExclamationTriangle className="me-2" />
                  <strong>{alert.title}</strong>
                  {alert.actionRequired && (
                    <Badge bg="warning" className="ms-2">Action Required</Badge>
                  )}
                </div>
                <p className="mb-2">{alert.description}</p>
                {alert.recommendedAction && (
                  <div className="small">
                    <strong>Recommended Action:</strong> {alert.recommendedAction}
                  </div>
                )}
                <div className="small text-muted mt-2">
                  {new Date(alert.timestamp).toLocaleString()}
                  {alert.vehicleId && ` • Vehicle: ${alert.vehicleId}`}
                  {alert.driverId && ` • Driver: ${alert.driverId}`}
                </div>
              </div>
              <div className="ms-3">
                <Badge bg={getAlertSeverityColor(alert.severity)}>
                  {alert.severity.toUpperCase()}
                </Badge>
              </div>
            </div>
          </Alert>
        ))}
      </Card.Body>
    </Card>
  );
};

export default FleetAlertsPanel;