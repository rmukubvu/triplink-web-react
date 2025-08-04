import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Card, Button, Alert, Badge, Tab, Tabs } from 'react-bootstrap';
import { FaRoute, FaClock, FaGasPump, FaDollarSign, FaRoad, FaExclamationTriangle, FaCompressArrowsAlt, FaTrafficLight } from 'react-icons/fa';
import { TripPlanningWizardData, TripOptimizationOptions } from '../../../types/trip';
import { optimizeRoute, generateTripSuggestions } from '../../../services/tripService';
import RouteComparisonModal from '../../route-optimization/RouteComparisonModal';
import TrafficAwareRouting from '../../route-optimization/TrafficAwareRouting';
import FuelCostCalculator from '../../route-optimization/FuelCostCalculator';
import LoadingSpinner from '../../ui/LoadingSpinner';

interface OptimizationStepProps {
  data: TripPlanningWizardData;
  onUpdate: (data: Partial<TripPlanningWizardData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const OptimizationStep: React.FC<OptimizationStepProps> = ({ data, onUpdate }) => {
  const [optimizing, setOptimizing] = useState<boolean>(false);
  const [optimizationResults, setOptimizationResults] = useState<any>(null);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [loadingSuggestions, setLoadingSuggestions] = useState<boolean>(false);

  useEffect(() => {
    // Generate AI suggestions when component loads
    generateSuggestions();
  }, []);

  const generateSuggestions = async () => {
    try {
      setLoadingSuggestions(true);
      const response = await generateTripSuggestions({
        origin: data.locations.origin,
        destination: data.locations.destination,
        loads: data.loads,
        constraints: {
          vehicleId: data.assignments.vehicleId,
          scheduledTime: data.tripInfo.scheduledStartTime
        }
      });
      setAiSuggestions(response.data);
    } catch (error) {
      console.error('Failed to generate suggestions:', error);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleOptimizationChange = (field: keyof TripOptimizationOptions, value: any) => {
    onUpdate({
      optimization: {
        ...data.optimization,
        [field]: value
      }
    });
  };

  const handleOptimizeRoute = async () => {
    try {
      setOptimizing(true);
      
      const waypoints = [
        data.locations.origin,
        ...data.locations.waypoints,
        data.locations.destination
      ];

      const response = await optimizeRoute(waypoints, data.optimization);
      setOptimizationResults(response.data);
      
      // Update the review data with optimized route
      onUpdate({
        review: {
          ...data.review,
          route: response.data
        }
      });
    } catch (error) {
      console.error('Route optimization failed:', error);
    } finally {
      setOptimizing(false);
    }
  };

  const getOptimizationIcon = (type: string) => {
    switch (type) {
      case 'distance': return <FaRoute />;
      case 'time': return <FaClock />;
      case 'fuel': return <FaGasPump />;
      case 'cost': return <FaDollarSign />;
      default: return <FaRoute />;
    }
  };

  return (
    <div>
      <h5 className="mb-4">Route Optimization</h5>
      
      <Row>
        <Col lg={8}>
          {/* Optimization Options */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Optimization Preferences</h6>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Optimize For</Form.Label>
                    <Form.Select
                      value={data.optimization.optimizeFor}
                      onChange={(e) => handleOptimizationChange('optimizeFor', e.target.value)}
                    >
                      <option value="time">Shortest Time</option>
                      <option value="distance">Shortest Distance</option>
                      <option value="fuel">Fuel Efficiency</option>
                      <option value="cost">Lowest Cost</option>
                    </Form.Select>
                    <Form.Text className="text-muted">
                      Primary optimization goal for route planning
                    </Form.Text>
                  </Form.Group>
                </Col>
                
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Time of Day</Form.Label>
                    <Form.Control
                      type="time"
                      value={data.optimization.timeOfDay || ''}
                      onChange={(e) => handleOptimizationChange('timeOfDay', e.target.value)}
                    />
                    <Form.Text className="text-muted">
                      Consider traffic patterns for this time
                    </Form.Text>
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={4}>
                  <Form.Check
                    type="checkbox"
                    label="Avoid Tolls"
                    checked={data.optimization.avoidTolls}
                    onChange={(e) => handleOptimizationChange('avoidTolls', e.target.checked)}
                  />
                </Col>
                <Col md={4}>
                  <Form.Check
                    type="checkbox"
                    label="Avoid Highways"
                    checked={data.optimization.avoidHighways}
                    onChange={(e) => handleOptimizationChange('avoidHighways', e.target.checked)}
                  />
                </Col>
                <Col md={4}>
                  <Form.Check
                    type="checkbox"
                    label="Consider Traffic"
                    checked={data.optimization.considerTraffic}
                    onChange={(e) => handleOptimizationChange('considerTraffic', e.target.checked)}
                  />
                </Col>
              </Row>

              <div className="mt-3">
                <Button
                  variant="primary"
                  onClick={handleOptimizeRoute}
                  disabled={optimizing}
                >
                  {optimizing ? (
                    <>
                      <LoadingSpinner size="sm" className="me-2" />
                      Optimizing Route...
                    </>
                  ) : (
                    <>
                      <FaRoute className="me-2" />
                      Optimize Route
                    </>
                  )}
                </Button>
              </div>
            </Card.Body>
          </Card>

          {/* Optimization Results */}
          {optimizationResults && (
            <Card className="mb-4">
              <Card.Header>
                <h6 className="mb-0">Optimization Results</h6>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={3}>
                    <div className="text-center">
                      <FaRoute className="text-primary mb-2" size={24} />
                      <div className="fw-bold">{optimizationResults.totalDistance.toFixed(1)} km</div>
                      <small className="text-muted">Total Distance</small>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="text-center">
                      <FaClock className="text-success mb-2" size={24} />
                      <div className="fw-bold">{Math.round(optimizationResults.totalDuration / 60)}h {optimizationResults.totalDuration % 60}m</div>
                      <small className="text-muted">Estimated Time</small>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="text-center">
                      <FaGasPump className="text-warning mb-2" size={24} />
                      <div className="fw-bold">${(optimizationResults.totalDistance * 0.15).toFixed(2)}</div>
                      <small className="text-muted">Fuel Cost</small>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="text-center">
                      <FaDollarSign className="text-info mb-2" size={24} />
                      <div className="fw-bold">${(optimizationResults.totalDistance * 0.25).toFixed(2)}</div>
                      <small className="text-muted">Total Cost</small>
                    </div>
                  </Col>
                </Row>

                {optimizationResults.optimized && (
                  <Alert variant="success" className="mt-3 mb-0">
                    <strong>Route Optimized!</strong> Waypoints have been reordered for better efficiency.
                  </Alert>
                )}
              </Card.Body>
            </Card>
          )}

          {/* Vehicle Restrictions */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Vehicle Restrictions</h6>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Max Weight (kg)</Form.Label>
                    <Form.Control
                      type="number"
                      value={data.optimization.vehicleRestrictions?.maxWeight || ''}
                      onChange={(e) => handleOptimizationChange('vehicleRestrictions', {
                        ...data.optimization.vehicleRestrictions,
                        maxWeight: parseFloat(e.target.value) || 0
                      })}
                      placeholder="Enter max weight"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Max Height (m)</Form.Label>
                    <Form.Control
                      type="number"
                      step="0.1"
                      value={data.optimization.vehicleRestrictions?.maxHeight || ''}
                      onChange={(e) => handleOptimizationChange('vehicleRestrictions', {
                        ...data.optimization.vehicleRestrictions,
                        maxHeight: parseFloat(e.target.value) || 0
                      })}
                      placeholder="Enter max height"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Text className="text-muted">
                These restrictions will be considered when calculating routes to avoid incompatible roads.
              </Form.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* AI Suggestions */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Smart Suggestions</h6>
            </Card.Header>
            <Card.Body>
              {loadingSuggestions ? (
                <div className="text-center py-3">
                  <LoadingSpinner />
                  <p className="mt-2 text-muted small">Analyzing trip data...</p>
                </div>
              ) : aiSuggestions ? (
                <>
                  {aiSuggestions.suggestions.length > 0 && (
                    <div className="mb-3">
                      <h6 className="small fw-bold text-primary">Recommendations</h6>
                      {aiSuggestions.suggestions.map((suggestion: string, index: number) => (
                        <div key={index} className="small mb-2 p-2 bg-light rounded">
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  )}

                  {aiSuggestions.optimizations.length > 0 && (
                    <div className="mb-3">
                      <h6 className="small fw-bold text-success">Optimizations</h6>
                      {aiSuggestions.optimizations.map((optimization: string, index: number) => (
                        <div key={index} className="small mb-2 p-2 bg-light rounded">
                          {optimization}
                        </div>
                      ))}
                    </div>
                  )}

                  {aiSuggestions.warnings.length > 0 && (
                    <div>
                      <h6 className="small fw-bold text-warning">Warnings</h6>
                      {aiSuggestions.warnings.map((warning: string, index: number) => (
                        <div key={index} className="small mb-2 p-2 bg-warning bg-opacity-10 rounded">
                          <FaExclamationTriangle className="me-1" />
                          {warning}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center text-muted py-3">
                  <p className="small mb-0">No suggestions available</p>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Optimization Summary */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Current Settings</h6>
            </Card.Header>
            <Card.Body>
              <div className="d-flex align-items-center mb-2">
                {getOptimizationIcon(data.optimization.optimizeFor)}
                <span className="ms-2 small">
                  Optimizing for {data.optimization.optimizeFor}
                </span>
              </div>
              
              <div className="small text-muted">
                <div>Avoid tolls: {data.optimization.avoidTolls ? 'Yes' : 'No'}</div>
                <div>Avoid highways: {data.optimization.avoidHighways ? 'Yes' : 'No'}</div>
                <div>Consider traffic: {data.optimization.considerTraffic ? 'Yes' : 'No'}</div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="bg-light p-3 rounded">
        <h6 className="mb-2">Optimization Tips</h6>
        <ul className="mb-0 text-muted small">
          <li>Time optimization considers current traffic conditions</li>
          <li>Distance optimization may use longer routes to avoid traffic</li>
          <li>Fuel optimization balances distance and traffic efficiency</li>
          <li>Cost optimization includes tolls, fuel, and time factors</li>
        </ul>
      </div>
    </div>
  );
};

export default OptimizationStep;