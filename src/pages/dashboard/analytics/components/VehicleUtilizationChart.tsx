import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { VehicleUtilization } from '../../../../services/analyticsService';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface VehicleUtilizationChartProps {
  data: VehicleUtilization[];
  detailed?: boolean;
}

const VehicleUtilizationChart: React.FC<VehicleUtilizationChartProps> = ({ data, detailed = false }) => {
  const chartData = {
    labels: data.map(item => item.vehicleName),
    datasets: [
      {
        label: 'Utilization Rate (%)',
        data: data.map(item => item.utilizationRate),
        backgroundColor: data.map(item => {
          if (item.utilizationRate >= 80) return 'rgba(40, 167, 69, 0.8)';
          if (item.utilizationRate >= 60) return 'rgba(255, 193, 7, 0.8)';
          return 'rgba(220, 53, 69, 0.8)';
        }),
        borderColor: data.map(item => {
          if (item.utilizationRate >= 80) return 'rgba(40, 167, 69, 1)';
          if (item.utilizationRate >= 60) return 'rgba(255, 193, 7, 1)';
          return 'rgba(220, 53, 69, 1)';
        }),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: detailed,
        text: 'Vehicle Utilization Rates',
      },
      tooltip: {
        callbacks: {
          afterLabel: (context: any) => {
            const index = context.dataIndex;
            const vehicle = data[index];
            return [
              `Total Trips: ${vehicle.totalTrips}`,
              `Total Mileage: ${vehicle.totalMileage.toLocaleString()} miles`,
              `Active Hours: ${vehicle.activeHours}`,
              `Idle Hours: ${vehicle.idleHours}`
            ];
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value: any) {
            return value + '%';
          }
        }
      },
    },
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted">No vehicle utilization data available</p>
      </div>
    );
  }

  return (
    <div>
      <Bar data={chartData} options={options} />
      
      {detailed && (
        <div className="mt-4">
          <h6>Vehicle Details</h6>
          <div className="table-responsive">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Utilization</th>
                  <th>Trips</th>
                  <th>Mileage</th>
                  <th>Active Hours</th>
                  <th>Idle Hours</th>
                </tr>
              </thead>
              <tbody>
                {data.map((vehicle, index) => (
                  <tr key={index}>
                    <td>{vehicle.vehicleName}</td>
                    <td>
                      <span className={`badge bg-${
                        vehicle.utilizationRate >= 80 ? 'success' :
                        vehicle.utilizationRate >= 60 ? 'warning' : 'danger'
                      }`}>
                        {vehicle.utilizationRate.toFixed(1)}%
                      </span>
                    </td>
                    <td>{vehicle.totalTrips}</td>
                    <td>{vehicle.totalMileage.toLocaleString()}</td>
                    <td>{vehicle.activeHours}</td>
                    <td>{vehicle.idleHours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleUtilizationChart;