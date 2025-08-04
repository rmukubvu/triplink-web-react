import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  CreditCard,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  FileText,
  Download,
  RefreshCw,
  Search,
  Filter,
  Eye,
  Send,
  Phone,
  Mail,
  Edit3,
  BarChart3,
  PieChart,
  Activity,
  Target,
  ArrowUp,
  ArrowDown,
  Timer,
  Banknote,
  Receipt,
  CreditCardIcon,
  Wallet
} from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  amount: number;
  tax: number;
  totalAmount: number;
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  status: 'draft' | 'sent' | 'viewed' | 'overdue' | 'paid' | 'cancelled' | 'disputed';
  paymentMethod?: 'credit_card' | 'bank_transfer' | 'check' | 'cash' | 'ach';
  paymentTerms: number; // days
  currency: string;
  trips: string[];
  lateFees: number;
  discounts: number;
  remindersSent: number;
  lastReminderDate?: string;
  disputeReason?: string;
  disputeDate?: string;
  collectionNotes: string[];
  agingBucket: '0-30' | '31-60' | '61-90' | '90+';
}

interface PaymentAnalytics {
  totalOutstanding: number;
  totalOverdue: number;
  averagePaymentTime: number;
  onTimePaymentRate: number;
  totalCollected: number;
  paymentMethods: PaymentMethodBreakdown[];
  agingAnalysis: AgingAnalysis[];
  customerPaymentProfiles: CustomerPaymentProfile[];
  paymentTrends: PaymentTrend[];
  collectionEfficiency: number;
  disputeRate: number;
  writeOffAmount: number;
}

interface PaymentMethodBreakdown {
  method: string;
  count: number;
  amount: number;
  percentage: number;
  averageTime: number;
  failureRate: number;
}

interface AgingAnalysis {
  bucket: string;
  count: number;
  amount: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
}

interface CustomerPaymentProfile {
  customerId: string;
  customerName: string;
  totalInvoices: number;
  totalAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  averagePaymentTime: number;
  onTimeRate: number;
  latePayments: number;
  disputes: number;
  creditScore: number;
  paymentRisk: 'low' | 'medium' | 'high' | 'critical';
  preferredPaymentMethod: string;
  lastPayment: string;
}

interface PaymentTrend {
  period: string;
  totalInvoiced: number;
  totalCollected: number;
  averagePaymentTime: number;
  onTimeRate: number;
  disputeRate: number;
}

interface CollectionActivity {
  id: string;
  invoiceId: string;
  type: 'reminder' | 'call' | 'email' | 'letter' | 'meeting' | 'legal';
  date: string;
  description: string;
  performedBy: string;
  result: 'success' | 'pending' | 'failed' | 'no_response';
  nextAction?: string;
  nextActionDate?: string;
}

interface InvoiceMetrics {
  totalInvoices: number;
  totalAmount: number;
  paidInvoices: number;
  paidAmount: number;
  overdueInvoices: number;
  overdueAmount: number;
  disputedInvoices: number;
  disputedAmount: number;
  averageInvoiceValue: number;
  invoiceGrowthRate: number;
}

const InvoicePaymentAnalytics: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [analytics, setAnalytics] = useState<PaymentAnalytics | null>(null);
  const [metrics, setMetrics] = useState<InvoiceMetrics | null>(null);
  const [collectionActivities, setCollectionActivities] = useState<CollectionActivity[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCustomer, setFilterCustomer] = useState<string>('all');
  const [filterAging, setFilterAging] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices' | 'payments' | 'customers' | 'collections'>('overview');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().setMonth(new Date().getMonth() - 3)),
    to: new Date()
  });

  useEffect(() => {
    loadData();
  }, [dateRange]);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadInvoices(),
        loadAnalytics(),
        loadMetrics(),
        loadCollectionActivities()
      ]);
    } catch (error) {
      console.error('Failed to load invoice analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadInvoices = async () => {
    const mockInvoices: Invoice[] = [
      {
        id: '1',
        invoiceNumber: 'INV-2024-001',
        customerId: 'CUST-101',
        customerName: 'ABC Logistics Corp',
        amount: 2450.00,
        tax: 245.00,
        totalAmount: 2695.00,
        issueDate: '2024-03-01T00:00:00Z',
        dueDate: '2024-03-31T00:00:00Z',
        status: 'overdue',
        paymentTerms: 30,
        currency: 'USD',
        trips: ['TRP-001', 'TRP-002', 'TRP-003'],
        lateFees: 53.90,
        discounts: 0,
        remindersSent: 2,
        lastReminderDate: '2024-04-05T00:00:00Z',
        collectionNotes: ['First reminder sent', 'Customer requested payment extension'],
        agingBucket: '31-60'
      },
      {
        id: '2',
        invoiceNumber: 'INV-2024-002',
        customerId: 'CUST-205',
        customerName: 'XYZ Distribution',
        amount: 1875.00,
        tax: 187.50,
        totalAmount: 2062.50,
        issueDate: '2024-03-10T00:00:00Z',
        dueDate: '2024-04-09T00:00:00Z',
        paidDate: '2024-04-08T00:00:00Z',
        status: 'paid',
        paymentMethod: 'bank_transfer',
        paymentTerms: 30,
        currency: 'USD',
        trips: ['TRP-004', 'TRP-005'],
        lateFees: 0,
        discounts: 62.50,
        remindersSent: 0,
        collectionNotes: [],
        agingBucket: '0-30'
      },
      {
        id: '3',
        invoiceNumber: 'INV-2024-003',
        customerId: 'CUST-308',
        customerName: 'FastTrack Shipping',
        amount: 3200.00,
        tax: 320.00,
        totalAmount: 3520.00,
        issueDate: '2024-02-15T00:00:00Z',
        dueDate: '2024-03-16T00:00:00Z',
        status: 'overdue',
        paymentTerms: 30,
        currency: 'USD',
        trips: ['TRP-006', 'TRP-007', 'TRP-008', 'TRP-009'],
        lateFees: 176.00,
        discounts: 0,
        remindersSent: 4,
        lastReminderDate: '2024-04-10T00:00:00Z',
        collectionNotes: ['Multiple reminders sent', 'Customer disputing delivery dates', 'Escalated to collections'],
        agingBucket: '31-60'
      },
      {
        id: '4',
        invoiceNumber: 'INV-2024-004',
        customerId: 'CUST-412',
        customerName: 'Global Trade Partners',
        amount: 4850.00,
        tax: 485.00,
        totalAmount: 5335.00,
        issueDate: '2024-03-15T00:00:00Z',
        dueDate: '2024-04-14T00:00:00Z',
        status: 'sent',
        paymentTerms: 30,
        currency: 'USD',
        trips: ['TRP-010', 'TRP-011', 'TRP-012', 'TRP-013', 'TRP-014'],
        lateFees: 0,
        discounts: 242.50,
        remindersSent: 0,
        collectionNotes: [],
        agingBucket: '0-30'
      },
      {
        id: '5',
        invoiceNumber: 'INV-2024-005',
        customerId: 'CUST-156',
        customerName: 'Metro Freight Solutions',
        amount: 1650.00,
        tax: 165.00,
        totalAmount: 1815.00,
        issueDate: '2024-01-20T00:00:00Z',
        dueDate: '2024-02-19T00:00:00Z',
        status: 'disputed',
        paymentTerms: 30,
        currency: 'USD',
        trips: ['TRP-015', 'TRP-016'],
        lateFees: 90.75,
        discounts: 0,
        remindersSent: 3,
        lastReminderDate: '2024-03-15T00:00:00Z',
        disputeReason: 'Service quality issues',
        disputeDate: '2024-02-25T00:00:00Z',
        collectionNotes: ['Customer disputing service quality', 'Investigating complaint', 'Negotiating resolution'],
        agingBucket: '61-90'
      }
    ];
    setInvoices(mockInvoices);
  };

  const loadAnalytics = async () => {
    const mockAnalytics: PaymentAnalytics = {
      totalOutstanding: 12847.50,
      totalOverdue: 8567.25,
      averagePaymentTime: 28.5,
      onTimePaymentRate: 76.3,
      totalCollected: 145680.00,
      paymentMethods: [
        {
          method: 'Bank Transfer',
          count: 45,
          amount: 78450.00,
          percentage: 53.8,
          averageTime: 25.2,
          failureRate: 2.2
        },
        {
          method: 'Credit Card',
          count: 32,
          amount: 42360.00,
          percentage: 29.1,
          averageTime: 12.8,
          failureRate: 5.7
        },
        {
          method: 'ACH',
          count: 18,
          amount: 18450.00,
          percentage: 12.7,
          averageTime: 18.5,
          failureRate: 1.1
        },
        {
          method: 'Check',
          count: 8,
          amount: 6420.00,
          percentage: 4.4,
          averageTime: 35.7,
          failureRate: 8.9
        }
      ],
      agingAnalysis: [
        {
          bucket: '0-30 days',
          count: 25,
          amount: 4280.25,
          percentage: 33.3,
          trend: 'stable'
        },
        {
          bucket: '31-60 days',
          count: 15,
          amount: 5615.00,
          percentage: 43.7,
          trend: 'up'
        },
        {
          bucket: '61-90 days',
          count: 8,
          amount: 2142.50,
          percentage: 16.7,
          trend: 'down'
        },
        {
          bucket: '90+ days',
          count: 4,
          amount: 809.75,
          percentage: 6.3,
          trend: 'stable'
        }
      ],
      customerPaymentProfiles: [
        {
          customerId: 'CUST-101',
          customerName: 'ABC Logistics Corp',
          totalInvoices: 24,
          totalAmount: 58750.00,
          paidAmount: 56055.00,
          outstandingAmount: 2695.00,
          averagePaymentTime: 32.5,
          onTimeRate: 75.0,
          latePayments: 6,
          disputes: 1,
          creditScore: 720,
          paymentRisk: 'medium',
          preferredPaymentMethod: 'bank_transfer',
          lastPayment: '2024-02-28T00:00:00Z'
        },
        {
          customerId: 'CUST-205',
          customerName: 'XYZ Distribution',
          totalInvoices: 18,
          totalAmount: 42350.00,
          paidAmount: 42350.00,
          outstandingAmount: 0,
          averagePaymentTime: 22.8,
          onTimeRate: 88.9,
          latePayments: 2,
          disputes: 0,
          creditScore: 810,
          paymentRisk: 'low',
          preferredPaymentMethod: 'bank_transfer',
          lastPayment: '2024-04-08T00:00:00Z'
        },
        {
          customerId: 'CUST-308',
          customerName: 'FastTrack Shipping',
          totalInvoices: 15,
          totalAmount: 35200.00,
          paidAmount: 31680.00,
          outstandingAmount: 3520.00,
          averagePaymentTime: 45.2,
          onTimeRate: 46.7,
          latePayments: 8,
          disputes: 2,
          creditScore: 650,
          paymentRisk: 'high',
          preferredPaymentMethod: 'credit_card',
          lastPayment: '2024-01-15T00:00:00Z'
        }
      ],
      paymentTrends: [
        {
          period: '2024-01',
          totalInvoiced: 45670.00,
          totalCollected: 43250.00,
          averagePaymentTime: 31.2,
          onTimeRate: 72.5,
          disputeRate: 3.8
        },
        {
          period: '2024-02',
          totalInvoiced: 52340.00,
          totalCollected: 48960.00,
          averagePaymentTime: 28.7,
          onTimeRate: 78.1,
          disputeRate: 2.1
        },
        {
          period: '2024-03',
          totalInvoiced: 47670.00,
          totalCollected: 42150.00,
          averagePaymentTime: 26.3,
          onTimeRate: 81.2,
          disputeRate: 1.8
        }
      ],
      collectionEfficiency: 87.5,
      disputeRate: 2.6,
      writeOffAmount: 3420.00
    };
    setAnalytics(mockAnalytics);
  };

  const loadMetrics = async () => {
    const mockMetrics: InvoiceMetrics = {
      totalInvoices: 156,
      totalAmount: 185670.00,
      paidInvoices: 134,
      paidAmount: 145680.00,
      overdueInvoices: 18,
      overdueAmount: 28567.25,
      disputedInvoices: 4,
      disputedAmount: 11422.75,
      averageInvoiceValue: 1190.06,
      invoiceGrowthRate: 12.5
    };
    setMetrics(mockMetrics);
  };

  const loadCollectionActivities = async () => {
    const mockActivities: CollectionActivity[] = [
      {
        id: '1',
        invoiceId: '1',
        type: 'email',
        date: '2024-04-05T10:30:00Z',
        description: 'Second payment reminder sent via email',
        performedBy: 'Collections Team',
        result: 'no_response',
        nextAction: 'Phone call follow-up',
        nextActionDate: '2024-04-12T00:00:00Z'
      },
      {
        id: '2',
        invoiceId: '3',
        type: 'call',
        date: '2024-04-10T14:15:00Z',
        description: 'Phone call to discuss overdue payment and dispute',
        performedBy: 'John Smith',
        result: 'pending',
        nextAction: 'Manager escalation',
        nextActionDate: '2024-04-15T00:00:00Z'
      },
      {
        id: '3',
        invoiceId: '5',
        type: 'meeting',
        date: '2024-03-20T11:00:00Z',
        description: 'In-person meeting to resolve service quality dispute',
        performedBy: 'Sarah Johnson',
        result: 'success',
        nextAction: 'Draft settlement agreement',
        nextActionDate: '2024-04-25T00:00:00Z'
      }
    ];
    setCollectionActivities(mockActivities);
  };

  const sendReminder = async (invoiceId: string) => {
    try {
      setInvoices(prev => prev.map(inv => 
        inv.id === invoiceId 
          ? { 
              ...inv, 
              remindersSent: inv.remindersSent + 1,
              lastReminderDate: new Date().toISOString()
            }
          : inv
      ));
      alert('Payment reminder sent successfully');
    } catch (error) {
      console.error('Failed to send reminder:', error);
    }
  };

  const markAsPaid = async (invoiceId: string) => {
    try {
      setInvoices(prev => prev.map(inv => 
        inv.id === invoiceId 
          ? { 
              ...inv, 
              status: 'paid',
              paidDate: new Date().toISOString()
            }
          : inv
      ));
    } catch (error) {
      console.error('Failed to mark as paid:', error);
    }
  };

  const getStatusBadge = (status: Invoice['status']) => {
    const badges = {
      draft: <span className="badge bg-secondary">Draft</span>,
      sent: <span className="badge bg-primary">Sent</span>,
      viewed: <span className="badge bg-info">Viewed</span>,
      overdue: <span className="badge bg-danger">Overdue</span>,
      paid: <span className="badge bg-success">Paid</span>,
      cancelled: <span className="badge bg-dark">Cancelled</span>,
      disputed: <span className="badge bg-warning">Disputed</span>
    };
    return badges[status];
  };

  const getPaymentRiskBadge = (risk: string) => {
    const badges = {
      low: <span className="badge bg-success">Low Risk</span>,
      medium: <span className="badge bg-warning">Medium Risk</span>,
      high: <span className="badge bg-danger">High Risk</span>,
      critical: <span className="badge bg-dark">Critical Risk</span>
    };
    return badges[risk as keyof typeof badges];
  };

  const getAgingColor = (bucket: string) => {
    switch (bucket) {
      case '0-30': return 'text-success';
      case '31-60': return 'text-warning';
      case '61-90': return 'text-danger';
      case '90+': return 'text-dark';
      default: return 'text-muted';
    }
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

  const getDaysOverdue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || invoice.status === filterStatus;
    const matchesCustomer = filterCustomer === 'all' || invoice.customerId === filterCustomer;
    const matchesAging = filterAging === 'all' || invoice.agingBucket === filterAging;
    
    return matchesSearch && matchesStatus && matchesCustomer && matchesAging;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Invoice & Payment Analytics</h1>
          <p className="text-muted mb-0">Comprehensive analysis of invoicing and payment performance</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadData}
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
      {metrics && analytics && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Total Outstanding</h6>
                    <h3 className="card-title mb-0">{formatCurrency(analytics.totalOutstanding)}</h3>
                  </div>
                  <DollarSign className="text-warning" size={32} />
                </div>
                <small className="text-danger">
                  {analytics.totalOverdue > 0 && (
                    <>
                      <AlertTriangle size={12} className="me-1" />
                      {formatCurrency(analytics.totalOverdue)} overdue
                    </>
                  )}
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">On-Time Payment Rate</h6>
                    <h3 className="card-title mb-0">{analytics.onTimePaymentRate.toFixed(1)}%</h3>
                  </div>
                  <CheckCircle className="text-success" size={32} />
                </div>
                <small className="text-success">
                  <ArrowUp size={12} className="me-1" />
                  +4.2% vs last quarter
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Avg Payment Time</h6>
                    <h3 className="card-title mb-0">{analytics.averagePaymentTime.toFixed(1)} days</h3>
                  </div>
                  <Timer className="text-info" size={32} />
                </div>
                <small className="text-success">
                  <ArrowDown size={12} className="me-1" />
                  -2.3 days improvement
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="card-subtitle mb-1 text-muted">Collection Efficiency</h6>
                    <h3 className="card-title mb-0">{analytics.collectionEfficiency.toFixed(1)}%</h3>
                  </div>
                  <Target className="text-primary" size={32} />
                </div>
                <small className="text-warning">
                  12.5% room for improvement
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
            <BarChart3 className="me-2" size={16} />
            Overview
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'invoices' ? 'active' : ''}`}
            onClick={() => setActiveTab('invoices')}
          >
            <FileText className="me-2" size={16} />
            Invoices ({invoices.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'payments' ? 'active' : ''}`}
            onClick={() => setActiveTab('payments')}
          >
            <CreditCard className="me-2" size={16} />
            Payment Analysis
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => setActiveTab('customers')}
          >
            <Users className="me-2" size={16} />
            Customer Profiles
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'collections' ? 'active' : ''}`}
            onClick={() => setActiveTab('collections')}
          >
            <Phone className="me-2" size={16} />
            Collections
          </button>
        </li>
      </ul>

      {activeTab === 'overview' && analytics && (
        <>
          {/* Aging Analysis */}
          <div className="row mb-4">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Aging Analysis</h5>
                </div>
                <div className="card-body">
                  {analytics.agingAnalysis.map(bucket => (
                    <div key={bucket.bucket} className="d-flex justify-content-between align-items-center mb-3">
                      <div className="d-flex align-items-center">
                        <span className="fw-medium">{bucket.bucket}</span>
                        {getTrendIcon(bucket.trend)}
                      </div>
                      <div className="text-end">
                        <div className="fw-bold">{formatCurrency(bucket.amount)}</div>
                        <small className="text-muted">{bucket.count} invoices ({bucket.percentage.toFixed(1)}%)</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">Payment Methods</h5>
                </div>
                <div className="card-body">
                  {analytics.paymentMethods.map(method => (
                    <div key={method.method} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-medium">{method.method}</span>
                        <div className="text-end">
                          <span className="fw-bold">{formatCurrency(method.amount)}</span>
                          <small className="text-muted ms-2">({method.percentage.toFixed(1)}%)</small>
                        </div>
                      </div>
                      <div className="progress mb-1" style={{ height: '6px' }}>
                        <div
                          className="progress-bar bg-primary"
                          style={{ width: `${method.percentage}%` }}
                        ></div>
                      </div>
                      <div className="d-flex justify-content-between small text-muted">
                        <span>{method.count} payments</span>
                        <span>Avg: {method.averageTime.toFixed(1)} days</span>
                        <span>Failure: {method.failureRate.toFixed(1)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Trends Chart Placeholder */}
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Payment Trends</h5>
            </div>
            <div className="card-body">
              <div className="text-center py-4">
                <BarChart3 className="mx-auto mb-3 text-muted" size={48} />
                <p className="text-muted">Interactive payment trends chart would be displayed here showing payment patterns over time.</p>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'invoices' && (
        <>
          {/* Filters */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-3">
                  <div className="input-group">
                    <span className="input-group-text">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search invoices..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="overdue">Overdue</option>
                    <option value="paid">Paid</option>
                    <option value="disputed">Disputed</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterAging}
                    onChange={(e) => setFilterAging(e.target.value)}
                  >
                    <option value="all">All Aging</option>
                    <option value="0-30">0-30 days</option>
                    <option value="31-60">31-60 days</option>
                    <option value="61-90">61-90 days</option>
                    <option value="90+">90+ days</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select"
                    value={filterCustomer}
                    onChange={(e) => setFilterCustomer(e.target.value)}
                  >
                    <option value="all">All Customers</option>
                    <option value="CUST-101">ABC Logistics</option>
                    <option value="CUST-205">XYZ Distribution</option>
                    <option value="CUST-308">FastTrack Shipping</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <div className="text-muted small d-flex align-items-center h-100">
                    {filteredInvoices.length} invoice{filteredInvoices.length !== 1 ? 's' : ''} found
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Invoices Table */}
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Invoice #</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Issue Date</th>
                      <th>Due Date</th>
                      <th>Status</th>
                      <th>Days Overdue</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map(invoice => (
                      <tr key={invoice.id}>
                        <td>
                          <div className="fw-medium">{invoice.invoiceNumber}</div>
                          <small className="text-muted">{invoice.trips.length} trips</small>
                        </td>
                        <td>
                          <div>
                            <div className="fw-medium">{invoice.customerName}</div>
                            <small className="text-muted">{invoice.paymentTerms} day terms</small>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="fw-bold">{formatCurrency(invoice.totalAmount)}</div>
                            {invoice.lateFees > 0 && (
                              <small className="text-danger">+{formatCurrency(invoice.lateFees)} fees</small>
                            )}
                          </div>
                        </td>
                        <td>
                          <small className="text-muted">{formatDate(invoice.issueDate)}</small>
                        </td>
                        <td>
                          <small className="text-muted">{formatDate(invoice.dueDate)}</small>
                        </td>
                        <td>{getStatusBadge(invoice.status)}</td>
                        <td>
                          {invoice.status === 'overdue' ? (
                            <span className="text-danger fw-bold">
                              {getDaysOverdue(invoice.dueDate)} days
                            </span>
                          ) : (
                            <span className="text-muted">-</span>
                          )}
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => {
                                setSelectedInvoice(invoice);
                                setShowInvoiceModal(true);
                              }}
                              title="View Details"
                            >
                              <Eye size={14} />
                            </button>
                            {(invoice.status === 'sent' || invoice.status === 'overdue') && (
                              <button
                                className="btn btn-sm btn-outline-warning"
                                onClick={() => sendReminder(invoice.id)}
                                title="Send Reminder"
                              >
                                <Send size={14} />
                              </button>
                            )}
                            {invoice.status !== 'paid' && (
                              <button
                                className="btn btn-sm btn-outline-success"
                                onClick={() => markAsPaid(invoice.id)}
                                title="Mark as Paid"
                              >
                                <CheckCircle size={14} />
                              </button>
                            )}
                          </div>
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

      {activeTab === 'payments' && analytics && (
        <div className="row">
          <div className="col-md-12 mb-4">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Payment Method Performance</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Payment Method</th>
                        <th>Count</th>
                        <th>Total Amount</th>
                        <th>Market Share</th>
                        <th>Avg Processing Time</th>
                        <th>Failure Rate</th>
                        <th>Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.paymentMethods.map(method => (
                        <tr key={method.method}>
                          <td>
                            <div className="d-flex align-items-center">
                              {method.method === 'Credit Card' && <CreditCardIcon size={16} className="me-2" />}
                              {method.method === 'Bank Transfer' && <Banknote size={16} className="me-2" />}
                              {method.method === 'ACH' && <Wallet size={16} className="me-2" />}
                              {method.method === 'Check' && <Receipt size={16} className="me-2" />}
                              <span className="fw-medium">{method.method}</span>
                            </div>
                          </td>
                          <td>{method.count.toLocaleString()}</td>
                          <td className="fw-bold">{formatCurrency(method.amount)}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="progress me-2" style={{ width: '60px', height: '6px' }}>
                                <div
                                  className="progress-bar bg-primary"
                                  style={{ width: `${method.percentage}%` }}
                                ></div>
                              </div>
                              <span>{method.percentage.toFixed(1)}%</span>
                            </div>
                          </td>
                          <td>{method.averageTime.toFixed(1)} days</td>
                          <td>
                            <span className={`badge bg-${method.failureRate < 3 ? 'success' : method.failureRate < 6 ? 'warning' : 'danger'}`}>
                              {method.failureRate.toFixed(1)}%
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              {method.failureRate < 3 && method.averageTime < 20 ? (
                                <CheckCircle className="text-success" size={16} />
                              ) : method.failureRate < 6 && method.averageTime < 30 ? (
                                <AlertTriangle className="text-warning" size={16} />
                              ) : (
                                <XCircle className="text-danger" size={16} />
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'customers' && analytics && (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Total Invoices</th>
                    <th>Outstanding</th>
                    <th>Avg Payment Time</th>
                    <th>On-Time Rate</th>
                    <th>Credit Score</th>
                    <th>Payment Risk</th>
                    <th>Last Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.customerPaymentProfiles.map(customer => (
                    <tr key={customer.customerId}>
                      <td>
                        <div>
                          <div className="fw-medium">{customer.customerName}</div>
                          <small className="text-muted">
                            {customer.preferredPaymentMethod} • {customer.disputes} disputes
                          </small>
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="fw-medium">{customer.totalInvoices}</div>
                          <small className="text-muted">{formatCurrency(customer.totalAmount)}</small>
                        </div>
                      </td>
                      <td>
                        <div className="fw-bold text-warning">
                          {formatCurrency(customer.outstandingAmount)}
                        </div>
                      </td>
                      <td>{customer.averagePaymentTime.toFixed(1)} days</td>
                      <td>
                        <span className={`badge bg-${customer.onTimeRate > 80 ? 'success' : customer.onTimeRate > 60 ? 'warning' : 'danger'}`}>
                          {customer.onTimeRate.toFixed(1)}%
                        </span>
                      </td>
                      <td>
                        <span className={`fw-bold ${
                          customer.creditScore > 750 ? 'text-success' :
                          customer.creditScore > 650 ? 'text-warning' : 'text-danger'
                        }`}>
                          {customer.creditScore}
                        </span>
                      </td>
                      <td>{getPaymentRiskBadge(customer.paymentRisk)}</td>
                      <td>
                        <small className="text-muted">
                          {formatDate(customer.lastPayment)}
                        </small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'collections' && (
        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Collection Activities</h5>
              </div>
              <div className="card-body">
                <div className="timeline">
                  {collectionActivities.map(activity => (
                    <div key={activity.id} className="timeline-item mb-4">
                      <div className="d-flex">
                        <div className="flex-shrink-0 me-3">
                          <div className={`avatar-sm rounded-circle d-flex align-items-center justify-content-center ${
                            activity.result === 'success' ? 'bg-success' :
                            activity.result === 'pending' ? 'bg-warning' :
                            activity.result === 'failed' ? 'bg-danger' : 'bg-secondary'
                          }`}>
                            {activity.type === 'email' && <Mail size={16} className="text-white" />}
                            {activity.type === 'call' && <Phone size={16} className="text-white" />}
                            {activity.type === 'meeting' && <Users size={16} className="text-white" />}
                            {activity.type === 'reminder' && <Bell size={16} className="text-white" />}
                          </div>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="mb-1">{activity.description}</h6>
                              <p className="text-muted mb-2">
                                {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)} • {activity.performedBy}
                              </p>
                              <small className="text-muted">
                                {formatDate(activity.date)}
                              </small>
                            </div>
                            <span className={`badge bg-${
                              activity.result === 'success' ? 'success' :
                              activity.result === 'pending' ? 'warning' :
                              activity.result === 'failed' ? 'danger' : 'secondary'
                            }`}>
                              {activity.result.replace('_', ' ')}
                            </span>
                          </div>
                          {activity.nextAction && (
                            <div className="mt-2 p-2 bg-light rounded">
                              <small><strong>Next Action:</strong> {activity.nextAction}</small>
                              {activity.nextActionDate && (
                                <small className="d-block text-muted">
                                  Due: {formatDate(activity.nextActionDate)}
                                </small>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">Collection Metrics</h5>
              </div>
              <div className="card-body">
                {analytics && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="h4 text-primary">{analytics.collectionEfficiency.toFixed(1)}%</div>
                      <small className="text-muted">Collection Efficiency</small>
                    </div>
                    <hr />
                    <div className="text-center">
                      <div className="h4 text-warning">{analytics.disputeRate.toFixed(1)}%</div>
                      <small className="text-muted">Dispute Rate</small>
                    </div>
                    <hr />
                    <div className="text-center">
                      <div className="h4 text-danger">{formatCurrency(analytics.writeOffAmount)}</div>
                      <small className="text-muted">Write-offs (YTD)</small>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Detail Modal */}
      {showInvoiceModal && selectedInvoice && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Invoice Details - {selectedInvoice.invoiceNumber}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowInvoiceModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-4">
                  <div className="col-md-6">
                    <h6>Invoice Information</h6>
                    <div className="mb-2">
                      <strong>Customer:</strong> {selectedInvoice.customerName}
                    </div>
                    <div className="mb-2">
                      <strong>Amount:</strong> {formatCurrency(selectedInvoice.amount)}
                    </div>
                    <div className="mb-2">
                      <strong>Tax:</strong> {formatCurrency(selectedInvoice.tax)}
                    </div>
                    <div className="mb-2">
                      <strong>Total:</strong> <span className="fw-bold">{formatCurrency(selectedInvoice.totalAmount)}</span>
                    </div>
                    {selectedInvoice.lateFees > 0 && (
                      <div className="mb-2">
                        <strong>Late Fees:</strong> <span className="text-danger">{formatCurrency(selectedInvoice.lateFees)}</span>
                      </div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <h6>Payment Information</h6>
                    <div className="mb-2">
                      <strong>Issue Date:</strong> {formatDate(selectedInvoice.issueDate)}
                    </div>
                    <div className="mb-2">
                      <strong>Due Date:</strong> {formatDate(selectedInvoice.dueDate)}
                    </div>
                    {selectedInvoice.paidDate && (
                      <div className="mb-2">
                        <strong>Paid Date:</strong> {formatDate(selectedInvoice.paidDate)}
                      </div>
                    )}
                    <div className="mb-2">
                      <strong>Status:</strong> {getStatusBadge(selectedInvoice.status)}
                    </div>
                    <div className="mb-2">
                      <strong>Payment Terms:</strong> {selectedInvoice.paymentTerms} days
                    </div>
                  </div>
                </div>

                <h6>Related Trips</h6>
                <div className="mb-4">
                  {selectedInvoice.trips.map(tripId => (
                    <span key={tripId} className="badge bg-light text-dark me-1">
                      {tripId}
                    </span>
                  ))}
                </div>

                {selectedInvoice.collectionNotes.length > 0 && (
                  <>
                    <h6>Collection Notes</h6>
                    <ul className="list-unstyled">
                      {selectedInvoice.collectionNotes.map((note, index) => (
                        <li key={index} className="mb-1">
                          <small className="text-muted">• {note}</small>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {selectedInvoice.disputeReason && (
                  <div className="alert alert-warning">
                    <strong>Dispute:</strong> {selectedInvoice.disputeReason}
                    <br />
                    <small>Disputed on: {selectedInvoice.disputeDate && formatDate(selectedInvoice.disputeDate)}</small>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowInvoiceModal(false)}
                >
                  Close
                </button>
                {selectedInvoice.status !== 'paid' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-warning"
                      onClick={() => {
                        sendReminder(selectedInvoice.id);
                        setShowInvoiceModal(false);
                      }}
                    >
                      <Send className="me-2" size={16} />
                      Send Reminder
                    </button>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={() => {
                        markAsPaid(selectedInvoice.id);
                        setShowInvoiceModal(false);
                      }}
                    >
                      <CheckCircle className="me-2" size={16} />
                      Mark as Paid
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoicePaymentAnalytics;