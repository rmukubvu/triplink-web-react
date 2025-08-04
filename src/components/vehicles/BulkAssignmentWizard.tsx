import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaCalendarAlt, FaCheck, FaSearch, FaTruck, FaRoute } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  bulkAssignVehicles,
  previewBulkAssignment
} from '../../services/bulkVehicleService';
import { getVehicles } from '../../services/vehicleService';
import { getTrips } from '../../services/tripService';
import {
  BulkAssignmentFormData,
  BulkOperationPreview,
  AssignmentStrategy,
  AssignmentConstraints
} from '../../types/bulkOperations';
import { Vehicle } from '../../types/vehicle';
import { Trip } from '../../types/trip';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkAssignmentWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkAssignmentWizard: React.FC<BulkAssignmentWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);
  const [selectedTrips, setSelectedTrips] = useState<string[]>([]);
  const [vehicleSearchTerm, setVehicleSearchTerm] = useState<string>('');
  const [tripSearchTerm, setTripSearchTerm] = useState<string>('');
  const [preview, setPreview] = useState<BulkOperationPreview | null>(null);
  
  const [formData, setFormData] = useState<BulkAssignmentFormData>({
    vehicleIds: [],
    tripIds: [],
    strategy: AssignmentStrategy.AUTOMATIC,
    constraints: {
      maxDistance: 500,
      vehicleType: [],
      driverLicense: [],
      loadCapacity: 0,
      timeWindow: {
        start: '',
        end: ''
      }
    },
    overrideExisting: false,
    notifyDrivers: true,
    effectiveDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (show) {
      fetchData();
    }
  }, [show]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [vehiclesRes, tripsRes] = await Promise.all([
        getVehicles(1, 100),
        getTrips(1, 100)
      ]);
      setVehicles(vehiclesRes.data.items);
      setTrips(tripsRes.data.items);
    } catch (error: any) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleVehicleSelection = (vehicleId: string, selected: boolean) => {
    if (selected) {
      setSelectedVehicles(prev => [...prev, vehicleId]);
    } else {
      setSelectedVehicles(prev => prev.filter(id => id !== vehicleId));
    }
  };

  const handleTripSelection = (tripId: string, selected: boolean) => {
    if (selected) {
      setSelectedTrips(prev => [...prev, tripId]);
    } else {
      setSelectedTrips(prev => prev.filter(id => id !== tripId));
    }
  };

  const handlePreview = async () => {
    try {
      setLoading(true);
      const assignmentData = {
        ...formData,
        vehicleIds: selectedVehicles,
        tripIds: selectedTrips
      };
      const response = await previewBulkAssignment(assignmentData);
      setPreview(response.data);
      setCurrentStep(4);
    } catch (error: any) {
      toast.error('Failed to generate preview');
    } finally {
      setLoading(false);
    }
  };

  const handleAssignment = async () => {
    try {
      setLoading(true);
      const assignmentData = {
        ...formData,
        vehicleIds: selectedVehicles,
        tripIds: selectedTrips
      };
      await bulkAssignVehicles(assignmentData);
      toast.success('Bulk assignment started successfully');
      onSuccess();
      handleReset();
    } catch (error: any) {
      toast.error('Bulk assignment failed to start');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedVehicles([]);
    setSelectedTrips([]);
    setVehicleSearchTerm('');
    setTripSearchTerm('');
    setPreview(null);
    setFormData({
      vehicleIds: [],
      tripIds: [],
      strategy: AssignmentStrategy.AUTOMATIC,
      constraints: {
        maxDistance: 500,
        vehicleType: [],
        driverLicense: [],
        loadCapacity: 0,
        timeWindow: {
          start: '',
          end: ''
        }
      },
      overrideExisting: false,
      notifyDrivers: true,
      effectiveDate: new Date().toISOString().split('T')[0]
    });
  };

  const filteredVehicles = vehicles.filter(vehicle =>
    vehicle.make.toLowerCase().includes(vehicleSearchTerm.toLowerCase()) ||
    vehicle.model.toLowerCase().includes(vehicleSearchTerm.toLowerCase()) ||
    vehicle.licensePlate.toLowerCase().includes(vehicleSearchTerm.toLowerCase())
  );

  const filteredTrips = trips.filter(trip =>
    trip.origin.toLowerCase().includes(tripSearchTerm.toLowerCase()) ||
    trip.destination.toLowerCase().includes(tripSearchTerm.toLowerCase()) ||
    trip.id.toLowerCase().includes(tripSearchTerm.toLowerCase())
  );

  const renderStep1 = () => (
    <div>
      <h5 className="mb-4">Select Vehicles</h5>
      
      {/* Search */}
      <Form.Group className="mb-3">
        <div className="position-relative">
          <Form.Control
            type="text"
            placeholder="Search vehicles..."
            value={vehicleSearchTerm}
            onChange={(e) => setVehicleSearchTerm(e.target.value)}
            className="ps-5"
          />
          <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
        </div>
      </Form.Group>

      {/* Vehicle List */}
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <Table responsive hover>
          <thead>
            <tr>
              <th width="50">Select</th>
              <th>Vehicle</th>
              <th>License Plate</th>
              <th>Status</th>
              <th>Current Assignment</th>
            </tr>
          </thead>
          <tbody>
            {filteredVehicles.map((vehicle) => (
              <tr key={vehicle.id}>
                <td>
                  <Form.Check
                    type="checkbox"
                    checked={selectedVehicles.includes(vehicle.id)}
                    onChange={(e) => handleVehicleSelection(vehicle.id, e.target.checked)}
                  />
                </td>
                <td>
                  <div>
                    <div className="fw-bold">{vehicle.make} {vehicle.model}</div>
                    <div className="small text-muted">{vehicle.year}</div>
                  </div>
                </td>
                <td>{vehicle.licensePlate}</td>
                <td>
                  <Badge bg={vehicle.status === 'active' ? 'success' : 'secondary'}>
                    {vehicle.status}
                  </Badge>
                </td>
                <td>
                  {vehicle.currentTrip ? (
                    <div className="small">
                      <div>Trip #{vehicle.currentTrip}</div>
                      <Badge bg="warning">Assigned</Badge>
                    </div>
                  ) : (
                    <Badge bg="success">Available</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {selectedVehicles.length > 0 && (
        <Alert variant="info" className="mt-3">
          <FaTruck className="me-2" />
          <strong>{selectedVehicles.length}</strong> vehicles selected for assignment.
        </Alert>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h5 className="mb-4">Select Trips</h5>
      
      {/* Search */}
      <Form.Group className="mb-3">
        <div className="position-relative">
          <Form.Control
            type="text"
            placeholder="Search trips..."
            value={tripSearchTerm}
            onChange={(e) => setTripSearchTerm(e.target.value)}
            className="ps-5"
          />
          <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
        </div>
      </Form.Group>

      {/* Trip List */}
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <Table responsive hover>
          <thead>
            <tr>
              <th width="50">Select</th>
              <th>Trip</th>
              <th>Route</th>
              <th>Date</th>
              <th>Status</th>
              <th>Vehicles Needed</th>
            </tr>
          </thead>
          <tbody>
            {filteredTrips.map((trip) => (
              <tr key={trip.id}>
                <td>
                  <Form.Check
                    type="checkbox"
                    checked={selectedTrips.includes(trip.id)}
                    onChange={(e) => handleTripSelection(trip.id, e.target.checked)}
                  />
                </td>
                <td>
                  <div>
                    <div className="fw-bold">Trip #{trip.id}</div>
                    <div className="small text-muted">{trip.description}</div>
                  </div>
                </td>
                <td>
                  <div className="small">
                    <div><strong>From:</strong> {trip.origin}</div>
                    <div><strong>To:</strong> {trip.destination}</div>
                  </div>
                </td>
                <td>{new Date(trip.scheduledDate).toLocaleDateString()}</td>
                <td>
                  <Badge bg={trip.status === 'scheduled' ? 'primary' : 'secondary'}>
                    {trip.status}
                  </Badge>
                </td>
                <td>
                  <div className="text-center">
                    <div className="fw-bold">{trip.assignedVehicles?.length || 0}/{trip.requiredVehicles || 1}</div>
                    <div className="small text-muted">assigned</div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {selectedTrips.length > 0 && (
        <Alert variant="info" className="mt-3">
          <FaRoute className="me-2" />
          <strong>{selectedTrips.length}</strong> trips selected for vehicle assignment.
        </Alert>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h5 className="mb-4">Assignment Configuration</h5>
      
      {/* Assignment Strategy */}
      <Form.Group className="mb-3">
        <Form.Label>Assignment Strategy</Form.Label>
        <Form.Select
          value={formData.strategy}
          onChange={(e) => setFormData(prev => ({ ...prev, strategy: e.target.value as AssignmentStrategy }))}
        >
          <option value={AssignmentStrategy.AUTOMATIC}>Automatic (AI-optimized)</option>
          <option value={AssignmentStrategy.NEAREST}>Nearest Available</option>
          <option value={AssignmentStrategy.LOAD_BALANCED}>Load Balanced</option>
          <option value={AssignmentStrategy.PRIORITY_BASED}>Priority Based</option>
          <option value={AssignmentStrategy.MANUAL}>Manual Review</option>
        </Form.Select>
        <Form.Text className="text-muted">
          Choose how vehicles should be assigned to trips
        </Form.Text>
      </Form.Group>

      {/* Constraints */}
      <Card className="mb-3">
        <Card.Header>
          <h6 className="mb-0">Assignment Constraints</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Maximum Distance (km)</Form.Label>
                <Form.Control
                  type="number"
                  value={formData.constraints.maxDistance}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    constraints: { ...prev.constraints, maxDistance: parseInt(e.target.value) }
                  }))}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Minimum Load Capacity (kg)</Form.Label>
                <Form.Control
                  type="number"
                  value={formData.constraints.loadCapacity}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    constraints: { ...prev.constraints, loadCapacity: parseInt(e.target.value) }
                  }))}
                />
              </Form.Group>
            </Col>
          </Row>
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Time Window Start</Form.Label>
                <Form.Control
                  type="time"
                  value={formData.constraints.timeWindow?.start}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    constraints: {
                      ...prev.constraints,
                      timeWindow: { ...prev.constraints.timeWindow!, start: e.target.value }
                    }
                  }))}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Time Window End</Form.Label>
                <Form.Control
                  type="time"
                  value={formData.constraints.timeWindow?.end}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    constraints: {
                      ...prev.constraints,
                      timeWindow: { ...prev.constraints.timeWindow!, end: e.target.value }
                    }
                  }))}
                />
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Options */}
      <Form.Group className="mb-3">
        <Form.Label>Effective Date</Form.Label>
        <Form.Control
          type="date"
          value={formData.effectiveDate}
          onChange={(e) => setFormData(prev => ({ ...prev, effectiveDate: e.target.value }))}
        />
      </Form.Group>

      <div className="mb-3">
        <Form.Check
          type="checkbox"
          label="Override existing assignments"
          checked={formData.overrideExisting}
          onChange={(e) => setFormData(prev => ({ ...prev, overrideExisting: e.target.checked }))}
          className="mb-2"
        />
        <Form.Check
          type="checkbox"
          label="Notify drivers of new assignments"
          checked={formData.notifyDrivers}
          onChange={(e) => setFormData(prev => ({ ...prev, notifyDrivers: e.target.checked }))}
        />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div>
      <h5 className="mb-4">Assignment Preview</h5>
      
      {preview && (
        <div>
          {/* Summary */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-primary fw-bold fs-4">{selectedVehicles.length}</div>
                  <div className="small text-muted">Vehicles</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-success fw-bold fs-4">{selectedTrips.length}</div>
                  <div className="small text-muted">Trips</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-warning fw-bold fs-4">{preview.warnings.length}</div>
                  <div className="small text-muted">Warnings</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-danger fw-bold fs-4">{preview.conflicts.length}</div>
                  <div className="small text-muted">Conflicts</div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Warnings */}
          {preview.warnings.length > 0 && (
            <Alert variant="warning" className="mb-3">
              <h6>Assignment Warnings:</h6>
              <ul className="mb-0">
                {preview.warnings.map((warning, index) => (
                  <li key={index}>{warning}</li>
                ))}
              </ul>
            </Alert>
          )}

          {/* Conflicts */}
          {preview.conflicts.length > 0 && (
            <Alert variant="danger" className="mb-3">
              <h6>Assignment Conflicts:</h6>
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {preview.conflicts.map((conflict, index) => (
                  <div key={index} className="mb-2">
                    <div className="fw-bold">
                      <Badge bg="danger" className="me-2">{conflict.severity}</Badge>
                      {conflict.description}
                    </div>
                    {conflict.resolution && (
                      <div className="small text-muted">Resolution: {conflict.resolution}</div>
                    )}
                  </div>
                ))}
              </div>
            </Alert>
          )}

          {/* Assignment Summary */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Assignment Summary</h6>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <tbody>
                  <tr>
                    <td><strong>Strategy:</strong></td>
                    <td>{formData.strategy}</td>
                  </tr>
                  <tr>
                    <td><strong>Vehicles Selected:</strong></td>
                    <td>{selectedVehicles.length}</td>
                  </tr>
                  <tr>
                    <td><strong>Trips Selected:</strong></td>
                    <td>{selectedTrips.length}</td>
                  </tr>
                  <tr>
                    <td><strong>Effective Date:</strong></td>
                    <td>{new Date(formData.effectiveDate).toLocaleDateString()}</td>
                  </tr>
                  <tr>
                    <td><strong>Override Existing:</strong></td>
                    <td>{formData.overrideExisting ? 'Yes' : 'No'}</td>
                  </tr>
                  <tr>
                    <td><strong>Notify Drivers:</strong></td>
                    <td>{formData.notifyDrivers ? 'Yes' : 'No'}</td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </div>
      )}
    </div>
  );

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return selectedVehicles.length > 0;
      case 2:
        return selectedTrips.length > 0;
      case 3:
        return formData.effectiveDate !== '';
      case 4:
        return preview && preview.canProceed;
      default:
        return false;
    }
  };

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Select Vehicles';
      case 2: return 'Select Trips';
      case 3: return 'Configure Assignment';
      case 4: return 'Preview Assignment';
      default: return `Step ${step}`;
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaCalendarAlt className="me-2" />
          Bulk Vehicle Assignment
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Progress Steps */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="d-flex align-items-center">
                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center ${
                    step === currentStep
                      ? 'bg-primary text-white'
                      : step < currentStep
                      ? 'bg-success text-white'
                      : 'bg-light text-muted'
                  }`}
                  style={{ width: '40px', height: '40px' }}
                >
                  {step < currentStep ? <FaCheck /> : step}
                </div>
                <div className="ms-2">
                  <div className="fw-bold">{getStepTitle(step)}</div>
                </div>
                {step < 4 && (
                  <div
                    className={`mx-3 ${
                      step < currentStep ? 'border-success' : 'border-light'
                    }`}
                    style={{ width: '30px', borderTop: '2px solid' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        {loading ? (
          <div className="text-center py-5">
            <LoadingSpinner />
            <div className="mt-3">Processing...</div>
          </div>
        ) : (
          <div>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <div>
            {currentStep > 1 && (
              <Button
                variant="outline-secondary"
                onClick={() => setCurrentStep(prev => prev - 1)}
                disabled={loading}
              >
                Previous
              </Button>
            )}
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" onClick={onHide} disabled={loading}>
              Cancel
            </Button>
            {currentStep < 4 ? (
              <Button
                variant="primary"
                onClick={() => {
                  if (currentStep === 3) {
                    handlePreview();
                  } else {
                    setCurrentStep(prev => prev + 1);
                  }
                }}
                disabled={!canProceedToNextStep() || loading}
              >
                {currentStep === 3 ? 'Preview' : 'Next'}
              </Button>
            ) : (
              <Button
                variant="success"
                onClick={handleAssignment}
                disabled={!canProceedToNextStep() || loading}
              >
                <FaCalendarAlt className="me-2" />
                Execute Assignment
              </Button>
            )}
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkAssignmentWizard;