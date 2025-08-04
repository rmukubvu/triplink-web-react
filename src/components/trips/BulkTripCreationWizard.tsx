import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaPlus, FaCheck, FaTrash, FaUpload, FaDownload } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  createBulkTrips,
  getTripTemplates,
  validateTripData,
  generateTripSuggestions
} from '../../services/bulkTripService';
import {
  BulkTripCreationFormData,
  BulkTripData,
  BulkTripTemplate,
  TripPriority
} from '../../types/bulkTripOperations';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkTripCreationWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkTripCreationWizard: React.FC<BulkTripCreationWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [templates, setTemplates] = useState<BulkTripTemplate[]>([]);
  
  const [formData, setFormData] = useState<BulkTripCreationFormData>({
    name: '',
    templateId: '',
    trips: [],
    validateOnly: false,
    notifyStakeholders: true,
    autoAssign: false,
    assignmentStrategy: undefined
  });

  const [validationResults, setValidationResults] = useState<any>(null);

  useEffect(() => {
    if (show) {
      fetchTemplates();
      resetForm();
    }
  }, [show]);

  const fetchTemplates = async () => {
    try {
      const response = await getTripTemplates();
      setTemplates(response.data);
    } catch (error: any) {
      toast.error('Failed to load trip templates');
    }
  };

  const resetForm = () => {
    setCurrentStep(1);
    setFormData({
      name: '',
      templateId: '',
      trips: [],
      validateOnly: false,
      notifyStakeholders: true,
      autoAssign: false,
      assignmentStrategy: undefined
    });
    setValidationResults(null);
  };

  const addTrip = () => {
    const newTrip: BulkTripData = {
      origin: '',
      destination: '',
      scheduledDate: '',
      description: '',
      requiredVehicles: 1,
      estimatedDistance: 0,
      estimatedDuration: 0,
      priority: TripPriority.MEDIUM,
      loadRequirements: [],
      specialInstructions: '',
      customerId: undefined,
      driverId: undefined,
      vehicleIds: []
    };

    setFormData(prev => ({
      ...prev,
      trips: [...prev.trips, newTrip]
    }));
  };

  const removeTrip = (index: number) => {
    setFormData(prev => ({
      ...prev,
      trips: prev.trips.filter((_, i) => i !== index)
    }));
  };

  const updateTrip = (index: number, field: keyof BulkTripData, value: any) => {
    setFormData(prev => ({
      ...prev,
      trips: prev.trips.map((trip, i) => 
        i === index ? { ...trip, [field]: value } : trip
      )
    }));
  };

  const handleValidation = async () => {
    try {
      setLoading(true);
      
      // Client-side validation
      const results = {
        totalTrips: formData.trips.length,
        validTrips: 0,
        invalidTrips: 0,
        errors: [] as any[],
        warnings: [] as any[],
        suggestions: [] as any[]
      };

      formData.trips.forEach((trip, index) => {
        const validation = validateTripData(trip);
        if (validation.isValid) {
          results.validTrips++;
        } else {
          results.invalidTrips++;
          validation.errors.forEach(error => {
            results.errors.push({
              tripIndex: index,
              error,
              severity: 'error'
            });
          });
        }

        // Generate suggestions
        const suggestions = generateTripSuggestions(trip);
        suggestions.forEach(suggestion => {
          results.suggestions.push({
            tripIndex: index,
            suggestion
          });
        });
      });

      setValidationResults(results);
      setCurrentStep(3);
    } catch (error: any) {
      toast.error('Validation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      setLoading(true);
      await createBulkTrips(formData);
      toast.success('Bulk trip creation started successfully');
      onSuccess();
      resetForm();
    } catch (error: any) {
      toast.error('Failed to start bulk trip creation');
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <div>
      <h5 className="mb-4">Basic Information</h5>
      
      <Form.Group className="mb-3">
        <Form.Label>Creation Name *</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter a name for this bulk creation..."
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          required
        />
        <Form.Text className="text-muted">
          This name will help you identify this bulk operation in the history
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Trip Template (Optional)</Form.Label>
        <Form.Select
          value={formData.templateId}
          onChange={(e) => setFormData(prev => ({ ...prev, templateId: e.target.value }))}
        >
          <option value="">Select a template...</option>
          {templates.map(template => (
            <option key={template.id} value={template.id}>
              {template.name}
            </option>
          ))}
        </Form.Select>
        <Form.Text className="text-muted">
          Templates provide default values and validation rules
        </Form.Text>
      </Form.Group>

      <div className="mb-3">
        <Form.Check
          type="checkbox"
          label="Notify stakeholders when trips are created"
          checked={formData.notifyStakeholders}
          onChange={(e) => setFormData(prev => ({ ...prev, notifyStakeholders: e.target.checked }))}
          className="mb-2"
        />
        <Form.Check
          type="checkbox"
          label="Auto-assign drivers and vehicles"
          checked={formData.autoAssign}
          onChange={(e) => setFormData(prev => ({ ...prev, autoAssign: e.target.checked }))}
        />
      </div>

      <Alert variant="info">
        <div className="d-flex justify-content-between align-items-center">
          <span>Need help? Download our trip creation template.</span>
          <Button variant="outline-primary" size="sm">
            <FaDownload className="me-1" />
            Download Template
          </Button>
        </div>
      </Alert>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="mb-0">Trip Details</h5>
        <Button variant="outline-primary" onClick={addTrip}>
          <FaPlus className="me-2" />
          Add Trip
        </Button>
      </div>

      {formData.trips.length === 0 ? (
        <Card>
          <Card.Body className="text-center py-5">
            <FaPlus size={48} className="text-muted mb-3" />
            <h6>No Trips Added</h6>
            <p className="text-muted mb-3">Start by adding your first trip</p>
            <Button variant="primary" onClick={addTrip}>
              <FaPlus className="me-2" />
              Add First Trip
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
          {formData.trips.map((trip, index) => (
            <Card key={index} className="mb-3">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Trip #{index + 1}</h6>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => removeTrip(index)}
                >
                  <FaTrash />
                </Button>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Origin *</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Starting location"
                        value={trip.origin}
                        onChange={(e) => updateTrip(index, 'origin', e.target.value)}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Destination *</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="End location"
                        value={trip.destination}
                        onChange={(e) => updateTrip(index, 'destination', e.target.value)}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Scheduled Date *</Form.Label>
                      <Form.Control
                        type="datetime-local"
                        value={trip.scheduledDate}
                        onChange={(e) => updateTrip(index, 'scheduledDate', e.target.value)}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Priority</Form.Label>
                      <Form.Select
                        value={trip.priority}
                        onChange={(e) => updateTrip(index, 'priority', e.target.value as TripPriority)}
                      >
                        <option value={TripPriority.LOW}>Low</option>
                        <option value={TripPriority.MEDIUM}>Medium</option>
                        <option value={TripPriority.HIGH}>High</option>
                        <option value={TripPriority.URGENT}>Urgent</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Required Vehicles</Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        value={trip.requiredVehicles}
                        onChange={(e) => updateTrip(index, 'requiredVehicles', parseInt(e.target.value))}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Est. Distance (km)</Form.Label>
                      <Form.Control
                        type="number"
                        min="0"
                        value={trip.estimatedDistance}
                        onChange={(e) => updateTrip(index, 'estimatedDistance', parseFloat(e.target.value))}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Est. Duration (hours)</Form.Label>
                      <Form.Control
                        type="number"
                        min="0"
                        step="0.5"
                        value={trip.estimatedDuration}
                        onChange={(e) => updateTrip(index, 'estimatedDuration', parseFloat(e.target.value))}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    placeholder="Trip description..."
                    value={trip.description}
                    onChange={(e) => updateTrip(index, 'description', e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-0">
                  <Form.Label>Special Instructions</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    placeholder="Any special handling or delivery instructions..."
                    value={trip.specialInstructions}
                    onChange={(e) => updateTrip(index, 'specialInstructions', e.target.value)}
                  />
                </Form.Group>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}

      {formData.trips.length > 0 && (
        <Alert variant="info" className="mt-3">
          <strong>{formData.trips.length}</strong> trips configured for creation.
        </Alert>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h5 className="mb-4">Validation Results</h5>
      
      {validationResults && (
        <div>
          {/* Summary */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-primary fw-bold fs-4">{validationResults.totalTrips}</div>
                  <div className="small text-muted">Total Trips</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-success fw-bold fs-4">{validationResults.validTrips}</div>
                  <div className="small text-muted">Valid Trips</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-danger fw-bold fs-4">{validationResults.invalidTrips}</div>
                  <div className="small text-muted">Invalid Trips</div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <div className="text-info fw-bold fs-4">{validationResults.suggestions.length}</div>
                  <div className="small text-muted">Suggestions</div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Errors */}
          {validationResults.errors.length > 0 && (
            <Alert variant="danger" className="mb-3">
              <h6>Validation Errors:</h6>
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {validationResults.errors.map((error: any, index: number) => (
                  <div key={index} className="small">
                    Trip #{error.tripIndex + 1}: {error.error}
                  </div>
                ))}
              </div>
            </Alert>
          )}

          {/* Suggestions */}
          {validationResults.suggestions.length > 0 && (
            <Alert variant="info" className="mb-3">
              <h6>Suggestions:</h6>
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {validationResults.suggestions.slice(0, 10).map((suggestion: any, index: number) => (
                  <div key={index} className="small">
                    Trip #{suggestion.tripIndex + 1}: {suggestion.suggestion}
                  </div>
                ))}
                {validationResults.suggestions.length > 10 && (
                  <div className="small text-muted">
                    ... and {validationResults.suggestions.length - 10} more suggestions
                  </div>
                )}
              </div>
            </Alert>
          )}

          {/* Trip Summary */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Creation Summary</h6>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <tbody>
                  <tr>
                    <td><strong>Creation Name:</strong></td>
                    <td>{formData.name}</td>
                  </tr>
                  <tr>
                    <td><strong>Total Trips:</strong></td>
                    <td>{formData.trips.length}</td>
                  </tr>
                  <tr>
                    <td><strong>Notify Stakeholders:</strong></td>
                    <td>{formData.notifyStakeholders ? 'Yes' : 'No'}</td>
                  </tr>
                  <tr>
                    <td><strong>Auto-assign Resources:</strong></td>
                    <td>{formData.autoAssign ? 'Yes' : 'No'}</td>
                  </tr>
                  <tr>
                    <td><strong>Estimated Revenue:</strong></td>
                    <td>${(formData.trips.length * 500).toLocaleString()}</td>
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
        return formData.name.trim() !== '';
      case 2:
        return formData.trips.length > 0 && formData.trips.every(trip => 
          trip.origin && trip.destination && trip.scheduledDate
        );
      case 3:
        return validationResults && validationResults.invalidTrips === 0;
      default:
        return false;
    }
  };

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Basic Information';
      case 2: return 'Trip Details';
      case 3: return 'Validation';
      default: return `Step ${step}`;
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaPlus className="me-2" />
          Bulk Trip Creation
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
                    handleValidation();
                  } else {
                    setCurrentStep(prev => prev + 1);
                  }
                }}
                disabled={!canProceedToNextStep() || loading}
              >
                {currentStep === 2 ? 'Validate' : 'Next'}
              </Button>
            ) : (
              <Button
                variant="success"
                onClick={handleCreate}
                disabled={!canProceedToNextStep() || loading}
              >
                <FaPlus className="me-2" />
                Create Trips
              </Button>
            )}
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkTripCreationWizard;