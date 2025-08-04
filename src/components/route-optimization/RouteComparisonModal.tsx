import React, { useState, useEffect } from 'react';
import { Modal, Card, Button, Row, Col, Badge, Table, Form, Alert, Tab, Tabs } from 'react-bootstrap';
import { FaRoute, FaClock, FaGasPump, FaDollarSign, FaLeaf, FaShieldAlt, FaShare, FaSave, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { 
  RouteComparison, 
  compareRoutes, 
  saveOptimizedRoute, 
  shareRoute,
  calculateRouteScore,
  getOptimizationRecommendation,
  formatFuelConsumption,
  formatEmissions
} from '../../services/routeOptimizationService';
import { Location, TripOptimizationOptions } from '../../types/trip';
import LoadingSpinner from '../ui/LoadingSpinner';

interface RouteComparisonModalProps {
  show: boolean;
  onHide: () => void;
  waypoints: Location[];
  options: TripOptimizationOptions;
  onRouteSelected: (route: RouteComparison) => void;
}

const RouteComparisonModal: React.FC<RouteComparisonModalProps> = ({
  show,
  onHide,
  waypoints,
  options,
  onRouteSelected
}) => {
  const [comparisons, setComparisons] = useState<RouteComparison[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedRoute, setSelectedRoute] = useState<RouteComparison | null>(null);
  const [priorities, setPriorities] = useState({
    time: 40,
    cost: 30,
    fuel: 20,
    safety: 10
  });
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [shareEmails, setShareEmails] = useState<string>('');

  useEffect(() => {
    if (show && waypoints.length >= 2) {
      performComparison();
    }
  }, [show, waypoints]);

  const performComparison = async () => {
    try {
      setLoading(true);
      const algorithms = ['fastest', 'shortest', 'fuel_efficient', 'cost_optimized', 'balanced'];
      const response = await compareRoutes(waypoints, options, algorithms);
      setComparisons(response.data);
      
      // Auto-select the recommended route
      if (response.data.length > 0) {
        const recommended = getOptimizationRecommendation(response.data, priorities);
        setSelectedRoute(recommended);
      }
    } catch (error: any) {
      toast.error('Failed to compare routes');
    } finally {
      setLoading(false);
    }
  };

  const handlePriorityChange = (key: string, value: number) => {
    const newPriorities = { ...priorities, [key]: value };
    setPriorities(newPriorities);
    
    // Recalculate recommendation
    if (comparisons.length > 0) {
      const recommended = getOptimizationRecommendation(comparisons, newPriorities);
      setSelectedRoute(recommended);
    }
  };

  const handleSaveRoute = async () => {
    if (!selectedRoute) return;
    
    try {
      const name = `Optimized Route - ${selectedRoute.algorithm}`;
      await saveOptimizedRoute(
        { ...selectedRoute.route, metrics: selectedRoute.metrics },
        name,
        `Route optimized using ${selectedRoute.algorithm} algorithm`
      );
      toast.success('Route saved successfully');
    } catch (error: any) {
      toast.error('Failed to save route');
    }
  };

  const handleShareRoute = async () => {
    if (!selectedRoute || !shareEmails.trim()) return;
    
    try {
      const emails = shareEmails.split(',').map(email => email.trim());
      // This would need user IDs in a real implementation
      await shareRoute(selectedRoute.id, {
        routeId: selectedRoute.id,
        sharedBy: 1, // Current user ID
        sharedWith: [1, 2], // Convert emails to user IDs
        permissions: ['view'],
        message: `Sharing optimized route using ${selectedRoute.algorithm} algorithm`
      });
      toast.success('Route shared successfully');
      setShowShareModal(false);
      setShareEmails('');
    } catch (error: any) {
      toast.error('Failed to share route');
    }
  };

  const getRouteScore = (comparison: RouteComparison): number => {
    return calculateRouteScore(comparison.metrics, priorities);
  };

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const formatDistance = (km: number): string => {
    return `${km.toFixed(1)} km`;
  };

  const formatCurrency = (amount: number): string => {
    return `$${amount.toFixed(2)}`;
  };

  return (
    <>
      <Modal show={show} onHide={onHide} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>Route Comparison & Optimization</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <div className="text-center py-5">
              <LoadingSpinner />
              <p className="mt-3">Analyzing routes with different optimization algorithms...</p>
            </div>
          ) : (
            <Tabs defaultActiveKey="comparison" className="mb-4">
              <Tab eventKey="comparison" title="Route Comparison">
                <Row>
                  <Col lg={8}>
                    {/* Route Comparison Table */}
                    <Card>
                      <Card.Header>
                        <h6 className="mb-0">Algorithm Comparison</h6>
                      </Card.Header>
                      <Card.Body>
                        <Table responsive hover>
                          <thead>
                            <tr>
                              <th>Algorithm</th>
                              <th>Distance</th>
                              <th>Time</th>
                              <th>Fuel Cost</th>
                              <th>Total Cost</th>
                              <th>Score</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {comparisons.map((comparison) => {
                              const score = getRouteScore(comparison);
                              const isSelected = selectedRoute?.id === comparison.id;
                              const isRecommended = selectedRoute?.id === comparison.id;
                              
                              return (
                                <tr 
                                  key={comparison.id}
                                  className={isSelected ? 'table-primary' : ''}
                                >
                                  <td>
                                    <div className="d-flex align-items-center">
                                      <strong>{comparison.name}</strong>
                                      {isRecommended && (
                                        <Badge bg="success" className="ms-2">Recommended</Badge>
                                      )}
                                    </div>
                                  </td>
                                  <td>{formatDistance(comparison.metrics.totalDistance)}</td>
                                  <td>{formatDuration(comparison.metrics.totalTime)}</td>
                                  <td>{formatCurrency(comparison.metrics.fuelCost)}</td>
                                  <td>{formatCurrency(comparison.metrics.totalCost)}</td>
                                  <td>
                                    <Badge bg={getScoreColor(score)}>
                                      {score.toFixed(0)}
                                    </Badge>
                                  </td>
                                  <td>
                                    <Button
                                      variant={isSelected ? "primary" : "outline-primary"}
                                      size="sm"
                                      onClick={() => setSelectedRoute(comparison)}
                                    >
                                      {isSelected ? 'Selected' : 'Select'}
                                    </Button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </Table>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col lg={4}>
                    {/* Priority Settings */}
                    <Card className="mb-4">
                      <Card.Header>
                        <h6 className="mb-0">Optimization Priorities</h6>
                      </Card.Header>
                      <Card.Body>
                        <Form.Group className="mb-3">
                          <Form.Label>Time Priority: {priorities.time}%</Form.Label>
                          <Form.Range
                            value={priorities.time}
                            onChange={(e) => handlePriorityChange('time', parseInt(e.target.value))}
                            min={0}
                            max={100}
                          />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                          <Form.Label>Cost Priority: {priorities.cost}%</Form.Label>
                          <Form.Range
                            value={priorities.cost}
                            onChange={(e) => handlePriorityChange('cost', parseInt(e.target.value))}
                            min={0}
                            max={100}
                          />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                          <Form.Label>Fuel Priority: {priorities.fuel}%</Form.Label>
                          <Form.Range
                            value={priorities.fuel}
                            onChange={(e) => handlePriorityChange('fuel', parseInt(e.target.value))}
                            min={0}
                            max={100}
                          />
                        </Form.Group>
                        
                        <Form.Group className="mb-3">
                          <Form.Label>Safety Priority: {priorities.safety}%</Form.Label>
                          <Form.Range
                            value={priorities.safety}
                            onChange={(e) => handlePriorityChange('safety', parseInt(e.target.value))}
                            min={0}
                            max={100}
                          />
                        </Form.Group>

                        <Alert variant="info" className="small">
                          Adjust priorities to see how recommendations change based on your preferences.
                        </Alert>
                      </Card.Body>
                    </Card>

                    {/* Selected Route Details */}
                    {selectedRoute && (
                      <Card>
                        <Card.Header>
                          <h6 className="mb-0">Selected Route Details</h6>
                        </Card.Header>
                        <Card.Body>
                          <div className="mb-3">
                            <strong>{selectedRoute.name}</strong>
                            <Badge bg={getScoreColor(getRouteScore(selectedRoute))} className="ms-2">
                              Score: {getRouteScore(selectedRoute).toFixed(0)}
                            </Badge>
                          </div>

                          <Row className="text-center mb-3">
                            <Col xs={6}>
                              <FaRoute className="text-primary mb-1" />
                              <div className="small text-muted">Distance</div>
                              <div className="fw-bold">{formatDistance(selectedRoute.metrics.totalDistance)}</div>
                            </Col>
                            <Col xs={6}>
                              <FaClock className="text-success mb-1" />
                              <div className="small text-muted">Time</div>
                              <div className="fw-bold">{formatDuration(selectedRoute.metrics.totalTime)}</div>
                            </Col>
                          </Row>

                          <Row className="text-center mb-3">
                            <Col xs={6}>
                              <FaGasPump className="text-warning mb-1" />
                              <div className="small text-muted">Fuel</div>
                              <div className="fw-bold">{formatCurrency(selectedRoute.metrics.fuelCost)}</div>
                            </Col>
                            <Col xs={6}>
                              <FaDollarSign className="text-info mb-1" />
                              <div className="small text-muted">Total Cost</div>
                              <div className="fw-bold">{formatCurrency(selectedRoute.metrics.totalCost)}</div>
                            </Col>
                          </Row>

                          <Row className="text-center">
                            <Col xs={6}>
                              <FaLeaf className="text-success mb-1" />
                              <div className="small text-muted">CO₂</div>
                              <div className="fw-bold">{formatEmissions(selectedRoute.metrics.co2Emissions)}</div>
                            </Col>
                            <Col xs={6}>
                              <FaShieldAlt className="text-primary mb-1" />
                              <div className="small text-muted">Safety</div>
                              <div className="fw-bold">{selectedRoute.metrics.safetyScore}/100</div>
                            </Col>
                          </Row>
                        </Card.Body>
                      </Card>
                    )}
                  </Col>
                </Row>
              </Tab>

              <Tab eventKey="details" title="Detailed Metrics">
                {selectedRoute && (
                  <Card>
                    <Card.Header>
                      <h6 className="mb-0">Detailed Route Metrics - {selectedRoute.name}</h6>
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        <Col md={6}>
                          <h6>Distance & Time</h6>
                          <Table size="sm">
                            <tbody>
                              <tr>
                                <td>Total Distance:</td>
                                <td className="fw-bold">{formatDistance(selectedRoute.metrics.totalDistance)}</td>
                              </tr>
                              <tr>
                                <td>Total Time:</td>
                                <td className="fw-bold">{formatDuration(selectedRoute.metrics.totalTime)}</td>
                              </tr>
                              <tr>
                                <td>Traffic Delay:</td>
                                <td className="fw-bold">{selectedRoute.metrics.trafficDelayMinutes} min</td>
                              </tr>
                              <tr>
                                <td>Route Complexity:</td>
                                <td className="fw-bold">{selectedRoute.metrics.routeComplexity}/10</td>
                              </tr>
                            </tbody>
                          </Table>
                        </Col>
                        <Col md={6}>
                          <h6>Costs & Environment</h6>
                          <Table size="sm">
                            <tbody>
                              <tr>
                                <td>Fuel Cost:</td>
                                <td className="fw-bold">{formatCurrency(selectedRoute.metrics.fuelCost)}</td>
                              </tr>
                              <tr>
                                <td>Toll Costs:</td>
                                <td className="fw-bold">{formatCurrency(selectedRoute.metrics.tollCosts)}</td>
                              </tr>
                              <tr>
                                <td>Driver Cost:</td>
                                <td className="fw-bold">{formatCurrency(selectedRoute.metrics.driverCost)}</td>
                              </tr>
                              <tr>
                                <td>CO₂ Emissions:</td>
                                <td className="fw-bold">{formatEmissions(selectedRoute.metrics.co2Emissions)}</td>
                              </tr>
                            </tbody>
                          </Table>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                )}
              </Tab>
            </Tabs>
          )}
        </Modal.Body>
        <Modal.Footer>
          <div className="d-flex justify-content-between w-100">
            <div>
              {selectedRoute && (
                <div className="d-flex gap-2">
                  <Button variant="outline-secondary" onClick={handleSaveRoute}>
                    <FaSave className="me-2" /> Save Route
                  </Button>
                  <Button variant="outline-info" onClick={() => setShowShareModal(true)}>
                    <FaShare className="me-2" /> Share
                  </Button>
                </div>
              )}
            </div>
            <div className="d-flex gap-2">
              <Button variant="secondary" onClick={onHide}>
                Cancel
              </Button>
              <Button 
                variant="primary" 
                onClick={() => selectedRoute && onRouteSelected(selectedRoute)}
                disabled={!selectedRoute}
              >
                Use Selected Route
              </Button>
            </div>
          </div>
        </Modal.Footer>
      </Modal>

      {/* Share Route Modal */}
      <Modal show={showShareModal} onHide={() => setShowShareModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Share Route</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Email Addresses</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={shareEmails}
              onChange={(e) => setShareEmails(e.target.value)}
              placeholder="Enter email addresses separated by commas"
            />
            <Form.Text className="text-muted">
              Recipients will receive a link to view this optimized route
            </Form.Text>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowShareModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleShareRoute}>
            Share Route
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default RouteComparisonModal;