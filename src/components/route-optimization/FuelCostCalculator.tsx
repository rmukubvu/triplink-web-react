import React, { useState, useEffect } from 'react';
import { Card, Form, Row, Col, Alert, Table, Button } from 'react-bootstrap';
import { FaGasPump, FaLeaf, FaDollarSign, FaCalculator, FaInfoCircle } from 'react-icons/fa';
import { 
  calculateFuelCost, 
  FuelCalculation,
  formatFuelConsumption,
  formatEmissions 
} from '../../services/routeOptimizationService';
import { RouteData } from '../../types/trip';
import LoadingSpinner from '../ui/LoadingSpinner';

interface FuelCostCalculatorProps {
  route: RouteData;
  onCalculationUpdate: (calculation: FuelCalculation) => void;
}

const FuelCostCalculator: React.FC<FuelCostCalculatorProps> = ({
  route,
  onCalculationUpdate
}) => {
  const [vehicleSpecs, setVehicleSpecs] = useState({
    type: 'truck',
    fuelType: 'diesel' as 'diesel' | 'gasoline' | 'electric' | 'hybrid',
    fuelEfficiency: 8.5, // L/100km for diesel truck
    weight: 15000 // kg
  });
  
  const [fuelPrices, setFuelPrices] = useState({
    diesel: 1.45,
    gasoline: 1.35,
    electric: 0.12, // per kWh
    hybrid: 1.40
  });
  
  const [calculation, setCalculation] = useState<FuelCalculation | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  useEffect(() => {
    if (route.totalDistance > 0) {
      performCalculation();
    }
  }, [route, vehicleSpecs, fuelPrices]);

  const performCalculation = async () => {
    try {
      setLoading(true);
      const response = await calculateFuelCost(route, vehicleSpecs, fuelPrices);
      setCalculation(response.data);
      onCalculationUpdate(response.data);
    } catch (error) {
      console.error('Failed to calculate fuel cost:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVehicleSpecChange = (key: string, value: any) => {
    setVehicleSpecs(prev => ({ ...prev, [key]: value }));
  };

  const handleFuelPriceChange = (fuelType: string, price: number) => {
    setFuelPrices(prev => ({ ...prev, [fuelType]: price }));
  };

  const getFuelEfficiencyUnit = (fuelType: string): string => {
    switch (fuelType) {
      case 'electric':
        return 'kWh/100km';
      default:
        return 'L/100km';
    }
  };

  const getFuelPriceUnit = (fuelType: string): string => {
    switch (fuelType) {
      case 'electric':
        return '$/kWh';
      default:
        return '$/L';
    }
  };

  const getDefaultEfficiency = (fuelType: string, vehicleType: string): number => {
    const efficiencyMap: { [key: string]: { [key: string]: number } } = {
      truck: {
        diesel: 8.5,
        gasoline: 12.0,
        electric: 150,
        hybrid: 7.2
      },
      van: {
        diesel: 6.8,
        gasoline: 9.5,
        electric: 120,
        hybrid: 5.8
      },
      trailer: {
        diesel: 10.2,
        gasoline: 14.5,
        electric: 180,
        hybrid: 8.9
      }
    };
    
    return efficiencyMap[vehicleType]?.[fuelType] || 8.5;
  };

  const handleFuelTypeChange = (newFuelType: 'diesel' | 'gasoline' | 'electric' | 'hybrid') => {
    const newEfficiency = getDefaultEfficiency(vehicleSpecs.type, newFuelType);
    setVehicleSpecs(prev => ({
      ...prev,
      fuelType: newFuelType,
      fuelEfficiency: newEfficiency
    }));
  };

  const getEnvironmentalImpact = (): string => {
    if (!calculation) return '';
    
    const co2PerLiter = {
      diesel: 2.68,
      gasoline: 2.31,
      electric: 0.5, // Depends on grid mix
      hybrid: 1.8
    };
    
    const impact = calculation.co2Emissions;
    if (impact < 50) return 'Low environmental impact';
    if (impact < 100) return 'Moderate environmental impact';
    return 'High environmental impact';
  };

  const getCostEfficiencyRating = (): { rating: string; color: string } => {
    if (!calculation) return { rating: 'Unknown', color: 'secondary' };
    
    const costPerKm = calculation.totalCost / route.totalDistance;
    
    if (costPerKm < 0.15) return { rating: 'Excellent', color: 'success' };
    if (costPerKm < 0.25) return { rating: 'Good', color: 'info' };
    if (costPerKm < 0.35) return { rating: 'Fair', color: 'warning' };
    return { rating: 'Poor', color: 'danger' };
  };

  return (
    <div>
      <Card className="mb-4">
        <Card.Header>
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="mb-0">
              <FaGasPump className="me-2" />
              Fuel Cost Calculator
            </h6>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              {showAdvanced ? 'Simple' : 'Advanced'} View
            </Button>
          </div>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col lg={6}>
              {/* Vehicle Specifications */}
              <h6 className="mb-3">Vehicle Specifications</h6>
              
              <Form.Group className="mb-3">
                <Form.Label>Vehicle Type</Form.Label>
                <Form.Select
                  value={vehicleSpecs.type}
                  onChange={(e) => handleVehicleSpecChange('type', e.target.value)}
                >
                  <option value="truck">Truck</option>
                  <option value="van">Van</option>
                  <option value="trailer">Trailer</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Fuel Type</Form.Label>
                <Form.Select
                  value={vehicleSpecs.fuelType}
                  onChange={(e) => handleFuelTypeChange(e.target.value as any)}
                >
                  <option value="diesel">Diesel</option>
                  <option value="gasoline">Gasoline</option>
                  <option value="electric">Electric</option>
                  <option value="hybrid">Hybrid</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>
                  Fuel Efficiency ({getFuelEfficiencyUnit(vehicleSpecs.fuelType)})
                </Form.Label>
                <Form.Control
                  type="number"
                  step="0.1"
                  value={vehicleSpecs.fuelEfficiency}
                  onChange={(e) => handleVehicleSpecChange('fuelEfficiency', parseFloat(e.target.value))}
                />
                <Form.Text className="text-muted">
                  {vehicleSpecs.fuelType === 'electric' 
                    ? 'Energy consumption per 100km' 
                    : 'Fuel consumption per 100km'}
                </Form.Text>
              </Form.Group>

              {showAdvanced && (
                <Form.Group className="mb-3">
                  <Form.Label>Total Vehicle Weight (kg)</Form.Label>
                  <Form.Control
                    type="number"
                    value={vehicleSpecs.weight}
                    onChange={(e) => handleVehicleSpecChange('weight', parseInt(e.target.value))}
                  />
                  <Form.Text className="text-muted">
                    Including vehicle, load, and trailer weight
                  </Form.Text>
                </Form.Group>
              )}
            </Col>

            <Col lg={6}>
              {/* Fuel Prices */}
              <h6 className="mb-3">Fuel Prices</h6>
              
              <Form.Group className="mb-3">
                <Form.Label>
                  {vehicleSpecs.fuelType.charAt(0).toUpperCase() + vehicleSpecs.fuelType.slice(1)} Price 
                  ({getFuelPriceUnit(vehicleSpecs.fuelType)})
                </Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  value={fuelPrices[vehicleSpecs.fuelType]}
                  onChange={(e) => handleFuelPriceChange(vehicleSpecs.fuelType, parseFloat(e.target.value))}
                />
              </Form.Group>

              {showAdvanced && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Diesel Price ($/L)</Form.Label>
                    <Form.Control
                      type="number"
                      step="0.01"
                      value={fuelPrices.diesel}
                      onChange={(e) => handleFuelPriceChange('diesel', parseFloat(e.target.value))}
                    />
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Gasoline Price ($/L)</Form.Label>
                    <Form.Control
                      type="number"
                      step="0.01"
                      value={fuelPrices.gasoline}
                      onChange={(e) => handleFuelPriceChange('gasoline', parseFloat(e.target.value))}
                    />
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Electricity Price ($/kWh)</Form.Label>
                    <Form.Control
                      type="number"
                      step="0.01"
                      value={fuelPrices.electric}
                      onChange={(e) => handleFuelPriceChange('electric', parseFloat(e.target.value))}
                    />
                  </Form.Group>
                </>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Calculation Results */}
      {loading ? (
        <Card>
          <Card.Body className="text-center py-4">
            <LoadingSpinner />
            <p className="mt-2">Calculating fuel costs...</p>
          </Card.Body>
        </Card>
      ) : calculation && (
        <Card className="mb-4">
          <Card.Header>
            <h6 className="mb-0">
              <FaCalculator className="me-2" />
              Fuel Cost Analysis
            </h6>
          </Card.Header>
          <Card.Body>
            {/* Summary Cards */}
            <Row className="mb-4">
              <Col md={3}>
                <div className="text-center p-3 bg-light rounded">
                  <FaGasPump className="text-primary mb-2" size={24} />
                  <div className="fw-bold">{formatFuelConsumption(calculation.totalConsumption, calculation.fuelType)}</div>
                  <small className="text-muted">Total Consumption</small>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-center p-3 bg-light rounded">
                  <FaDollarSign className="text-success mb-2" size={24} />
                  <div className="fw-bold">${calculation.totalCost.toFixed(2)}</div>
                  <small className="text-muted">Total Fuel Cost</small>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-center p-3 bg-light rounded">
                  <FaLeaf className="text-success mb-2" size={24} />
                  <div className="fw-bold">{formatEmissions(calculation.co2Emissions)}</div>
                  <small className="text-muted">CO₂ Emissions</small>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-center p-3 bg-light rounded">
                  <div className="text-info mb-2" style={{ fontSize: '24px' }}>⭐</div>
                  <div className="fw-bold">{getCostEfficiencyRating().rating}</div>
                  <small className="text-muted">Cost Efficiency</small>
                </div>
              </Col>
            </Row>

            {/* Detailed Breakdown */}
            {showAdvanced && (
              <Table responsive>
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Value</th>
                    <th>Unit</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Route Distance</td>
                    <td>{route.totalDistance.toFixed(1)}</td>
                    <td>km</td>
                    <td>Total route distance</td>
                  </tr>
                  <tr>
                    <td>Fuel Efficiency</td>
                    <td>{calculation.fuelEfficiency.toFixed(1)}</td>
                    <td>{getFuelEfficiencyUnit(calculation.fuelType)}</td>
                    <td>Vehicle fuel consumption rate</td>
                  </tr>
                  <tr>
                    <td>Fuel Price</td>
                    <td>{calculation.fuelPrice.toFixed(2)}</td>
                    <td>{getFuelPriceUnit(calculation.fuelType)}</td>
                    <td>Current fuel price</td>
                  </tr>
                  <tr>
                    <td>Cost per km</td>
                    <td>{(calculation.totalCost / route.totalDistance).toFixed(3)}</td>
                    <td>$/km</td>
                    <td>Fuel cost efficiency</td>
                  </tr>
                  <tr>
                    <td>CO₂ per km</td>
                    <td>{(calculation.co2Emissions / route.totalDistance).toFixed(2)}</td>
                    <td>kg/km</td>
                    <td>Environmental impact rate</td>
                  </tr>
                </tbody>
              </Table>
            )}

            {/* Environmental Impact */}
            <Alert variant="info" className="mb-0">
              <FaInfoCircle className="me-2" />
              <strong>Environmental Impact:</strong> {getEnvironmentalImpact()}
              <br />
              <strong>Cost Efficiency:</strong> ${(calculation.totalCost / route.totalDistance).toFixed(3)} per kilometer
            </Alert>
          </Card.Body>
        </Card>
      )}

      {/* Fuel Saving Tips */}
      <Alert variant="success">
        <strong>Fuel Saving Tips:</strong>
        <ul className="mb-0 mt-2">
          <li>Maintain steady speeds and avoid rapid acceleration</li>
          <li>Plan routes to minimize stop-and-go traffic</li>
          <li>Regular vehicle maintenance improves fuel efficiency</li>
          <li>Consider load distribution and aerodynamics</li>
          <li>Use cruise control on highways when possible</li>
        </ul>
      </Alert>
    </div>
  );
};

export default FuelCostCalculator;