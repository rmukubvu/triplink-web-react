import React, { useState } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Badge, Tab, Tabs } from 'react-bootstrap';
import { FaPlus, FaTrash, FaClock, FaCalendarAlt, FaMapMarkerAlt, FaBoxes, FaTruck, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  CreateTemplateData,
  TemplateCategory,
  LoadType,
  VehicleType,
  LicenseType,
  ExperienceLevel,
  RecurringFrequency
} from '../../types/template';
import { createTemplate, validateTemplate } from '../../services/templateService';

interface TemplateCreationWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const TemplateCreationWizard: React.FC<TemplateCreationWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  
  const [templateData, setTemplateData] = useState<CreateTemplateData>({
    name: '',
    description: '',
    category: TemplateCategory.DELIVERY,
    tags: [],
    isPublic: false,
    templateData: {
      locations: {
        origin: { address: '', lat: 0, lng: 0 },
        destination: { address: '', lat: 0, lng: 0 },
        waypoints: []
      },
      loads: [],
      vehicleRequirements: {
        vehicleType: [VehicleType.TRUCK],
        minCapacity: 1000,
        specialEquipment: [],
        certifications: []
      },
      driverRequirements: {
        licenseType: [LicenseType.STANDARD],
        experience: ExperienceLevel.INTERMEDIATE,
        certifications: [],
        specialSkills: []
      },
      optimization: {
        optimizeFor: 'time',
        avoidTolls: false,
        avoidHighways: false,
        considerTraffic: true
      },
      timeConstraints: {
        deliveryWindows: [],
        restBreaks: []
      }
    }
  });

  const [newTag, setNewTag] = useState<string>('');
  const [isRecurring, setIsRecurring] = useState<boolean>(false);

  const handleInputChange = (field: string, value: any, nested?: string) => {
    if (nested) {
      setTemplateData(prev => ({
        ...prev,
        templateData: {
          ...prev.templateData,
          [nested]: {
            ...prev.templateData[nested as keyof typeof prev.templateData],
            [field]: value
          }
        }
      }));
    } else {
      setTemplateData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleLocationChange = (type: 'origin' | 'destination', field: string, value: any) => {
    setTemplateData(prev => ({
      ...prev,
      templateData: {
        ...prev.templateData,
        locations: {
          ...prev.templateData.locations,
          [type]: {
            ...prev.templateData.locations[type],
            [field]: value
          }
        }
      }
    }));
  };

  const addWaypoint = () => {
    setTemplateData(prev => ({
      ...prev,
      templateData: {
        ...prev.templateData,
        locations: {
          ...prev.templateData.locations,
          waypoints: [
            ...prev.templateData.locations.waypoints,
            { address: '', lat: 0, lng: 0 }
          ]
        }
      }
    }));
  };

  const removeWaypoint = (index: number) => {
    setTemplateData(prev => ({
      ...prev,
      templateData: {
        ...prev.templateData,
        locations: {
          ...prev.templateData.locations,
          waypoints: prev.templateData.locations.waypoints.filter((_, i) => i !== index)
        }
      }
    }));
  };

  const addLoad = () => {
    const newLoad = {
      id: Date.now().toString(),
      name: '',
      type: LoadType.GENERAL,
      weight: 0,
      dimensions: { length: 0, width: 0, height: 0 },
      specialHandling: [],
      hazardous: false
    };
    
    setTemplateData(prev => ({
      ...prev,
      templateData: {
        ...prev.templateData,
        loads: [...prev.templateData.loads, newLoad]
      }
    }));
  };

  const removeLoad = (index: number) => {
    setTemplateData(prev => ({
      ...prev,
      templateData: {
        ...prev.templateData,
        loads: prev.templateData.loads.filter((_, i) => i !== index)
      }
    }));
  };

  const updateLoad = (index: number, field: string, value: any) => {
    setTemplateData(prev => ({
      ...prev,
      templateData: {
        ...prev.templateData,
        loads: prev.templateData.loads.map((load, i) => 
          i === index ? { ...load, [field]: value } : load
        )
      }
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !templateData.tags.includes(newTag.trim())) {
      setTemplateData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setTemplateData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      
      const validation = validateTemplate(templateData);
      if (!validation.isValid) {
        toast.error(validation.errors[0]);
        return;
      }

      await createTemplate(templateData);
      toast.success('Template created successfully');
      onSuccess();
      onHide();
      
      // Reset form
      setCurrentStep(1);
      setTemplateData({
        name: '',
        description: '',
        category: TemplateCategory.DELIVERY,
        tags: [],
        isPublic: false,
        templateData: {
          locations: {
            origin: { address: '', lat: 0, lng: 0 },
            destination: { address: '', lat: 0, lng: 0 },
            waypoints: []
          },
          loads: [],
          vehicleRequirements: {
            vehicleType: [VehicleType.TRUCK],
            minCapacity: 1000,
            specialEquipment: [],
            certifications: []
          },
          driverRequirements: {
            licenseType: [LicenseType.STANDARD],
            experience: ExperienceLevel.INTERMEDIATE,
            certifications: [],
            specialSkills: []
          },
          optimization: {
            optimizeFor: 'time',
            avoidTolls: false,
            avoidHighways: false,
            considerTraffic: true
          },
          timeConstraints: {
            deliveryWindows: [],
            restBreaks: []
          }
        }
      });
    } catch (error: any) {
      toast.error('Failed to create template');
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <div>
      <h5 className="mb-4">Basic Information</h5>
      
      <Form.Group className="mb-3">
        <Form.Label>Template Name *</Form.Label>
        <Form.Control
          type="text"
          value={templateData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          placeholder="Enter template name"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={templateData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Describe this template"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Category *</Form.Label>
        <Form.Select
          value={templateData.category}
          onChange={(e) => handleInputChange('category', e.target.value as TemplateCategory)}
        >
          {Object.values(TemplateCategory).map(category => (
            <option key={category} value={category}>
              {category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Tags</Form.Label>
        <div className="d-flex mb-2">
          <Form.Control
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="Add a tag"
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
          />
          <Button variant="outline-primary" className="ms-2" onClick={addTag}>
            <FaPlus />
          </Button>
        </div>
        <div>
          {templateData.tags.map((tag, index) => (
            <Badge key={index} bg="secondary" className="me-1 mb-1">
              {tag}
              <button
                type="button"
                className="btn-close btn-close-white ms-1"
                style={{ fontSize: '0.6em' }}
                onClick={() => removeTag(tag)}
              />
            </Badge>
          ))}
        </div>
      </Form.Group>

      <Form.Check
        type="checkbox"
        label="Make this template public (visible to all users)"
        checked={templateData.isPublic}
        onChange={(e) => handleInputChange('isPublic', e.target.checked)}
      />
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h5 className="mb-4">
        <FaMapMarkerAlt className="me-2" />
        Locations
      </h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Origin Address *</Form.Label>
            <Form.Control
              type="text"
              value={templateData.templateData.locations.origin.address}
              onChange={(e) => handleLocationChange('origin', 'address', e.target.value)}
              placeholder="Enter pickup location"
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Destination Address *</Form.Label>
            <Form.Control
              type="text"
              value={templateData.templateData.locations.destination.address}
              onChange={(e) => handleLocationChange('destination', 'address', e.target.value)}
              placeholder="Enter delivery location"
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <Form.Label className="mb-0">Waypoints</Form.Label>
          <Button variant="outline-primary" size="sm" onClick={addWaypoint}>
            <FaPlus className="me-1" /> Add Waypoint
          </Button>
        </div>
        
        {templateData.templateData.locations.waypoints.map((waypoint, index) => (
          <div key={index} className="d-flex mb-2">
            <Form.Control
              type="text"
              value={waypoint.address}
              onChange={(e) => {
                const newWaypoints = [...templateData.templateData.locations.waypoints];
                newWaypoints[index] = { ...waypoint, address: e.target.value };
                setTemplateData(prev => ({
                  ...prev,
                  templateData: {
                    ...prev.templateData,
                    locations: {
                      ...prev.templateData.locations,
                      waypoints: newWaypoints
                    }
                  }
                }));
              }}
              placeholder={`Waypoint ${index + 1}`}
            />
            <Button
              variant="outline-danger"
              size="sm"
              className="ms-2"
              onClick={() => removeWaypoint(index)}
            >
              <FaTrash />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h5 className="mb-4">
        <FaBoxes className="me-2" />
        Loads
      </h5>
      
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span>Configure the loads for this template</span>
        <Button variant="outline-primary" onClick={addLoad}>
          <FaPlus className="me-1" /> Add Load
        </Button>
      </div>

      {templateData.templateData.loads.map((load, index) => (
        <Card key={index} className="mb-3">
          <Card.Header className="d-flex justify-content-between align-items-center">
            <span>Load {index + 1}</span>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => removeLoad(index)}
            >
              <FaTrash />
            </Button>
          </Card.Header>
          <Card.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Load Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={load.name}
                    onChange={(e) => updateLoad(index, 'name', e.target.value)}
                    placeholder="Enter load name"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Load Type</Form.Label>
                  <Form.Select
                    value={load.type}
                    onChange={(e) => updateLoad(index, 'type', e.target.value as LoadType)}
                  >
                    {Object.values(LoadType).map(type => (
                      <option key={type} value={type}>
                        {type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Weight (kg)</Form.Label>
                  <Form.Control
                    type="number"
                    value={load.weight}
                    onChange={(e) => updateLoad(index, 'weight', parseFloat(e.target.value) || 0)}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Length (m)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.1"
                    value={load.dimensions.length}
                    onChange={(e) => updateLoad(index, 'dimensions', {
                      ...load.dimensions,
                      length: parseFloat(e.target.value) || 0
                    })}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Width (m)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.1"
                    value={load.dimensions.width}
                    onChange={(e) => updateLoad(index, 'dimensions', {
                      ...load.dimensions,
                      width: parseFloat(e.target.value) || 0
                    })}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Height (m)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.1"
                    value={load.dimensions.height}
                    onChange={(e) => updateLoad(index, 'dimensions', {
                      ...load.dimensions,
                      height: parseFloat(e.target.value) || 0
                    })}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Check
              type="checkbox"
              label="Hazardous material"
              checked={load.hazardous}
              onChange={(e) => updateLoad(index, 'hazardous', e.target.checked)}
            />
          </Card.Body>
        </Card>
      ))}

      {templateData.templateData.loads.length === 0 && (
        <Alert variant="info">
          No loads added yet. Click "Add Load" to configure the cargo for this template.
        </Alert>
      )}
    </div>
  );

  const renderStep4 = () => (
    <div>
      <h5 className="mb-4">
        <FaTruck className="me-2" />
        Vehicle & Driver Requirements
      </h5>
      
      <Row>
        <Col md={6}>
          <Card className="mb-3">
            <Card.Header>
              <h6 className="mb-0">Vehicle Requirements</h6>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Type</Form.Label>
                <Form.Select
                  value={templateData.templateData.vehicleRequirements.vehicleType[0]}
                  onChange={(e) => handleInputChange('vehicleType', [e.target.value as VehicleType], 'vehicleRequirements')}
                >
                  {Object.values(VehicleType).map(type => (
                    <option key={type} value={type}>
                      {type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Minimum Capacity (kg)</Form.Label>
                <Form.Control
                  type="number"
                  value={templateData.templateData.vehicleRequirements.minCapacity}
                  onChange={(e) => handleInputChange('minCapacity', parseFloat(e.target.value) || 0, 'vehicleRequirements')}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Maximum Capacity (kg)</Form.Label>
                <Form.Control
                  type="number"
                  value={templateData.templateData.vehicleRequirements.maxCapacity || ''}
                  onChange={(e) => handleInputChange('maxCapacity', parseFloat(e.target.value) || undefined, 'vehicleRequirements')}
                />
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="mb-3">
            <Card.Header>
              <h6 className="mb-0">Driver Requirements</h6>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>License Type</Form.Label>
                <Form.Select
                  value={templateData.templateData.driverRequirements.licenseType[0]}
                  onChange={(e) => handleInputChange('licenseType', [e.target.value as LicenseType], 'driverRequirements')}
                >
                  {Object.values(LicenseType).map(type => (
                    <option key={type} value={type}>
                      {type.replace(/_/g, ' ').toUpperCase()}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Experience Level</Form.Label>
                <Form.Select
                  value={templateData.templateData.driverRequirements.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value as ExperienceLevel, 'driverRequirements')}
                >
                  {Object.values(ExperienceLevel).map(level => (
                    <option key={level} value={level}>
                      {level.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  const renderStep5 = () => (
    <div>
      <h5 className="mb-4">
        <FaClock className="me-2" />
        Optimization & Scheduling
      </h5>
      
      <Row>
        <Col md={6}>
          <Card className="mb-3">
            <Card.Header>
              <h6 className="mb-0">Route Optimization</h6>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Optimize For</Form.Label>
                <Form.Select
                  value={templateData.templateData.optimization.optimizeFor}
                  onChange={(e) => handleInputChange('optimizeFor', e.target.value, 'optimization')}
                >
                  <option value="time">Fastest Time</option>
                  <option value="distance">Shortest Distance</option>
                  <option value="fuel">Fuel Efficiency</option>
                  <option value="cost">Lowest Cost</option>
                </Form.Select>
              </Form.Group>

              <Form.Check
                type="checkbox"
                label="Avoid tolls"
                checked={templateData.templateData.optimization.avoidTolls}
                onChange={(e) => handleInputChange('avoidTolls', e.target.checked, 'optimization')}
                className="mb-2"
              />

              <Form.Check
                type="checkbox"
                label="Avoid highways"
                checked={templateData.templateData.optimization.avoidHighways}
                onChange={(e) => handleInputChange('avoidHighways', e.target.checked, 'optimization')}
                className="mb-2"
              />

              <Form.Check
                type="checkbox"
                label="Consider real-time traffic"
                checked={templateData.templateData.optimization.considerTraffic}
                onChange={(e) => handleInputChange('considerTraffic', e.target.checked, 'optimization')}
              />
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="mb-3">
            <Card.Header>
              <h6 className="mb-0">Recurring Schedule</h6>
            </Card.Header>
            <Card.Body>
              <Form.Check
                type="checkbox"
                label="Make this a recurring template"
                checked={isRecurring}
                onChange={(e) => setIsRecurring(e.target.checked)}
                className="mb-3"
              />

              {isRecurring && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Frequency</Form.Label>
                    <Form.Select>
                      {Object.values(RecurringFrequency).map(freq => (
                        <option key={freq} value={freq}>
                          {freq.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Start Date</Form.Label>
                    <Form.Control type="date" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>End Date (Optional)</Form.Label>
                    <Form.Control type="date" />
                  </Form.Group>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      default: return renderStep1();
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl">
      <Modal.Header closeButton>
        <Modal.Title>Create Trip Template</Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        {/* Progress Steps */}
        <div className="mb-4">
          <div className="d-flex justify-content-between">
            {[1, 2, 3, 4, 5].map(step => (
              <div key={step} className="d-flex flex-column align-items-center">
                <div 
                  className={`rounded-circle d-flex align-items-center justify-content-center ${
                    step <= currentStep ? 'bg-primary text-white' : 'bg-light text-muted'
                  }`}
                  style={{ width: '40px', height: '40px' }}
                >
                  {step}
                </div>
                <small className={`mt-1 ${step <= currentStep ? 'text-primary' : 'text-muted'}`}>
                  {step === 1 && 'Basic Info'}
                  {step === 2 && 'Locations'}
                  {step === 3 && 'Loads'}
                  {step === 4 && 'Requirements'}
                  {step === 5 && 'Settings'}
                </small>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div style={{ minHeight: '400px' }}>
          {renderStepContent()}
        </div>
      </Modal.Body>
      
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <Button 
            variant="secondary" 
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" onClick={onHide}>
              Cancel
            </Button>
            
            {currentStep < 5 ? (
              <Button 
                variant="primary" 
                onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
              >
                Next
              </Button>
            ) : (
              <Button 
                variant="success" 
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? 'Creating...' : 'Create Template'}
              </Button>
            )}
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default TemplateCreationWizard;