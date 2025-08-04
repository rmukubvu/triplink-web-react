import React, { useState } from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaRoute } from 'react-icons/fa';

interface BulkLoadAssignmentWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkLoadAssignmentWizard: React.FC<BulkLoadAssignmentWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaRoute className="me-2" />
          Bulk Load Assignment
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="info">
          <strong>Bulk Load Assignment Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to assign multiple loads to trips with intelligent consolidation and route optimization.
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

export default BulkLoadAssignmentWizard;