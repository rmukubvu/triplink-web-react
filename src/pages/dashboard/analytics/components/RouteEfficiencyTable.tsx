import React, { useState } from 'react';
import { Table, Badge, Form, InputGroup, Button, ProgressBar } from 'react-bootstrap';
import { FaSearch, FaRoute, FaClock, FaGasPump, FaExclamationTriangle } from 'react-icons/fa';
import { RouteEfficiency } from '../../../../services/analyticsService';

interface RouteEfficiencyTableProps {
  data: RouteEfficiency[];
}

const RouteEfficiencyTable: React.FC<RouteEfficiencyTableProps> = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof RouteEfficiency>('efficiencyRate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const filteredData = data.filter(route =>
    route.routeName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    return 0;
  });

  const handleSort = (field: keyof RouteEfficiency) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getEfficiencyBadge = (rate: number) => {
    if (rate >= 90) return 'success';
    if (rate >= 75) return 'warning';
    return 'danger';
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getDelayRate = (route: RouteEfficiency) => {
    return route.totalTrips > 0 ? (route.delays / route.totalTrips) * 100 : 0;
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted">No route efficiency data available</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h6>Route Efficiency Analysis</h6>
          <small className="text-muted">Showing {sortedData.length} of {data.length} routes</small>
        </div>
        <div style={{ width: '300px' }}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search routes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-secondary">
              <FaSearch />
            </Button>
          </InputGroup>
        </div>
      </div>

      <div className="table-responsive">
        <Table hover>
          <thead>
            <tr>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('routeName')}
              >
                <FaRoute className="me-1" />
                Route Name
                {sortField === 'routeName' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('totalTrips')}
              >
                Total Trips
                {sortField === 'totalTrips' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('efficiencyRate')}
              >
                Efficiency Rate
                {sortField === 'efficiencyRate' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('averageTime')}
              >
                <FaClock className="me-1" />
                Time Performance
                {sortField === 'averageTime' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('fuelConsumption')}
              >
                <FaGasPump className="me-1" />
                Fuel Usage
                {sortField === 'fuelConsumption' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('delays')}
              >
                <FaExclamationTriangle className="me-1" />
                Delays
                {sortField === 'delays' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th>Performance Score</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((route, index) => {
              const delayRate = getDelayRate(route);
              const timeVariance = ((route.averageTime - route.plannedTime) / route.plannedTime) * 100;
              
              return (
                <tr key={index}>
                  <td>
                    <strong>{route.routeName}</strong>
                    <br />
                    <small className="text-muted">ID: {route.routeId}</small>
                  </td>
                  <td>
                    <span className="fw-bold">{route.totalTrips}</span>
                    <br />
                    <small className="text-muted">completed</small>
                  </td>
                  <td>
                    <Badge bg={getEfficiencyBadge(route.efficiencyRate)}>
                      {route.efficiencyRate.toFixed(1)}%
                    </Badge>
                    <br />
                    <ProgressBar 
                      now={route.efficiencyRate} 
                      variant={getEfficiencyBadge(route.efficiencyRate)}
                      style={{ height: '4px', marginTop: '4px' }}
                    />
                  </td>
                  <td>
                    <div>
                      <strong>{formatTime(route.averageTime)}</strong>
                      <br />
                      <small className="text-muted">
                        Planned: {formatTime(route.plannedTime)}
                      </small>
                      <br />
                      <small className={timeVariance > 10 ? 'text-danger' : timeVariance > 0 ? 'text-warning' : 'text-success'}>
                        {timeVariance > 0 ? '+' : ''}{timeVariance.toFixed(1)}%
                      </small>
                    </div>
                  </td>
                  <td>
                    <span className="fw-bold">{route.fuelConsumption.toFixed(1)} gal</span>
                    <br />
                    <small className="text-muted">
                      {(route.fuelConsumption / route.totalTrips).toFixed(1)} per trip
                    </small>
                  </td>
                  <td>
                    <span className="fw-bold text-danger">{route.delays}</span>
                    <br />
                    <small className={delayRate > 20 ? 'text-danger' : delayRate > 10 ? 'text-warning' : 'text-success'}>
                      {delayRate.toFixed(1)}% rate
                    </small>
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                        <div
                          className={`progress-bar bg-${getEfficiencyBadge(route.efficiencyRate)}`}
                          style={{ width: `${Math.min(route.efficiencyRate, 100)}%` }}
                        ></div>
                      </div>
                      <small>{route.efficiencyRate.toFixed(0)}%</small>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>

      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h6>Average Efficiency</h6>
              <h4>{(data.reduce((sum, r) => sum + r.efficiencyRate, 0) / data.length).toFixed(1)}%</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h6>Total Trips</h6>
              <h4>{data.reduce((sum, r) => sum + r.totalTrips, 0).toLocaleString()}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h6>Total Delays</h6>
              <h4 className="text-danger">{data.reduce((sum, r) => sum + r.delays, 0)}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h6>Fuel Consumed</h6>
              <h4>{data.reduce((sum, r) => sum + r.fuelConsumption, 0).toFixed(1)} gal</h4>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h6>Route Performance Insights</h6>
        <div className="row">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0 text-success">Top Performing Routes</h6>
              </div>
              <div className="card-body">
                {sortedData
                  .filter(r => r.efficiencyRate >= 90)
                  .slice(0, 3)
                  .map((route, index) => (
                    <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                      <span>{route.routeName}</span>
                      <Badge bg="success">{route.efficiencyRate.toFixed(1)}%</Badge>
                    </div>
                  ))}
                {sortedData.filter(r => r.efficiencyRate >= 90).length === 0 && (
                  <p className="text-muted mb-0">No routes with 90%+ efficiency</p>
                )}
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0 text-danger">Routes Needing Attention</h6>
              </div>
              <div className="card-body">
                {sortedData
                  .filter(r => r.efficiencyRate < 75)
                  .slice(0, 3)
                  .map((route, index) => (
                    <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                      <span>{route.routeName}</span>
                      <Badge bg="danger">{route.efficiencyRate.toFixed(1)}%</Badge>
                    </div>
                  ))}
                {sortedData.filter(r => r.efficiencyRate < 75).length === 0 && (
                  <p className="text-muted mb-0">All routes performing well</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteEfficiencyTable;