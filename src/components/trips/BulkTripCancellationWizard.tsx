import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaTimes, FaCheck, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  bulkCancelTrips,
  previewBulkTripCancellation
} from '../../services/bulkTripService';
import {
  BulkTripCancellationFormData,
  BulkTripOperationPreview,
  CancellationReason,
  RefundPolicy
} from '../../types/bulkTripOperations';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkTripCancellationWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkTripCancellationWizard: React.FC<BulkTripCancellationWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  
  const [formData, setFormData] = useState<BulkTripCancellationFormData>({
    tripIds: [],
    cancellationReason: CancellationReason.OPERATIONAL,
    customReason: '',
    refundPolicy: RefundPolicy.CASE_BY_CASE,
    notifyCustomers: true,
    notifyDrivers: true,
    notifyVehicleOwners: true,
    rescheduleOptions: false,
    effectiveDate: new Date().toISOString().split('T')[0]
  });

  const handleCancellation = async () => {
    try {
      setLoading(true);
      await bulkCancelTrips(formData);
      toast.success('Bulk trip cancellation started successfully');
      onSuccess();
    } catch (error: any) {
      toast.error('Bulk trip cancellation failed to start');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaTimes className="me-2" />
          Bulk Trip Cancellation
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="warning">
          <strong>Bulk Trip Cancellation Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to cancel multiple trips at once with proper notifications and refund handling. 
            Implementation includes trip selection, cancellation reason, refund policy configuration, and stakeholder notifications.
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

export default BulkTripCancellationWizard;