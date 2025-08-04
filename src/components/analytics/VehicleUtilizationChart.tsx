import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Dropdown } from 'react-bootstrap';
import { FaTruck, FaChartBar, FaList } from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  getVehicleUtilization,
  formatPercentage,
  formatDistance,
  formatCurrency,
  getEfficiencyRating
} from '../../services/fleetAnalyticsService';
import {
  VehicleUtilization,
  FleetAnalyticsFilters,
  TimePeriod,
  EfficiencyRating
} from '../../types/fleetAnalytics';
import LoadingSpinner from '../ui/LoadingSpinner';

interface VehicleUtilizationChartProps {
  filters: FleetAnalyticsFilters;
  period: TimePeriod;
}

const VehicleUtilizationChart: React.FC<VehicleUtilizationChartProps> = ({
  filters,
  period
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<VehicleUtilization[]>([]);
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('table');
  const [sortBy, setSortBy] = useState<string>('utilizationRate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    fetchData();
  }, [filters, period]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getVehicleUtilization(filters, 20);
      setData(response.data);
    } catch (error: any) {
      toast.error('Failed to load vehicle utilization data');
    } finally {
      setLoading(false);
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const aValue = a[sortBy as keyof VehicleUtilization] as number;
    const bValue = b[sortBy as keyof VehicleUtilization] as number;
    
    if (sortOrder === 'asc') {
      return aValue - bValue;
    } else {
      return bValue - aValue;
    }
  });

  const getEfficiencyBadgeColor = (efficiency: EfficiencyRating): string => {
    switch (efficiency) {
      case EfficiencyRating.EXCELLENT: return 'success';
      case EfficiencyRating.GOOD: return 'primary';
      case EfficiencyRating.AVERAGE: return 'warning';
      case EfficiencyRating.POOR: return 'danger';
      case EfficiencyRating.CRITICAL: return 'dark';
      default: return 'secondary';
    }
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const renderTableView = () => (
    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
      <Table responsive hover size="sm">
        <thead>
          <tr>
            <th 
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('licensePlate')}
            >
              Vehicle {sortBy === 'licensePlate' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('utilizationRate')}
            >
              Utilization {sortBy === 'utilizationRate' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('milesdriven')}
            >
              Miles {sortBy === 'milesdriven' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('tripsCompleted')}
            >
              Trips {sortBy === 'tripsCompleted' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('revenueGenerated')}
            >
              Revenue {sortBy === 'revenueGenerated' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th>Efficiency</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((vehicle) => (
            <tr key={vehicle.vehicleId}>
              <td>
                <div>
                  <div className="fw-bold">{vehicle.licensePlate}</div>
                  <small className="text-muted">{vehicle.make} {vehicle.model}</small>
                </div>
              </td>
              <td>
                <div className="d-flex align-items-center">
                  <div className="me-2" style={{ width: '60px' }}>
                    <div 
                      className="progress" 
                      style={{ height: '8px' }}
                    >
                      <div 
                        className={`progress-bar ${
                          vehicle.utilizationRate >= 80 ? 'bg-success' :
                          vehicle.utilizationRate >= 60 ? 'bg-warning' : 'bg-danger'
                        }`}
                        style={{ width: `${vehicle.utilizationRate}%` }}
                      />
                    </div>
                  </div>
                  <span className="small">{formatPercentage(vehicle.utilizationRate)}</span>
                </div>
              </td>
              <td>{formatDistance(vehicle.milesdriven)}</td>
              <td>{vehicle.tripsCompleted}</td>
              <td>{formatCurrency(vehicle.revenueGenerated)}</td>
              <td>
                <Badge bg={getEfficiencyBadgeColor(vehicle.efficiency)}>
                  {vehicle.efficiency}
                </Badge>
              </td>
              <td>
                <Badge bg={vehicle.status === 'active' ? 'success' : 'secondary'}>
                  {vehicle.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );

  const renderChartView = () => (
    <div className="text-center py-5">
      <FaChartBar size={48} className="text-muted mb-3" />
      <p className="text-muted">Chart visualization will be implemented here using Chart.js or D3.js</p>
    </div>
  );

  return (
    <Card className="h-100">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h6 className="mb-0">
          <FaTruck className="me-2" />
          Vehicle Utilization
        </h6>
        <div className="d-flex gap-2">
          <Dropdown>
            <Dropdown.Toggle variant="outline-secondary" size="sm">
              Sort by {sortBy}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={() => handleSort('utilizationRate')}>
                Utilization Rate
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleSort('milesdriven')}>
                Miles Driven
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleSort('tripsCompleted')}>
                Trips Completed
              </Dropdown.Item>
              <Dropdown.Item onClick={() => handleSort('revenueGenerated')}>
                Revenue Generated
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
          <Button
            variant={viewMode === 'table' ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => setViewMode('table')}
          >
            <FaList />
          </Button>
          <Button
            variant={viewMode === 'chart' ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => setViewMode('chart')}
          >
            <FaChartBar />
          </Button>
        </div>
      </Card.Header>
      <Card.Body className="p-0">
        {loading ? (
          <div className="text-center py-5">
            <LoadingSpinner />
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-5">
            <FaTruck size={48} className="text-muted mb-3" />
            <p className="text-muted">No vehicle utilization data available</p>
          </div>
        ) : (
          <>
            {viewMode === 'table' ? renderTableView() : renderChartView()}
          </>
        )}
      </Card.Body>
      {data.length > 0 && (
        <Card.Footer className="text-muted small">
          Showing {data.length} vehicles • Average utilization: {
            formatPercentage(data.reduce((sum, v) => sum + v.utilizationRate, 0) / data.length)
          }
        </Card.Footer>
      )}
    </Card>
  );
};

export default VehicleUtilizationChart;