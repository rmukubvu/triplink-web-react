import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import { TripPlanningWizardData, TripPriority } from '../../../types/trip';

interface TripInfoStepProps {
  data: TripPlanningWizardData;
  onUpdate: (data: Partial<TripPlanningWizardData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const TripInfoStep: React.FC<TripInfoStepProps> = ({ data, onUpdate }) => {
  const handleInputChange = (field: string, value: any) => {
    onUpdate({
      tripInfo: {
        ...data.tripInfo,
        [field]: value
      }
    });
  };

  return (
    <div>
      <h5 className="mb-4">Basic Trip Information</h5>
      
      <Row>
        <Col md={8}>
          <Form.Group className="mb-3">
            <Form.Label>Trip Name *</Form.Label>
            <Form.Control
              type="text"
              value={data.tripInfo.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter a descriptive name for this trip"
              required
            />
            <Form.Text className="text-muted">
              Choose a clear, descriptive name that helps identify this trip
            </Form.Text>
          </Form.Group>
        </Col>
        
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Priority</Form.Label>
            <Form.Select
              value={data.tripInfo.priority}
              onChange={(e) => handleInputChange('priority', e.target.value as TripPriority)}
            >
              <option value={TripPriority.LOW}>Low Priority</option>
              <option value={TripPriority.MEDIUM}>Medium Priority</option>
              <option value={TripPriority.HIGH}>High Priority</option>
              <option value={TripPriority.URGENT}>Urgent</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={data.tripInfo.description || ''}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Optional description with additional details about this trip"
        />
      </Form.Group>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Scheduled Start Time *</Form.Label>
            <Form.Control
              type="datetime-local"
              value={data.tripInfo.scheduledStartTime.slice(0, 16)}
              onChange={(e) => handleInputChange('scheduledStartTime', new Date(e.target.value).toISOString())}
              min={new Date().toISOString().slice(0, 16)}
              required
            />
            <Form.Text className="text-muted">
              When should this trip begin?
            </Form.Text>
          </Form.Group>
        </Col>
      </Row>

      <div className="bg-light p-3 rounded">
        <h6 className="mb-2">Next Steps</h6>
        <p className="mb-0 text-muted">
          After providing basic trip information, you'll be able to:
        </p>
        <ul className="mb-0 mt-2 text-muted">
          <li>Set pickup and delivery locations</li>
          <li>Add waypoints and optimize the route</li>
          <li>Assign loads and calculate capacity</li>
          <li>Select vehicles and drivers</li>
          <li>Review and create the trip</li>
        </ul>
      </div>
    </div>
  );
};

export default TripInfoStep;