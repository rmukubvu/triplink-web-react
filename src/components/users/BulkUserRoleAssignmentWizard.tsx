import React from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaUserCog } from 'react-icons/fa';

interface BulkUserRoleAssignmentWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkUserRoleAssignmentWizard: React.FC<BulkUserRoleAssignmentWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaUserCog className="me-2" />
          Bulk User Role Assignment
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="success">
          <strong>Bulk User Role Assignment Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to assign roles to multiple users with approval workflows and security impact analysis.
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

export default BulkUserRoleAssignmentWizard;