import React, { useState } from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaFileAlt } from 'react-icons/fa';

interface BulkLoadDocumentationWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkLoadDocumentationWizard: React.FC<BulkLoadDocumentationWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaFileAlt className="me-2" />
          Bulk Load Documentation
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="success">
          <strong>Bulk Load Documentation Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to generate, update, or manage documents for multiple loads including bills of lading, packing lists, and customs declarations.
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

export default BulkLoadDocumentationWizard;