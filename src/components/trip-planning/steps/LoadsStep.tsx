import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Button, Card, Badge, Table, Alert } from 'react-bootstrap';
import { FaPlus, FaTrash, FaWeight, FaCube, FaExclamationTriangle } from 'react-icons/fa';
import { TripPlanningWizardData, Load, LoadType } from '../../../types/trip';
import { getAvailableLoads } from '../../../services/tripService';
import LoadingSpinner from '../../ui/LoadingSpinner';

interface LoadsStepProps {
  data: TripPlanningWizardData;
  onUpdate: (data: Partial<TripPlanningWizardData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const LoadsStep: React.FC<LoadsStepProps> = ({ data, onUpdate }) => {
  const [availableLoads, setAvailableLoads] = useState<Load[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [showCreateLoad, setShowCreateLoad] = useState<boolean>(false);
  const [newLoad, setNewLoad] = useState<Partial<Load>>({
    name: '',
    description: '',
    weight: 0,
    volume: 0,
    type: LoadType.GENERAL,
    pickupLocation: data.locations.origin,
    deliveryLocation: data.locations.destination
  });

  useEffect(() => {
    fetchAvailableLoads();
  }, [data.locations.origin, data.locations.destination]);

  const fetchAvailableLoads = async () => {
    if (!data.locations.origin.address || !data.locations.destination.address) return;

    try {
      setLoading(true);
      const response = await getAvailableLoads({
        origin: data.locations.origin.address,
        destination: data.locations.destination.address,
        pickupDate: data.tripInfo.scheduledStartTime.split('T')[0]
      });
      setAvailableLoads(response.data);
    } catch (error) {
      console.error('Failed to fetch available loads:', error);
    } finally {
      setLoading(false);
    }
  };

  const addLoadToTrip = (load: Load) => {
    if (data.loads.find(l => l.id === load.id)) return;

    onUpdate({
      loads: [...data.loads, load]
    });
  };

  const removeLoadFromTrip = (loadId: number) => {
    onUpdate({
      loads: data.loads.filter(l => l.id !== loadId)
    });
  };

  const createNewLoad = () => {
    if (!newLoad.name || !newLoad.weight || !newLoad.volume) return;

    const load: Load = {
      id: Date.now(), // Temporary ID for new loads
      name: newLoad.name!,
      description: newLoad.description || '',
      weight: newLoad.weight!,
      volume: newLoad.volume!,
      type: newLoad.type!,
      status: 'pending' as const,
      pickupLocation: newLoad.pickupLocation || data.locations.origin,
      deliveryLocation: newLoad.deliveryLocation || data.locations.destination,
      customerId: 1, // This should come from context
      customerName: 'New Customer',
      createdAt: new Date().toISOString()
    };

    onUpdate({
      loads: [...data.loads, load]
    });

    // Reset form
    setNewLoad({
      name: '',
      description: '',
      weight: 0,
      volume: 0,
      type: LoadType.GENERAL,
      pickupLocation: data.locations.origin,
      deliveryLocation: data.locations.destination
    });
    setShowCreateLoad(false);
  };

  const getTotalCapacity = () => {
    return data.loads.reduce(
      (total, load) => ({
        weight: total.weight + load.weight,
        volume: total.volume + load.volume
      }),
      { weight: 0, volume: 0 }
    );
  };

  const getLoadTypeColor = (type: LoadType): string => {
    switch (type) {
      case LoadType.HAZARDOUS: return 'danger';
      case LoadType.FRAGILE: return 'warning';
      case LoadType.REFRIGERATED: return 'info';
      case LoadType.OVERSIZED: return 'primary';
      default: return 'secondary';
    }
  };

  const totalCapacity = getTotalCapacity();

  return (
    <div>
      <h5 className="mb-4">Load Assignment</h5>
      
      <Row>
        <Col lg={8}>
          {/* Available Loads */}
          <Card className="mb-4">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h6 className="mb-0">Available Loads</h6>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => setShowCreateLoad(true)}
              >
                <FaPlus className="me-1" /> Create New Load
              </Button>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-4">
                  <LoadingSpinner />
                  <p className="mt-2 text-muted">Searching for available loads...</p>
                </div>
              ) : availableLoads.length > 0 ? (
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Load Name</th>
                      <th>Type</th>
                      <th>Weight</th>
                      <th>Volume</th>
                      <th>Customer</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {availableLoads.map((load) => (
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
                        <td>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => addLoadToTrip(load)}
                            disabled={data.loads.some(l => l.id === load.id)}
                          >
                            {data.loads.some(l => l.id === load.id) ? 'Added' : 'Add'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-4 text-muted">
                  <p>No available loads found for this route.</p>
                  <Button variant="primary" onClick={() => setShowCreateLoad(true)}>
                    Create a new load
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Create New Load Form */}
          {showCreateLoad && (
            <Card className="mb-4">
              <Card.Header>
                <h6 className="mb-0">Create New Load</h6>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Load Name *</Form.Label>
                      <Form.Control
                        type="text"
                        value={newLoad.name || ''}
                        onChange={(e) => setNewLoad({ ...newLoad, name: e.target.value })}
                        placeholder="Enter load name"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Load Type</Form.Label>
                      <Form.Select
                        value={newLoad.type}
                        onChange={(e) => setNewLoad({ ...newLoad, type: e.target.value as LoadType })}
                      >
                        <option value={LoadType.GENERAL}>General</option>
                        <option value={LoadType.FRAGILE}>Fragile</option>
                        <option value={LoadType.HAZARDOUS}>Hazardous</option>
                        <option value={LoadType.REFRIGERATED}>Refrigerated</option>
                        <option value={LoadType.OVERSIZED}>Oversized</option>
                        <option value={LoadType.LIQUID}>Liquid</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={newLoad.description || ''}
                    onChange={(e) => setNewLoad({ ...newLoad, description: e.target.value })}
                    placeholder="Optional description"
                  />
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Weight (kg) *</Form.Label>
                      <Form.Control
                        type="number"
                        value={newLoad.weight || ''}
                        onChange={(e) => setNewLoad({ ...newLoad, weight: parseFloat(e.target.value) || 0 })}
                        placeholder="0"
                        min="0"
                        step="0.1"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Volume (m³) *</Form.Label>
                      <Form.Control
                        type="number"
                        value={newLoad.volume || ''}
                        onChange={(e) => setNewLoad({ ...newLoad, volume: parseFloat(e.target.value) || 0 })}
                        placeholder="0"
                        min="0"
                        step="0.1"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <div className="d-flex gap-2">
                  <Button variant="primary" onClick={createNewLoad}>
                    Create Load
                  </Button>
                  <Button variant="outline-secondary" onClick={() => setShowCreateLoad(false)}>
                    Cancel
                  </Button>
                </div>
              </Card.Body>
            </Card>
          )}
        </Col>

        <Col lg={4}>
          {/* Assigned Loads Summary */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">Assigned Loads ({data.loads.length})</h6>
            </Card.Header>
            <Card.Body>
              {data.loads.length > 0 ? (
                <>
                  {data.loads.map((load) => (
                    <div key={load.id} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
                      <div>
                        <strong>{load.name}</strong>
                        <div className="text-muted small">
                          {load.weight}kg, {load.volume}m³
                        </div>
                      </div>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeLoadFromTrip(load.id)}
                      >
                        <FaTrash />
                      </Button>
                    </div>
                  ))}
                  
                  <hr />
                  
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span><FaWeight className="me-1" /> Total Weight:</span>
                    <strong>{totalCapacity.weight.toFixed(1)} kg</strong>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <span><FaCube className="me-1" /> Total Volume:</span>
                    <strong>{totalCapacity.volume.toFixed(1)} m³</strong>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted py-3">
                  <p className="mb-0">No loads assigned yet</p>
                  <small>Add loads from the available list or create new ones</small>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Capacity Warnings */}
          {data.loads.length > 0 && (
            <Alert variant="info">
              <FaExclamationTriangle className="me-2" />
              <strong>Next Step:</strong> Select a vehicle with sufficient capacity to handle {totalCapacity.weight.toFixed(1)} kg and {totalCapacity.volume.toFixed(1)} m³.
            </Alert>
          )}
        </Col>
      </Row>

      <div className="bg-light p-3 rounded">
        <h6 className="mb-2">Load Management Tips</h6>
        <ul className="mb-0 text-muted">
          <li>Consider load compatibility when mixing different types</li>
          <li>Check pickup and delivery time windows</li>
          <li>Ensure vehicle capacity matches total load requirements</li>
          <li>Special handling requirements may affect route planning</li>
        </ul>
      </div>
    </div>
  );
};

export default LoadsStep;