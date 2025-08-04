import React, { useState, useEffect } from 'react';
import { Modal, Card, Button, ProgressBar, Alert } from 'react-bootstrap';
import { FaArrowLeft, FaArrowRight, FaCheck, FaSave } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { TripPlanningWizardData, TripPriority } from '../../types/trip';
import { createTrip, saveTripPlanningProgress, validateTripPlan } from '../../services/tripService';
import TripInfoStep from './steps/TripInfoStep';
import LocationsStep from './steps/LocationsStep';
import LoadsStep from './steps/LoadsStep';
import AssignmentsStep from './steps/AssignmentsStep';
import OptimizationStep from './steps/OptimizationStep';
import ReviewStep from './steps/ReviewStep';
import LoadingSpinner from '../ui/LoadingSpinner';

interface TripPlanningWizardProps {
  show: boolean;
  onHide: () => void;
  onTripCreated: (trip: any) => void;
  initialData?: Partial<TripPlanningWizardData>;
}

const WIZARD_STEPS = [
  { id: 1, title: 'Trip Information', component: TripInfoStep },
  { id: 2, title: 'Locations & Route', component: LocationsStep },
  { id: 3, title: 'Load Assignment', component: LoadsStep },
  { id: 4, title: 'Vehicle & Driver', component: AssignmentsStep },
  { id: 5, title: 'Route Optimization', component: OptimizationStep },
  { id: 6, title: 'Review & Create', component: ReviewStep }
];

const TripPlanningWizard: React.FC<TripPlanningWizardProps> = ({
  show,
  onHide,
  onTripCreated,
  initialData
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [wizardData, setWizardData] = useState<TripPlanningWizardData>({
    step: 1,
    tripInfo: {
      name: '',
      description: '',
      priority: TripPriority.MEDIUM,
      scheduledStartTime: new Date().toISOString()
    },
    locations: {
      origin: {
        name: '',
        address: '',
        latitude: 0,
        longitude: 0
      },
      destination: {
        name: '',
        address: '',
        latitude: 0,
        longitude: 0
      },
      waypoints: []
    },
    loads: [],
    assignments: {},
    optimization: {
      optimizeFor: 'time',
      avoidTolls: false,
      avoidHighways: false,
      considerTraffic: true
    },
    review: {}
  });

  useEffect(() => {
    if (initialData) {
      setWizardData(prev => ({ ...prev, ...initialData }));
      setCurrentStep(initialData.step || 1);
    }
  }, [initialData]);

  const updateWizardData = (stepData: Partial<TripPlanningWizardData>) => {
    setWizardData(prev => ({
      ...prev,
      ...stepData,
      step: currentStep
    }));
  };

  const validateCurrentStep = async (): Promise<boolean> => {
    setValidationErrors([]);
    
    try {
      // Basic validation based on current step
      switch (currentStep) {
        case 1:
          if (!wizardData.tripInfo.name.trim()) {
            setValidationErrors(['Trip name is required']);
            return false;
          }
          break;
        case 2:
          if (!wizardData.locations.origin.address || !wizardData.locations.destination.address) {
            setValidationErrors(['Origin and destination are required']);
            return false;
          }
          break;
        case 3:
          if (wizardData.loads.length === 0) {
            setValidationErrors(['At least one load must be assigned']);
            return false;
          }
          break;
        case 4:
          if (!wizardData.assignments.vehicleId) {
            setValidationErrors(['Vehicle assignment is required']);
            return false;
          }
          break;
      }

      // Server-side validation for later steps
      if (currentStep >= 4) {
        const validation = await validateTripPlan({
          name: wizardData.tripInfo.name,
          origin: wizardData.locations.origin,
          destination: wizardData.locations.destination,
          waypoints: wizardData.locations.waypoints,
          loads: wizardData.loads,
          assignedVehicleId: wizardData.assignments.vehicleId,
          assignedDriverId: wizardData.assignments.driverId
        });

        if (!validation.data.isValid) {
          setValidationErrors(validation.data.errors);
          return false;
        }

        if (validation.data.warnings.length > 0) {
          toast.warning(`Warnings: ${validation.data.warnings.join(', ')}`);
        }
      }

      return true;
    } catch (error: any) {
      setValidationErrors(['Validation failed. Please check your inputs.']);
      return false;
    }
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < WIZARD_STEPS.length) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSaveProgress = async () => {
    try {
      setIsSaving(true);
      await saveTripPlanningProgress(wizardData);
      toast.success('Progress saved successfully');
    } catch (error: any) {
      toast.error('Failed to save progress');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateTrip = async () => {
    try {
      setIsSubmitting(true);
      
      const isValid = await validateCurrentStep();
      if (!isValid) return;

      // Prepare trip data
      const tripData = {
        name: wizardData.tripInfo.name,
        description: wizardData.tripInfo.description,
        priority: wizardData.tripInfo.priority,
        status: 'planned' as const,
        origin: wizardData.locations.origin,
        destination: wizardData.locations.destination,
        waypoints: wizardData.locations.waypoints,
        loads: wizardData.loads,
        assignedVehicleId: wizardData.assignments.vehicleId,
        assignedDriverId: wizardData.assignments.driverId,
        scheduledStartTime: wizardData.tripInfo.scheduledStartTime,
        scheduledEndTime: new Date(
          new Date(wizardData.tripInfo.scheduledStartTime).getTime() + 
          (wizardData.review.route?.totalDuration || 480) * 60000
        ).toISOString(),
        route: wizardData.review.route,
        totalCapacityUsed: wizardData.loads.reduce((sum, load) => sum + load.weight, 0),
        distance: wizardData.review.route?.totalDistance || 0,
        estimatedDuration: wizardData.review.route?.totalDuration || 480,
        createdBy: 1 // This should come from auth context
      };

      const response = await createTrip(tripData);
      toast.success('Trip created successfully!');
      onTripCreated(response.data);
      onHide();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create trip');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCurrentStepComponent = () => {
    const StepComponent = WIZARD_STEPS[currentStep - 1].component;
    return (
      <StepComponent
        data={wizardData}
        onUpdate={updateWizardData}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    );
  };

  const getProgressPercentage = () => {
    return (currentStep / WIZARD_STEPS.length) * 100;
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Trip Planning Wizard</Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="mb-0">Step {currentStep} of {WIZARD_STEPS.length}: {WIZARD_STEPS[currentStep - 1].title}</h6>
            <span className="text-muted">{Math.round(getProgressPercentage())}% Complete</span>
          </div>
          <ProgressBar now={getProgressPercentage()} variant="primary" />
        </div>

        {/* Step Navigation */}
        <div className="d-flex justify-content-center mb-4">
          <div className="d-flex align-items-center">
            {WIZARD_STEPS.map((step, index) => (
              <React.Fragment key={step.id}>
                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center ${
                    step.id < currentStep
                      ? 'bg-success text-white'
                      : step.id === currentStep
                      ? 'bg-primary text-white'
                      : 'bg-light text-muted'
                  }`}
                  style={{ width: '32px', height: '32px', fontSize: '14px' }}
                >
                  {step.id < currentStep ? <FaCheck /> : step.id}
                </div>
                {index < WIZARD_STEPS.length - 1 && (
                  <div
                    className={`mx-2 ${
                      step.id < currentStep ? 'bg-success' : 'bg-light'
                    }`}
                    style={{ width: '40px', height: '2px' }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Alert variant="danger" className="mb-4">
            <ul className="mb-0">
              {validationErrors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </Alert>
        )}

        {/* Current Step Content */}
        <Card>
          <Card.Body style={{ minHeight: '400px' }}>
            {getCurrentStepComponent()}
          </Card.Body>
        </Card>
      </Modal.Body>

      <Modal.Footer className="d-flex justify-content-between">
        <div>
          <Button
            variant="outline-secondary"
            onClick={handleSaveProgress}
            disabled={isSaving}
          >
            {isSaving ? <LoadingSpinner size="sm" /> : <><FaSave className="me-2" /> Save Progress</>}
          </Button>
        </div>
        
        <div className="d-flex gap-2">
          <Button
            variant="outline-secondary"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            <FaArrowLeft className="me-2" /> Previous
          </Button>
          
          {currentStep < WIZARD_STEPS.length ? (
            <Button variant="primary" onClick={handleNext}>
              Next <FaArrowRight className="ms-2" />
            </Button>
          ) : (
            <Button
              variant="success"
              onClick={handleCreateTrip}
              disabled={isSubmitting}
            >
              {isSubmitting ? <LoadingSpinner size="sm" /> : <><FaCheck className="me-2" /> Create Trip</>}
            </Button>
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default TripPlanningWizard;