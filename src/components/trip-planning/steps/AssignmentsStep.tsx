import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Card, Badge, Alert, Table } from 'react-bootstrap';
import { FaTruck, FaUser, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { TripPlanningWizardData } from '../../../types/trip';
import { getAvailableVehicles, getAvailableDrivers } from '../../../services/tripService';
import { calculateTotalCapacity } from '../../../services/tripService';
import LoadingSpinner from '../../ui/LoadingSpinner';

interface AssignmentsStepProps {
  data: TripPlanningWizardData;
  onUpdate: (data: Partial<TripPlanningWizardData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const AssignmentsStep: React.FC<AssignmentsStepProps> = ({ data, onUpdate }) => {
  const [availableVehicles, setAvailableVehicles] = useState<any[]>([]);
  const [availableDrivers, setAvailableDrivers] = useState<any[]>([]);
  const [loadingVehicles, setLoadingVehicles] = useState<boolean>(false);
  const [loadingDrivers, setLoadingDrivers] = useState<boolean>(false);

  useEffect(() => {
    fetchAvailableResources();
  }, [data.tripInfo.scheduledStartTime]);

  const fetchAvailableResources = async () => {
    const startTime = data.tripInfo.scheduledStartTime;
    const endTime = new Date(new Date(startTime).getTime() + 8 * 60 * 60 * 1000).toISOString(); // 8 hours later
    const requiredCapacity = calculateTotalCapacity(data.loads);

    try {
      setLoadingVehicles(true);
      setLoadingDrivers(true);

      const [vehiclesResponse, driversResponse] = await Promise.all([
        getAvailableVehicles(startTime, endTime, requiredCapacity.weight),
        getAvailableDrivers(startTime, endTime)
      ]);

      setAvailableVehicles(vehiclesResponse.data);
      setAvailableDrivers(driversResponse.data);
    } catch (error) {
      console.error('Failed to fetch available resources:', error);
    } finally {
      setLoadingVehicles(false);
      setLoadingDrivers(false);
    }
  };

  const handleVehicleSelect = (vehicleId: number) => {
    onUpdate({
      assignments: {
        ...data.assignments,
        vehicleId
      }
    });
  };

  const handleDriverSelect = (driverId: number) => {
    onUpdate({
      assignments: {
        ...data.assignments,
        driverId
      }
    });
  };

  const getVehicleCapacityStatus = (vehicle: any) => {
    const totalCapacity = calculateTotalCapacity(data.loads);
    const weightOk = vehicle.capacity >= totalCapacity.weight;
    const volumeOk = vehicle.volumeCapacity >= totalCapacity.volume;
    
    if (weightOk && volumeOk) {
      return { status: 'success', message: 'Sufficient capacity' };
    } else if (!weightOk && !volumeOk) {
      return { status: 'danger', message: 'Insufficient weight and volume capacity' };
    } else if (!weightOk) {
      return { status: 'warning', message: 'Insufficient weight capacity' };
    } else {
      return { status: 'warning', message: 'Insufficient volume capacity' };
    }
  };

  const selectedVehicle = availableVehicles.find(v => v.id === data.assignments.vehicleId);
  const selectedDriver = availableDrivers.find(d => d.id === data.assignments.driverId);
  const totalCapacity = calculateTotalCapacity(data.loads);

  return (
    <div>
      <h5 className="mb-4">Vehicle & Driver Assignment</h5>
      
      <Row>
        <Col lg={6}>
          {/* Vehicle Selection */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">
                <FaTruck className="me-2" />
                Available Vehicles
              </h6>
            </Card.Header>
            <Card.Body>
              {loadingVehicles ? (
                <div className="text-center py-4">
                  <LoadingSpinner />
                  <p className="mt-2 text-muted">Finding available vehicles...</p>
                </div>
              ) : availableVehicles.length > 0 ? (
                <div className="vehicle-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {availableVehicles.map((vehicle) => {
                    const capacityStatus = getVehicleCapacityStatus(vehicle);
                    const isSelected = data.assignments.vehicleId === vehicle.id;
                    
                    return (
                      <Card
                        key={vehicle.id}
                        className={`mb-2 cursor-pointer ${isSelected ? 'border-primary' : ''}`}
                        onClick={() => handleVehicleSelect(vehicle.id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <Card.Body className="py-2">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <div className="d-flex align-items-center">
                                <strong>{vehicle.make} {vehicle.model}</strong>
                                {isSelected && <FaCheckCircle className="text-primary ms-2" />}
                              </div>
                              <div className="text-muted small">
                                {vehicle.year} • {vehicle.licensePlate}
                              </div>
                              <div className="mt-1">
                                <Badge bg="info" className="me-1">
                                  {vehicle.capacity}kg capacity
                                </Badge>
                                <Badge bg="secondary">
                                  {vehicle.volumeCapacity}m³
                                </Badge>
                              </div>
                            </div>
                            <Badge bg={capacityStatus.status}>
                              {capacityStatus.status === 'success' ? 'Compatible' : 'Check Capacity'}
                            </Badge>
                          </div>
                          
                          {capacityStatus.status !== 'success' && (
                            <Alert variant={capacityStatus.status} className="mt-2 py-1 mb-0">
                              <small>{capacityStatus.message}</small>
                            </Alert>
                          )}
                        </Card.Body>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-4 text-muted">
                  <FaTruck size={32} className="mb-2" />
                  <p className="mb-0">No available vehicles found</p>
                  <small>Try adjusting the scheduled time or load requirements</small>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          {/* Driver Selection */}
          <Card className="mb-4">
            <Card.Header>
              <h6 className="mb-0">
                <FaUser className="me-2" />
                Available Drivers
              </h6>
            </Card.Header>
            <Card.Body>
              {loadingDrivers ? (
                <div className="text-center py-4">
                  <LoadingSpinner />
                  <p className="mt-2 text-muted">Finding available drivers...</p>
                </div>
              ) : availableDrivers.length > 0 ? (
                <div className="driver-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {availableDrivers.map((driver) => {
                    const isSelected = data.assignments.driverId === driver.id;
                    
                    return (
                      <Card
                        key={driver.id}
                        className={`mb-2 cursor-pointer ${isSelected ? 'border-primary' : ''}`}
                        onClick={() => handleDriverSelect(driver.id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <Card.Body className="py-2">
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <div className="d-flex align-items-center">
                                <strong>{driver.firstName} {driver.lastName}</strong>
                                {isSelected && <FaCheckCircle className="text-primary ms-2" />}
                              </div>
                              <div className="text-muted small">
                                License: {driver.licenseNumber}
                              </div>
                              <div className="mt-1">
                                <Badge bg="success" className="me-1">
                                  {driver.rating}/5 rating
                                </Badge>
                                <Badge bg="info">
                                  {driver.totalTrips} trips
                                </Badge>
                              </div>
                            </div>
                            <div className="text-end">
                              <div className="text-muted small">Experience</div>
                              <strong>{driver.yearsExperience} years</strong>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-4 text-muted">
                  <FaUser size={32} className="mb-2" />
                  <p className="mb-0">No available drivers found</p>
                  <small>Try adjusting the scheduled time</small>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Assignment Summary */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Assignment Summary</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <h6>Selected Vehicle</h6>
              {selectedVehicle ? (
                <div className="d-flex align-items-center">
                  <FaTruck className="text-primary me-2" />
                  <div>
                    <strong>{selectedVehicle.make} {selectedVehicle.model}</strong>
                    <div className="text-muted small">
                      Capacity: {selectedVehicle.capacity}kg, {selectedVehicle.volumeCapacity}m³
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-muted">No vehicle selected</div>
              )}
            </Col>
            
            <Col md={6}>
              <h6>Selected Driver</h6>
              {selectedDriver ? (
                <div className="d-flex align-items-center">
                  <FaUser className="text-primary me-2" />
                  <div>
                    <strong>{selectedDriver.firstName} {selectedDriver.lastName}</strong>
                    <div className="text-muted small">
                      {selectedDriver.yearsExperience} years experience, {selectedDriver.rating}/5 rating
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-muted">No driver selected</div>
              )}
            </Col>
          </Row>

          {selectedVehicle && (
            <Alert variant="info" className="mt-3 mb-0">
              <div className="d-flex justify-content-between">
                <span>Load Requirements:</span>
                <span>{totalCapacity.weight.toFixed(1)}kg, {totalCapacity.volume.toFixed(1)}m³</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Vehicle Capacity:</span>
                <span>{selectedVehicle.capacity}kg, {selectedVehicle.volumeCapacity}m³</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Utilization:</span>
                <span>
                  {((totalCapacity.weight / selectedVehicle.capacity) * 100).toFixed(1)}% weight, 
                  {((totalCapacity.volume / selectedVehicle.volumeCapacity) * 100).toFixed(1)}% volume
                </span>
              </div>
            </Alert>
          )}
        </Card.Body>
      </Card>

      <div className="bg-light p-3 rounded">
        <h6 className="mb-2">Assignment Guidelines</h6>
        <ul className="mb-0 text-muted">
          <li>Ensure vehicle capacity exceeds total load requirements</li>
          <li>Consider driver experience for special load types</li>
          <li>Check driver availability for the entire trip duration</li>
          <li>Verify vehicle maintenance status and certifications</li>
        </ul>
      </div>
    </div>
  );
};

export default AssignmentsStep;