import React from 'react';
import {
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
  LineChart,
  Line,
  ComposedChart,
} from 'recharts';
import { 
  CostAnalytics, 
  CostCategory, 
  VehicleCost, 
  TripCost,
  CostCategoryType,
  EfficiencyRating 
} from '../../types/financialAnalytics';

interface CostAnalyticsChartProps {
  data: CostAnalytics;
  chartType?: 'bar' | 'pie' | 'line' | 'composed';
  height?: number;
}

const COLORS = ['#FF8042', '#FFBB28', '#00C49F', '#0088FE', '#8884D8', '#82CA9D'];

const EFFICIENCY_COLORS = {
  [EfficiencyRating.EXCELLENT]: '#00C49F',
  [EfficiencyRating.GOOD]: '#0088FE',
  [EfficiencyRating.AVERAGE]: '#FFBB28',
  [EfficiencyRating.POOR]: '#FF8042',
  [EfficiencyRating.CRITICAL]: '#FF0000',
};

export const CostAnalyticsChart: React.FC<CostAnalyticsChartProps> = ({
  data,
  chartType = 'bar',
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

  if (chartType === 'pie') {
    const pieData = data.costsByCategory.map((category, index) => ({
      name: category.category.replace('_', ' ').toUpperCase(),
      value: category.amount,
      percentage: category.percentage,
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
            label={({ name, percentage }) => `${name}: ${percentage.toFixed(1)}%`}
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
  }

  if (chartType === 'line') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data.costTrends}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
          />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip 
            formatter={(value: number) => [formatCurrency(value), 'Cost']}
            labelFormatter={formatDate}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#FF8042" 
            strokeWidth={2}
            name="Total Costs"
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === 'composed') {
    const composedData = data.costsByCategory.map(category => ({
      name: category.category.replace('_', ' ').toUpperCase(),
      amount: category.amount,
      budget: category.budget,
      variance: category.variance,
      percentage: category.percentage,
    }));

    return (
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={composedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="name"
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip 
            formatter={(value: number, name: string) => {
              if (name === 'variance') {
                const sign = value >= 0 ? '+' : '';
                return [`${sign}${formatCurrency(value)}`, 'Budget Variance'];
              }
              return [formatCurrency(value), name];
            }}
          />
          <Legend />
          <Bar dataKey="amount" fill="#FF8042" name="Actual Cost" />
          <Bar dataKey="budget" fill="#0088FE" name="Budgeted Cost" />
          <Line type="monotone" dataKey="variance" stroke="#00C49F" name="Variance" />
        </ComposedChart>
      </ResponsiveContainer>
    );
  }

  // Default bar chart
  const chartData = data.costsByCategory.map(category => ({
    name: category.category.replace('_', ' ').toUpperCase(),
    amount: category.amount,
    percentage: category.percentage,
    trend: category.trend,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name"
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'amount') return [formatCurrency(value), 'Cost'];
            if (name === 'percentage') return [`${value.toFixed(1)}%`, 'Percentage'];
            if (name === 'trend') return [`${value > 0 ? '+' : ''}${value.toFixed(1)}%`, 'Trend'];
            return [value, name];
          }}
        />
        <Legend />
        <Bar dataKey="amount" fill="#FF8042" name="Cost Amount" />
      </BarChart>
    </ResponsiveContainer>
  );
};

interface VehicleCostChartProps {
  data: VehicleCost[];
  height?: number;
}

export const VehicleCostChart: React.FC<VehicleCostChartProps> = ({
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
    name: vehicle.licensePlate,
    totalCost: vehicle.totalCost,
    fuelCost: vehicle.fuelCost,
    maintenanceCost: vehicle.maintenanceCost,
    insuranceCost: vehicle.insuranceCost,
    depreciationCost: vehicle.depreciationCost,
    operatingCost: vehicle.operatingCost,
    costPerMile: vehicle.costPerMile,
    efficiency: vehicle.costEfficiency,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'costPerMile') return [`$${value.toFixed(2)}/mile`, 'Cost per Mile'];
            return [formatCurrency(value), name.replace(/([A-Z])/g, ' $1').trim()];
          }}
        />
        <Legend />
        <Bar dataKey="fuelCost" stackId="a" fill="#FF8042" name="Fuel" />
        <Bar dataKey="maintenanceCost" stackId="a" fill="#FFBB28" name="Maintenance" />
        <Bar dataKey="insuranceCost" stackId="a" fill="#00C49F" name="Insurance" />
        <Bar dataKey="depreciationCost" stackId="a" fill="#0088FE" name="Depreciation" />
        <Bar dataKey="operatingCost" stackId="a" fill="#8884D8" name="Operating" />
      </BarChart>
    </ResponsiveContainer>
  );
};

interface TripCostChartProps {
  data: TripCost[];
  height?: number;
}

export const TripCostChart: React.FC<TripCostChartProps> = ({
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

  const chartData = data.map(trip => ({
    name: trip.route,
    totalCost: trip.totalCost,
    fuelCost: trip.fuelCost,
    driverCost: trip.driverCost,
    vehicleCost: trip.vehicleCost,
    overheadCost: trip.overheadCost,
    profitMargin: trip.profitMargin,
    costPerMile: trip.costPerMile,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name"
          angle={-45}
          textAnchor="end"
          height={100}
          interval={0}
        />
        <YAxis yAxisId="cost" orientation="left" tickFormatter={formatCurrency} />
        <YAxis yAxisId="margin" orientation="right" tickFormatter={(value) => `${value}%`} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'profitMargin') return [`${value.toFixed(1)}%`, 'Profit Margin'];
            if (name === 'costPerMile') return [`$${value.toFixed(2)}/mile`, 'Cost per Mile'];
            return [formatCurrency(value), name.replace(/([A-Z])/g, ' $1').trim()];
          }}
        />
        <Legend />
        <Bar yAxisId="cost" dataKey="fuelCost" stackId="a" fill="#FF8042" name="Fuel" />
        <Bar yAxisId="cost" dataKey="driverCost" stackId="a" fill="#FFBB28" name="Driver" />
        <Bar yAxisId="cost" dataKey="vehicleCost" stackId="a" fill="#00C49F" name="Vehicle" />
        <Bar yAxisId="cost" dataKey="overheadCost" stackId="a" fill="#0088FE" name="Overhead" />
        <Line yAxisId="margin" type="monotone" dataKey="profitMargin" stroke="#8884D8" name="Profit Margin %" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

interface CostOptimizationChartProps {
  data: any[];
  height?: number;
}

export const CostOptimizationChart: React.FC<CostOptimizationChartProps> = ({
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

  const chartData = data.map(opportunity => ({
    name: opportunity.category,
    currentCost: opportunity.currentCost,
    optimizedCost: opportunity.optimizedCost,
    savings: opportunity.savings,
    savingsPercentage: opportunity.savingsPercentage,
    confidence: opportunity.confidence,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name"
          angle={-45}
          textAnchor="end"
          height={100}
        />
        <YAxis yAxisId="cost" orientation="left" tickFormatter={formatCurrency} />
        <YAxis yAxisId="percentage" orientation="right" tickFormatter={(value) => `${value}%`} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'savingsPercentage') return [`${value.toFixed(1)}%`, 'Savings %'];
            if (name === 'confidence') return [`${value}%`, 'Confidence'];
            return [formatCurrency(value), name.replace(/([A-Z])/g, ' $1').trim()];
          }}
        />
        <Legend />
        <Bar yAxisId="cost" dataKey="currentCost" fill="#FF8042" name="Current Cost" />
        <Bar yAxisId="cost" dataKey="optimizedCost" fill="#00C49F" name="Optimized Cost" />
        <Bar yAxisId="cost" dataKey="savings" fill="#0088FE" name="Potential Savings" />
        <Line yAxisId="percentage" type="monotone" dataKey="confidence" stroke="#8884D8" name="Confidence %" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default CostAnalyticsChart;