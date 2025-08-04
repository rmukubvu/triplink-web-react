import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { DatePickerWithRange } from '../../../components/ui/date-range-picker';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Badge } from '../../../components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart, 
  BarChart3,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Target
} from 'lucide-react';

import { RevenueAnalyticsChart, VehicleRevenueChart, RouteRevenueChart } from '../../../components/analytics/RevenueAnalyticsChart';
import { CostAnalyticsChart, VehicleCostChart, TripCostChart, CostOptimizationChart } from '../../../components/analytics/CostAnalyticsChart';
import { 
  ProfitabilityAnalyticsChart, 
  VehicleProfitabilityChart, 
  RouteProfitabilityChart, 
  CustomerProfitabilityChart,
  ProfitabilityMatrix 
} from '../../../components/analytics/ProfitabilityAnalyticsChart';

import financialAnalyticsService from '../../../services/financialAnalyticsService';
import {
  RevenueAnalytics,
  CostAnalytics,
  ProfitabilityAnalysis,
  InvoiceAnalytics,
  FinancialKPI,
  BudgetAnalysis,
  FinancialAnalyticsFilters,
  KPICategory
} from '../../../types/financialAnalytics';

const FinancialAnalyticsDashboard: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>({
    from: new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1),
    to: new Date(),
  });
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);
  const [selectedCustomers, setSelectedCustomers] = useState<number[]>([]);
  
  // Analytics Data
  const [revenueAnalytics, setRevenueAnalytics] = useState<RevenueAnalytics | null>(null);
  const [costAnalytics, setCostAnalytics] = useState<CostAnalytics | null>(null);
  const [profitabilityAnalysis, setProfitabilityAnalysis] = useState<ProfitabilityAnalysis | null>(null);
  const [invoiceAnalytics, setInvoiceAnalytics] = useState<InvoiceAnalytics | null>(null);
  const [financialKPIs, setFinancialKPIs] = useState<FinancialKPI[]>([]);
  const [budgetAnalysis, setBudgetAnalysis] = useState<BudgetAnalysis | null>(null);

  const createFilters = (): FinancialAnalyticsFilters => ({
    dateRange: {
      start: dateRange.from.toISOString().split('T')[0],
      end: dateRange.to.toISOString().split('T')[0],
    },
    vehicleIds: selectedVehicles.length > 0 ? selectedVehicles : undefined,
    customerIds: selectedCustomers.length > 0 ? selectedCustomers : undefined,
  });

  const loadAnalyticsData = async () => {
    setLoading(true);
    try {
      const filters = createFilters();
      
      // Load all analytics data
      const [revenue, costs, profitability, invoices, kpis, budget] = await Promise.all([
        financialAnalyticsService.getMockRevenueAnalytics(filters),
        financialAnalyticsService.getMockCostAnalytics(filters),
        financialAnalyticsService.getProfitabilityAnalysis(filters),
        financialAnalyticsService.getInvoiceAnalytics(filters),
        financialAnalyticsService.getFinancialKPIs(filters),
        financialAnalyticsService.getBudgetAnalysis(filters),
      ]);

      setRevenueAnalytics(revenue);
      setCostAnalytics(costs);
      setProfitabilityAnalysis(profitability);
      setInvoiceAnalytics(invoices);
      setFinancialKPIs(kpis);
      setBudgetAnalysis(budget);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalyticsData();
  }, [dateRange, selectedVehicles, selectedCustomers]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  const getKPIStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getKPIIcon = (status: string) => {
    switch (status) {
      case 'good': return <CheckCircle className="h-4 w-4" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return <div className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Financial Analytics</h1>
          <p className="text-gray-600">Comprehensive financial performance analysis</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={loadAnalyticsData}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-center">
            <DatePickerWithRange
              date={dateRange}
              onDateChange={setDateRange}
            />
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select vehicles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Vehicles</SelectItem>
                <SelectItem value="VH001">ABC-123 (Freightliner)</SelectItem>
                <SelectItem value="VH002">DEF-456 (Peterbilt)</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select customers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Customers</SelectItem>
                <SelectItem value="1">ABC Logistics</SelectItem>
                <SelectItem value="2">XYZ Shipping</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Key Financial KPIs */}
      {financialKPIs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {financialKPIs.slice(0, 8).map((kpi, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{kpi.name}</p>
                    <p className="text-2xl font-bold">
                      {kpi.unit === '$' ? formatCurrency(kpi.value) : 
                       kpi.unit === '%' ? `${kpi.value.toFixed(1)}%` : 
                       kpi.value.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {getTrendIcon(kpi.trend)}
                      <span className={`text-sm ${
                        kpi.trend === 'up' ? 'text-green-600' : 
                        kpi.trend === 'down' ? 'text-red-600' : 
                        'text-gray-600'
                      }`}>
                        {formatPercentage(kpi.trendPercentage)}
                      </span>
                    </div>
                  </div>
                  <Badge className={getKPIStatusColor(kpi.status)}>
                    {getKPIIcon(kpi.status)}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="costs">Costs</TabsTrigger>
          <TabsTrigger value="profitability">Profitability</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {revenueAnalytics && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Revenue Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Revenue</span>
                      <span className="text-xl font-bold">{formatCurrency(revenueAnalytics.totalRevenue)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Growth Rate</span>
                      <span className={`font-semibold ${revenueAnalytics.revenueGrowth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatPercentage(revenueAnalytics.revenueGrowth)}
                      </span>
                    </div>
                    <RevenueAnalyticsChart data={revenueAnalytics} chartType="line" height={200} />
                  </div>
                </CardContent>
              </Card>
            )}

            {costAnalytics && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Cost Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Costs</span>
                      <span className="text-xl font-bold">{formatCurrency(costAnalytics.totalCosts)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Cost Growth</span>
                      <span className={`font-semibold ${costAnalytics.costGrowth > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {formatPercentage(costAnalytics.costGrowth)}
                      </span>
                    </div>
                    <CostAnalyticsChart data={costAnalytics} chartType="pie" height={200} />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {profitabilityAnalysis && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Profitability Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Gross Profit</p>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(profitabilityAnalysis.grossProfit)}</p>
                    <p className="text-sm text-gray-500">{profitabilityAnalysis.grossMargin.toFixed(1)}% margin</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Net Profit</p>
                    <p className="text-2xl font-bold text-blue-600">{formatCurrency(profitabilityAnalysis.netProfit)}</p>
                    <p className="text-sm text-gray-500">{profitabilityAnalysis.netMargin.toFixed(1)}% margin</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">ROI</p>
                    <p className="text-2xl font-bold text-purple-600">{profitabilityAnalysis.roi.toFixed(1)}%</p>
                    <p className="text-sm text-gray-500">Return on Investment</p>
                  </div>
                </div>
                <ProfitabilityAnalyticsChart data={profitabilityAnalysis} chartType="composed" height={300} />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-4">
          {revenueAnalytics && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RevenueAnalyticsChart data={revenueAnalytics} chartType="line" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Revenue by Period</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RevenueAnalyticsChart data={revenueAnalytics} chartType="bar" />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Vehicle Revenue Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <VehicleRevenueChart data={revenueAnalytics.revenueByVehicle} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Route Revenue Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <RouteRevenueChart data={revenueAnalytics.revenueByRoute} />
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        {/* Costs Tab */}
        <TabsContent value="costs" className="space-y-4">
          {costAnalytics && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Cost Categories</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CostAnalyticsChart data={costAnalytics} chartType="bar" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Cost Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CostAnalyticsChart data={costAnalytics} chartType="pie" />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Cost Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <CostAnalyticsChart data={costAnalytics} chartType="line" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Vehicle Cost Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <VehicleCostChart data={costAnalytics.costsByVehicle} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cost Optimization Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <CostOptimizationChart data={costAnalytics.costOptimizationOpportunities} />
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        {/* Profitability Tab */}
        <TabsContent value="profitability" className="space-y-4">
          {profitabilityAnalysis && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Profitability Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <ProfitabilityAnalyticsChart data={profitabilityAnalysis} chartType="composed" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Vehicle Profitability</CardTitle>
                </CardHeader>
                <CardContent>
                  <VehicleProfitabilityChart data={profitabilityAnalysis.profitByVehicle} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Route Profitability</CardTitle>
                </CardHeader>
                <CardContent>
                  <RouteProfitabilityChart data={profitabilityAnalysis.profitByRoute} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Customer Profitability Matrix</CardTitle>
                </CardHeader>
                <CardContent>
                  <ProfitabilityMatrix data={profitabilityAnalysis.profitByCustomer} />
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Total Outstanding</p>
                  <p className="text-2xl font-bold text-orange-600">$245,000</p>
                  <p className="text-sm text-gray-500">15.2% of total invoiced</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Average Payment Time</p>
                  <p className="text-2xl font-bold text-blue-600">28 days</p>
                  <p className="text-sm text-gray-500">2 days improvement</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Overdue Amount</p>
                  <p className="text-2xl font-bold text-red-600">$45,000</p>
                  <p className="text-sm text-gray-500">8.5% overdue rate</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Budget Tab */}
        <TabsContent value="budget" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Budget Utilization</p>
                  <p className="text-2xl font-bold text-green-600">87.5%</p>
                  <p className="text-sm text-gray-500">$1.75M of $2M budget used</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Budget Variance</p>
                  <p className="text-2xl font-bold text-red-600">+5.2%</p>
                  <p className="text-sm text-gray-500">$104K over budget</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FinancialAnalyticsDashboard;