import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Button, Card, Alert } from 'react-bootstrap';
import { FaPlus, FaTrash, FaMapMarkerAlt, FaRoute } from 'react-icons/fa';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { TripPlanningWizardData, Location, Waypoint } from '../../../types/trip';
import { searchLocations, geocodeAddress, calculateRouteDistance } from '../../../services/tripService';
import GoogleMapComponent from '../GoogleMapComponent';
import LoadingSpinner from '../../ui/LoadingSpinner';

interface LocationsStepProps {
  data: TripPlanningWizardData;
  onUpdate: (data: Partial<TripPlanningWizardData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const LocationsStep: React.FC<LocationsStepProps> = ({ data, onUpdate }) => {
  const [searchResults, setSearchResults] = useState<{ [key: string]: Location[] }>({});
  const [isSearching, setIsSearching] = useState<{ [key: string]: boolean }>({});
  const [routeCalculating, setRouteCalculating] = useState<boolean>(false);
  const [routeInfo, setRouteInfo] = useState<{ distance: number; duration: number } | null>(null);

  const handleLocationSearch = async (query: string, field: string) => {
    if (query.length < 3) {
      setSearchResults(prev => ({ ...prev, [field]: [] }));
      return;
    }

    try {
      setIsSearching(prev => ({ ...prev, [field]: true }));
      const response = await searchLocations(query);
      setSearchResults(prev => ({ ...prev, [field]: response.data }));
    } catch (error) {
      console.error('Location search failed:', error);
    } finally {
      setIsSearching(prev => ({ ...prev, [field]: false }));
    }
  };

  const handleLocationSelect = async (location: Location, field: 'origin' | 'destination') => {
    // If location doesn't have coordinates, geocode it
    if (!location.latitude || !location.longitude) {
      try {
        const geocoded = await geocodeAddress(location.address);
        location = { ...location, ...geocoded.data };
      } catch (error) {
        console.error('Geocoding failed:', error);
        return;
      }
    }

    onUpdate({
      locations: {
        ...data.locations,
        [field]: location
      }
    });

    // Clear search results
    setSearchResults(prev => ({ ...prev, [field]: [] }));

    // Calculate route if both origin and destination are set
    if (field === 'destination' && data.locations.origin.address) {
      calculateRoute();
    } else if (field === 'origin' && data.locations.destination.address) {
      calculateRoute();
    }
  };

  const calculateRoute = async () => {
    if (!data.locations.origin.address || !data.locations.destination.address) return;

    try {
      setRouteCalculating(true);
      const response = await calculateRouteDistance(
        data.locations.origin,
        data.locations.destination,
        data.locations.waypoints
      );
      setRouteInfo({
        distance: response.data.distance,
        duration: response.data.duration
      });
    } catch (error) {
      console.error('Route calculation failed:', error);
    } finally {
      setRouteCalculating(false);
    }
  };

  const addWaypoint = () => {
    const newWaypoint: Waypoint = {
      order: data.locations.waypoints.length + 1,
      name: '',
      address: '',
      latitude: 0,
      longitude: 0,
      type: 'stop',
      serviceTime: 30,
      loads: []
    };

    onUpdate({
      locations: {
        ...data.locations,
        waypoints: [...data.locations.waypoints, newWaypoint]
      }
    });
  };

  const removeWaypoint = (index: number) => {
    const updatedWaypoints = data.locations.waypoints.filter((_, i) => i !== index);
    // Reorder waypoints
    const reorderedWaypoints = updatedWaypoints.map((wp, i) => ({ ...wp, order: i + 1 }));

    onUpdate({
      locations: {
        ...data.locations,
        waypoints: reorderedWaypoints
      }
    });
  };

  const updateWaypoint = (index: number, updates: Partial<Waypoint>) => {
    const updatedWaypoints = data.locations.waypoints.map((wp, i) =>
      i === index ? { ...wp, ...updates } : wp
    );

    onUpdate({
      locations: {
        ...data.locations,
        waypoints: updatedWaypoints
      }
    });
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(data.locations.waypoints);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order numbers
    const reorderedWaypoints = items.map((wp, index) => ({ ...wp, order: index + 1 }));

    onUpdate({
      locations: {
        ...data.locations,
        waypoints: reorderedWaypoints
      }
    });
  };

  const renderLocationInput = (
    label: string,
    field: 'origin' | 'destination',
    location: Location,
    required: boolean = true
  ) => (
    <Form.Group className="mb-3">
      <Form.Label>{label} {required && '*'}</Form.Label>
      <div className="position-relative">
        <Form.Control
          type="text"
          value={location.address}
          onChange={(e) => {
            const address = e.target.value;
            onUpdate({
              locations: {
                ...data.locations,
                [field]: { ...location, address, name: address }
              }
            });
            handleLocationSearch(address, field);
          }}
          placeholder={`Enter ${label.toLowerCase()} address`}
          required={required}
        />
        {isSearching[field] && (
          <div className="position-absolute top-50 end-0 translate-middle-y me-2">
            <LoadingSpinner size="sm" />
          </div>
        )}
      </div>
      
      {searchResults[field] && searchResults[field].length > 0 && (
        <div className="border rounded mt-1 bg-white position-absolute w-100" style={{ zIndex: 1000 }}>
          {searchResults[field].map((result, index) => (
            <div
              key={index}
              className="p-2 border-bottom cursor-pointer hover-bg-light"
              onClick={() => handleLocationSelect(result, field)}
              style={{ cursor: 'pointer' }}
            >
              <div className="fw-bold">{result.name}</div>
              <small className="text-muted">{result.address}</small>
            </div>
          ))}
        </div>
      )}
    </Form.Group>
  );

  return (
    <div>
      <h5 className="mb-4">Locations & Route Planning</h5>
      
      <Row>
        <Col lg={6}>
          {/* Origin and Destination */}
          {renderLocationInput('Origin', 'origin', data.locations.origin)}
          {renderLocationInput('Destination', 'destination', data.locations.destination)}

          {/* Route Information */}
          {routeInfo && (
            <Alert variant="info" className="mb-3">
              <FaRoute className="me-2" />
              <strong>Route Summary:</strong> {routeInfo.distance.toFixed(1)} km, 
              approximately {Math.round(routeInfo.duration / 60)} hours
              {routeCalculating && <LoadingSpinner size="sm" className="ms-2" />}
            </Alert>
          )}

          {/* Waypoints */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="mb-0">Waypoints</h6>
            <Button variant="outline-primary" size="sm" onClick={addWaypoint}>
              <FaPlus className="me-1" /> Add Waypoint
            </Button>
          </div>

          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="waypoints">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef}>
                  {data.locations.waypoints.map((waypoint, index) => (
                    <Draggable key={index} draggableId={`waypoint-${index}`} index={index}>
                      {(provided) => (
                        <Card
                          className="mb-2"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <Card.Body className="py-2">
                            <Row className="align-items-center">
                              <Col xs={1}>
                                <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px', fontSize: '12px' }}>
                                  {waypoint.order}
                                </div>
                              </Col>
                              <Col xs={7}>
                                <Form.Control
                                  type="text"
                                  size="sm"
                                  value={waypoint.address}
                                  onChange={(e) => updateWaypoint(index, { address: e.target.value, name: e.target.value })}
                                  placeholder="Enter waypoint address"
                                />
                              </Col>
                              <Col xs={3}>
                                <Form.Select
                                  size="sm"
                                  value={waypoint.type}
                                  onChange={(e) => updateWaypoint(index, { type: e.target.value as 'pickup' | 'delivery' | 'stop' })}
                                >
                                  <option value="pickup">Pickup</option>
                                  <option value="delivery">Delivery</option>
                                  <option value="stop">Stop</option>
                                </Form.Select>
                              </Col>
                              <Col xs={1}>
                                <Button
                                  variant="outline-danger"
                                  size="sm"
                                  onClick={() => removeWaypoint(index)}
                                >
                                  <FaTrash />
                                </Button>
                              </Col>
                            </Row>
                          </Card.Body>
                        </Card>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          {data.locations.waypoints.length === 0 && (
            <div className="text-center text-muted py-3 border rounded">
              <FaMapMarkerAlt size={24} className="mb-2" />
              <p className="mb-0">No waypoints added yet</p>
              <small>Add waypoints to create stops along your route</small>
            </div>
          )}
        </Col>

        <Col lg={6}>
          {/* Map Component */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Route Preview</h6>
            </Card.Header>
            <Card.Body className="p-0">
              <GoogleMapComponent
                origin={data.locations.origin}
                destination={data.locations.destination}
                waypoints={data.locations.waypoints}
                height="400px"
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="bg-light p-3 rounded mt-4">
        <h6 className="mb-2">Tips for Route Planning</h6>
        <ul className="mb-0 text-muted">
          <li>Use specific addresses for better route accuracy</li>
          <li>Drag waypoints to reorder stops along your route</li>
          <li>Consider pickup and delivery time windows</li>
          <li>Add service time for each stop (loading/unloading)</li>
        </ul>
      </div>
    </div>
  );
};

export default LocationsStep;