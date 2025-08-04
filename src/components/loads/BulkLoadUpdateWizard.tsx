import React, { useState } from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaEdit } from 'react-icons/fa';

interface BulkLoadUpdateWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkLoadUpdateWizard: React.FC<BulkLoadUpdateWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaEdit className="me-2" />
          Bulk Load Update
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="info">
          <strong>Bulk Load Update Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to update multiple load properties, status, and requirements at once.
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

export default BulkLoadUpdateWizard;