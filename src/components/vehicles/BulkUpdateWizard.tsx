import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaEdit, FaCheck, FaExclamationTriangle, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  bulkUpdateVehicles,
  previewBulkUpdate,
  bulkUpdateStatus
} from '../../services/bulkVehicleService';
import { getVehicles } from '../../services/vehicleService';
import {
  BulkUpdateFormData,
  BulkOperationPreview
} from '../../types/bulkOperations';
import { Vehicle } from '../../types/vehicle';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkUpdateWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkUpdateWizard: React.FC<BulkUpdateWizardProps> = ({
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
  
  const [formData, setFormData] = useState<BulkUpdateFormData>({
    vehicleIds: [],
    updateType: 'properties',
    updates: {},
    reason: '',
    scheduledAt: '',
    notifyUsers: true,
    confirmOverride: false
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

  const handlePreview = async () => {
    try {
      setLoading(true);
      const updateData = {
        ...formData,
        vehicleIds: selectedVehicles
      };
      const response = await previewBulkUpdate(updateData);
      setPreview(response.data);
      setCurrentStep(3);
    } catch (error: any) {
      toast.error('Failed to generate preview');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const updateData = {
        ...formData,
        vehicleIds: selectedVehicles
      };
      await bulkUpdateVehicles(updateData);
      toast.success('Bulk update started successfully');
      onSuccess();
      handleReset();
    } catch (error: any) {
      toast.error('Bulk update failed to start');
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
      updateType: 'properties',
      updates: {},
      reason: '',
      scheduledAt: '',
      notifyUsers: true,
      confirmOverride: false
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
      <h5 className="mb-4">Select Vehicles</h5>
      
      {/* Search */}
      <Form.Group className="mb-3">
        <div className="position-relative">
          <Form.Control
            type="text"
            placeholder="Search vehicles by make, model, license plate, or VIN..."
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
              <th>Status</th>
              <th>Location</th>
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
                <td>
                  <Badge bg={vehicle.status === 'active' ? 'success' : 'secondary'}>
                    {vehicle.status}
                  </Badge>
                </td>
                <td>{vehicle.currentLocation || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {selectedVehicles.length > 0 && (
        <Alert variant="info" className="mt-3">
          <strong>{selectedVehicles.length}</strong> vehicles selected for bulk update.
        </Alert>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h5 className="mb-4">Update Configuration</h5>
      
      {/* Update Type */}
      <Form.Group className="mb-3">
        <Form.Label>Update Type</Form.Label>
        <Form.Select
          value={formData.updateType}
          onChange={(e) => setFormData(prev => ({ ...prev, updateType: e.target.value as any }))}
        >
          <option value="properties">Vehicle Properties</option>
          <option value="status">Status Change</option>
          <option value="assignment">Assignment</option>
          <option value="maintenance">Maintenance Schedule</option>
        </Form.Select>
      </Form.Group>

      {/* Update Fields based on type */}
      {formData.updateType === 'properties' && (
        <div>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={formData.updates.status || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    updates: { ...prev.updates, status: e.target.value }
                  }))}
                >
                  <option value="">No change</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="retired">Retired</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Current Location</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter new location"
                  value={formData.updates.currentLocation || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    updates: { ...prev.updates, currentLocation: e.target.value }
                  }))}
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Fuel Type</Form.Label>
                <Form.Select
                  value={formData.updates.fuelType || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    updates: { ...prev.updates, fuelType: e.target.value }
                  }))}
                >
                  <option value="">No change</option>
                  <option value="gasoline">Gasoline</option>
                  <option value="diesel">Diesel</option>
                  <option value="electric">Electric</option>
                  <option value="hybrid">Hybrid</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Assigned Driver</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Driver ID or name"
                  value={formData.updates.assignedDriver || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    updates: { ...prev.updates, assignedDriver: e.target.value }
                  }))}
                />
              </Form.Group>
            </Col>
          </Row>
        </div>
      )}

      {formData.updateType === 'status' && (
        <Form.Group className="mb-3">
          <Form.Label>New Status</Form.Label>
          <Form.Select
            value={formData.updates.status || ''}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              updates: { ...prev.updates, status: e.target.value }
            }))}
            required
          >
            <option value="">Select status...</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="maintenance">Maintenance</option>
            <option value="retired">Retired</option>
          </Form.Select>
        </Form.Group>
      )}

      {/* Reason */}
      <Form.Group className="mb-3">
        <Form.Label>Reason for Update *</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Explain why this bulk update is being performed..."
          value={formData.reason}
          onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
          required
        />
      </Form.Group>

      {/* Schedule */}
      <Form.Group className="mb-3">
        <Form.Label>Schedule Update (Optional)</Form.Label>
        <Form.Control
          type="datetime-local"
          value={formData.scheduledAt}
          onChange={(e) => setFormData(prev => ({ ...prev, scheduledAt: e.target.value }))}
        />
        <Form.Text className="text-muted">
          Leave empty to execute immediately
        </Form.Text>
      </Form.Group>

      {/* Options */}
      <div className="mb-3">
        <Form.Check
          type="checkbox"
          label="Notify affected users"
          checked={formData.notifyUsers}
          onChange={(e) => setFormData(prev => ({ ...prev, notifyUsers: e.target.checked }))}
          className="mb-2"
        />
        <Form.Check
          type="checkbox"
          label="Override existing assignments"
          checked={formData.confirmOverride}
          onChange={(e) => setFormData(prev => ({ ...prev, confirmOverride: e.target.checked }))}
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h5 className="mb-4">Preview Changes</h5>
      
      {preview && (
        <div>
          {/* Summary */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-primary fw-bold fs-4">{preview.affectedItems}</div>
                  <div className="small text-muted">Vehicles Affected</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-info fw-bold fs-4">{Math.round(preview.estimatedDuration / 60)}m</div>
                  <div className="small text-muted">Est. Duration</div>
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
              <h6>Warnings:</h6>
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
              <h6>Conflicts Found:</h6>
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

          {/* Recommendations */}
          {preview.recommendations.length > 0 && (
            <Alert variant="info" className="mb-3">
              <h6>Recommendations:</h6>
              <ul className="mb-0">
                {preview.recommendations.map((recommendation, index) => (
                  <li key={index}>{recommendation}</li>
                ))}
              </ul>
            </Alert>
          )}

          {/* Update Summary */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Update Summary</h6>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <tbody>
                  <tr>
                    <td><strong>Update Type:</strong></td>
                    <td>{formData.updateType}</td>
                  </tr>
                  <tr>
                    <td><strong>Vehicles Selected:</strong></td>
                    <td>{selectedVehicles.length}</td>
                  </tr>
                  <tr>
                    <td><strong>Reason:</strong></td>
                    <td>{formData.reason}</td>
                  </tr>
                  {formData.scheduledAt && (
                    <tr>
                      <td><strong>Scheduled For:</strong></td>
                      <td>{new Date(formData.scheduledAt).toLocaleString()}</td>
                    </tr>
                  )}
                  <tr>
                    <td><strong>Changes:</strong></td>
                    <td>
                      {Object.entries(formData.updates).map(([key, value]) => (
                        <div key={key}>
                          <strong>{key}:</strong> {value}
                        </div>
                      ))}
                    </td>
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
        return formData.reason.trim() !== '' && Object.keys(formData.updates).length > 0;
      case 3:
        return preview && preview.canProceed;
      default:
        return false;
    }
  };

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Select Vehicles';
      case 2: return 'Configure Updates';
      case 3: return 'Preview Changes';
      default: return `Step ${step}`;
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaEdit className="me-2" />
          Bulk Vehicle Update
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
                onClick={handleUpdate}
                disabled={!canProceedToNextStep() || loading}
              >
                <FaEdit className="me-2" />
                Execute Update
              </Button>
            )}
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkUpdateWizard;