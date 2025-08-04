import React, { useState } from 'react';
import { Table, Badge, Form, InputGroup, Button } from 'react-bootstrap';
import { FaSearch, FaStar, FaShieldAlt, FaClock, FaGasPump } from 'react-icons/fa';
import { DriverPerformance } from '../../../../services/analyticsService';

interface DriverPerformanceTableProps {
  data: DriverPerformance[];
}

const DriverPerformanceTable: React.FC<DriverPerformanceTableProps> = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof DriverPerformance>('onTimeRate');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const filteredData = data.filter(driver =>
    driver.driverName.toLowerCase().includes(searchTerm.toLowerCase())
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

  const handleSort = (field: keyof DriverPerformance) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getPerformanceBadge = (rate: number, type: 'onTime' | 'safety' | 'rating' | 'fuel') => {
    let variant = 'secondary';
    let threshold1 = 80;
    let threshold2 = 60;
    
    if (type === 'rating') {
      threshold1 = 4.5;
      threshold2 = 3.5;
    } else if (type === 'fuel') {
      threshold1 = 8;
      threshold2 = 6;
    }
    
    if (rate >= threshold1) variant = 'success';
    else if (rate >= threshold2) variant = 'warning';
    else variant = 'danger';
    
    return variant;
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-warning" />);
    }
    
    if (hasHalfStar) {
      stars.push(<FaStar key="half" className="text-warning" style={{ opacity: 0.5 }} />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} className="text-muted" />);
    }
    
    return stars;
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted">No driver performance data available</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h6>Driver Performance Metrics</h6>
          <small className="text-muted">Showing {sortedData.length} of {data.length} drivers</small>
        </div>
        <div style={{ width: '300px' }}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search drivers..."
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
                onClick={() => handleSort('driverName')}
              >
                Driver Name
                {sortField === 'driverName' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('totalTrips')}
              >
                <FaClock className="me-1" />
                Total Trips
                {sortField === 'totalTrips' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('onTimeRate')}
              >
                On-Time Rate
                {sortField === 'onTimeRate' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('fuelEfficiency')}
              >
                <FaGasPump className="me-1" />
                Fuel Efficiency
                {sortField === 'fuelEfficiency' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('safetyScore')}
              >
                <FaShieldAlt className="me-1" />
                Safety Score
                {sortField === 'safetyScore' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th 
                style={{ cursor: 'pointer' }}
                onClick={() => handleSort('customerRating')}
              >
                Customer Rating
                {sortField === 'customerRating' && (
                  <span className="ms-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th>Overall Performance</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((driver, index) => {
              const overallScore = (
                (driver.onTimeRate + driver.safetyScore + (driver.customerRating * 20) + (driver.fuelEfficiency * 10)) / 4
              );
              
              return (
                <tr key={index}>
                  <td>
                    <strong>{driver.driverName}</strong>
                    <br />
                    <small className="text-muted">ID: {driver.driverId}</small>
                  </td>
                  <td>
                    <span className="fw-bold">{driver.totalTrips}</span>
                    <br />
                    <small className="text-success">
                      {driver.onTimeDeliveries} on-time
                    </small>
                  </td>
                  <td>
                    <Badge bg={getPerformanceBadge(driver.onTimeRate, 'onTime')}>
                      {driver.onTimeRate.toFixed(1)}%
                    </Badge>
                    <br />
                    <small className="text-muted">
                      {driver.onTimeDeliveries}/{driver.totalTrips}
                    </small>
                  </td>
                  <td>
                    <Badge bg={getPerformanceBadge(driver.fuelEfficiency, 'fuel')}>
                      {driver.fuelEfficiency.toFixed(1)} MPG
                    </Badge>
                  </td>
                  <td>
                    <Badge bg={getPerformanceBadge(driver.safetyScore, 'safety')}>
                      {driver.safetyScore.toFixed(1)}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="me-2">
                        {renderStars(driver.customerRating)}
                      </div>
                      <Badge bg={getPerformanceBadge(driver.customerRating, 'rating')}>
                        {driver.customerRating.toFixed(1)}
                      </Badge>
                    </div>
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="progress me-2" style={{ width: '60px', height: '8px' }}>
                        <div
                          className={`progress-bar bg-${getPerformanceBadge(overallScore, 'onTime')}`}
                          style={{ width: `${Math.min(overallScore, 100)}%` }}
                        ></div>
                      </div>
                      <small>{overallScore.toFixed(0)}%</small>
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
              <h6>Average On-Time Rate</h6>
              <h4>{(data.reduce((sum, d) => sum + d.onTimeRate, 0) / data.length).toFixed(1)}%</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h6>Average Safety Score</h6>
              <h4>{(data.reduce((sum, d) => sum + d.safetyScore, 0) / data.length).toFixed(1)}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h6>Average Customer Rating</h6>
              <h4>{(data.reduce((sum, d) => sum + d.customerRating, 0) / data.length).toFixed(1)}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h6>Total Trips</h6>
              <h4>{data.reduce((sum, d) => sum + d.totalTrips, 0).toLocaleString()}</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverPerformanceTable;