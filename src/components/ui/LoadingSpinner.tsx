import React from 'react';
import { Spinner } from 'react-bootstrap';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: string;
  fullPage?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  variant = 'primary',
  fullPage = false
}) => {
  const getSpinnerSize = () => {
    switch (size) {
      case 'sm':
        return { width: '1.5rem', height: '1.5rem' };
      case 'lg':
        return { width: '3rem', height: '3rem' };
      default:
        return { width: '2rem', height: '2rem' };
    }
  };

  const spinnerStyle = getSpinnerSize();

  if (fullPage) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Spinner animation="border" variant={variant} style={spinnerStyle} />
      </div>
    );
  }

  return <Spinner animation="border" variant={variant} style={spinnerStyle} />;
};

export default LoadingSpinner;