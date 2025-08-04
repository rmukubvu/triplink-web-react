import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaCalendarAlt, FaCheck, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  bulkRescheduleTrips,
  previewBulkTripRescheduling
} from '../../services/bulkTripService';
import {
  BulkTripReschedulingFormData,
  BulkTripOperationPreview,
  ReschedulingType,
  ConflictResolution
} from '../../types/bulkTripOperations';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkTripReschedulingWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkTripReschedulingWizard: React.FC<BulkTripReschedulingWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  
  const [formData, setFormData] = useState<BulkTripReschedulingFormData>({
    tripIds: [],
    reschedulingType: ReschedulingType.SINGLE_DATE,
    newSchedule: {
      newDate: '',
      timeShift: 0,
      datePattern: 'daily',
      customDates: []
    },
    reason: '',
    notifyStakeholders: true,
    autoReassign: false,
    conflictResolution: ConflictResolution.MANUAL_REVIEW
  });

  const handleRescheduling = async () => {
    try {
      setLoading(true);
      await bulkRescheduleTrips(formData);
      toast.success('Bulk trip rescheduling started successfully');
      onSuccess();
    } catch (error: any) {
      toast.error('Bulk trip rescheduling failed to start');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaCalendarAlt className="me-2" />
          Bulk Trip Rescheduling
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="info">
          <strong>Bulk Trip Rescheduling Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to reschedule multiple trips at once with conflict resolution and automatic reassignment. 
            Implementation includes trip selection, new schedule configuration, conflict handling, and stakeholder notifications.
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

export default BulkTripReschedulingWizard;