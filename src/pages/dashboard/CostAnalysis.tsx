import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Truck,
  Fuel,
  Wrench,
  User,
  MapPin,
  Clock,
  BarChart3,
  PieChart,
  Activity,
  Target,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  Settings,
  ArrowUp,
  ArrowDown,
  Calendar,
  Calculator,
  Lightbulb,
  Award,
  Route,
  Timer,
  Users,
  FileText,
  Zap
} from 'lucide-react';

interface CostBreakdown {
  category: 'fuel' | 'maintenance' | 'labor' | 'insurance' | 'depreciation' | 'tolls' | 'permits' | 'other';
  amount: number;
  percentage: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  subcategories: CostSubcategory[];
}

interface CostSubcategory {
  name: string;
  amount: number;
  percentage: number;
  change: number;
}

interface VehicleCostAnalysis {
  vehicleId: string;
  vehicleNumber: string;
  make: string;
  model: string;
  year: number;
  totalCosts: number;
  costBreakdown: CostBreakdown[];
  costPerMile: number;
  costPerHour: number;
  utilizationRate: number;
  efficiency: number;
  maintenanceFrequency: number;
  fuelEfficiency: number;
  lastMaintenanceDate: string;
  nextMaintenanceDate: string;
  riskScore: number;
}

interface TripCostAnalysis {
  tripId: string;
  routeId: string;
  origin: string;
  destination: string;
  distance: number;
  duration: number;
  totalCost: number;
  costBreakdown: {
    fuel: number;
    driver: number;
    maintenance: number;
    tolls: number;
    other: number;
  };
  costPerMile: number;
  profitMargin: number;
  revenue: number;
  vehicleId: string;
  driverId: string;
  completedDate: string;
}

interface DriverCostAnalysis {
  driverId: string;
  driverName: string;
  totalCosts: number;
  wages: number;
  benefits: number;
  trainingCosts: number;
  overtimeCosts: number;
  hoursWorked: number;
  milesdriven: number;
  costPerHour: number;
  costPerMile: number;
  efficiency: number;
  safetyScore: number;
  fuelEfficiency: number;
}

interface CostOptimization {
  id: string;
  category: string;
  title: string;
  description: string;
  currentCost: number;
  potentialSaving: number;
  savingPercentage: number;
  implementationCost: number;
  paybackPeriod: number;
  riskLevel: 'low' | 'medium' | 'high';
  effort: 'low' | 'medium' | 'high';
  priority: 'low' | 'medium' | 'high' | 'critical';
  expectedROI: number;
  timeframe: string;
  requirements: string[];
  benefits: string[];
  status: 'identified' | 'analyzing' | 'approved' | 'implementing' | 'completed';
}

interface CostTrend {
  period: string;
  totalCosts: number;
  fuelCosts: number;
  maintenanceCosts: number;
  laborCosts: number;
  otherCosts: number;
  costPerMile: number;
  costPerTrip: number;
  change: number;
}

interface CostMetrics {
  totalCosts: number;
  costGrowthRate: number;
  costPerMile: number;
  costPerTrip: number;
  costPerVehicle: number;
  costPerDriver: number;
  fuelCostPercentage: number;
  maintenanceCostPercentage: number;
  laborCostPercentage: number;
  costEfficiencyScore: number;
  optimizationPotential: number;
}

const CostAnalysis: React.FC = () => {
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown[]>([]);
  const [vehicleAnalysis, setVehicleAnalysis] = useState<VehicleCostAnalysis[]>([]);
  const [tripAnalysis, setTripAnalysis] = useState<TripCostAnalysis[]>([]);
  const [driverAnalysis, setDriverAnalysis] = useState<DriverCostAnalysis[]>([]);
  const [optimizations, setOptimizations] = useState<CostOptimization[]>([]);
  const [trends, setTrends] = useState<CostTrend[]>([]);
  const [metrics, setMetrics] = useState<CostMetrics | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterVehicle, setFilterVehicle] = useState<string>('all');
  const [filterDriver, setFilterDriver] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'vehicles' | 'trips' | 'drivers' | 'optimization' | 'trends'>('overview');
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().setMonth(new Date().getMonth() - 3)),
    to: new Date()
  });

  useEffect(() => {
    loadCostData();
  }, [dateRange]);

  const loadCostData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadCostBreakdown(),
        loadVehicleAnalysis(),
        loadTripAnalysis(),
        loadDriverAnalysis(),
        loadOptimizations(),
        loadTrends(),
        loadMetrics()
      ]);
    } catch (error) {
      console.error('Failed to load cost analysis data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCostBreakdown = async () => {
    const mockBreakdown: CostBreakdown[] = [
      {
        category: 'fuel',
        amount: 45600,
        percentage: 38.2,
        change: 8.5,
        trend: 'up',
        subcategories: [
          { name: 'Diesel', amount: 42100, percentage: 92.3, change: 9.2 },
          { name: 'AdBlue', amount: 3500, percentage: 7.7, change: 4.1 }
        ]
      },
      {
        category: 'maintenance',
        amount: 28400,
        percentage: 23.8,
        change: -2.1,
        trend: 'down',
        subcategories: [
          { name: 'Preventive', amount: 18600, percentage: 65.5, change: -5.2 },
          { name: 'Repairs', amount: 9800, percentage: 34.5, change: 3.8 }
        ]
      },
      {
        category: 'labor',
        amount: 25200,
        percentage: 21.1,
        change: 5.7,
        trend: 'up',
        subcategories: [
          { name: 'Regular Hours', amount: 19800, percentage: 78.6, change: 3.2 },
          { name: 'Overtime', amount: 5400, percentage: 21.4, change: 15.8 }
        ]
      },
      {
        category: 'insurance',
        amount: 12800,
        percentage: 10.7,
        change: 1.2,
        trend: 'stable',
        subcategories: [
          { name: 'Vehicle Insurance', amount: 8900, percentage: 69.5, change: 0.8 },
          { name: 'Cargo Insurance', amount: 3900, percentage: 30.5, change: 2.1 }
        ]
      },
      {
        category: 'depreciation',
        amount: 4800,
        percentage: 4.0,
        change: -1.8,
        trend: 'down',
        subcategories: [
          { name: 'Vehicle Depreciation', amount: 4800, percentage: 100, change: -1.8 }
        ]
      },
      {
        category: 'tolls',
        amount: 2200,
        percentage: 1.8,
        change: 12.3,
        trend: 'up',
        subcategories: [
          { name: 'Highway Tolls', amount: 1800, percentage: 81.8, change: 14.1 },
          { name: 'Bridge Tolls', amount: 400, percentage: 18.2, change: 6.2 }
        ]
      },
      {
        category: 'permits',
        amount: 500,
        percentage: 0.4,
        change: 0,
        trend: 'stable',
        subcategories: [
          { name: 'Operating Permits', amount: 500, percentage: 100, change: 0 }
        ]
      }
    ];
    setCostBreakdown(mockBreakdown);
  };

  const loadVehicleAnalysis = async () => {
    const mockVehicles: VehicleCostAnalysis[] = [
      {
        vehicleId: 'VH-001',
        vehicleNumber: 'TL-001',
        make: 'Freightliner',
        model: 'Cascadia',
        year: 2020,
        totalCosts: 18500,
        costBreakdown: [
          { category: 'fuel', amount: 7200, percentage: 38.9, change: 12.1, trend: 'up', subcategories: [] },
          { category: 'maintenance', amount: 4800, percentage: 25.9, change: -8.5, trend: 'down', subcategories: [] },
          { category: 'labor', amount: 4200, percentage: 22.7, change: 3.2, trend: 'up', subcategories: [] },
          { category: 'insurance', amount: 1800, percentage: 9.7, change: 1.1, trend: 'stable', subcategories: [] },
          { category: 'other', amount: 500, percentage: 2.7, change: 0, trend: 'stable', subcategories: [] }
        ],
        costPerMile: 1.85,
        costPerHour: 28.50,
        utilizationRate: 87.5,
        efficiency: 92.3,
        maintenanceFrequency: 45,
        fuelEfficiency: 7.2,
        lastMaintenanceDate: '2024-03-01T00:00:00Z',
        nextMaintenanceDate: '2024-04-15T00:00:00Z',
        riskScore: 2.1
      },
      {
        vehicleId: 'VH-002',
        vehicleNumber: 'TL-002',
        make: 'Peterbilt',
        model: '579',
        year: 2019,
        totalCosts: 21200,
        costBreakdown: [
          { category: 'fuel', amount: 8900, percentage: 42.0, change: 15.8, trend: 'up', subcategories: [] },
          { category: 'maintenance', amount: 6200, percentage: 29.2, change: 8.7, trend: 'up', subcategories: [] },
          { category: 'labor', amount: 4100, percentage: 19.3, change: 2.1, trend: 'stable', subcategories: [] },
          { category: 'insurance', amount: 1700, percentage: 8.0, change: 0.9, trend: 'stable', subcategories: [] },
          { category: 'other', amount: 300, percentage: 1.4, change: -10.2, trend: 'down', subcategories: [] }
        ],
        costPerMile: 2.12,
        costPerHour: 32.80,
        utilizationRate: 78.2,
        efficiency: 85.1,
        maintenanceFrequency: 38,
        fuelEfficiency: 6.8,
        lastMaintenanceDate: '2024-02-15T00:00:00Z',
        nextMaintenanceDate: '2024-04-01T00:00:00Z',
        riskScore: 4.7
      },
      {
        vehicleId: 'VH-003',
        vehicleNumber: 'TL-003',
        make: 'Kenworth',
        model: 'T680',
        year: 2021,
        totalCosts: 16800,
        costBreakdown: [
          { category: 'fuel', amount: 6400, percentage: 38.1, change: 7.2, trend: 'up', subcategories: [] },
          { category: 'maintenance', amount: 3200, percentage: 19.0, change: -15.8, trend: 'down', subcategories: [] },
          { category: 'labor', amount: 4800, percentage: 28.6, change: 4.5, trend: 'up', subcategories: [] },
          { category: 'insurance', amount: 1900, percentage: 11.3, change: 1.8, trend: 'stable', subcategories: [] },
          { category: 'other', amount: 500, percentage: 3.0, change: 8.9, trend: 'up', subcategories: [] }
        ],
        costPerMile: 1.68,
        costPerHour: 26.20,
        utilizationRate: 92.1,
        efficiency: 96.8,
        maintenanceFrequency: 52,
        fuelEfficiency: 7.8,
        lastMaintenanceDate: '2024-03-10T00:00:00Z',
        nextMaintenanceDate: '2024-05-01T00:00:00Z',
        riskScore: 1.3
      }
    ];
    setVehicleAnalysis(mockVehicles);
  };

  const loadTripAnalysis = async () => {
    const mockTrips: TripCostAnalysis[] = [
      {
        tripId: 'TRP-001',
        routeId: 'RT-NYC-BOS',
        origin: 'New York, NY',
        destination: 'Boston, MA',
        distance: 215,
        duration: 240,
        totalCost: 425.80,
        costBreakdown: {
          fuel: 186.50,
          driver: 120.00,
          maintenance: 64.30,
          tolls: 35.00,
          other: 20.00
        },
        costPerMile: 1.98,
        profitMargin: 28.5,
        revenue: 595.00,
        vehicleId: 'VH-001',
        driverId: 'DR-001',
        completedDate: '2024-03-15T14:30:00Z'
      },
      {
        tripId: 'TRP-002',
        routeId: 'RT-LA-SF',
        origin: 'Los Angeles, CA',
        destination: 'San Francisco, CA',
        distance: 382,
        duration: 380,
        totalCost: 748.20,
        costBreakdown: {
          fuel: 295.80,
          driver: 190.00,
          maintenance: 152.60,
          tolls: 85.80,
          other: 24.00
        },
        costPerMile: 1.96,
        profitMargin: 32.1,
        revenue: 1102.50,
        vehicleId: 'VH-002',
        driverId: 'DR-002',
        completedDate: '2024-03-15T18:45:00Z'
      },
      {
        tripId: 'TRP-003',
        routeId: 'RT-CHI-DET',
        origin: 'Chicago, IL',
        destination: 'Detroit, MI',
        distance: 282,
        duration: 300,
        totalCost: 485.60,
        costBreakdown: {
          fuel: 215.40,
          driver: 150.00,
          maintenance: 84.60,
          tolls: 28.60,
          other: 7.00
        },
        costPerMile: 1.72,
        profitMargin: 35.8,
        revenue: 756.80,
        vehicleId: 'VH-003',
        driverId: 'DR-003',
        completedDate: '2024-03-15T16:20:00Z'
      }
    ];
    setTripAnalysis(mockTrips);
  };

  const loadDriverAnalysis = async () => {
    const mockDrivers: DriverCostAnalysis[] = [
      {
        driverId: 'DR-001',
        driverName: 'John Smith',
        totalCosts: 6800,
        wages: 5200,
        benefits: 1200,
        trainingCosts: 300,
        overtimeCosts: 100,
        hoursWorked: 180,
        milesdriven: 3200,
        costPerHour: 37.78,
        costPerMile: 2.13,
        efficiency: 91.5,
        safetyScore: 96.8,
        fuelEfficiency: 7.2
      },
      {
        driverId: 'DR-002',
        driverName: 'Mike Johnson',
        totalCosts: 7450,
        wages: 5600,
        benefits: 1300,
        trainingCosts: 150,
        overtimeCosts: 400,
        hoursWorked: 195,
        milesdriven: 3850,
        costPerHour: 38.21,
        costPerMile: 1.94,
        efficiency: 88.2,
        safetyScore: 94.2,
        fuelEfficiency: 6.9
      },
      {
        driverId: 'DR-003',
        driverName: 'Sarah Davis',
        totalCosts: 6200,
        wages: 4800,
        benefits: 1100,
        trainingCosts: 200,
        overtimeCosts: 100,
        hoursWorked: 170,
        milesdriven: 3100,
        costPerHour: 36.47,
        costPerMile: 2.00,
        efficiency: 94.7,
        safetyScore: 98.5,
        fuelEfficiency: 7.5
      }
    ];
    setDriverAnalysis(mockDrivers);
  };

  const loadOptimizations = async () => {
    const mockOptimizations: CostOptimization[] = [
      {
        id: '1',
        category: 'Fuel',
        title: 'Fuel Card Program Optimization',
        description: 'Negotiate better rates with fuel card providers and optimize fuel purchasing locations',
        currentCost: 45600,
        potentialSaving: 2280,
        savingPercentage: 5.0,
        implementationCost: 500,
        paybackPeriod: 2.6,
        riskLevel: 'low',
        effort: 'medium',
        priority: 'high',
        expectedROI: 456,
        timeframe: '3 months',
        requirements: [
          'Renegotiate fuel card contracts',
          'Update driver fuel purchase policies',
          'Implement fuel tracking system'
        ],
        benefits: [
          'Reduced fuel costs per gallon',
          'Better reporting and control',
          'Volume discount opportunities'
        ],
        status: 'approved'
      },
      {
        id: '2',
        category: 'Maintenance',
        title: 'Predictive Maintenance Implementation',
        description: 'Implement IoT sensors and predictive analytics to optimize maintenance scheduling',
        currentCost: 28400,
        potentialSaving: 4260,
        savingPercentage: 15.0,
        implementationCost: 8500,
        paybackPeriod: 24.0,
        riskLevel: 'medium',
        effort: 'high',
        priority: 'high',
        expectedROI: 176,
        timeframe: '6 months',
        requirements: [
          'Install IoT sensors on vehicles',
          'Implement predictive analytics platform',
          'Train maintenance staff',
          'Update maintenance procedures'
        ],
        benefits: [
          'Reduce unexpected breakdowns',
          'Optimize maintenance intervals',
          'Extend vehicle life',
          'Improve fleet uptime'
        ],
        status: 'analyzing'
      },
      {
        id: '3',
        category: 'Labor',
        title: 'Route Optimization for Driver Efficiency',
        description: 'Implement advanced route optimization to reduce driver hours and overtime',
        currentCost: 25200,
        potentialSaving: 1890,
        savingPercentage: 7.5,
        implementationCost: 2500,
        paybackPeriod: 15.9,
        riskLevel: 'low',
        effort: 'medium',
        priority: 'medium',
        expectedROI: 302,
        timeframe: '2 months',
        requirements: [
          'Deploy route optimization software',
          'Train dispatchers and drivers',
          'Update scheduling processes'
        ],
        benefits: [
          'Reduced overtime costs',
          'Better work-life balance for drivers',
          'Improved customer service',
          'Lower fuel consumption'
        ],
        status: 'implementing'
      },
      {
        id: '4',
        category: 'Insurance',
        title: 'Telematics-Based Insurance Program',
        description: 'Implement telematics to qualify for usage-based insurance discounts',
        currentCost: 12800,
        potentialSaving: 1920,
        savingPercentage: 15.0,
        implementationCost: 3200,
        paybackPeriod: 20.0,
        riskLevel: 'low',
        effort: 'medium',
        priority: 'medium',
        expectedROI: 240,
        timeframe: '4 months',
        requirements: [
          'Install telematics devices',
          'Partner with insurance provider',
          'Driver behavior monitoring program'
        ],
        benefits: [
          'Lower insurance premiums',
          'Improved driver safety',
          'Better risk management',
          'Enhanced fleet visibility'
        ],
        status: 'identified'
      },
      {
        id: '5',
        category: 'Fuel',
        title: 'Driver Fuel Efficiency Training',
        description: 'Comprehensive fuel-efficient driving training program for all drivers',
        currentCost: 45600,
        potentialSaving: 3648,
        savingPercentage: 8.0,
        implementationCost: 1200,
        paybackPeriod: 3.9,
        riskLevel: 'low',
        effort: 'low',
        priority: 'high',
        expectedROI: 304,
        timeframe: '1 month',
        requirements: [
          'Develop training curriculum',
          'Conduct driver training sessions',
          'Implement performance monitoring'
        ],
        benefits: [
          'Improved fuel efficiency',
          'Reduced vehicle wear',
          'Enhanced driver skills',
          'Environmental benefits'
        ],
        status: 'approved'
      }
    ];
    setOptimizations(mockOptimizations);
  };

  const loadTrends = async () => {
    const mockTrends: CostTrend[] = [
      {
        period: '2024-01',
        totalCosts: 115800,
        fuelCosts: 44200,
        maintenanceCosts: 29100,
        laborCosts: 24800,
        otherCosts: 17700,
        costPerMile: 1.89,
        costPerTrip: 485.00,
        change: 5.2
      },
      {
        period: '2024-02',
        totalCosts: 118500,
        fuelCosts: 45800,
        maintenanceCosts: 27900,
        laborCosts: 25200,
        otherCosts: 19600,
        costPerMile: 1.92,
        costPerTrip: 492.50,
        change: 2.3
      },
      {
        period: '2024-03',
        totalCosts: 119400,
        fuelCosts: 45600,
        maintenanceCosts: 28400,
        laborCosts: 25200,
        otherCosts: 20200,
        costPerMile: 1.88,
        costPerTrip: 478.20,
        change: 0.8
      }
    ];
    setTrends(mockTrends);
  };

  const loadMetrics = async () => {
    const mockMetrics: CostMetrics = {
      totalCosts: 119400,
      costGrowthRate: 3.1,
      costPerMile: 1.88,
      costPerTrip: 478.20,
      costPerVehicle: 18800,
      costPerDriver: 6817,
      fuelCostPercentage: 38.2,
      maintenanceCostPercentage: 23.8,
      laborCostPercentage: 21.1,
      costEfficiencyScore: 87.5,
      optimizationPotential: 12.3
    };
    setMetrics(mockMetrics);
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      fuel: <Fuel className="text-warning" size={16} />,
      maintenance: <Wrench className="text-danger" size={16} />,
      labor: <User className="text-primary" size={16} />,
      insurance: <Award className="text-info" size={16} />,
      depreciation: <TrendingDown className="text-secondary" size={16} />,
      tolls: <MapPin className="text-success" size={16} />,
      permits: <FileText className="text-purple" size={16} />,
      other: <Settings className="text-muted" size={16} />
    };
    return icons[category as keyof typeof icons] || icons.other;
  };

  const getPriorityBadge = (priority: string) => {
    const badges = {
      low: <span className="badge bg-secondary">Low</span>,
      medium: <span className="badge bg-primary">Medium</span>,
      high: <span className="badge bg-warning">High</span>,
      critical: <span className="badge bg-danger">Critical</span>
    };
    return badges[priority as keyof typeof badges];
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      identified: <span className="badge bg-secondary">Identified</span>,
      analyzing: <span className="badge bg-info">Analyzing</span>,
      approved: <span className="badge bg-success">Approved</span>,
      implementing: <span className="badge bg-primary">Implementing</span>,
      completed: <span className="badge bg-dark">Completed</span>
    };
    return badges[status as keyof typeof badges];
  };

  const getRiskBadge = (risk: string) => {
    const badges = {
      low: <span className="badge bg-success">Low Risk</span>,
      medium: <span className="badge bg-warning">Medium Risk</span>,
      high: <span className="badge bg-danger">High Risk</span>
    };
    return badges[risk as keyof typeof badges];
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    const icons = {
      up: <TrendingUp className="text-danger" size={16} />,
      down: <TrendingDown className="text-success" size={16} />,
      stable: <Activity className="text-muted" size={16} />
    };
    return icons[trend];
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const filteredVehicles = vehicleAnalysis.filter(vehicle => {
    const matchesSearch = vehicle.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         `${vehicle.make} ${vehicle.model}`.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const filteredTrips = tripAnalysis.filter(trip => {
    const matchesSearch = trip.tripId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVehicle = filterVehicle === 'all' || trip.vehicleId === filterVehicle;
    return matchesSearch && matchesVehicle;
  });

  const filteredOptimizations = optimizations.filter(opt => {
    const matchesSearch = opt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opt.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || opt.category.toLowerCase() === filterCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Cost Analysis</h1>
          <p className="text-muted mb-0">Comprehensive cost breakdown and optimization opportunities</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadCostData}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button className="btn btn-outline-info">
            <Download className="me-2" size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      {metrics && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Total Costs</h6>
                    <h3 className="card-title mb-0">{formatCurrency(metrics.totalCosts)}</h3>
                  </div>
                  <DollarSign className="text-primary" size={32} />
                </div>
                <small className="text-danger">
                  <ArrowUp size={12} className="me-1" />
                  +{metrics.costGrowthRate.toFixed(1)}% vs last period
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Cost Per Mile</h6>
                    <h3 className="card-title mb-0">${metrics.costPerMile.toFixed(2)}</h3>
                  </div>
                  <Route className="text-success" size={32} />
                </div>
                <small className="text-success">
                  <ArrowDown size={12} className="me-1" />
                  -2.1% improvement
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Efficiency Score</h6>
                    <h3 className="card-title mb-0">{metrics.costEfficiencyScore.toFixed(1)}</h3>
                  </div>
                  <Target className="text-info" size={32} />
                </div>
                <small className="text-warning">
                  {metrics.optimizationPotential.toFixed(1)}% optimization potential
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Cost Per Vehicle</h6>
                    <h3 className="card-title mb-0">{formatCurrency(metrics.costPerVehicle)}</h3>
                  </div>
                  <Truck className="text-warning" size={32} />
                </div>
                <small className="text-primary">
                  Monthly average
                </small>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <PieChart className="me-2" size={16} />
            Cost Breakdown
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'vehicles' ? 'active' : ''}`}
            onClick={() => setActiveTab('vehicles')}
          >
            <Truck className="me-2" size={16} />
            Vehicles ({vehicleAnalysis.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'trips' ? 'active' : ''}`}
            onClick={() => setActiveTab('trips')}
          >
            <Route className="me-2" size={16} />
            Trips ({tripAnalysis.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'drivers' ? 'active' : ''}`}
            onClick={() => setActiveTab('drivers')}
          >
            <Users className="me-2" size={16} />
            Drivers ({driverAnalysis.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'optimization' ? 'active' : ''}`}
            onClick={() => setActiveTab('optimization')}
          >
            <Lightbulb className="me-2" size={16} />
            Optimization ({optimizations.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'trends' ? 'active' : ''}`}
            onClick={() => setActiveTab('trends')}
          >
            <BarChart3 className="me-2" size={16} />
            Trends
          </button>
        </li>
      </ul>

      {activeTab === 'overview' && (
        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Cost Breakdown by Category</h5>
              </div>
              <div className="card-body">
                {costBreakdown.map(category => (
                  <div key={category.category} className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center">
                        {getCategoryIcon(category.category)}
                        <span className="fw-medium ms-2 text-capitalize">{category.category}</span>
                        {getTrendIcon(category.trend)}
                      </div>
                      <div className="text-end">
                        <div className="fw-bold">{formatCurrency(category.amount)}</div>
                        <small className="text-muted">{category.percentage.toFixed(1)}%</small>
                      </div>
                    </div>
                    <div className="progress mb-2" style={{ height: '8px' }}>
                      <div
                        className={`progress-bar bg-${
                          category.category === 'fuel' ? 'warning' :
                          category.category === 'maintenance' ? 'danger' :
                          category.category === 'labor' ? 'primary' :
                          category.category === 'insurance' ? 'info' : 'secondary'
                        }`}
                        style={{ width: `${category.percentage}%` }}
                      ></div>
                    </div>
                    <div className="d-flex justify-content-between small text-muted">
                      <span>
                        Change: <span className={category.change > 0 ? 'text-danger' : 'text-success'}>
                          {category.change > 0 ? '+' : ''}{category.change.toFixed(1)}%
                        </span>
                      </span>
                      <span>{category.subcategories.length} subcategories</span>
                    </div>
                    
                    {/* Subcategories */}
                    <div className="ms-4 mt-2">
                      {category.subcategories.map(sub => (
                        <div key={sub.name} className="d-flex justify-content-between small mb-1">
                          <span className="text-muted">{sub.name}</span>
                          <div>
                            <span className="fw-medium">{formatCurrency(sub.amount)}</span>
                            <span className="text-muted ms-2">({sub.percentage.toFixed(1)}%)</span>
                            <span className={`ms-2 ${sub.change > 0 ? 'text-danger' : 'text-success'}`}>
                              {sub.change > 0 ? '+' : ''}{sub.change.toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Cost Distribution</h5>
              </div>
              <div className="card-body">
                <div className="text-center py-4">
                  <PieChart className="mx-auto mb-3 text-muted" size={48} />
                  <p className="text-muted">Interactive pie chart showing cost distribution would be displayed here.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'vehicles' && (
        <>
          {/* Search */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search vehicles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredVehicles.length} vehicle{filteredVehicles.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Analysis */}
          <div className="row">
            {filteredVehicles.map(vehicle => (
              <div key={vehicle.vehicleId} className="col-md-6 mb-4">
                <div className="card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="card-title mb-1">{vehicle.vehicleNumber}</h6>
                        <small className="text-muted">{vehicle.year} {vehicle.make} {vehicle.model}</small>
                      </div>
                      <span className={`badge bg-${
                        vehicle.riskScore < 2 ? 'success' :
                        vehicle.riskScore < 4 ? 'warning' : 'danger'
                      }`}>
                        Risk: {vehicle.riskScore.toFixed(1)}
                      </span>
                    </div>

                    <div className="row mb-3">
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 mb-0">{formatCurrency(vehicle.totalCosts)}</div>
                          <small className="text-muted">Total Costs</small>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 mb-0">${vehicle.costPerMile.toFixed(2)}</div>
                          <small className="text-muted">Cost per Mile</small>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Utilization Rate</span>
                        <span>{vehicle.utilizationRate.toFixed(1)}%</span>
                      </div>
                      <div className="progress mb-2" style={{ height: '4px' }}>
                        <div
                          className="progress-bar bg-primary"
                          style={{ width: `${vehicle.utilizationRate}%` }}
                        ></div>
                      </div>
                      
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Efficiency Score</span>
                        <span>{vehicle.efficiency.toFixed(1)}%</span>
                      </div>
                      <div className="progress mb-2" style={{ height: '4px' }}>
                        <div
                          className={`progress-bar bg-${vehicle.efficiency > 90 ? 'success' : vehicle.efficiency > 80 ? 'warning' : 'danger'}`}
                          style={{ width: `${vehicle.efficiency}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="row small">
                      <div className="col-6">
                        <div className="mb-1">
                          <span className="text-muted">Fuel Efficiency:</span>
                          <span className="ms-1">{vehicle.fuelEfficiency.toFixed(1)} MPG</span>
                        </div>
                        <div>
                          <span className="text-muted">Maintenance Freq:</span>
                          <span className="ms-1">{vehicle.maintenanceFrequency} days</span>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-1">
                          <span className="text-muted">Last Service:</span>
                          <span className="ms-1">{formatDate(vehicle.lastMaintenanceDate)}</span>
                        </div>
                        <div>
                          <span className="text-muted">Next Service:</span>
                          <span className="ms-1">{formatDate(vehicle.nextMaintenanceDate)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-end mt-3">
                      <button className="btn btn-sm btn-outline-primary">
                        <Eye size={14} className="me-1" />
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'trips' && (
        <>
          {/* Filters */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-4">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search trips..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-3">
                  <select
                    className="form-select"
                    value={filterVehicle}
                    onChange={(e) => setFilterVehicle(e.target.value)}
                  >
                    <option value="all">All Vehicles</option>
                    <option value="VH-001">TL-001</option>
                    <option value="VH-002">TL-002</option>
                    <option value="VH-003">TL-003</option>
                  </select>
                </div>
                <div className="col-md-5">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredTrips.length} trip{filteredTrips.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trip Analysis Table */}
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Trip ID</th>
                      <th>Route</th>
                      <th>Distance</th>
                      <th>Total Cost</th>
                      <th>Cost/Mile</th>
                      <th>Revenue</th>
                      <th>Profit Margin</th>
                      <th>Vehicle</th>
                      <th>Completed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTrips.map(trip => (
                      <tr key={trip.tripId}>
                        <td className="fw-medium">{trip.tripId}</td>
                        <td>
                          <div>
                            <div className="fw-medium">{trip.origin}</div>
                            <small className="text-muted">to {trip.destination}</small>
                          </div>
                        </td>
                        <td>{trip.distance} mi</td>
                        <td className="fw-bold">{formatCurrency(trip.totalCost)}</td>
                        <td>${trip.costPerMile.toFixed(2)}</td>
                        <td className="fw-bold text-success">{formatCurrency(trip.revenue)}</td>
                        <td>
                          <span className={`badge bg-${trip.profitMargin > 30 ? 'success' : trip.profitMargin > 20 ? 'warning' : 'danger'}`}>
                            {trip.profitMargin.toFixed(1)}%
                          </span>
                        </td>
                        <td>{trip.vehicleId}</td>
                        <td>
                          <small className="text-muted">
                            {formatDate(trip.completedDate)}
                          </small>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'drivers' && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Driver</th>
                    <th>Total Costs</th>
                    <th>Cost/Hour</th>
                    <th>Cost/Mile</th>
                    <th>Hours</th>
                    <th>Miles</th>
                    <th>Efficiency</th>
                    <th>Safety Score</th>
                    <th>Fuel MPG</th>
                  </tr>
                </thead>
                <tbody>
                  {driverAnalysis.map(driver => (
                    <tr key={driver.driverId}>
                      <td className="fw-medium">{driver.driverName}</td>
                      <td className="fw-bold">{formatCurrency(driver.totalCosts)}</td>
                      <td>${driver.costPerHour.toFixed(2)}</td>
                      <td>${driver.costPerMile.toFixed(2)}</td>
                      <td>{driver.hoursWorked}</td>
                      <td>{driver.milesdriven.toLocaleString()}</td>
                      <td>
                        <span className={`badge bg-${driver.efficiency > 90 ? 'success' : driver.efficiency > 85 ? 'warning' : 'danger'}`}>
                          {driver.efficiency.toFixed(1)}%
                        </span>
                      </td>
                      <td>
                        <span className={`badge bg-${driver.safetyScore > 95 ? 'success' : driver.safetyScore > 90 ? 'warning' : 'danger'}`}>
                          {driver.safetyScore.toFixed(1)}
                        </span>
                      </td>
                      <td>{driver.fuelEfficiency.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'optimization' && (
        <>
          {/* Filters */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-4">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search optimizations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-3">
                  <select
                    className="form-select"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    <option value="fuel">Fuel</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="labor">Labor</option>
                    <option value="insurance">Insurance</option>
                  </select>
                </div>
                <div className="col-md-5">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredOptimizations.length} optimization{filteredOptimizations.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Optimization Opportunities */}
          <div className="row">
            {filteredOptimizations.map(opt => (
              <div key={opt.id} className="col-md-6 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="card-title mb-1">{opt.title}</h6>
                        <small className="text-muted">{opt.category}</small>
                      </div>
                      <div className="d-flex gap-2">
                        {getPriorityBadge(opt.priority)}
                        {getStatusBadge(opt.status)}
                      </div>
                    </div>

                    <p className="card-text text-muted mb-3">{opt.description}</p>

                    <div className="row mb-3">
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 text-success mb-0">{formatCurrency(opt.potentialSaving)}</div>
                          <small className="text-muted">Potential Saving</small>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="text-center">
                          <div className="h5 text-primary mb-0">{opt.expectedROI}%</div>
                          <small className="text-muted">Expected ROI</small>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Saving Percentage:</span>
                        <span className="text-success">{opt.savingPercentage.toFixed(1)}%</span>
                      </div>
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Implementation Cost:</span>
                        <span>{formatCurrency(opt.implementationCost)}</span>
                      </div>
                      <div className="d-flex justify-content-between small mb-1">
                        <span>Payback Period:</span>
                        <span>{opt.paybackPeriod.toFixed(1)} months</span>
                      </div>
                      <div className="d-flex justify-content-between small">
                        <span>Risk Level:</span>
                        <span>{getRiskBadge(opt.riskLevel)}</span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <h6 className="small mb-2">Benefits:</h6>
                      <ul className="small mb-0">
                        {opt.benefits.slice(0, 3).map((benefit, index) => (
                          <li key={index}>{benefit}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        Timeframe: {opt.timeframe}
                      </small>
                      <button className="btn btn-sm btn-outline-primary">
                        <Eye size={14} className="me-1" />
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'trends' && (
        <div className="card">
          <div className="card-header">
            <h5 className="card-title mb-0">Cost Trends Over Time</h5>
          </div>
          <div className="card-body">
            <div className="table-responsive mb-4">
              <table className="table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Total Costs</th>
                    <th>Fuel</th>
                    <th>Maintenance</th>
                    <th>Labor</th>
                    <th>Cost/Mile</th>
                    <th>Cost/Trip</th>
                    <th>Change</th>
                  </tr>
                </thead>
                <tbody>
                  {trends.map(trend => (
                    <tr key={trend.period}>
                      <td className="fw-medium">{trend.period}</td>
                      <td className="fw-bold">{formatCurrency(trend.totalCosts)}</td>
                      <td>{formatCurrency(trend.fuelCosts)}</td>
                      <td>{formatCurrency(trend.maintenanceCosts)}</td>
                      <td>{formatCurrency(trend.laborCosts)}</td>
                      <td>${trend.costPerMile.toFixed(2)}</td>
                      <td>{formatCurrency(trend.costPerTrip)}</td>
                      <td>
                        <span className={`badge bg-${trend.change > 0 ? 'danger' : 'success'}`}>
                          {trend.change > 0 ? '+' : ''}{trend.change.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center py-4">
              <BarChart3 className="mx-auto mb-3 text-muted" size={48} />
              <p className="text-muted">Interactive cost trends chart would be displayed here showing cost patterns over time.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CostAnalysis;