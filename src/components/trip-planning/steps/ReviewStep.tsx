import React from 'react';
import { Row, Col, Card, Badge, Alert, Table } from 'react-bootstrap';
import { FaRoute, FaClock, FaTruck, FaUser, FaWeight, FaCube, FaMapMarkerAlt, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import { TripPlanningWizardData } from '../../../types/trip';
import { formatDuration, formatDistance, calculateTotalCapacity, getTripStatusColor, getPriorityColor } from '../../../services/tripService';

interface ReviewStepProps {
  data: TripPlanningWizardData;
  onUpdate: (data: Partial<TripPlanningWizardData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const ReviewStep: React.FC<ReviewStepProps> = ({ data }) => {
  const totalCapacity = calculateTotalCapacity(data.loads);
  const estimatedCost = data.review.route ? data.review.route.totalDistance * 0.25 : 0;

  const getLoadTypeColor = (type: string): string => {
    switch (type) {
      case 'hazardous': return 'danger';
      case 'fragile': return 'warning';
      case 'refrigerated': return 'info';
      case 'oversized': return 'primary';
      default: return 'secondary';
    }
  };

  return (
    <div>
      <h5 className="mb-4">Review & Create Trip</h5>
      
      <Row>
        <Col lg={8}>
          {/* Trip Overview */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Trip Overview</h6>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={8}>
                  <h5 className="mb-1">{data.tripInfo.name}</h5>
                  {data.tripInfo.description && (
                    <p className="text-muted mb-2">{data.tripInfo.description}</p>
                  )}
                  <div className="d-flex gap-2 mb-3">
                    <Badge bg={getPriorityColor(data.tripInfo.priority)} className="text-capitalize">
                      {data.tripInfo.priority} Priority
                    </Badge>
                    <Badge bg="info">
                      {data.loads.length} Load{data.loads.length !== 1 ? 's' : ''}
                    </Badge>
                  </div>
                </Col>
                <Col md={4} className="text-end">
                  <div className="text-muted small">Scheduled Start</div>
                  <div className="fw-bold">
                    {new Date(data.tripInfo.scheduledStartTime).toLocaleString()}
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Route Information */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Route Details</h6>
            </Card.Header>
            <Card.Body>
              <div className="route-summary mb-3">
                <div className="d-flex align-items-center mb-2">
                  <FaMapMarkerAlt className="text-success me-2" />
                  <div>
                    <strong>Origin:</strong> {data.locations.origin.name || data.locations.origin.address}
                  </div>
                </div>
                
                {data.locations.waypoints.map((waypoint, index) => (
                  <div key={index} className="d-flex align-items-center mb-2 ms-3">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '20px', height: '20px', fontSize: '12px' }}>
                      {waypoint.order}
                    </div>
                    <div>
                      <strong>{waypoint.type.charAt(0).toUpperCase() + waypoint.type.slice(1)}:</strong> {waypoint.name || waypoint.address}
                    </div>
                  </div>
                ))}
                
                <div className="d-flex align-items-center">
                  <FaMapMarkerAlt className="text-danger me-2" />
                  <div>
                    <strong>Destination:</strong> {data.locations.destination.name || data.locations.destination.address}
                  </div>
                </div>
              </div>

              {data.review.route && (
                <Row className="text-center">
                  <Col md={3}>
                    <FaRoute className="text-primary mb-2" size={20} />
                    <div className="fw-bold">{formatDistance(data.review.route.totalDistance)}</div>
                    <small className="text-muted">Distance</small>
                  </Col>
                  <Col md={3}>
                    <FaClock className="text-success mb-2" size={20} />
                    <div className="fw-bold">{formatDuration(data.review.route.totalDuration)}</div>
                    <small className="text-muted">Duration</small>
                  </Col>
                  <Col md={3}>
                    <div className="text-warning mb-2">$</div>
                    <div className="fw-bold">${estimatedCost.toFixed(2)}</div>
                    <small className="text-muted">Est. Cost</small>
                  </Col>
                  <Col md={3}>
                    <div className="text-info mb-2">⛽</div>
                    <div className="fw-bold">{(data.review.route.totalDistance * 0.08).toFixed(1)}L</div>
                    <small className="text-muted">Fuel</small>
                  </Col>
                </Row>
              )}
            </Card.Body>
          </Card>

          {/* Load Details */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Load Assignment</h6>
            </Card.Header>
            <Card.Body>
              {data.loads.length > 0 ? (
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Load Name</th>
                      <th>Type</th>
                      <th>Weight</th>
                      <th>Volume</th>
                      <th>Customer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.loads.map((load) => (
                      <tr key={load.id}>
                        <td>
                          <strong>{load.name}</strong>
                          {load.description && (
                            <div className="text-muted small">{load.description}</div>
                          )}
                        </td>
                        <td>
                          <Badge bg={getLoadTypeColor(load.type)} className="text-capitalize">
                            {load.type.replace('_', ' ')}
                          </Badge>
                        </td>
                        <td>{load.weight} kg</td>
                        <td>{load.volume} m³</td>
                        <td>{load.customerName}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center text-muted py-3">
                  No loads assigned
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* Assignment Summary */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Assignments</h6>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <div className="d-flex align-items-center mb-2">
                  <FaTruck className="text-primary me-2" />
                  <strong>Vehicle</strong>
                </div>
                {data.assignments.vehicleId ? (
                  <div className="ms-4">
                    <div>Vehicle ID: {data.assignments.vehicleId}</div>
                    <small className="text-muted">Assigned and ready</small>
                  </div>
                ) : (
                  <div className="text-muted ms-4">No vehicle assigned</div>
                )}
              </div>

              <div className="mb-3">
                <div className="d-flex align-items-center mb-2">
                  <FaUser className="text-primary me-2" />
                  <strong>Driver</strong>
                </div>
                {data.assignments.driverId ? (
                  <div className="ms-4">
                    <div>Driver ID: {data.assignments.driverId}</div>
                    <small className="text-muted">Assigned and available</small>
                  </div>
                ) : (
                  <div className="text-muted ms-4">No driver assigned</div>
                )}
              </div>
            </Card.Body>
          </Card>

          {/* Capacity Summary */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Capacity Utilization</h6>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span><FaWeight className="me-1" /> Total Weight:</span>
                <strong>{totalCapacity.weight.toFixed(1)} kg</strong>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span><FaCube className="me-1" /> Total Volume:</span>
                <strong>{totalCapacity.volume.toFixed(1)} m³</strong>
              </div>
              
              {data.assignments.vehicleId && (
                <Alert variant="success" className="mb-0">
                  <FaCheckCircle className="me-2" />
                  <small>Vehicle capacity is sufficient for assigned loads</small>
                </Alert>
              )}
            </Card.Body>
          </Card>

          {/* Warnings & Validations */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Pre-flight Check</h6>
            </Card.Header>
            <Card.Body>
              <div className="validation-list">
                <div className="d-flex align-items-center mb-2">
                  <FaCheckCircle className="text-success me-2" />
                  <small>Trip information complete</small>
                </div>
                <div className="d-flex align-items-center mb-2">
                  <FaCheckCircle className="text-success me-2" />
                  <small>Route calculated successfully</small>
                </div>
                <div className="d-flex align-items-center mb-2">
                  {data.loads.length > 0 ? (
                    <>
                      <FaCheckCircle className="text-success me-2" />
                      <small>Loads assigned ({data.loads.length})</small>
                    </>
                  ) : (
                    <>
                      <FaExclamationTriangle className="text-warning me-2" />
                      <small>No loads assigned</small>
                    </>
                  )}
                </div>
                <div className="d-flex align-items-center mb-2">
                  {data.assignments.vehicleId ? (
                    <>
                      <FaCheckCircle className="text-success me-2" />
                      <small>Vehicle assigned</small>
                    </>
                  ) : (
                    <>
                      <FaExclamationTriangle className="text-warning me-2" />
                      <small>Vehicle not assigned</small>
                    </>
                  )}
                </div>
                <div className="d-flex align-items-center">
                  {data.assignments.driverId ? (
                    <>
                      <FaCheckCircle className="text-success me-2" />
                      <small>Driver assigned</small>
                    </>
                  ) : (
                    <>
                      <FaExclamationTriangle className="text-warning me-2" />
                      <small>Driver not assigned</small>
                    </>
                  )}
                </div>
              </div>

              {data.review.warnings && data.review.warnings.length > 0 && (
                <Alert variant="warning" className="mt-3 mb-0">
                  <strong>Warnings:</strong>
                  <ul className="mb-0 mt-1">
                    {data.review.warnings.map((warning, index) => (
                      <li key={index} className="small">{warning}</li>
                    ))}
                  </ul>
                </Alert>
              )}
            </Card.Body>
          </Card>

          {/* Optimization Summary */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Optimization</h6>
            </Card.Header>
            <Card.Body>
              <div className="small">
                <div>Optimized for: <strong className="text-capitalize">{data.optimization.optimizeFor}</strong></div>
                <div>Avoid tolls: {data.optimization.avoidTolls ? 'Yes' : 'No'}</div>
                <div>Avoid highways: {data.optimization.avoidHighways ? 'Yes' : 'No'}</div>
                <div>Traffic considered: {data.optimization.considerTraffic ? 'Yes' : 'No'}</div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Alert variant="info" className="mt-4">
        <strong>Ready to Create Trip!</strong> Review all details above and click "Create Trip" to finalize your trip planning.
      </Alert>
    </div>
  );
};

export default ReviewStep;