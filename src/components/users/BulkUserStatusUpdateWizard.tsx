import React from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaUserCheck } from 'react-icons/fa';

interface BulkUserStatusUpdateWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkUserStatusUpdateWizard: React.FC<BulkUserStatusUpdateWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaUserCheck className="me-2" />
          Bulk User Status Update
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="info">
          <strong>Bulk User Status Update Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to activate, deactivate, suspend, or unlock multiple user accounts with proper notifications and audit trails.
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

export default BulkUserStatusUpdateWizard;