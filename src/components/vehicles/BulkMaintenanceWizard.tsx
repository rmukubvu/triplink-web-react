import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaCog, FaCheck, FaSearch, FaPlus, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  bulkScheduleMaintenance,
  previewBulkMaintenance
} from '../../services/bulkVehicleService';
import { getVehicles } from '../../services/vehicleService';
import {
  BulkMaintenanceFormData,
  BulkOperationPreview,
  MaintenanceType,
  MaintenancePriority,
  MaintenancePart
} from '../../types/bulkOperations';
import { Vehicle } from '../../types/vehicle';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkMaintenanceWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkMaintenanceWizard: React.FC<BulkMaintenanceWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [preview, setPreview] = useState<BulkOperationPreview | null>(null);
  
  const [formData, setFormData] = useState<BulkMaintenanceFormData>({
    vehicleIds: [],
    maintenanceType: MaintenanceType.ROUTINE,
    priority: MaintenancePriority.MEDIUM,
    scheduledDate: '',
    description: '',
    estimatedDuration: 2,
    assignedTechnician: '',
    location: '',
    parts: [],
    notifyManagers: true
  });

  useEffect(() => {
    if (show) {
      fetchVehicles();
    }
  }, [show]);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const response = await getVehicles(1, 100);
      setVehicles(response.data.items);
    } catch (error: any) {
      toast.error('Failed to load vehicles');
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

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      const filteredVehicleIds = filteredVehicles.map(v => v.id);
      setSelectedVehicles(filteredVehicleIds);
    } else {
      setSelectedVehicles([]);
    }
  };

  const handleAddPart = () => {
    const newPart: MaintenancePart = {
      partNumber: '',
      partName: '',
      quantity: 1,
      estimatedCost: 0,
      supplier: ''
    };
    setFormData(prev => ({
      ...prev,
      parts: [...prev.parts, newPart]
    }));
  };

  const handleRemovePart = (index: number) => {
    setFormData(prev => ({
      ...prev,
      parts: prev.parts.filter((_, i) => i !== index)
    }));
  };

  const handlePartChange = (index: number, field: keyof MaintenancePart, value: any) => {
    setFormData(prev => ({
      ...prev,
      parts: prev.parts.map((part, i) => 
        i === index ? { ...part, [field]: value } : part
      )
    }));
  };

  const handlePreview = async () => {
    try {
      setLoading(true);
      const maintenanceData = {
        ...formData,
        vehicleIds: selectedVehicles
      };
      const response = await previewBulkMaintenance(maintenanceData);
      setPreview(response.data);
      setCurrentStep(3);
    } catch (error: any) {
      toast.error('Failed to generate preview');
    } finally {
      setLoading(false);
    }
  };

  const handleSchedule = async () => {
    try {
      setLoading(true);
      const maintenanceData = {
        ...formData,
        vehicleIds: selectedVehicles
      };
      await bulkScheduleMaintenance(maintenanceData);
      toast.success('Bulk maintenance scheduled successfully');
      onSuccess();
      handleReset();
    } catch (error: any) {
      toast.error('Failed to schedule maintenance');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedVehicles([]);
    setSearchTerm('');
    setPreview(null);
    setFormData({
      vehicleIds: [],
      maintenanceType: MaintenanceType.ROUTINE,
      priority: MaintenancePriority.MEDIUM,
      scheduledDate: '',
      description: '',
      estimatedDuration: 2,
      assignedTechnician: '',
      location: '',
      parts: [],
      notifyManagers: true
    });
  };

  const filteredVehicles = vehicles.filter(vehicle =>
    vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.vin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderStep1 = () => (
    <div>
      <h5 className="mb-4">Select Vehicles for Maintenance</h5>
      
      {/* Search */}
      <Form.Group className="mb-3">
        <div className="position-relative">
          <Form.Control
            type="text"
            placeholder="Search vehicles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ps-5"
          />
          <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
        </div>
      </Form.Group>

      {/* Select All */}
      <div className="mb-3">
        <Form.Check
          type="checkbox"
          label={`Select all visible vehicles (${filteredVehicles.length})`}
          checked={filteredVehicles.length > 0 && filteredVehicles.every(v => selectedVehicles.includes(v.id))}
          onChange={(e) => handleSelectAll(e.target.checked)}
        />
      </div>

      {/* Vehicle List */}
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <Table responsive hover>
          <thead>
            <tr>
              <th width="50">Select</th>
              <th>Vehicle</th>
              <th>License Plate</th>
              <th>Mileage</th>
              <th>Last Maintenance</th>
              <th>Status</th>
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
                    <div className="small text-muted">{vehicle.year} • {vehicle.vin}</div>
                  </div>
                </td>
                <td>{vehicle.licensePlate}</td>
                <td>{vehicle.mileage?.toLocaleString() || 'N/A'} km</td>
                <td>
                  {vehicle.lastMaintenance ? (
                    <div className="small">
                      <div>{new Date(vehicle.lastMaintenance).toLocaleDateString()}</div>
                      <div className="text-muted">
                        {Math.floor((Date.now() - new Date(vehicle.lastMaintenance).getTime()) / (1000 * 60 * 60 * 24))} days ago
                      </div>
                    </div>
                  ) : (
                    <span className="text-muted">Never</span>
                  )}
                </td>
                <td>
                  <Badge bg={vehicle.status === 'active' ? 'success' : 'secondary'}>
                    {vehicle.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {selectedVehicles.length > 0 && (
        <Alert variant="info" className="mt-3">
          <FaCog className="me-2" />
          <strong>{selectedVehicles.length}</strong> vehicles selected for maintenance scheduling.
        </Alert>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h5 className="mb-4">Maintenance Details</h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Maintenance Type *</Form.Label>
            <Form.Select
              value={formData.maintenanceType}
              onChange={(e) => setFormData(prev => ({ ...prev, maintenanceType: e.target.value as MaintenanceType }))}
              required
            >
              <option value={MaintenanceType.ROUTINE}>Routine Maintenance</option>
              <option value={MaintenanceType.PREVENTIVE}>Preventive Maintenance</option>
              <option value={MaintenanceType.CORRECTIVE}>Corrective Maintenance</option>
              <option value={MaintenanceType.EMERGENCY}>Emergency Repair</option>
              <option value={MaintenanceType.INSPECTION}>Inspection</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Priority *</Form.Label>
            <Form.Select
              value={formData.priority}
              onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as MaintenancePriority }))}
              required
            >
              <option value={MaintenancePriority.LOW}>Low</option>
              <option value={MaintenancePriority.MEDIUM}>Medium</option>
              <option value={MaintenancePriority.HIGH}>High</option>
              <option value={MaintenancePriority.CRITICAL}>Critical</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Scheduled Date *</Form.Label>
            <Form.Control
              type="datetime-local"
              value={formData.scheduledDate}
              onChange={(e) => setFormData(prev => ({ ...prev, scheduledDate: e.target.value }))}
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Estimated Duration (hours)</Form.Label>
            <Form.Control
              type="number"
              min="0.5"
              step="0.5"
              value={formData.estimatedDuration}
              onChange={(e) => setFormData(prev => ({ ...prev, estimatedDuration: parseFloat(e.target.value) }))}
            />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Description *</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Describe the maintenance work to be performed..."
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          required
        />
      </Form.Group>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Assigned Technician</Form.Label>
            <Form.Control
              type="text"
              placeholder="Technician name or ID"
              value={formData.assignedTechnician}
              onChange={(e) => setFormData(prev => ({ ...prev, assignedTechnician: e.target.value }))}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Control
              type="text"
              placeholder="Maintenance facility or location"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            />
          </Form.Group>
        </Col>
      </Row>

      {/* Parts Section */}
      <Card className="mb-3">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Required Parts</h6>
          <Button variant="outline-primary" size="sm" onClick={handleAddPart}>
            <FaPlus className="me-1" />
            Add Part
          </Button>
        </Card.Header>
        <Card.Body>
          {formData.parts.length === 0 ? (
            <div className="text-center text-muted py-3">
              No parts added yet. Click "Add Part" to include required parts.
            </div>
          ) : (
            <div>
              {formData.parts.map((part, index) => (
                <Card key={index} className="mb-2">
                  <Card.Body className="py-2">
                    <Row className="align-items-center">
                      <Col md={2}>
                        <Form.Control
                          size="sm"
                          placeholder="Part Number"
                          value={part.partNumber}
                          onChange={(e) => handlePartChange(index, 'partNumber', e.target.value)}
                        />
                      </Col>
                      <Col md={3}>
                        <Form.Control
                          size="sm"
                          placeholder="Part Name"
                          value={part.partName}
                          onChange={(e) => handlePartChange(index, 'partName', e.target.value)}
                        />
                      </Col>
                      <Col md={2}>
                        <Form.Control
                          size="sm"
                          type="number"
                          min="1"
                          placeholder="Qty"
                          value={part.quantity}
                          onChange={(e) => handlePartChange(index, 'quantity', parseInt(e.target.value))}
                        />
                      </Col>
                      <Col md={2}>
                        <Form.Control
                          size="sm"
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Cost"
                          value={part.estimatedCost}
                          onChange={(e) => handlePartChange(index, 'estimatedCost', parseFloat(e.target.value))}
                        />
                      </Col>
                      <Col md={2}>
                        <Form.Control
                          size="sm"
                          placeholder="Supplier"
                          value={part.supplier}
                          onChange={(e) => handlePartChange(index, 'supplier', e.target.value)}
                        />
                      </Col>
                      <Col md={1}>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleRemovePart(index)}
                        >
                          <FaTrash />
                        </Button>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              ))}
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Options */}
      <div className="mb-3">
        <Form.Check
          type="checkbox"
          label="Notify maintenance managers"
          checked={formData.notifyManagers}
          onChange={(e) => setFormData(prev => ({ ...prev, notifyManagers: e.target.checked }))}
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h5 className="mb-4">Maintenance Schedule Preview</h5>
      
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
                  <div className="text-info fw-bold fs-4">{formData.estimatedDuration}h</div>
                  <div className="small text-muted">Per Vehicle</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-success fw-bold fs-4">
                    ${formData.parts.reduce((sum, part) => sum + (part.estimatedCost * part.quantity), 0).toFixed(2)}
                  </div>
                  <div className="small text-muted">Est. Parts Cost</div>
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
          </Row>

          {/* Warnings */}
          {preview.warnings.length > 0 && (
            <Alert variant="warning" className="mb-3">
              <h6>Scheduling Warnings:</h6>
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
              <h6>Scheduling Conflicts:</h6>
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

          {/* Maintenance Summary */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Maintenance Summary</h6>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <tbody>
                  <tr>
                    <td><strong>Type:</strong></td>
                    <td>{formData.maintenanceType}</td>
                  </tr>
                  <tr>
                    <td><strong>Priority:</strong></td>
                    <td>
                      <Badge bg={
                        formData.priority === MaintenancePriority.CRITICAL ? 'danger' :
                        formData.priority === MaintenancePriority.HIGH ? 'warning' :
                        formData.priority === MaintenancePriority.MEDIUM ? 'info' : 'secondary'
                      }>
                        {formData.priority}
                      </Badge>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Scheduled Date:</strong></td>
                    <td>{new Date(formData.scheduledDate).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td><strong>Duration:</strong></td>
                    <td>{formData.estimatedDuration} hours per vehicle</td>
                  </tr>
                  <tr>
                    <td><strong>Description:</strong></td>
                    <td>{formData.description}</td>
                  </tr>
                  {formData.assignedTechnician && (
                    <tr>
                      <td><strong>Technician:</strong></td>
                      <td>{formData.assignedTechnician}</td>
                    </tr>
                  )}
                  {formData.location && (
                    <tr>
                      <td><strong>Location:</strong></td>
                      <td>{formData.location}</td>
                    </tr>
                  )}
                  <tr>
                    <td><strong>Parts Required:</strong></td>
                    <td>{formData.parts.length} items</td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>

          {/* Parts List */}
          {formData.parts.length > 0 && (
            <Card className="mt-3">
              <Card.Header>
                <h6 className="mb-0">Required Parts</h6>
              </Card.Header>
              <Card.Body>
                <Table responsive size="sm">
                  <thead>
                    <tr>
                      <th>Part Number</th>
                      <th>Name</th>
                      <th>Quantity</th>
                      <th>Unit Cost</th>
                      <th>Total Cost</th>
                      <th>Supplier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.parts.map((part, index) => (
                      <tr key={index}>
                        <td>{part.partNumber}</td>
                        <td>{part.partName}</td>
                        <td>{part.quantity}</td>
                        <td>${part.estimatedCost.toFixed(2)}</td>
                        <td>${(part.quantity * part.estimatedCost).toFixed(2)}</td>
                        <td>{part.supplier || 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
        </div>
      )}
    </div>
  );

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return selectedVehicles.length > 0;
      case 2:
        return formData.scheduledDate !== '' && formData.description.trim() !== '';
      case 3:
        return preview && preview.canProceed;
      default:
        return false;
    }
  };

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Select Vehicles';
      case 2: return 'Maintenance Details';
      case 3: return 'Preview Schedule';
      default: return `Step ${step}`;
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaCog className="me-2" />
          Bulk Maintenance Scheduling
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Progress Steps */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center">
            {[1, 2, 3].map((step) => (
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
                {step < 3 && (
                  <div
                    className={`mx-3 ${
                      step < currentStep ? 'border-success' : 'border-light'
                    }`}
                    style={{ width: '50px', borderTop: '2px solid' }}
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
            {currentStep < 3 ? (
              <Button
                variant="primary"
                onClick={() => {
                  if (currentStep === 2) {
                    handlePreview();
                  } else {
                    setCurrentStep(prev => prev + 1);
                  }
                }}
                disabled={!canProceedToNextStep() || loading}
              >
                {currentStep === 2 ? 'Preview' : 'Next'}
              </Button>
            ) : (
              <Button
                variant="success"
                onClick={handleSchedule}
                disabled={!canProceedToNextStep() || loading}
              >
                <FaCog className="me-2" />
                Schedule Maintenance
              </Button>
            )}
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkMaintenanceWizard;