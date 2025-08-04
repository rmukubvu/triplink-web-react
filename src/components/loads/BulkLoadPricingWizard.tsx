import React, { useState } from 'react';
import { Modal, Alert, Button } from 'react-bootstrap';
import { FaDollarSign } from 'react-icons/fa';

interface BulkLoadPricingWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkLoadPricingWizard: React.FC<BulkLoadPricingWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaDollarSign className="me-2" />
          Bulk Load Pricing Update
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="warning">
          <strong>Bulk Load Pricing Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to update pricing for multiple loads using various strategies and approval workflows.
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

export default BulkLoadPricingWizard;