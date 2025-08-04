import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { RevenueAnalytics, VehicleRevenue, RouteRevenue } from '../../types/financialAnalytics';

interface RevenueAnalyticsChartProps {
  data: RevenueAnalytics;
  chartType?: 'line' | 'bar' | 'pie';
  height?: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export const RevenueAnalyticsChart: React.FC<RevenueAnalyticsChartProps> = ({
  data,
  chartType = 'line',
  height = 300,
}) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  if (chartType === 'line') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data.revenueByPeriod}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
          />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip 
            formatter={(value: number) => [formatCurrency(value), 'Revenue']}
            labelFormatter={formatDate}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#0088FE" 
            strokeWidth={2}
            name="Revenue"
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data.revenueByPeriod}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
          />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip 
            formatter={(value: number) => [formatCurrency(value), 'Revenue']}
            labelFormatter={formatDate}
          />
          <Legend />
          <Bar 
            dataKey="value" 
            fill="#0088FE"
            name="Revenue"
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // Pie chart showing revenue distribution
  const pieData = data.revenueByVehicle.slice(0, 5).map((vehicle, index) => ({
    name: `${vehicle.make} ${vehicle.model} (${vehicle.licensePlate})`,
    value: vehicle.totalRevenue,
    color: COLORS[index % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => formatCurrency(value)} />
      </PieChart>
    </ResponsiveContainer>
  );
};

interface VehicleRevenueChartProps {
  data: VehicleRevenue[];
  height?: number;
}

export const VehicleRevenueChart: React.FC<VehicleRevenueChartProps> = ({
  data,
  height = 300,
}) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const chartData = data.map(vehicle => ({
    name: `${vehicle.make} ${vehicle.model}`,
    licensePlate: vehicle.licensePlate,
    revenue: vehicle.totalRevenue,
    trips: vehicle.tripsCompleted,
    avgRevenue: vehicle.averageRevenuePerTrip,
    utilization: vehicle.utilizationRate,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="licensePlate"
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'revenue') return [formatCurrency(value), 'Total Revenue'];
            if (name === 'avgRevenue') return [formatCurrency(value), 'Avg Revenue/Trip'];
            if (name === 'utilization') return [`${value.toFixed(1)}%`, 'Utilization Rate'];
            return [value, name];
          }}
          labelFormatter={(label) => `Vehicle: ${label}`}
        />
        <Legend />
        <Bar dataKey="revenue" fill="#0088FE" name="Total Revenue" />
      </BarChart>
    </ResponsiveContainer>
  );
};

interface RouteRevenueChartProps {
  data: RouteRevenue[];
  height?: number;
}

export const RouteRevenueChart: React.FC<RouteRevenueChartProps> = ({
  data,
  height = 300,
}) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const chartData = data.map(route => ({
    name: `${route.origin} → ${route.destination}`,
    revenue: route.totalRevenue,
    trips: route.tripCount,
    avgRevenue: route.averageRevenue,
    margin: route.profitMargin,
    demand: route.demandScore,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name"
          angle={-45}
          textAnchor="end"
          height={100}
          interval={0}
        />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'revenue') return [formatCurrency(value), 'Total Revenue'];
            if (name === 'avgRevenue') return [formatCurrency(value), 'Avg Revenue'];
            if (name === 'margin') return [`${value.toFixed(1)}%`, 'Profit Margin'];
            if (name === 'demand') return [value.toFixed(1), 'Demand Score'];
            return [value, name];
          }}
        />
        <Legend />
        <Bar dataKey="revenue" fill="#0088FE" name="Total Revenue" />
        <Bar dataKey="margin" fill="#00C49F" name="Profit Margin %" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RevenueAnalyticsChart;