import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Card, Alert, Table, Badge } from 'react-bootstrap';
import { FaEdit, FaCheck, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  bulkUpdateTrips,
  previewBulkTripUpdate
} from '../../services/bulkTripService';
import { getTrips } from '../../services/tripService';
import {
  BulkTripUpdateFormData,
  BulkTripOperationPreview,
  TripUpdateType
} from '../../types/bulkTripOperations';
import { Trip } from '../../types/trip';
import LoadingSpinner from '../ui/LoadingSpinner';

interface BulkTripUpdateWizardProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const BulkTripUpdateWizard: React.FC<BulkTripUpdateWizardProps> = ({
  show,
  onHide,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedTrips, setSelectedTrips] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [preview, setPreview] = useState<BulkTripOperationPreview | null>(null);
  
  const [formData, setFormData] = useState<BulkTripUpdateFormData>({
    tripIds: [],
    updateType: TripUpdateType.PROPERTIES,
    updates: {},
    reason: '',
    scheduledAt: '',
    notifyStakeholders: true,
    cascadeToLoads: false
  });

  useEffect(() => {
    if (show) {
      fetchTrips();
    }
  }, [show]);

  const fetchTrips = async () => {
    try {
      setLoading(true);
      const response = await getTrips(1, 100);
      setTrips(response.data.items);
    } catch (error: any) {
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const updateData = {
        ...formData,
        tripIds: selectedTrips
      };
      await bulkUpdateTrips(updateData);
      toast.success('Bulk trip update started successfully');
      onSuccess();
      handleReset();
    } catch (error: any) {
      toast.error('Bulk trip update failed to start');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedTrips([]);
    setSearchTerm('');
    setPreview(null);
    setFormData({
      tripIds: [],
      updateType: TripUpdateType.PROPERTIES,
      updates: {},
      reason: '',
      scheduledAt: '',
      notifyStakeholders: true,
      cascadeToLoads: false
    });
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaEdit className="me-2" />
          Bulk Trip Update
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="info">
          <strong>Bulk Trip Update Wizard</strong>
          <p className="mb-0 mt-2">
            This wizard will allow you to update multiple trips at once. Implementation includes:
            trip selection, update configuration, validation, and execution.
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

export default BulkTripUpdateWizard;