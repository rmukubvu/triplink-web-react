import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { FuelConsumption } from '../../../../services/analyticsService';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface FuelConsumptionChartProps {
  data: FuelConsumption[];
  detailed?: boolean;
}

const FuelConsumptionChart: React.FC<FuelConsumptionChartProps> = ({ data, detailed = false }) => {
  const chartData = {
    labels: data.map(item => item.vehicleName),
    datasets: [
      {
        label: 'Fuel Efficiency (MPG)',
        data: data.map(item => item.fuelEfficiency),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        yAxisID: 'y',
      },
      {
        label: 'Fuel Cost ($)',
        data: data.map(item => item.fuelCost),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        yAxisID: 'y1',
      },
    ],
  };

  const options = {
    responsive: true,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: detailed,
        text: 'Fuel Consumption Analysis',
      },
      tooltip: {
        callbacks: {
          afterLabel: (context: any) => {
            const index = context.dataIndex;
            const vehicle = data[index];
            return [
              `Total Fuel: ${vehicle.fuelConsumed.toFixed(1)} gallons`,
              `Mileage: ${vehicle.mileage.toLocaleString()} miles`,
              `Period: ${vehicle.period}`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Vehicles'
        }
      },
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: {
          display: true,
          text: 'Fuel Efficiency (MPG)'
        },
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        title: {
          display: true,
          text: 'Fuel Cost ($)'
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted">No fuel consumption data available</p>
      </div>
    );
  }

  return (
    <div>
      <Line data={chartData} options={options} />
      
      {detailed && (
        <div className="mt-4">
          <h6>Fuel Consumption Details</h6>
          <div className="table-responsive">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Fuel Consumed</th>
                  <th>Mileage</th>
                  <th>Efficiency (MPG)</th>
                  <th>Fuel Cost</th>
                  <th>Cost per Mile</th>
                </tr>
              </thead>
              <tbody>
                {data.map((vehicle, index) => (
                  <tr key={index}>
                    <td>{vehicle.vehicleName}</td>
                    <td>{vehicle.fuelConsumed.toFixed(1)} gal</td>
                    <td>{vehicle.mileage.toLocaleString()} mi</td>
                    <td>
                      <span className={`badge bg-${
                        vehicle.fuelEfficiency >= 8 ? 'success' :
                        vehicle.fuelEfficiency >= 6 ? 'warning' : 'danger'
                      }`}>
                        {vehicle.fuelEfficiency.toFixed(1)} MPG
                      </span>
                    </td>
                    <td>${vehicle.fuelCost.toFixed(2)}</td>
                    <td>${(vehicle.fuelCost / vehicle.mileage).toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="row mt-3">
            <div className="col-md-4">
              <div className="card bg-light">
                <div className="card-body text-center">
                  <h6>Total Fuel Consumed</h6>
                  <h4>{data.reduce((sum, item) => sum + item.fuelConsumed, 0).toFixed(1)} gal</h4>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-light">
                <div className="card-body text-center">
                  <h6>Total Fuel Cost</h6>
                  <h4>${data.reduce((sum, item) => sum + item.fuelCost, 0).toFixed(2)}</h4>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-light">
                <div className="card-body text-center">
                  <h6>Fleet Average MPG</h6>
                  <h4>{(data.reduce((sum, item) => sum + item.fuelEfficiency, 0) / data.length).toFixed(1)}</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FuelConsumptionChart;