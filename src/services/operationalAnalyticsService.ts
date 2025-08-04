import {
  OperationalAnalytics,
  OnTimeDeliveryMetrics,
  CustomerSatisfactionAnalytics,
  DriverPerformanceMetrics,
  RouteEfficiencyAnalytics,
  LoadUtilizationMetrics,
  ServiceQualityMetrics,
  OperationalKPI,
  PerformanceTrend,
  OperationalAnalyticsFilters,
  OperationalReportConfig,
  OperationalKPICategory,
  DelayType,
  SentimentType,
  EfficiencyRating,
  DemandLevel,
  TrafficLevel,
  PerformanceLevel
} from '../types/operationalAnalytics';

class OperationalAnalyticsService {
  private baseUrl = '/api';

  // Main Analytics Methods
  async getOperationalAnalytics(filters: OperationalAnalyticsFilters): Promise<OperationalAnalytics> {
    const response = await fetch(`${this.baseUrl}/analytics/operational`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch operational analytics');
    }

    return response.json();
  }

  // On-Time Delivery Analytics
  async getOnTimeDeliveryMetrics(filters: OperationalAnalyticsFilters): Promise<OnTimeDeliveryMetrics> {
    const response = await fetch(`${this.baseUrl}/analytics/on-time-delivery`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch on-time delivery metrics');
    }

    return response.json();
  }

  async getDeliveryPerformanceByRoute(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/delivery-performance/by-route`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch route delivery performance');
    }

    return response.json();
  }

  async getDeliveryPerformanceByDriver(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/delivery-performance/by-driver`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch driver delivery performance');
    }

    return response.json();
  }

  async getDelayAnalysis(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/delay-analysis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch delay analysis');
    }

    return response.json();
  }

  // Customer Satisfaction Analytics
  async getCustomerSatisfactionAnalytics(filters: OperationalAnalyticsFilters): Promise<CustomerSatisfactionAnalytics> {
    const response = await fetch(`${this.baseUrl}/analytics/customer-satisfaction`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch customer satisfaction analytics');
    }

    return response.json();
  }

  async getSatisfactionByCustomer(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/satisfaction/by-customer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch customer satisfaction by customer');
    }

    return response.json();
  }

  async getFeedbackAnalysis(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/feedback-analysis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch feedback analysis');
    }

    return response.json();
  }

  async getComplaintAnalysis(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/complaint-analysis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch complaint analysis');
    }

    return response.json();
  }

  async getNPSAnalysis(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/nps-analysis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch NPS analysis');
    }

    return response.json();
  }

  // Driver Performance Analytics
  async getDriverPerformanceMetrics(filters: OperationalAnalyticsFilters): Promise<DriverPerformanceMetrics> {
    const response = await fetch(`${this.baseUrl}/analytics/driver-performance`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch driver performance metrics');
    }

    return response.json();
  }

  async getDriverRankings(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/driver-rankings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch driver rankings');
    }

    return response.json();
  }

  async getPerformanceImprovementOpportunities(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/performance-improvement`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch performance improvement opportunities');
    }

    return response.json();
  }

  async getTrainingEffectiveness(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/training-effectiveness`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch training effectiveness');
    }

    return response.json();
  }

  // Route Efficiency Analytics
  async getRouteEfficiencyAnalytics(filters: OperationalAnalyticsFilters): Promise<RouteEfficiencyAnalytics> {
    const response = await fetch(`${this.baseUrl}/analytics/route-efficiency`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch route efficiency analytics');
    }

    return response.json();
  }

  async getFuelEfficiencyMetrics(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/fuel-efficiency`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch fuel efficiency metrics');
    }

    return response.json();
  }

  async getTimeEfficiencyMetrics(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/time-efficiency`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch time efficiency metrics');
    }

    return response.json();
  }

  async getRouteOptimizationOpportunities(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/route-optimization`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch route optimization opportunities');
    }

    return response.json();
  }

  async getTrafficImpactAnalysis(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/traffic-impact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch traffic impact analysis');
    }

    return response.json();
  }

  // Load Utilization Analytics
  async getLoadUtilizationMetrics(filters: OperationalAnalyticsFilters): Promise<LoadUtilizationMetrics> {
    const response = await fetch(`${this.baseUrl}/analytics/load-utilization`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch load utilization metrics');
    }

    return response.json();
  }

  async getUtilizationByVehicle(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/utilization/by-vehicle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch utilization by vehicle');
    }

    return response.json();
  }

  async getCapacityAnalysis(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/capacity-analysis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch capacity analysis');
    }

    return response.json();
  }

  // Service Quality Analytics
  async getServiceQualityMetrics(filters: OperationalAnalyticsFilters): Promise<ServiceQualityMetrics> {
    const response = await fetch(`${this.baseUrl}/analytics/service-quality`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch service quality metrics');
    }

    return response.json();
  }

  async getQualityByService(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/quality/by-service`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch quality by service');
    }

    return response.json();
  }

  async getServiceStandards(filters: OperationalAnalyticsFilters) {
    const response = await fetch(`${this.baseUrl}/analytics/service-standards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch service standards');
    }

    return response.json();
  }

  // KPIs and Trends
  async getOperationalKPIs(filters: OperationalAnalyticsFilters): Promise<OperationalKPI[]> {
    const response = await fetch(`${this.baseUrl}/analytics/operational-kpis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch operational KPIs');
    }

    return response.json();
  }

  async getKPIsByCategory(category: OperationalKPICategory, filters: OperationalAnalyticsFilters) {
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

  async getPerformanceTrends(filters: OperationalAnalyticsFilters): Promise<PerformanceTrend[]> {
    const response = await fetch(`${this.baseUrl}/analytics/performance-trends`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch performance trends');
    }

    return response.json();
  }

  // Report Generation
  async generateOperationalReport(config: OperationalReportConfig): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/analytics/operational-reports/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(config),
    });

    if (!response.ok) {
      throw new Error('Failed to generate operational report');
    }

    return response.blob();
  }

  // Utility Methods
  createDateRangeFilter(startDate: Date, endDate: Date): OperationalAnalyticsFilters {
    return {
      dateRange: {
        start: startDate.toISOString().split('T')[0],
        end: endDate.toISOString().split('T')[0],
      },
    };
  }

  createWeekFilter(date: Date): OperationalAnalyticsFilters {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    return this.createDateRangeFilter(startOfWeek, endOfWeek);
  }

  createMonthFilter(year: number, month: number): OperationalAnalyticsFilters {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    return this.createDateRangeFilter(startDate, endDate);
  }

  // Mock Data Methods (for development/testing)
  async getMockOnTimeDeliveryMetrics(filters: OperationalAnalyticsFilters): Promise<OnTimeDeliveryMetrics> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      overallOnTimeRate: 87.3,
      onTimeRateChange: 2.1,
      deliveryPerformanceByPeriod: [
        {
          date: '2024-01',
          totalDeliveries: 245,
          onTimeDeliveries: 210,
          onTimeRate: 85.7,
          averageDelay: 15.2,
          earlyDeliveries: 12,
          lateDeliveries: 23,
        },
        {
          date: '2024-02',
          totalDeliveries: 268,
          onTimeDeliveries: 235,
          onTimeRate: 87.7,
          averageDelay: 12.8,
          earlyDeliveries: 15,
          lateDeliveries: 18,
        },
        {
          date: '2024-03',
          totalDeliveries: 289,
          onTimeDeliveries: 252,
          onTimeRate: 87.2,
          averageDelay: 13.5,
          earlyDeliveries: 18,
          lateDeliveries: 19,
        },
      ],
      onTimeRateByRoute: [
        {
          routeId: 'RT001',
          origin: 'Los Angeles, CA',
          destination: 'Phoenix, AZ',
          totalDeliveries: 45,
          onTimeDeliveries: 42,
          onTimeRate: 93.3,
          averageDeliveryTime: 8.5,
          averageDelay: 8.2,
          reliabilityScore: 9.1,
          trafficImpact: {
            level: TrafficLevel.MODERATE,
            delayMinutes: 12,
            impactScore: 6.5,
            peakHours: ['7-9 AM', '4-6 PM'],
          },
          weatherImpact: {
            severity: 'light' as any,
            delayMinutes: 3,
            impactScore: 2.1,
            seasonalFactor: 1.1,
          },
        },
      ],
      onTimeRateByDriver: [
        {
          driverId: 1,
          driverName: 'John Smith',
          totalDeliveries: 85,
          onTimeDeliveries: 78,
          onTimeRate: 91.8,
          averageDeliveryTime: 7.2,
          punctualityScore: 8.9,
          consistencyRating: 'excellent' as any,
          improvementTrend: 3.2,
          performanceRank: 2,
        },
      ],
      onTimeRateByVehicle: [
        {
          vehicleId: 'VH001',
          licensePlate: 'ABC-123',
          make: 'Freightliner',
          model: 'Cascadia',
          totalDeliveries: 65,
          onTimeDeliveries: 58,
          onTimeRate: 89.2,
          reliabilityScore: 8.7,
          maintenanceImpact: {
            downtimeHours: 12,
            impactScore: 3.2,
            preventiveRatio: 0.75,
            costImpact: 2400,
          },
          performanceConsistency: 87.5,
        },
      ],
      delayAnalysis: {
        totalDelays: 156,
        averageDelayTime: 28.5,
        delaysByCategory: [
          {
            category: DelayType.TRAFFIC,
            count: 45,
            percentage: 28.8,
            averageDelayTime: 22.3,
            totalDelayTime: 1003.5,
            trend: -5.2,
          },
          {
            category: DelayType.WEATHER,
            count: 23,
            percentage: 14.7,
            averageDelayTime: 35.8,
            totalDelayTime: 823.4,
            trend: 12.1,
          },
          {
            category: DelayType.MECHANICAL,
            count: 18,
            percentage: 11.5,
            averageDelayTime: 65.2,
            totalDelayTime: 1173.6,
            trend: -8.7,
          },
        ],
        delaysByTimeOfDay: [
          {
            timeSlot: '6-9 AM',
            delayCount: 28,
            averageDelay: 18.5,
            delayRate: 12.3,
          },
          {
            timeSlot: '9-12 PM',
            delayCount: 15,
            averageDelay: 25.2,
            delayRate: 8.7,
          },
        ],
        delaysByDayOfWeek: [
          {
            dayOfWeek: 'Monday',
            delayCount: 25,
            averageDelay: 22.8,
            delayRate: 15.2,
          },
          {
            dayOfWeek: 'Friday',
            delayCount: 32,
            averageDelay: 31.5,
            delayRate: 18.7,
          },
        ],
        delayTrends: [
          {
            date: '2024-01',
            delayCount: 58,
            averageDelay: 32.1,
            delayRate: 16.8,
          },
          {
            date: '2024-02',
            delayCount: 48,
            averageDelay: 28.7,
            delayRate: 14.2,
          },
        ],
        delayReasons: [
          {
            reason: 'Heavy traffic congestion',
            count: 32,
            percentage: 20.5,
            averageImpact: 25.3,
            preventable: false,
            category: DelayType.TRAFFIC,
          },
          {
            reason: 'Vehicle breakdown',
            count: 12,
            percentage: 7.7,
            averageImpact: 85.2,
            preventable: true,
            category: DelayType.MECHANICAL,
          },
        ],
        delayImpactAnalysis: {
          customerSatisfactionImpact: -12.5,
          revenueImpact: -45000,
          costImpact: 28000,
          reputationImpact: {
            score: 7.2,
            trend: -1.8,
            riskLevel: 'medium' as any,
            mitigationActions: ['Improve communication', 'Proactive notifications'],
          },
        },
      },
      deliveryTimeDistribution: [
        {
          timeRange: 'Early (>30 min)',
          count: 45,
          percentage: 5.6,
          category: 'early' as any,
        },
        {
          timeRange: 'On Time (±30 min)',
          count: 702,
          percentage: 87.3,
          category: 'on_time' as any,
        },
        {
          timeRange: 'Late (30-60 min)',
          count: 42,
          percentage: 5.2,
          category: 'slightly_late' as any,
        },
        {
          timeRange: 'Very Late (>60 min)',
          count: 15,
          percentage: 1.9,
          category: 'very_late' as any,
        },
      ],
      seasonalDeliveryTrends: [
        {
          month: 'January',
          onTimeRate: 85.2,
          averageDeliveryTime: 8.7,
          seasonalFactor: 0.95,
          weatherImpact: 15.2,
        },
        {
          month: 'July',
          onTimeRate: 89.8,
          averageDeliveryTime: 7.8,
          seasonalFactor: 1.05,
          weatherImpact: 3.1,
        },
      ],
      benchmarkComparison: {
        industryAverage: 82.5,
        competitorAverage: 84.2,
        bestInClass: 94.1,
        ourPerformance: 87.3,
        performanceGap: 6.8,
        improvementOpportunity: 4.8,
      },
    };
  }

  async getMockCustomerSatisfactionAnalytics(filters: OperationalAnalyticsFilters): Promise<CustomerSatisfactionAnalytics> {
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      overallSatisfactionScore: 4.2,
      satisfactionChange: 0.3,
      satisfactionByPeriod: [
        {
          date: '2024-01',
          averageScore: 4.0,
          responseCount: 156,
          npsScore: 35,
          satisfactionRate: 78.2,
        },
        {
          date: '2024-02',
          averageScore: 4.1,
          responseCount: 168,
          npsScore: 38,
          satisfactionRate: 81.5,
        },
        {
          date: '2024-03',
          averageScore: 4.2,
          responseCount: 172,
          npsScore: 42,
          satisfactionRate: 83.7,
        },
      ],
      satisfactionByCustomer: [
        {
          customerId: 1,
          customerName: 'ABC Logistics',
          averageScore: 4.5,
          responseCount: 25,
          npsScore: 65,
          satisfactionTrend: 8.2,
          lastFeedbackDate: '2024-03-15',
          riskLevel: 'low' as any,
          keyIssues: [],
        },
        {
          customerId: 2,
          customerName: 'XYZ Shipping',
          averageScore: 3.8,
          responseCount: 18,
          npsScore: 15,
          satisfactionTrend: -5.1,
          lastFeedbackDate: '2024-03-12',
          riskLevel: 'medium' as any,
          keyIssues: ['Delivery delays', 'Communication gaps'],
        },
      ],
      satisfactionByService: [
        {
          serviceType: 'Standard Delivery',
          averageScore: 4.1,
          responseCount: 245,
          satisfactionRate: 82.4,
          improvementAreas: ['Delivery time accuracy'],
          strengthAreas: ['Driver professionalism', 'Load handling'],
        },
        {
          serviceType: 'Express Delivery',
          averageScore: 4.4,
          responseCount: 89,
          satisfactionRate: 87.6,
          improvementAreas: ['Cost transparency'],
          strengthAreas: ['Speed', 'Reliability'],
        },
      ],
      satisfactionByDriver: [
        {
          driverId: 1,
          driverName: 'John Smith',
          averageScore: 4.6,
          responseCount: 42,
          satisfactionRate: 92.8,
          customerFeedbackSummary: 'Highly professional and reliable',
          improvementAreas: [],
          strengths: ['Communication', 'Punctuality', 'Professionalism'],
        },
      ],
      feedbackAnalysis: {
        totalFeedback: 496,
        positivePercentage: 68.5,
        neutralPercentage: 23.8,
        negativePercentage: 7.7,
        commonThemes: [
          {
            theme: 'Driver professionalism',
            count: 156,
            percentage: 31.5,
            sentiment: SentimentType.POSITIVE,
            impact: 'high' as any,
          },
          {
            theme: 'Delivery delays',
            count: 38,
            percentage: 7.7,
            sentiment: SentimentType.NEGATIVE,
            impact: 'high' as any,
          },
        ],
        sentimentAnalysis: {
          positiveScore: 68.5,
          neutralScore: 23.8,
          negativeScore: 7.7,
          overallSentiment: SentimentType.POSITIVE,
          sentimentTrend: 5.2,
        },
        feedbackTrends: [
          {
            date: '2024-01',
            positiveCount: 98,
            neutralCount: 42,
            negativeCount: 16,
            averageScore: 4.0,
          },
          {
            date: '2024-02',
            positiveCount: 112,
            neutralCount: 38,
            negativeCount: 18,
            averageScore: 4.1,
          },
        ],
      },
      complaintAnalysis: {
        totalComplaints: 23,
        complaintRate: 4.6,
        complaintsByCategory: [
          {
            category: 'Delivery Issues',
            count: 12,
            percentage: 52.2,
            averageResolutionTime: 2.5,
            resolutionRate: 91.7,
            severity: 'medium' as any,
          },
          {
            category: 'Communication',
            count: 6,
            percentage: 26.1,
            averageResolutionTime: 1.8,
            resolutionRate: 100.0,
            severity: 'low' as any,
          },
        ],
        complaintsByPriority: [
          {
            priority: 'high' as any,
            count: 5,
            percentage: 21.7,
            averageResolutionTime: 4.2,
            escalationRate: 20.0,
          },
          {
            priority: 'medium' as any,
            count: 12,
            percentage: 52.2,
            averageResolutionTime: 2.1,
            escalationRate: 8.3,
          },
        ],
        resolutionMetrics: {
          averageResolutionTime: 2.3,
          resolutionRate: 95.7,
          firstCallResolutionRate: 73.9,
          escalationRate: 13.0,
          customerSatisfactionAfterResolution: 4.1,
        },
        complaintTrends: [
          {
            date: '2024-01',
            complaintCount: 8,
            resolutionTime: 2.8,
            resolutionRate: 87.5,
          },
          {
            date: '2024-02',
            complaintCount: 6,
            resolutionTime: 2.1,
            resolutionRate: 100.0,
          },
        ],
        repeatComplaints: [
          {
            customerId: 2,
            customerName: 'XYZ Shipping',
            complaintCount: 3,
            categories: ['Delivery Issues', 'Communication'],
            totalImpact: 8.5,
            riskLevel: 'medium' as any,
          },
        ],
      },
      npsAnalysis: {
        npsScore: 42,
        npsChange: 7,
        promoterPercentage: 58.1,
        passivePercentage: 25.8,
        detractorPercentage: 16.1,
        npsBySegment: [
          {
            segment: 'Large Customers',
            npsScore: 52,
            promoterCount: 28,
            passiveCount: 12,
            detractorCount: 5,
            responseCount: 45,
          },
          {
            segment: 'Small Customers',
            npsScore: 35,
            promoterCount: 18,
            passiveCount: 15,
            detractorCount: 8,
            responseCount: 41,
          },
        ],
        npsDrivers: [
          {
            driver: 'On-time delivery',
            impact: 0.45,
            correlation: 0.78,
            improvementPotential: 12.5,
          },
          {
            driver: 'Communication quality',
            impact: 0.32,
            correlation: 0.65,
            improvementPotential: 8.2,
          },
        ],
        npsTrends: [
          {
            date: '2024-01',
            npsScore: 35,
            promoterPercentage: 52.6,
            detractorPercentage: 17.4,
            responseCount: 156,
          },
          {
            date: '2024-02',
            npsScore: 38,
            promoterPercentage: 55.4,
            detractorPercentage: 16.7,
            responseCount: 168,
          },
        ],
      },
      satisfactionDrivers: [
        {
          factor: 'On-time delivery',
          importance: 9.2,
          performance: 8.7,
          gap: -0.5,
          improvementPriority: 'high' as any,
          actionItems: ['Improve route planning', 'Better traffic monitoring'],
        },
        {
          factor: 'Driver communication',
          importance: 8.5,
          performance: 8.9,
          gap: 0.4,
          improvementPriority: 'low' as any,
          actionItems: ['Maintain current standards'],
        },
      ],
    };
  }

  async getMockOperationalKPIs(filters: OperationalAnalyticsFilters): Promise<OperationalKPI[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    return [
      {
        name: 'On-Time Delivery Rate',
        value: 87.3,
        unit: '%',
        target: 90.0,
        benchmark: 82.5,
        trend: 'up',
        trendPercentage: 2.1,
        status: 'warning',
        description: 'Percentage of deliveries completed on time',
        category: 'delivery' as any,
        lastUpdated: '2024-03-15T10:30:00Z',
      },
      {
        name: 'Customer Satisfaction Score',
        value: 4.2,
        unit: '/5',
        target: 4.5,
        benchmark: 3.9,
        trend: 'up',
        trendPercentage: 7.1,
        status: 'good',
        description: 'Average customer satisfaction rating',
        category: 'customer_satisfaction' as any,
        lastUpdated: '2024-03-15T10:30:00Z',
      },
      {
        name: 'Driver Performance Score',
        value: 8.4,
        unit: '/10',
        target: 8.5,
        benchmark: 7.8,
        trend: 'stable',
        trendPercentage: 0.5,
        status: 'good',
        description: 'Overall driver performance rating',
        category: 'driver_performance' as any,
        lastUpdated: '2024-03-15T10:30:00Z',
      },
      {
        name: 'Route Efficiency Score',
        value: 78.5,
        unit: '%',
        target: 85.0,
        benchmark: 75.2,
        trend: 'up',
        trendPercentage: 3.8,
        status: 'warning',
        description: 'Overall route efficiency rating',
        category: 'route_efficiency' as any,
        lastUpdated: '2024-03-15T10:30:00Z',
      },
      {
        name: 'Load Utilization Rate',
        value: 82.7,
        unit: '%',
        target: 85.0,
        benchmark: 79.3,
        trend: 'up',
        trendPercentage: 1.9,
        status: 'good',
        description: 'Average vehicle load utilization',
        category: 'load_utilization' as any,
        lastUpdated: '2024-03-15T10:30:00Z',
      },
      {
        name: 'Service Quality Score',
        value: 8.1,
        unit: '/10',
        target: 8.5,
        benchmark: 7.6,
        trend: 'up',
        trendPercentage: 2.5,
        status: 'good',
        description: 'Overall service quality rating',
        category: 'service_quality' as any,
        lastUpdated: '2024-03-15T10:30:00Z',
      },
    ];
  }
}

export const operationalAnalyticsService = new OperationalAnalyticsService();
export default operationalAnalyticsService;