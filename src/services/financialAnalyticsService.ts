import {
  RevenueAnalytics,
  CostAnalytics,
  ProfitabilityAnalysis,
  InvoiceAnalytics,
  PricingOptimization,
  FinancialKPI,
  BudgetAnalysis,
  FinancialAnalyticsFilters,
  FinancialReportConfig,
  FinancialReportType,
  CostCategoryType,
  KPICategory,
  CustomerProfitabilityTier,
  InvoiceStatusType,
  DemandLevel,
  EfficiencyRating
} from '../types/financialAnalytics';

class FinancialAnalyticsService {
  private baseUrl = '/api';

  // Revenue Analytics
  async getRevenueAnalytics(filters: FinancialAnalyticsFilters): Promise<RevenueAnalytics> {
    const response = await fetch(`${this.baseUrl}/analytics/revenue`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch revenue analytics');
    }

    return response.json();
  }

  async getRevenueByVehicle(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/revenue/by-vehicle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch vehicle revenue analytics');
    }

    return response.json();
  }

  async getRevenueByRoute(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/revenue/by-route`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch route revenue analytics');
    }

    return response.json();
  }

  async getRevenueByCustomer(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/revenue/by-customer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch customer revenue analytics');
    }

    return response.json();
  }

  // Cost Analytics
  async getCostAnalytics(filters: FinancialAnalyticsFilters): Promise<CostAnalytics> {
    const response = await fetch(`${this.baseUrl}/analytics/costs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch cost analytics');
    }

    return response.json();
  }

  async getCostsByCategory(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/costs/by-category`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch cost category analytics');
    }

    return response.json();
  }

  async getCostsByVehicle(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/costs/by-vehicle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch vehicle cost analytics');
    }

    return response.json();
  }

  async getCostOptimizationOpportunities(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/costs/optimization`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch cost optimization opportunities');
    }

    return response.json();
  }

  // Profitability Analysis
  async getProfitabilityAnalysis(filters: FinancialAnalyticsFilters): Promise<ProfitabilityAnalysis> {
    const response = await fetch(`${this.baseUrl}/analytics/profitability`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch profitability analysis');
    }

    return response.json();
  }

  async getProfitabilityByVehicle(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/profitability/by-vehicle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch vehicle profitability analysis');
    }

    return response.json();
  }

  async getProfitabilityByRoute(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/profitability/by-route`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch route profitability analysis');
    }

    return response.json();
  }

  async getProfitabilityByCustomer(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/profitability/by-customer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch customer profitability analysis');
    }

    return response.json();
  }

  // Invoice Analytics
  async getInvoiceAnalytics(filters: FinancialAnalyticsFilters): Promise<InvoiceAnalytics> {
    const response = await fetch(`${this.baseUrl}/analytics/invoices`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch invoice analytics');
    }

    return response.json();
  }

  async getCashFlowProjection(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/cash-flow`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch cash flow projection');
    }

    return response.json();
  }

  async getCustomerPaymentBehavior(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/payment-behavior`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch customer payment behavior');
    }

    return response.json();
  }

  // Pricing Optimization
  async getPricingOptimization(filters: FinancialAnalyticsFilters): Promise<PricingOptimization> {
    const response = await fetch(`${this.baseUrl}/analytics/pricing-optimization`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch pricing optimization');
    }

    return response.json();
  }

  async getDynamicPricingRecommendations(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/dynamic-pricing`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch dynamic pricing recommendations');
    }

    return response.json();
  }

  async getCompetitorPricing(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/competitor-pricing`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch competitor pricing analysis');
    }

    return response.json();
  }

  // Financial KPIs
  async getFinancialKPIs(filters: FinancialAnalyticsFilters): Promise<FinancialKPI[]> {
    const response = await fetch(`${this.baseUrl}/analytics/kpis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch financial KPIs');
    }

    return response.json();
  }

  async getKPIsByCategory(category: KPICategory, filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/kpis/${category}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${category} KPIs`);
    }

    return response.json();
  }

  // Budget Analysis
  async getBudgetAnalysis(filters: FinancialAnalyticsFilters): Promise<BudgetAnalysis> {
    const response = await fetch(`${this.baseUrl}/analytics/budget`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch budget analysis');
    }

    return response.json();
  }

  async getBudgetVarianceByCategory(filters: FinancialAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/budget/variance`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch budget variance analysis');
    }

    return response.json();
  }

  // Report Generation
  async generateFinancialReport(config: FinancialReportConfig): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/analytics/reports/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(config),
    });

    if (!response.ok) {
      throw new Error('Failed to generate financial report');
    }

    return response.blob();
  }

  async getReportStatus(reportId: string) {
    const response = await fetch(`${this.baseUrl}/analytics/reports/${reportId}/status`);

    if (!response.ok) {
      throw new Error('Failed to fetch report status');
    }

    return response.json();
  }

  async downloadReport(reportId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/analytics/reports/${reportId}/download`);

    if (!response.ok) {
      throw new Error('Failed to download report');
    }

    return response.blob();
  }

  // Utility Methods
  createDateRangeFilter(startDate: Date, endDate: Date): FinancialAnalyticsFilters {
    return {
      dateRange: {
        start: startDate.toISOString().split('T')[0],
        end: endDate.toISOString().split('T')[0],
      },
    };
  }

  createQuarterFilter(year: number, quarter: number): FinancialAnalyticsFilters {
    const quarterStartMonth = (quarter - 1) * 3;
    const startDate = new Date(year, quarterStartMonth, 1);
    const endDate = new Date(year, quarterStartMonth + 3, 0);

    return this.createDateRangeFilter(startDate, endDate);
  }

  createMonthFilter(year: number, month: number): FinancialAnalyticsFilters {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    return this.createDateRangeFilter(startDate, endDate);
  }

  createYearFilter(year: number): FinancialAnalyticsFilters {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    return this.createDateRangeFilter(startDate, endDate);
  }

  // Mock Data Methods (for development/testing)
  async getMockRevenueAnalytics(filters: FinancialAnalyticsFilters): Promise<RevenueAnalytics> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      totalRevenue: 2450000,
      revenueGrowth: 15.3,
      revenueByPeriod: [
        { date: '2024-01', value: 180000 },
        { date: '2024-02', value: 195000 },
        { date: '2024-03', value: 210000 },
        { date: '2024-04', value: 225000 },
        { date: '2024-05', value: 240000 },
        { date: '2024-06', value: 255000 },
      ],
      revenueByVehicle: [
        {
          vehicleId: 'VH001',
          licensePlate: 'ABC-123',
          make: 'Freightliner',
          model: 'Cascadia',
          totalRevenue: 450000,
          tripsCompleted: 85,
          averageRevenuePerTrip: 5294,
          revenuePerMile: 2.15,
          utilizationRate: 87.5,
          profitability: 23.4,
          trend: [
            { date: '2024-01', value: 65000 },
            { date: '2024-02', value: 72000 },
            { date: '2024-03', value: 78000 },
          ],
        },
      ],
      revenueByRoute: [
        {
          routeId: 'RT001',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          totalRevenue: 320000,
          tripCount: 45,
          averageRevenue: 7111,
          profitMargin: 28.5,
          demandScore: 8.7,
          seasonality: [
            { month: 'Jan', multiplier: 0.9, volume: 12, revenue: 28800 },
            { month: 'Feb', multiplier: 1.1, volume: 15, revenue: 36300 },
          ],
          competitiveRate: 6800,
        },
      ],
      revenueByCustomer: [
        {
          customerId: 1,
          customerName: 'ABC Logistics',
          totalRevenue: 180000,
          tripCount: 25,
          averageOrderValue: 7200,
          paymentTerms: 'Net 30',
          creditRating: 'A+',
          lifetimeValue: 540000,
          churnRisk: 'low' as any,
          revenueGrowth: 12.5,
        },
      ],
      averageRevenuePerTrip: 5750,
      averageRevenuePerMile: 2.35,
      recurringRevenue: 1960000,
      oneTimeRevenue: 490000,
      projectedRevenue: 2800000,
      revenueTargets: [
        {
          period: 'Q1 2024',
          target: 600000,
          actual: 585000,
          achievement: 97.5,
          variance: -15000,
        },
      ],
    };
  }

  async getMockCostAnalytics(filters: FinancialAnalyticsFilters): Promise<CostAnalytics> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      totalCosts: 1850000,
      costGrowth: 8.7,
      costsByCategory: [
        {
          category: CostCategoryType.FUEL,
          amount: 650000,
          percentage: 35.1,
          trend: 12.3,
          budget: 620000,
          variance: 30000,
          breakdown: [
            { subcategory: 'Diesel', amount: 580000, percentage: 89.2, description: 'Primary fuel costs' },
            { subcategory: 'DEF', amount: 45000, percentage: 6.9, description: 'Diesel exhaust fluid' },
            { subcategory: 'Other', amount: 25000, percentage: 3.8, description: 'Miscellaneous fuel costs' },
          ],
        },
        {
          category: CostCategoryType.MAINTENANCE,
          amount: 280000,
          percentage: 15.1,
          trend: 5.8,
          budget: 300000,
          variance: -20000,
          breakdown: [
            { subcategory: 'Preventive', amount: 180000, percentage: 64.3, description: 'Scheduled maintenance' },
            { subcategory: 'Repairs', amount: 85000, percentage: 30.4, description: 'Unscheduled repairs' },
            { subcategory: 'Parts', amount: 15000, percentage: 5.4, description: 'Replacement parts inventory' },
          ],
        },
      ],
      costsByVehicle: [
        {
          vehicleId: 'VH001',
          licensePlate: 'ABC-123',
          totalCost: 85000,
          fuelCost: 32000,
          maintenanceCost: 18000,
          insuranceCost: 12000,
          depreciationCost: 15000,
          operatingCost: 8000,
          costPerMile: 1.65,
          costEfficiency: EfficiencyRating.GOOD,
        },
      ],
      costsByTrip: [
        {
          tripId: 'TR001',
          route: 'LA to Phoenix',
          totalCost: 3200,
          fuelCost: 1200,
          driverCost: 800,
          vehicleCost: 600,
          overheadCost: 400,
          profitMargin: 28.5,
          costPerMile: 1.45,
        },
      ],
      costsByDriver: [
        {
          driverId: 1,
          driverName: 'John Smith',
          totalCost: 95000,
          salary: 65000,
          benefits: 18000,
          bonuses: 8000,
          expenses: 3000,
          trainingCost: 1000,
          costPerTrip: 1580,
          costPerMile: 0.85,
        },
      ],
      fixedCosts: 920000,
      variableCosts: 930000,
      costPerMile: 1.75,
      costPerTrip: 4350,
      costTrends: [
        { date: '2024-01', value: 285000 },
        { date: '2024-02', value: 295000 },
        { date: '2024-03', value: 310000 },
      ],
      costOptimizationOpportunities: [
        {
          category: 'Fuel Efficiency',
          currentCost: 650000,
          optimizedCost: 585000,
          savings: 65000,
          savingsPercentage: 10.0,
          implementation: 'Driver training and route optimization',
          timeline: '3 months',
          confidence: 85,
        },
      ],
    };
  }
}

export const financialAnalyticsService = new FinancialAnalyticsService();
export default financialAnalyticsService;