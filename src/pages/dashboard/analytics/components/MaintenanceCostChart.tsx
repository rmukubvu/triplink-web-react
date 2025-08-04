import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { MaintenanceCost } from '../../../../services/analyticsService';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface MaintenanceCostChartProps {
  data: MaintenanceCost[];
}

const MaintenanceCostChart: React.FC<MaintenanceCostChartProps> = ({ data }) => {
  const totalPreventive = data.reduce((sum, item) => sum + item.preventiveCost, 0);
  const totalRepair = data.reduce((sum, item) => sum + item.repairCost, 0);

  const pieData = {
    labels: ['Preventive Maintenance', 'Repair Costs'],
    datasets: [
      {
        data: [totalPreventive, totalRepair],
        backgroundColor: [
          'rgba(40, 167, 69, 0.8)',
          'rgba(220, 53, 69, 0.8)',
        ],
        borderColor: [
          'rgba(40, 167, 69, 1)',
          'rgba(220, 53, 69, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: data.map(item => item.vehicleName),
    datasets: [
      {
        label: 'Preventive',
        data: data.map(item => item.preventiveCost),
        backgroundColor: 'rgba(40, 167, 69, 0.8)',
        borderColor: 'rgba(40, 167, 69, 1)',
        borderWidth: 1,
      },
      {
        label: 'Repair',
        data: data.map(item => item.repairCost),
        backgroundColor: 'rgba(220, 53, 69, 0.8)',
        borderColor: 'rgba(220, 53, 69, 1)',
        borderWidth: 1,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Maintenance Cost Breakdown',
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const total = totalPreventive + totalRepair;
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.label}: $${context.parsed.toLocaleString()} (${percentage}%)`;
          }
        }
      }
    },
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Maintenance Costs by Vehicle',
      },
      tooltip: {
        callbacks: {
          afterLabel: (context: any) => {
            const index = context.dataIndex;
            const vehicle = data[index];
            return [
              `Total Cost: $${vehicle.totalCost.toLocaleString()}`,
              `Last Maintenance: ${new Date(vehicle.lastMaintenanceDate).toLocaleDateString()}`,
              `Next Maintenance: ${new Date(vehicle.nextMaintenanceDate).toLocaleDateString()}`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
        ticks: {
          callback: function(value: any) {
            return '$' + value.toLocaleString();
          }
        }
      },
    },
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted">No maintenance cost data available</p>
      </div>
    );
  }

  return (
    <div>
      <div className="row">
        <div className="col-md-4">
          <Doughnut data={pieData} options={pieOptions} />
        </div>
        <div className="col-md-8">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
      
      <div className="mt-4">
        <h6>Maintenance Schedule & Costs</h6>
        <div className="table-responsive">
          <table className="table table-sm">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Total Cost</th>
                <th>Preventive</th>
                <th>Repair</th>
                <th>Last Maintenance</th>
                <th>Next Maintenance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((vehicle, index) => {
                const nextDate = new Date(vehicle.nextMaintenanceDate);
                const today = new Date();
                const daysUntilMaintenance = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                
                return (
                  <tr key={index}>
                    <td>{vehicle.vehicleName}</td>
                    <td>${vehicle.totalCost.toLocaleString()}</td>
                    <td>${vehicle.preventiveCost.toLocaleString()}</td>
                    <td>${vehicle.repairCost.toLocaleString()}</td>
                    <td>{new Date(vehicle.lastMaintenanceDate).toLocaleDateString()}</td>
                    <td>{nextDate.toLocaleDateString()}</td>
                    <td>
                      <span className={`badge bg-${
                        daysUntilMaintenance < 0 ? 'danger' :
                        daysUntilMaintenance <= 7 ? 'warning' : 'success'
                      }`}>
                        {daysUntilMaintenance < 0 ? 'Overdue' :
                         daysUntilMaintenance <= 7 ? `Due in ${daysUntilMaintenance} days` : 'On Schedule'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="row mt-3">
          <div className="col-md-3">
            <div className="card bg-light">
              <div className="card-body text-center">
                <h6>Total Maintenance</h6>
                <h4>${(totalPreventive + totalRepair).toLocaleString()}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h6>Preventive</h6>
                <h4>${totalPreventive.toLocaleString()}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-danger text-white">
              <div className="card-body text-center">
                <h6>Repair</h6>
                <h4>${totalRepair.toLocaleString()}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body text-center">
                <h6>Avg per Vehicle</h6>
                <h4>${((totalPreventive + totalRepair) / data.length).toLocaleString()}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceCostChart;