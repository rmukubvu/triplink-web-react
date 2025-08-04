import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, Badge, Tab, Tabs, Alert, Modal } from 'react-bootstrap';
import { FaRoute, FaPlus, FaCompressArrowsAlt, FaShare, FaSave, FaHistory, FaMapMarkedAlt, FaTrafficLight, FaGasPump } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getOptimizationAlgorithms,
  getSavedRoutes,
  getSharedRoutes,
  OptimizationAlgorithm,
  RouteComparison,
  DEFAULT_ALGORITHMS
} from '../../../services/routeOptimizationService';
import { Location } from '../../../types/trip';
import { ProtectedRoute } from '../../../contexts/PermissionContext';
import RouteComparisonModal from '../../../components/route-optimization/RouteComparisonModal';
import TrafficAwareRouting from '../../../components/route-optimization/TrafficAwareRouting';
import FuelCostCalculator from '../../../components/route-optimization/FuelCostCalculator';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

interface SavedRoute {
  id: string;
  name: string;
  description?: string;
  route: any;
  metrics: any;
  createdAt: string;
}

interface SharedRoute {
  id: string;
  routeId: string;
  sharedBy: number;
  sharedWith: number[];
  permissions: string[];
  message?: string;
  createdAt: string;
}

const RouteOptimizationDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('optimizer');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Route planning state
  const [waypoints, setWaypoints] = useState<Location[]>([]);
  const [departureTime, setDepartureTime] = useState<string>(
    new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16)
  );
  const [optimizationOptions, setOptimizationOptions] = useState({
    optimizeFor: 'time',
    avoidTolls: false,
    avoidHighways: false,
    considerTraffic: true,
    vehicleRestrictions: {
      maxWeight: 40000,
      maxHeight: 4.0,
      maxWidth: 2.5,
      maxLength: 18.0
    }
  });
  
  // Modal states
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);
  const [showNewRouteModal, setShowNewRouteModal] = useState<boolean>(false);
  
  // Data states
  const [algorithms, setAlgorithms] = useState<OptimizationAlgorithm[]>(DEFAULT_ALGORITHMS);
  const [savedRoutes, setSavedRoutes] = useState<SavedRoute[]>([]);
  const [sharedRoutes, setSharedRoutes] = useState<SharedRoute[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<SavedRoute | null>(null);
  
  // Quick route form
  const [quickRoute, setQuickRoute] = useState({
    origin: '',
    destination: '',
    waypoints: [''],
    name: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [algorithmsRes, savedRes, sharedRes] = await Promise.all([
        getOptimizationAlgorithms().catch(() => ({ data: DEFAULT_ALGORITHMS })),
        getSavedRoutes().catch(() => ({ data: [] })),
        getSharedRoutes().catch(() => ({ data: [] }))
      ]);
      
      setAlgorithms(algorithmsRes.data);
      setSavedRoutes(savedRes.data);
      setSharedRoutes(sharedRes.data);
    } catch (error: any) {
      toast.error('Failed to load route optimization data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddWaypoint = () => {
    setQuickRoute(prev => ({
      ...prev,
      waypoints: [...prev.waypoints, '']
    }));
  };

  const handleRemoveWaypoint = (index: number) => {
    setQuickRoute(prev => ({
      ...prev,
      waypoints: prev.waypoints.filter((_, i) => i !== index)
    }));
  };

  const handleWaypointChange = (index: number, value: string) => {
    setQuickRoute(prev => ({
      ...prev,
      waypoints: prev.waypoints.map((wp, i) => i === index ? value : wp)
    }));
  };

  const handleQuickOptimize = () => {
    if (!quickRoute.origin || !quickRoute.destination) {
      toast.error('Please enter origin and destination');
      return;
    }
    
    // Convert addresses to Location objects (in real app, use geocoding)
    const locations: Location[] = [
      { address: quickRoute.origin, lat: 0, lng: 0 },
      ...quickRoute.waypoints.filter(wp => wp.trim()).map(wp => ({ address: wp, lat: 0, lng: 0 })),
      { address: quickRoute.destination, lat: 0, lng: 0 }
    ];
    
    setWaypoints(locations);
    setShowComparisonModal(true);
  };

  const handleRouteSelected = (route: RouteComparison) => {
    setShowComparisonModal(false);
    toast.success('Route selected successfully');
    // In real app, this would update the current route state
  };

  const renderOptimizerTab = () => (
    <div>
      {/* Quick Route Planner */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">
            <FaRoute className="me-2" />
            Quick Route Planner
          </h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col lg={8}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Origin</Form.Label>
                    <Form.Control
                      type="text"
                      value={quickRoute.origin}
                      onChange={(e) => setQuickRoute(prev => ({ ...prev, origin: e.target.value }))}
                      placeholder="Enter starting location"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Destination</Form.Label>
                    <Form.Control
                      type="text"
                      value={quickRoute.destination}
                      onChange={(e) => setQuickRoute(prev => ({ ...prev, destination: e.target.value }))}
                      placeholder="Enter destination"
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              {/* Waypoints */}
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Form.Label className="mb-0">Waypoints (Optional)</Form.Label>
                  <Button variant="outline-primary" size="sm" onClick={handleAddWaypoint}>
                    <FaPlus className="me-1" /> Add Waypoint
                  </Button>
                </div>
                {quickRoute.waypoints.map((waypoint, index) => (
                  <div key={index} className="d-flex mb-2">
                    <Form.Control
                      type="text"
                      value={waypoint}
                      onChange={(e) => handleWaypointChange(index, e.target.value)}
                      placeholder={`Waypoint ${index + 1}`}
                    />
                    <Button
                      variant="outline-danger"
                      size="sm"
                      className="ms-2"
                      onClick={() => handleRemoveWaypoint(index)}
                    >
                      ×
                    </Button>
                  </div>
                ))}
              </div>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Route Name (Optional)</Form.Label>
                    <Form.Control
                      type="text"
                      value={quickRoute.name}
                      onChange={(e) => setQuickRoute(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Name this route"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Departure Time</Form.Label>
                    <Form.Control
                      type="datetime-local"
                      value={departureTime}
                      onChange={(e) => setDepartureTime(e.target.value)}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Col>
            
            <Col lg={4}>
              {/* Optimization Preferences */}
              <h6 className="mb-3">Optimization Preferences</h6>
              
              <Form.Group className="mb-3">
                <Form.Label>Optimize For</Form.Label>
                <Form.Select
                  value={optimizationOptions.optimizeFor}
                  onChange={(e) => setOptimizationOptions(prev => ({ ...prev, optimizeFor: e.target.value }))}
                >
                  <option value="time">Fastest Route</option>
                  <option value="distance">Shortest Distance</option>
                  <option value="fuel">Fuel Efficient</option>
                  <option value="cost">Cost Optimized</option>
                </Form.Select>
              </Form.Group>
              
              <div className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Avoid Tolls"
                  checked={optimizationOptions.avoidTolls}
                  onChange={(e) => setOptimizationOptions(prev => ({ ...prev, avoidTolls: e.target.checked }))}
                  className="mb-2"
                />
                <Form.Check
                  type="checkbox"
                  label="Avoid Highways"
                  checked={optimizationOptions.avoidHighways}
                  onChange={(e) => setOptimizationOptions(prev => ({ ...prev, avoidHighways: e.target.checked }))}
                  className="mb-2"
                />
                <Form.Check
                  type="checkbox"
                  label="Consider Real-time Traffic"
                  checked={optimizationOptions.considerTraffic}
                  onChange={(e) => setOptimizationOptions(prev => ({ ...prev, considerTraffic: e.target.checked }))}
                />
              </div>
            </Col>
          </Row>
          
          <div className="text-end">
            <Button variant="primary" onClick={handleQuickOptimize}>
              <FaCompressArrowsAlt className="me-2" />
              Optimize Route
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* Available Algorithms */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Available Optimization Algorithms</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            {algorithms.map((algorithm) => (
              <Col md={6} lg={4} key={algorithm.id} className="mb-3">
                <Card className="h-100 border">
                  <Card.Body className="text-center">
                    <div className="mb-2">
                      {algorithm.type === 'time' && <FaRoute className="text-primary" size={24} />}
                      {algorithm.type === 'distance' && <FaMapMarkedAlt className="text-success" size={24} />}
                      {algorithm.type === 'fuel' && <FaGasPump className="text-warning" size={24} />}
                      {algorithm.type === 'cost' && <FaRoute className="text-info" size={24} />}
                      {algorithm.type === 'hybrid' && <FaCompressArrowsAlt className="text-secondary" size={24} />}
                    </div>
                    <h6 className="mb-2">{algorithm.name}</h6>
                    <p className="small text-muted mb-2">{algorithm.description}</p>
                    <Badge bg="outline-secondary" className="text-capitalize">
                      {algorithm.type}
                    </Badge>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>
    </div>
  );

  const renderSavedRoutesTab = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h6 className="mb-0">Saved Routes ({savedRoutes.length})</h6>
        <Button variant="outline-primary" onClick={() => setShowNewRouteModal(true)}>
          <FaPlus className="me-2" /> New Route
        </Button>
      </div>
      
      {savedRoutes.length === 0 ? (
        <Card>
          <Card.Body className="text-center py-5">
            <FaRoute size={48} className="text-muted mb-3" />
            <h5>No Saved Routes</h5>
            <p className="text-muted">Create and save optimized routes for future use.</p>
            <Button variant="primary" onClick={() => setActiveTab('optimizer')}>
              Create First Route
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {savedRoutes.map((route) => (
            <Col lg={6} key={route.id} className="mb-4">
              <Card className="h-100">
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">{route.name}</h6>
                  <div className="d-flex gap-1">
                    <Button variant="outline-secondary" size="sm">
                      <FaShare />
                    </Button>
                    <Button variant="outline-primary" size="sm">
                      <FaSave />
                    </Button>
                  </div>
                </Card.Header>
                <Card.Body>
                  {route.description && (
                    <p className="text-muted small mb-3">{route.description}</p>
                  )}
                  
                  <Row className="text-center mb-3">
                    <Col xs={6}>
                      <div className="small text-muted">Distance</div>
                      <div className="fw-bold">{route.metrics?.totalDistance?.toFixed(1) || 'N/A'} km</div>
                    </Col>
                    <Col xs={6}>
                      <div className="small text-muted">Est. Time</div>
                      <div className="fw-bold">{route.metrics?.totalTime ? Math.round(route.metrics.totalTime / 60) : 'N/A'}h</div>
                    </Col>
                  </Row>
                  
                  <div className="small text-muted">
                    Created: {new Date(route.createdAt).toLocaleDateString()}
                  </div>
                </Card.Body>
                <Card.Footer>
                  <Button variant="primary" size="sm" className="w-100">
                    Use This Route
                  </Button>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );

  const renderSharedRoutesTab = () => (
    <div>
      <h6 className="mb-4">Shared Routes ({sharedRoutes.length})</h6>
      
      {sharedRoutes.length === 0 ? (
        <Card>
          <Card.Body className="text-center py-5">
            <FaShare size={48} className="text-muted mb-3" />
            <h5>No Shared Routes</h5>
            <p className="text-muted">Routes shared with you by other users will appear here.</p>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {sharedRoutes.map((sharedRoute) => (
            <Col lg={6} key={sharedRoute.id} className="mb-4">
              <Card>
                <Card.Header>
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0">Shared Route</h6>
                    <Badge bg="info">Shared</Badge>
                  </div>
                </Card.Header>
                <Card.Body>
                  {sharedRoute.message && (
                    <Alert variant="light" className="small">
                      {sharedRoute.message}
                    </Alert>
                  )}
                  
                  <div className="small text-muted mb-2">
                    Shared: {new Date(sharedRoute.createdAt).toLocaleDateString()}
                  </div>
                  
                  <div className="d-flex gap-2">
                    {sharedRoute.permissions.map((permission) => (
                      <Badge key={permission} bg="outline-secondary" className="text-capitalize">
                        {permission}
                      </Badge>
                    ))}
                  </div>
                </Card.Body>
                <Card.Footer>
                  <Button variant="outline-primary" size="sm" className="w-100">
                    View Route
                  </Button>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <ProtectedRoute requiredPermission="routes.read">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Route Optimization</h1>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary">
              <FaHistory className="me-2" /> History
            </Button>
            <Button variant="outline-info">
              <FaTrafficLight className="me-2" /> Traffic Status
            </Button>
          </div>
        </div>

        <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k || 'optimizer')} className="mb-4">
          <Tab eventKey="optimizer" title="Route Optimizer">
            {renderOptimizerTab()}
          </Tab>
          <Tab eventKey="saved" title="Saved Routes">
            {renderSavedRoutesTab()}
          </Tab>
          <Tab eventKey="shared" title="Shared Routes">
            {renderSharedRoutesTab()}
          </Tab>
        </Tabs>

        {/* Route Comparison Modal */}
        <RouteComparisonModal
          show={showComparisonModal}
          onHide={() => setShowComparisonModal(false)}
          waypoints={waypoints}
          options={optimizationOptions}
          onRouteSelected={handleRouteSelected}
        />

        {/* New Route Modal */}
        <Modal show={showNewRouteModal} onHide={() => setShowNewRouteModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Create New Route</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Alert variant="info">
              Use the Route Optimizer tab to create and save new optimized routes.
            </Alert>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowNewRouteModal(false)}>
              Close
            </Button>
            <Button 
              variant="primary" 
              onClick={() => {
                setShowNewRouteModal(false);
                setActiveTab('optimizer');
              }}
            >
              Go to Optimizer
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default RouteOptimizationDashboard;