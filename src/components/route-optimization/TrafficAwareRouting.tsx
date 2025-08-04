import React, { useState, useEffect } from 'react';
import { Card, Alert, Badge, Button, Row, Col, Table } from 'react-bootstrap';
import { FaExclamationTriangle, FaClock, FaRoute, FaRefresh, FaInfoCircle } from 'react-icons/fa';
import { 
  getTrafficAwareRoute, 
  getTrafficData, 
  TrafficData, 
  TrafficIncident,
  getTrafficColor 
} from '../../services/routeOptimizationService';
import { Location, RouteData, TripOptimizationOptions } from '../../types/trip';
import LoadingSpinner from '../ui/LoadingSpinner';

interface TrafficAwareRoutingProps {
  waypoints: Location[];
  departureTime: string;
  options: TripOptimizationOptions;
  onRouteUpdate: (route: RouteData, trafficData: TrafficData[]) => void;
}

const TrafficAwareRouting: React.FC<TrafficAwareRoutingProps> = ({
  waypoints,
  departureTime,
  options,
  onRouteUpdate
}) => {
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [currentRoute, setCurrentRoute] = useState<RouteData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [incidents, setIncidents] = useState<TrafficIncident[]>([]);

  useEffect(() => {
    if (waypoints.length >= 2) {
      fetchTrafficAwareRoute();
    }
  }, [waypoints, departureTime, options]);

  useEffect(() => {
    // Auto-refresh traffic data every 5 minutes
    const interval = setInterval(() => {
      if (currentRoute) {
        refreshTrafficData();
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [currentRoute]);

  const fetchTrafficAwareRoute = async () => {
    try {
      setLoading(true);
      const response = await getTrafficAwareRoute(waypoints, departureTime, options);
      setCurrentRoute(response.data);
      setTrafficData(response.data.trafficData);
      setLastUpdate(new Date());
      
      // Extract incidents from traffic data
      const allIncidents = response.data.trafficData.flatMap(segment => segment.incidents);
      setIncidents(allIncidents);
      
      onRouteUpdate(response.data, response.data.trafficData);
    } catch (error) {
      console.error('Failed to fetch traffic-aware route:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshTrafficData = async () => {
    if (!currentRoute) return;
    
    try {
      const response = await getTrafficData(currentRoute);
      setTrafficData(response.data);
      setLastUpdate(new Date());
      
      const allIncidents = response.data.flatMap(segment => segment.incidents);
      setIncidents(allIncidents);
    } catch (error) {
      console.error('Failed to refresh traffic data:', error);
    }
  };

  const getTotalDelay = (): number => {
    return trafficData.reduce((total, segment) => total + segment.delayMinutes, 0);
  };

  const getAverageSpeed = (): number => {
    if (trafficData.length === 0) return 0;
    const totalSpeed = trafficData.reduce((sum, segment) => sum + segment.currentSpeed, 0);
    return totalSpeed / trafficData.length;
  };

  const getCongestionSummary = () => {
    const summary = { low: 0, medium: 0, high: 0, severe: 0 };
    trafficData.forEach(segment => {
      summary[segment.congestionLevel]++;
    });
    return summary;
  };

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case 'accident': return '🚗';
      case 'construction': return '🚧';
      case 'closure': return '🚫';
      case 'weather': return '🌧️';
      default: return '⚠️';
    }
  };

  const getIncidentColor = (severity: string): string => {
    switch (severity) {
      case 'minor': return 'warning';
      case 'moderate': return 'danger';
      case 'major': return 'dark';
      default: return 'secondary';
    }
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <Card>
        <Card.Body className="text-center py-4">
          <LoadingSpinner />
          <p className="mt-2">Analyzing real-time traffic conditions...</p>
        </Card.Body>
      </Card>
    );
  }

  const congestionSummary = getCongestionSummary();
  const totalDelay = getTotalDelay();
  const averageSpeed = getAverageSpeed();

  return (
    <div>
      {/* Traffic Summary */}
      <Card className="mb-4">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">
            <FaRoute className="me-2" />
            Real-Time Traffic Analysis
          </h6>
          <div className="d-flex align-items-center gap-2">
            {lastUpdate && (
              <small className="text-muted">
                Updated: {formatTime(lastUpdate)}
              </small>
            )}
            <Button variant="outline-primary" size="sm" onClick={refreshTrafficData}>
              <FaRefresh />
            </Button>
          </div>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={3}>
              <div className="text-center">
                <FaClock className="text-warning mb-2" size={24} />
                <div className="fw-bold">{totalDelay} min</div>
                <small className="text-muted">Total Delay</small>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <div className="text-info mb-2" style={{ fontSize: '24px' }}>🚗</div>
                <div className="fw-bold">{averageSpeed.toFixed(0)} km/h</div>
                <small className="text-muted">Avg Speed</small>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <div className="text-success mb-2" style={{ fontSize: '24px' }}>📊</div>
                <div className="fw-bold">{trafficData.length}</div>
                <small className="text-muted">Segments</small>
              </div>
            </Col>
            <Col md={3}>
              <div className="text-center">
                <FaExclamationTriangle className="text-danger mb-2" size={24} />
                <div className="fw-bold">{incidents.length}</div>
                <small className="text-muted">Incidents</small>
              </div>
            </Col>
          </Row>

          {/* Congestion Level Summary */}
          <div className="mt-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-bold">Traffic Conditions:</span>
              <div className="d-flex gap-2">
                {Object.entries(congestionSummary).map(([level, count]) => (
                  count > 0 && (
                    <Badge key={level} bg={getTrafficColor(level)} className="text-capitalize">
                      {level}: {count}
                    </Badge>
                  )
                ))}
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Traffic Incidents */}
      {incidents.length > 0 && (
        <Card className="mb-4">
          <Card.Header>
            <h6 className="mb-0">
              <FaExclamationTriangle className="me-2" />
              Traffic Incidents ({incidents.length})
            </h6>
          </Card.Header>
          <Card.Body>
            {incidents.map((incident, index) => (
              <Alert 
                key={incident.id} 
                variant={getIncidentColor(incident.severity)}
                className="mb-2"
              >
                <div className="d-flex align-items-start">
                  <span className="me-2" style={{ fontSize: '20px' }}>
                    {getIncidentIcon(incident.type)}
                  </span>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <strong className="text-capitalize">{incident.type}</strong>
                        <Badge bg={getIncidentColor(incident.severity)} className="ms-2 text-capitalize">
                          {incident.severity}
                        </Badge>
                      </div>
                      {incident.estimatedClearTime && (
                        <small className="text-muted">
                          Clear by: {new Date(incident.estimatedClearTime).toLocaleTimeString()}
                        </small>
                      )}
                    </div>
                    <p className="mb-0 mt-1">{incident.description}</p>
                  </div>
                </div>
              </Alert>
            ))}
          </Card.Body>
        </Card>
      )}

      {/* Detailed Traffic Data */}
      <Card>
        <Card.Header>
          <h6 className="mb-0">
            <FaInfoCircle className="me-2" />
            Detailed Traffic Segments
          </h6>
        </Card.Header>
        <Card.Body>
          <Table responsive hover size="sm">
            <thead>
              <tr>
                <th>Segment</th>
                <th>Current Speed</th>
                <th>Free Flow Speed</th>
                <th>Congestion</th>
                <th>Delay</th>
                <th>Incidents</th>
              </tr>
            </thead>
            <tbody>
              {trafficData.map((segment, index) => (
                <tr key={segment.segmentId}>
                  <td>Segment {index + 1}</td>
                  <td>{segment.currentSpeed} km/h</td>
                  <td>{segment.freeFlowSpeed} km/h</td>
                  <td>
                    <Badge bg={getTrafficColor(segment.congestionLevel)} className="text-capitalize">
                      {segment.congestionLevel}
                    </Badge>
                  </td>
                  <td>
                    {segment.delayMinutes > 0 ? (
                      <span className="text-warning">+{segment.delayMinutes} min</span>
                    ) : (
                      <span className="text-success">No delay</span>
                    )}
                  </td>
                  <td>
                    {segment.incidents.length > 0 ? (
                      <Badge bg="danger">{segment.incidents.length}</Badge>
                    ) : (
                      <span className="text-muted">None</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {trafficData.length === 0 && (
            <div className="text-center py-3 text-muted">
              No traffic data available for this route
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Traffic Tips */}
      <Alert variant="info" className="mt-3">
        <FaInfoCircle className="me-2" />
        <strong>Traffic Tips:</strong>
        <ul className="mb-0 mt-2">
          <li>Traffic data is updated every 5 minutes automatically</li>
          <li>Consider departing earlier or later to avoid peak congestion</li>
          <li>Alternative routes may be suggested if significant delays are detected</li>
          <li>Weather conditions can significantly impact travel times</li>
        </ul>
      </Alert>
    </div>
  );
};

export default TrafficAwareRouting;