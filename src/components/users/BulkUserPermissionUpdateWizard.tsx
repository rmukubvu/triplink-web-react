import React from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaShieldAlt } from 'react-icons/fa';

interface BulkUserPermissionUpdateWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkUserPermissionUpdateWizard: React.FC<BulkUserPermissionUpdateWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaShieldAlt className="me-2" />
          Bulk User Permission Update
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="danger">
          <strong>Bulk User Permission Update Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to grant, revoke, or modify permissions for multiple users with security impact analysis and approval workflows.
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

export default BulkUserPermissionUpdateWizard;