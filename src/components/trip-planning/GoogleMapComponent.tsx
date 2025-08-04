import React, { useEffect, useRef } from 'react';
import { Location, Waypoint } from '../../types/trip';

interface GoogleMapComponentProps {
  origin: Location;
  destination: Location;
  waypoints: Waypoint[];
  height?: string;
  onRouteCalculated?: (route: any) => void;
}

const GoogleMapComponent: React.FC<GoogleMapComponentProps> = ({
  origin,
  destination,
  waypoints,
  height = '300px',
  onRouteCalculated
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const directionsService = useRef<google.maps.DirectionsService | null>(null);
  const directionsRenderer = useRef<google.maps.DirectionsRenderer | null>(null);

  useEffect(() => {
    // Initialize map when Google Maps is loaded
    if (window.google && mapRef.current) {
      initializeMap();
    } else {
      // Load Google Maps script if not already loaded
      loadGoogleMapsScript();
    }
  }, []);

  useEffect(() => {
    // Update route when locations change
    if (mapInstance.current && origin.latitude && destination.latitude) {
      calculateAndDisplayRoute();
    }
  }, [origin, destination, waypoints]);

  const loadGoogleMapsScript = () => {
    if (window.google) return;

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = initializeMap;
    document.head.appendChild(script);
  };

  const initializeMap = () => {
    if (!mapRef.current || !window.google) return;

    // Default center (will be updated when route is calculated)
    const center = origin.latitude && origin.longitude 
      ? { lat: origin.latitude, lng: origin.longitude }
      : { lat: 39.8283, lng: -98.5795 }; // Center of US

    mapInstance.current = new google.maps.Map(mapRef.current, {
      zoom: 6,
      center,
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }]
        }
      ]
    });

    directionsService.current = new google.maps.DirectionsService();
    directionsRenderer.current = new google.maps.DirectionsRenderer({
      draggable: true,
      panel: null,
      suppressMarkers: false,
      polylineOptions: {
        strokeColor: '#4285F4',
        strokeWeight: 4,
        strokeOpacity: 0.8
      }
    });

    directionsRenderer.current.setMap(mapInstance.current);

    // Add drag event listener for route optimization
    directionsRenderer.current.addListener('directions_changed', () => {
      if (onRouteCalculated && directionsRenderer.current) {
        const directions = directionsRenderer.current.getDirections();
        onRouteCalculated(directions);
      }
    });

    // Calculate route if we have origin and destination
    if (origin.latitude && destination.latitude) {
      calculateAndDisplayRoute();
    }
  };

  const calculateAndDisplayRoute = () => {
    if (!directionsService.current || !directionsRenderer.current) return;
    if (!origin.latitude || !destination.latitude) return;

    const waypointLocations = waypoints
      .filter(wp => wp.latitude && wp.longitude)
      .sort((a, b) => a.order - b.order)
      .map(wp => ({
        location: new google.maps.LatLng(wp.latitude, wp.longitude),
        stopover: true
      }));

    const request: google.maps.DirectionsRequest = {
      origin: new google.maps.LatLng(origin.latitude, origin.longitude),
      destination: new google.maps.LatLng(destination.latitude, destination.longitude),
      waypoints: waypointLocations,
      optimizeWaypoints: true,
      travelMode: google.maps.TravelMode.DRIVING,
      unitSystem: google.maps.UnitSystem.METRIC,
      avoidHighways: false,
      avoidTolls: false
    };

    directionsService.current.route(request, (result, status) => {
      if (status === google.maps.DirectionsStatus.OK && result) {
        directionsRenderer.current?.setDirections(result);
        
        if (onRouteCalculated) {
          onRouteCalculated(result);
        }
      } else {
        console.error('Directions request failed due to ' + status);
      }
    });
  };

  return (
    <div style={{ position: 'relative' }}>
      <div
        ref={mapRef}
        style={{
          width: '100%',
          height,
          borderRadius: '4px'
        }}
      />
      
      {/* Loading overlay */}
      {(!origin.latitude || !destination.latitude) && (
        <div
          className="d-flex align-items-center justify-content-center bg-light"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: '4px'
          }}
        >
          <div className="text-center text-muted">
            <div className="mb-2">
              <i className="fas fa-map-marked-alt" style={{ fontSize: '2rem' }}></i>
            </div>
            <p className="mb-0">Add origin and destination to view route</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleMapComponent;