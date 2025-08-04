import React from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaBell } from 'react-icons/fa';

interface BulkNotificationSendingWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkNotificationSendingWizard: React.FC<BulkNotificationSendingWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaBell className="me-2" />
          Bulk Notification Sending
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="warning">
          <strong>Bulk Notification Sending Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to send notifications to multiple users across different channels (email, SMS, push, in-app) with scheduling and delivery tracking.
          </p>
        </Alert>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkNotificationSendingWizard;