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
  LineChart,
  Line,
  ComposedChart,
  ScatterChart,
  Scatter,
  Area,
  AreaChart,
} from 'recharts';
import { 
  ProfitabilityAnalysis,
  VehicleProfitability,
  RouteProfitability,
  CustomerProfitability,
  CustomerProfitabilityTier,
  DemandLevel 
} from '../../types/financialAnalytics';

interface ProfitabilityAnalyticsChartProps {
  data: ProfitabilityAnalysis;
  chartType?: 'bar' | 'line' | 'area' | 'composed';
  height?: number;
}

const PROFITABILITY_COLORS = {
  [CustomerProfitabilityTier.PLATINUM]: '#FFD700',
  [CustomerProfitabilityTier.GOLD]: '#FFA500',
  [CustomerProfitabilityTier.SILVER]: '#C0C0C0',
  [CustomerProfitabilityTier.BRONZE]: '#CD7F32',
  [CustomerProfitabilityTier.UNPROFITABLE]: '#FF4444',
};

const DEMAND_COLORS = {
  [DemandLevel.LOW]: '#FF8042',
  [DemandLevel.MEDIUM]: '#FFBB28',
  [DemandLevel.HIGH]: '#00C49F',
  [DemandLevel.PEAK]: '#0088FE',
};

export const ProfitabilityAnalyticsChart: React.FC<ProfitabilityAnalyticsChartProps> = ({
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

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  if (chartType === 'line') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data.profitTrends}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
          />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip 
            formatter={(value: number) => [formatCurrency(value), 'Profit']}
            labelFormatter={formatDate}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#00C49F" 
            strokeWidth={2}
            name="Profit Trend"
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === 'area') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data.profitTrends}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
          />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip 
            formatter={(value: number) => [formatCurrency(value), 'Profit']}
            labelFormatter={formatDate}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#00C49F" 
            fill="#00C49F"
            fillOpacity={0.3}
            name="Profit"
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === 'composed') {
    const composedData = [
      {
        name: 'Gross Profit',
        value: data.grossProfit,
        margin: data.grossMargin,
      },
      {
        name: 'Net Profit',
        value: data.netProfit,
        margin: data.netMargin,
      },
      {
        name: 'Operating Profit',
        value: data.netProfit * (data.operatingMargin / data.netMargin),
        margin: data.operatingMargin,
      },
    ];

    return (
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={composedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="profit" orientation="left" tickFormatter={formatCurrency} />
          <YAxis yAxisId="margin" orientation="right" tickFormatter={formatPercentage} />
          <Tooltip 
            formatter={(value: number, name: string) => {
              if (name === 'margin') return [formatPercentage(value), 'Margin'];
              return [formatCurrency(value), 'Profit'];
            }}
          />
          <Legend />
          <Bar yAxisId="profit" dataKey="value" fill="#00C49F" name="Profit Amount" />
          <Line yAxisId="margin" type="monotone" dataKey="margin" stroke="#0088FE" name="Margin %" />
        </ComposedChart>
      </ResponsiveContainer>
    );
  }

  // Default overview chart
  const overviewData = [
    { name: 'Gross Profit', value: data.grossProfit, margin: data.grossMargin },
    { name: 'Net Profit', value: data.netProfit, margin: data.netMargin },
    { name: 'EBITDA', value: data.ebitda, margin: data.operatingMargin },
  ];

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={overviewData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'margin') return [formatPercentage(value), 'Margin'];
            return [formatCurrency(value), 'Amount'];
          }}
        />
        <Legend />
        <Bar dataKey="value" fill="#00C49F" name="Profit Amount" />
      </BarChart>
    </ResponsiveContainer>
  );
};

interface VehicleProfitabilityChartProps {
  data: VehicleProfitability[];
  height?: number;
}

export const VehicleProfitabilityChart: React.FC<VehicleProfitabilityChartProps> = ({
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
    revenue: vehicle.revenue,
    costs: vehicle.costs,
    profit: vehicle.profit,
    margin: vehicle.margin,
    roi: vehicle.roi,
    utilization: vehicle.utilizationRate,
    profitPerMile: vehicle.profitPerMile,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis yAxisId="amount" orientation="left" tickFormatter={formatCurrency} />
        <YAxis yAxisId="percentage" orientation="right" tickFormatter={(value) => `${value}%`} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'margin' || name === 'roi') return [`${value.toFixed(1)}%`, name.toUpperCase()];
            if (name === 'utilization') return [`${value.toFixed(1)}%`, 'Utilization'];
            if (name === 'profitPerMile') return [`$${value.toFixed(2)}/mile`, 'Profit per Mile'];
            return [formatCurrency(value), name.charAt(0).toUpperCase() + name.slice(1)];
          }}
        />
        <Legend />
        <Bar yAxisId="amount" dataKey="revenue" fill="#0088FE" name="Revenue" />
        <Bar yAxisId="amount" dataKey="costs" fill="#FF8042" name="Costs" />
        <Bar yAxisId="amount" dataKey="profit" fill="#00C49F" name="Profit" />
        <Line yAxisId="percentage" type="monotone" dataKey="margin" stroke="#8884D8" name="Margin %" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

interface RouteProfitabilityChartProps {
  data: RouteProfitability[];
  height?: number;
}

export const RouteProfitabilityChart: React.FC<RouteProfitabilityChartProps> = ({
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
    name: route.route,
    revenue: route.revenue,
    costs: route.costs,
    profit: route.profit,
    margin: route.margin,
    frequency: route.frequency,
    demandLevel: route.demandLevel,
    competitiveness: route.competitiveness,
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
        <YAxis yAxisId="amount" orientation="left" tickFormatter={formatCurrency} />
        <YAxis yAxisId="percentage" orientation="right" tickFormatter={(value) => `${value}%`} />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'margin') return [`${value.toFixed(1)}%`, 'Margin'];
            if (name === 'competitiveness') return [`${value.toFixed(1)}%`, 'Competitiveness'];
            if (name === 'frequency') return [value, 'Trips per Month'];
            return [formatCurrency(value), name.charAt(0).toUpperCase() + name.slice(1)];
          }}
        />
        <Legend />
        <Bar yAxisId="amount" dataKey="profit" fill="#00C49F" name="Profit" />
        <Line yAxisId="percentage" type="monotone" dataKey="margin" stroke="#0088FE" name="Margin %" />
        <Line yAxisId="percentage" type="monotone" dataKey="competitiveness" stroke="#FF8042" name="Competitiveness %" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

interface CustomerProfitabilityChartProps {
  data: CustomerProfitability[];
  height?: number;
}

export const CustomerProfitabilityChart: React.FC<CustomerProfitabilityChartProps> = ({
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

  const chartData = data.map(customer => ({
    name: customer.customerName,
    revenue: customer.revenue,
    costs: customer.costs,
    profit: customer.profit,
    margin: customer.margin,
    lifetimeValue: customer.lifetimeValue,
    acquisitionCost: customer.acquisitionCost,
    profitability: customer.profitability,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="revenue" 
          name="Revenue"
          tickFormatter={formatCurrency}
        />
        <YAxis 
          dataKey="margin" 
          name="Margin"
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip 
          formatter={(value: number, name: string) => {
            if (name === 'Margin') return [`${value.toFixed(1)}%`, 'Profit Margin'];
            return [formatCurrency(value), name];
          }}
          labelFormatter={() => ''}
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-white p-3 border rounded shadow">
                  <p className="font-semibold">{data.name}</p>
                  <p>Revenue: {formatCurrency(data.revenue)}</p>
                  <p>Profit: {formatCurrency(data.profit)}</p>
                  <p>Margin: {data.margin.toFixed(1)}%</p>
                  <p>LTV: {formatCurrency(data.lifetimeValue)}</p>
                  <p className="capitalize">Tier: {data.profitability}</p>
                </div>
              );
            }
            return null;
          }}
        />
        <Scatter 
          dataKey="margin" 
          fill={(entry: any) => PROFITABILITY_COLORS[entry.profitability] || '#8884d8'}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

interface ProfitabilityMatrixProps {
  data: CustomerProfitability[];
  height?: number;
}

export const ProfitabilityMatrix: React.FC<ProfitabilityMatrixProps> = ({
  data,
  height = 400,
}) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const matrixData = data.map(customer => ({
    x: customer.revenue,
    y: customer.margin,
    z: customer.lifetimeValue,
    name: customer.customerName,
    profitability: customer.profitability,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="x" 
          name="Revenue"
          tickFormatter={formatCurrency}
        />
        <YAxis 
          dataKey="y" 
          name="Margin %"
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip 
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-white p-3 border rounded shadow">
                  <p className="font-semibold">{data.name}</p>
                  <p>Revenue: {formatCurrency(data.x)}</p>
                  <p>Margin: {data.y.toFixed(1)}%</p>
                  <p>LTV: {formatCurrency(data.z)}</p>
                  <p className="capitalize">Tier: {data.profitability}</p>
                </div>
              );
            }
            return null;
          }}
        />
        {Object.values(CustomerProfitabilityTier).map(tier => (
          <Scatter
            key={tier}
            data={matrixData.filter(d => d.profitability === tier)}
            fill={PROFITABILITY_COLORS[tier]}
            name={tier.charAt(0).toUpperCase() + tier.slice(1)}
          />
        ))}
        <Legend />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

export default ProfitabilityAnalyticsChart;