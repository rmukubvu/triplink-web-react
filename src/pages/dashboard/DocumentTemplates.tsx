import React, { useState, useEffect } from 'react';
import {
  FileText,
  Plus,
  Edit3,
  Trash2,
  Copy,
  Eye,
  Download,
  Upload,
  RefreshCw,
  Search,
  Filter,
  Settings,
  File,
  FileImage,
  FileSpreadsheet,
  Printer,
  Share2,
  Clock,
  User,
  Tag,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Save,
  X,
  Code,
  Layout,
  Type,
  Image,
  Table,
  Signature,
  Calendar,
  DollarSign
} from 'lucide-react';

interface DocumentTemplate {
  id: string;
  name: string;
  description: string;
  category: 'invoice' | 'contract' | 'report' | 'certificate' | 'letter' | 'form' | 'other';
  type: 'pdf' | 'word' | 'excel' | 'html' | 'text';
  content: string;
  variables: DocumentVariable[];
  isActive: boolean;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  usageCount: number;
  lastUsed: string | null;
  size: number;
  version: number;
  tags: string[];
  metadata: {
    pageSize: 'a4' | 'letter' | 'legal';
    orientation: 'portrait' | 'landscape';
    margins: { top: number; right: number; bottom: number; left: number };
    fonts: string[];
    hasSignature: boolean;
    requiresApproval: boolean;
  };
}

interface DocumentVariable {
  name: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'image' | 'signature' | 'table';
  required: boolean;
  defaultValue?: any;
  format?: string;
  description: string;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    options?: string[];
  };
}

interface DocumentSection {
  id: string;
  name: string;
  type: 'header' | 'footer' | 'body' | 'signature' | 'table';
  content: string;
  styles: Record<string, any>;
  position: number;
  isRepeatable: boolean;
}

const DocumentTemplates: React.FC = () => {
  const [templates, setTemplates] = useState<DocumentTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showVariablesModal, setShowVariablesModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [previewData, setPreviewData] = useState<Record<string, any>>({});

  const [newTemplate, setNewTemplate] = useState({
    name: '',
    description: '',
    category: 'other' as DocumentTemplate['category'],
    type: 'pdf' as DocumentTemplate['type'],
    content: '',
    tags: [] as string[],
    isActive: true,
    metadata: {
      pageSize: 'a4' as 'a4' | 'letter' | 'legal',
      orientation: 'portrait' as 'portrait' | 'landscape',
      margins: { top: 20, right: 20, bottom: 20, left: 20 },
      fonts: ['Arial', 'Times New Roman'],
      hasSignature: false,
      requiresApproval: false
    }
  });

  const availableVariables: DocumentVariable[] = [
    {
      name: 'companyName',
      label: 'Company Name',
      type: 'text',
      required: true,
      description: 'Name of the company',
      defaultValue: 'TripLink Inc.'
    },
    {
      name: 'companyAddress',
      label: 'Company Address',
      type: 'text',
      required: false,
      description: 'Full company address',
      defaultValue: '123 Main St, City, State 12345'
    },
    {
      name: 'customerName',
      label: 'Customer Name',
      type: 'text',
      required: true,
      description: 'Name of the customer'
    },
    {
      name: 'invoiceNumber',
      label: 'Invoice Number',
      type: 'text',
      required: true,
      description: 'Unique invoice identifier',
      format: 'INV-{YYYY}-{####}'
    },
    {
      name: 'invoiceDate',
      label: 'Invoice Date',
      type: 'date',
      required: true,
      description: 'Date of invoice generation',
      format: 'YYYY-MM-DD'
    },
    {
      name: 'dueDate',
      label: 'Due Date',
      type: 'date',
      required: true,
      description: 'Payment due date',
      format: 'YYYY-MM-DD'
    },
    {
      name: 'totalAmount',
      label: 'Total Amount',
      type: 'number',
      required: true,
      description: 'Total amount due',
      format: 'currency'
    },
    {
      name: 'tripDetails',
      label: 'Trip Details',
      type: 'table',
      required: false,
      description: 'Table of trip details'
    },
    {
      name: 'signature',
      label: 'Signature',
      type: 'signature',
      required: false,
      description: 'Digital signature field'
    },
    {
      name: 'companyLogo',
      label: 'Company Logo',
      type: 'image',
      required: false,
      description: 'Company logo image'
    }
  ];

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockTemplates: DocumentTemplate[] = [
        {
          id: '1',
          name: 'Standard Invoice Template',
          description: 'Professional invoice template for trip services',
          category: 'invoice',
          type: 'pdf',
          content: `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .invoice-details { margin-bottom: 30px; }
        .table { width: 100%; border-collapse: collapse; }
        .table th, .table td { border: 1px solid #ddd; padding: 8px; }
        .total { font-weight: bold; text-align: right; }
    </style>
</head>
<body>
    <div class="header">
        <img src="{{companyLogo}}" alt="Company Logo" style="max-height: 60px;">
        <h1>{{companyName}}</h1>
        <p>{{companyAddress}}</p>
    </div>
    
    <div class="invoice-details">
        <h2>INVOICE</h2>
        <p><strong>Invoice #:</strong> {{invoiceNumber}}</p>
        <p><strong>Date:</strong> {{invoiceDate}}</p>
        <p><strong>Due Date:</strong> {{dueDate}}</p>
        <p><strong>Bill To:</strong> {{customerName}}</p>
    </div>
    
    <table class="table">
        <thead>
            <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Rate</th>
                <th>Amount</th>
            </tr>
        </thead>
        <tbody>
            {{tripDetails}}
        </tbody>
    </table>
    
    <div class="total">
        <p><strong>Total Amount: ${{totalAmount}}</strong></p>
    </div>
    
    <div style="margin-top: 50px;">
        {{signature}}
    </div>
</body>
</html>`,
          variables: [
            availableVariables.find(v => v.name === 'companyName')!,
            availableVariables.find(v => v.name === 'companyAddress')!,
            availableVariables.find(v => v.name === 'companyLogo')!,
            availableVariables.find(v => v.name === 'invoiceNumber')!,
            availableVariables.find(v => v.name === 'invoiceDate')!,
            availableVariables.find(v => v.name === 'dueDate')!,
            availableVariables.find(v => v.name === 'customerName')!,
            availableVariables.find(v => v.name === 'tripDetails')!,
            availableVariables.find(v => v.name === 'totalAmount')!,
            availableVariables.find(v => v.name === 'signature')!
          ],
          isActive: true,
          isDefault: true,
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-10T14:30:00Z',
          createdBy: 'admin',
          usageCount: 245,
          lastUsed: '2024-03-15T16:45:00Z',
          size: 2048,
          version: 3,
          tags: ['invoice', 'billing', 'standard'],
          metadata: {
            pageSize: 'a4',
            orientation: 'portrait',
            margins: { top: 20, right: 20, bottom: 20, left: 20 },
            fonts: ['Arial'],
            hasSignature: true,
            requiresApproval: false
          }
        },
        {
          id: '2',
          name: 'Service Contract Template',
          description: 'Legal contract template for transportation services',
          category: 'contract',
          type: 'pdf',
          content: `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Times New Roman', serif; line-height: 1.6; margin: 40px; }
        h1 { text-align: center; text-transform: uppercase; }
        .clause { margin: 20px 0; }
        .signature-section { margin-top: 50px; }
    </style>
</head>
<body>
    <h1>Transportation Service Agreement</h1>
    
    <p>This Transportation Service Agreement ("Agreement") is entered into on {{contractDate}} between {{companyName}} ("Service Provider") and {{customerName}} ("Client").</p>
    
    <div class="clause">
        <h3>1. Services</h3>
        <p>The Service Provider agrees to provide transportation services as detailed in the attached schedule and specifications.</p>
    </div>
    
    <div class="clause">
        <h3>2. Term</h3>
        <p>This agreement shall commence on {{startDate}} and continue until {{endDate}} unless terminated earlier in accordance with the terms herein.</p>
    </div>
    
    <div class="clause">
        <h3>3. Payment Terms</h3>
        <p>The Client agrees to pay the Service Provider the sum of ${{contractAmount}} according to the payment schedule outlined in Exhibit A.</p>
    </div>
    
    <div class="signature-section">
        <table style="width: 100%;">
            <tr>
                <td style="width: 50%;">
                    <p>Service Provider:</p>
                    <br><br>
                    {{providerSignature}}
                    <br>
                    Date: ___________
                </td>
                <td style="width: 50%;">
                    <p>Client:</p>
                    <br><br>
                    {{clientSignature}}
                    <br>
                    Date: ___________
                </td>
            </tr>
        </table>
    </div>
</body>
</html>`,
          variables: [
            {
              name: 'contractDate',
              label: 'Contract Date',
              type: 'date',
              required: true,
              description: 'Date of contract signing'
            },
            {
              name: 'startDate',
              label: 'Start Date',
              type: 'date',
              required: true,
              description: 'Service start date'
            },
            {
              name: 'endDate',
              label: 'End Date',
              type: 'date',
              required: true,
              description: 'Service end date'
            },
            {
              name: 'contractAmount',
              label: 'Contract Amount',
              type: 'number',
              required: true,
              description: 'Total contract value',
              format: 'currency'
            },
            {
              name: 'providerSignature',
              label: 'Provider Signature',
              type: 'signature',
              required: true,
              description: 'Service provider signature'
            },
            {
              name: 'clientSignature',
              label: 'Client Signature',
              type: 'signature',
              required: true,
              description: 'Client signature'
            }
          ],
          isActive: true,
          isDefault: false,
          createdAt: '2024-02-01T09:15:00Z',
          updatedAt: '2024-02-20T11:30:00Z',
          createdBy: 'legal',
          usageCount: 18,
          lastUsed: '2024-03-12T10:20:00Z',
          size: 3072,
          version: 2,
          tags: ['contract', 'legal', 'service'],
          metadata: {
            pageSize: 'letter',
            orientation: 'portrait',
            margins: { top: 40, right: 40, bottom: 40, left: 40 },
            fonts: ['Times New Roman'],
            hasSignature: true,
            requiresApproval: true
          }
        },
        {
          id: '3',
          name: 'Driver Performance Report',
          description: 'Monthly performance report template for drivers',
          category: 'report',
          type: 'pdf',
          content: `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background: #f8f9fa; padding: 20px; text-align: center; }
        .metrics { display: flex; justify-content: space-around; margin: 30px 0; }
        .metric { text-align: center; }
        .metric h3 { color: #007bff; margin: 0; }
        .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .table th, .table td { border: 1px solid #ddd; padding: 10px; text-align: left; }
        .table th { background-color: #f8f9fa; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Driver Performance Report</h1>
        <p>Period: {{reportPeriod}} | Driver: {{driverName}}</p>
    </div>
    
    <div class="metrics">
        <div class="metric">
            <h3>{{totalTrips}}</h3>
            <p>Total Trips</p>
        </div>
        <div class="metric">
            <h3>{{totalMiles}}</h3>
            <p>Miles Driven</p>
        </div>
        <div class="metric">
            <h3>{{rating}}</h3>
            <p>Average Rating</p>
        </div>
        <div class="metric">
            <h3>{{onTimePercentage}}%</h3>
            <p>On-Time Rate</p>
        </div>
    </div>
    
    <h3>Trip Details</h3>
    <table class="table">
        <thead>
            <tr>
                <th>Date</th>
                <th>Trip ID</th>
                <th>Distance</th>
                <th>Duration</th>
                <th>Rating</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            {{tripHistory}}
        </tbody>
    </table>
    
    <div style="margin-top: 40px;">
        <h3>Performance Summary</h3>
        <p>{{performanceSummary}}</p>
    </div>
</body>
</html>`,
          variables: [
            {
              name: 'reportPeriod',
              label: 'Report Period',
              type: 'text',
              required: true,
              description: 'Reporting period (e.g., March 2024)'
            },
            {
              name: 'driverName',
              label: 'Driver Name',
              type: 'text',
              required: true,
              description: 'Name of the driver'
            },
            {
              name: 'totalTrips',
              label: 'Total Trips',
              type: 'number',
              required: true,
              description: 'Number of completed trips'
            },
            {
              name: 'totalMiles',
              label: 'Total Miles',
              type: 'number',
              required: true,
              description: 'Total miles driven'
            },
            {
              name: 'rating',
              label: 'Average Rating',
              type: 'number',
              required: true,
              description: 'Average customer rating',
              format: 'decimal'
            },
            {
              name: 'onTimePercentage',
              label: 'On-Time Percentage',
              type: 'number',
              required: true,
              description: 'Percentage of on-time arrivals'
            },
            {
              name: 'tripHistory',
              label: 'Trip History',
              type: 'table',
              required: false,
              description: 'Detailed trip history table'
            },
            {
              name: 'performanceSummary',
              label: 'Performance Summary',
              type: 'text',
              required: false,
              description: 'Written performance summary'
            }
          ],
          isActive: true,
          isDefault: false,
          createdAt: '2024-02-15T14:20:00Z',
          updatedAt: '2024-03-01T09:45:00Z',
          createdBy: 'hr',
          usageCount: 67,
          lastUsed: '2024-03-14T15:30:00Z',
          size: 2560,
          version: 1,
          tags: ['report', 'driver', 'performance'],
          metadata: {
            pageSize: 'a4',
            orientation: 'portrait',
            margins: { top: 20, right: 20, bottom: 20, left: 20 },
            fonts: ['Arial'],
            hasSignature: false,
            requiresApproval: false
          }
        }
      ];

      setTemplates(mockTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const createTemplate = async () => {
    if (!newTemplate.name.trim()) {
      alert('Template name is required');
      return;
    }

    try {
      setLoading(true);
      const template: DocumentTemplate = {
        id: Date.now().toString(),
        name: newTemplate.name,
        description: newTemplate.description,
        category: newTemplate.category,
        type: newTemplate.type,
        content: newTemplate.content || getDefaultContent(newTemplate.category),
        variables: [],
        isActive: newTemplate.isActive,
        isDefault: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'current-user',
        usageCount: 0,
        lastUsed: null,
        size: new Blob([newTemplate.content]).size,
        version: 1,
        tags: newTemplate.tags,
        metadata: newTemplate.metadata
      };

      setTemplates(prev => [template, ...prev]);
      setShowCreateModal(false);
      resetNewTemplate();
    } catch (error) {
      console.error('Failed to create template:', error);
      alert('Failed to create template');
    } finally {
      setLoading(false);
    }
  };

  const getDefaultContent = (category: DocumentTemplate['category']): string => {
    switch (category) {
      case 'invoice':
        return `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .invoice-details { margin-bottom: 30px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>{{companyName}}</h1>
        <p>{{companyAddress}}</p>
    </div>
    
    <div class="invoice-details">
        <h2>INVOICE</h2>
        <p><strong>Invoice #:</strong> {{invoiceNumber}}</p>
        <p><strong>Date:</strong> {{invoiceDate}}</p>
        <p><strong>Bill To:</strong> {{customerName}}</p>
    </div>
    
    <p><strong>Total Amount: ${{totalAmount}}</strong></p>
</body>
</html>`;
      
      case 'contract':
        return `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Times New Roman', serif; line-height: 1.6; margin: 40px; }
        h1 { text-align: center; }
    </style>
</head>
<body>
    <h1>Service Agreement</h1>
    <p>This agreement is between {{companyName}} and {{customerName}}.</p>
    <p>Date: {{contractDate}}</p>
</body>
</html>`;
      
      case 'report':
        return `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background: #f8f9fa; padding: 20px; text-align: center; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Report</h1>
        <p>Generated on: {{reportDate}}</p>
    </div>
    <p>Report content goes here...</p>
</body>
</html>`;
      
      default:
        return `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
    </style>
</head>
<body>
    <h1>{{documentTitle}}</h1>
    <p>Document content goes here...</p>
</body>
</html>`;
    }
  };

  const updateTemplate = async () => {
    if (!selectedTemplate) return;

    try {
      setLoading(true);
      const updatedTemplate = {
        ...selectedTemplate,
        updatedAt: new Date().toISOString(),
        size: new Blob([selectedTemplate.content]).size
      };

      setTemplates(prev => prev.map(template => 
        template.id === selectedTemplate.id ? updatedTemplate : template
      ));
      
      setShowEditModal(false);
      setSelectedTemplate(null);
    } catch (error) {
      console.error('Failed to update template:', error);
      alert('Failed to update template');
    } finally {
      setLoading(false);
    }
  };

  const deleteTemplate = async (templateId: string) => {
    if (!confirm('Are you sure you want to delete this template?')) return;

    try {
      setTemplates(prev => prev.filter(template => template.id !== templateId));
    } catch (error) {
      console.error('Failed to delete template:', error);
      alert('Failed to delete template');
    }
  };

  const duplicateTemplate = async (template: DocumentTemplate) => {
    try {
      const duplicated: DocumentTemplate = {
        ...template,
        id: Date.now().toString(),
        name: `${template.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        usageCount: 0,
        lastUsed: null,
        isDefault: false,
        version: 1
      };

      setTemplates(prev => [duplicated, ...prev]);
    } catch (error) {
      console.error('Failed to duplicate template:', error);
      alert('Failed to duplicate template');
    }
  };

  const toggleTemplateStatus = async (templateId: string) => {
    try {
      setTemplates(prev => prev.map(template => 
        template.id === templateId 
          ? { ...template, isActive: !template.isActive, updatedAt: new Date().toISOString() }
          : template
      ));
    } catch (error) {
      console.error('Failed to toggle template status:', error);
    }
  };

  const generatePreview = (template: DocumentTemplate, data: Record<string, any>) => {
    let preview = template.content;
    
    // Replace variables with preview data
    template.variables.forEach(variable => {
      const value = data[variable.name] || `{{${variable.name}}}`;
      const regex = new RegExp(`\\{\\{${variable.name}\\}\\}`, 'g');
      preview = preview.replace(regex, value);
    });

    return preview;
  };

  const downloadTemplate = async (template: DocumentTemplate) => {
    try {
      const blob = new Blob([template.content], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${template.name}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download template:', error);
      alert('Failed to download template');
    }
  };

  const resetNewTemplate = () => {
    setNewTemplate({
      name: '',
      description: '',
      category: 'other',
      type: 'pdf',
      content: '',
      tags: [],
      isActive: true,
      metadata: {
        pageSize: 'a4',
        orientation: 'portrait',
        margins: { top: 20, right: 20, bottom: 20, left: 20 },
        fonts: ['Arial', 'Times New Roman'],
        hasSignature: false,
        requiresApproval: false
      }
    });
  };

  const getCategoryIcon = (category: DocumentTemplate['category']) => {
    const icons = {
      invoice: <DollarSign className="text-success" size={16} />,
      contract: <FileText className="text-primary" size={16} />,
      report: <FileSpreadsheet className="text-info" size={16} />,
      certificate: <CheckCircle className="text-warning" size={16} />,
      letter: <Mail className="text-secondary" size={16} />,
      form: <Layout className="text-dark" size={16} />,
      other: <File className="text-muted" size={16} />
    };
    return icons[category];
  };

  const getTypeIcon = (type: DocumentTemplate['type']) => {
    const icons = {
      pdf: <FileText className="text-danger" size={16} />,
      word: <FileText className="text-primary" size={16} />,
      excel: <FileSpreadsheet className="text-success" size={16} />,
      html: <Code className="text-warning" size={16} />,
      text: <Type className="text-muted" size={16} />
    };
    return icons[type];
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? <span className="badge bg-success">Active</span>
      : <span className="badge bg-secondary">Inactive</span>;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
    const matchesType = filterType === 'all' || template.type === filterType;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && template.isActive) ||
                         (filterStatus === 'inactive' && !template.isActive);
    
    return matchesSearch && matchesCategory && matchesType && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Document Templates</h1>
          <p className="text-muted mb-0">Manage document templates for invoices, contracts, reports, and more</p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={loadTemplates}
            disabled={loading}
          >
            <RefreshCw className="me-2" size={16} />
            Refresh
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="me-2" size={16} />
            Create Template
          </button>
        </div>
      </div>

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
                  placeholder="Search templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="invoice">Invoice</option>
                <option value="contract">Contract</option>
                <option value="report">Report</option>
                <option value="certificate">Certificate</option>
                <option value="letter">Letter</option>
                <option value="form">Form</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="pdf">PDF</option>
                <option value="word">Word</option>
                <option value="excel">Excel</option>
                <option value="html">HTML</option>
                <option value="text">Text</option>
              </select>
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="col-md-3">
              <div className="text-muted small d-flex align-items-center h-100">
                {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} found
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Templates List */}
      <div className="card">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredTemplates.length === 0 ? (
            <div className="text-center py-4">
              <FileText className="mx-auto mb-3 text-muted" size={48} />
              <h5>No document templates found</h5>
              <p className="text-muted">Create your first document template to get started.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Template</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Usage</th>
                    <th>Size</th>
                    <th>Last Used</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTemplates.map(template => (
                    <tr key={template.id}>
                      <td>
                        <div>
                          <div className="fw-medium d-flex align-items-center">
                            {template.isDefault && (
                              <CheckCircle className="text-success me-2" size={16} title="Default Template" />
                            )}
                            {template.name}
                          </div>
                          <small className="text-muted">{template.description}</small>
                          <div className="mt-1">
                            {template.tags.map(tag => (
                              <span key={tag} className="badge bg-light text-dark me-1">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          {getCategoryIcon(template.category)}
                          <span className="ms-2 text-capitalize">{template.category}</span>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          {getTypeIcon(template.type)}
                          <span className="ms-2 text-uppercase">{template.type}</span>
                        </div>
                      </td>
                      <td>{getStatusBadge(template.isActive)}</td>
                      <td>
                        <small className="text-muted">
                          {template.usageCount.toLocaleString()} times
                        </small>
                      </td>
                      <td>
                        <small className="text-muted">
                          {formatFileSize(template.size)}
                        </small>
                      </td>
                      <td>
                        {template.lastUsed ? (
                          <small className="text-muted">
                            {new Date(template.lastUsed).toLocaleDateString()}
                          </small>
                        ) : (
                          <small className="text-muted">Never</small>
                        )}
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => {
                              setSelectedTemplate(template);
                              setShowPreviewModal(true);
                            }}
                            title="Preview"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setSelectedTemplate(template);
                              setShowEditModal(true);
                            }}
                            title="Edit"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => duplicateTemplate(template)}
                            title="Duplicate"
                          >
                            <Copy size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-info"
                            onClick={() => downloadTemplate(template)}
                            title="Download"
                          >
                            <Download size={14} />
                          </button>
                          <button
                            className={`btn btn-sm ${template.isActive ? 'btn-outline-warning' : 'btn-outline-success'}`}
                            onClick={() => toggleTemplateStatus(template.id)}
                            title={template.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {template.isActive ? <XCircle size={14} /> : <CheckCircle size={14} />}
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteTemplate(template.id)}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create Template Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Document Template</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Template Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newTemplate.name}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g., Standard Invoice Template"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select"
                        value={newTemplate.category}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, category: e.target.value as DocumentTemplate['category'] }))}
                      >
                        <option value="invoice">Invoice</option>
                        <option value="contract">Contract</option>
                        <option value="report">Report</option>
                        <option value="certificate">Certificate</option>
                        <option value="letter">Letter</option>
                        <option value="form">Form</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Output Type</label>
                      <select
                        className="form-select"
                        value={newTemplate.type}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, type: e.target.value as DocumentTemplate['type'] }))}
                      >
                        <option value="pdf">PDF</option>
                        <option value="word">Word Document</option>
                        <option value="excel">Excel Spreadsheet</option>
                        <option value="html">HTML</option>
                        <option value="text">Plain Text</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Page Size</label>
                      <select
                        className="form-select"
                        value={newTemplate.metadata.pageSize}
                        onChange={(e) => setNewTemplate(prev => ({
                          ...prev,
                          metadata: { ...prev.metadata, pageSize: e.target.value as 'a4' | 'letter' | 'legal' }
                        }))}
                      >
                        <option value="a4">A4</option>
                        <option value="letter">Letter</option>
                        <option value="legal">Legal</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={newTemplate.description}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe what this template is used for"
                  />
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={newTemplate.metadata.hasSignature}
                        onChange={(e) => setNewTemplate(prev => ({
                          ...prev,
                          metadata: { ...prev.metadata, hasSignature: e.target.checked }
                        }))}
                      />
                      <label className="form-check-label">
                        Requires Signature
                      </label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={newTemplate.metadata.requiresApproval}
                        onChange={(e) => setNewTemplate(prev => ({
                          ...prev,
                          metadata: { ...prev.metadata, requiresApproval: e.target.checked }
                        }))}
                      />
                      <label className="form-check-label">
                        Requires Approval
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={newTemplate.isActive}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, isActive: e.target.checked }))}
                    />
                    <label className="form-check-label">
                      Active (available for use)
                    </label>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={createTemplate}
                  disabled={!newTemplate.name.trim() || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    'Create Template'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreviewModal && selectedTemplate && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Preview: {selectedTemplate.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowPreviewModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="border" style={{ height: '600px', overflow: 'auto' }}>
                  <iframe
                    srcDoc={generatePreview(selectedTemplate, previewData)}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    title="Template Preview"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowPreviewModal(false)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => downloadTemplate(selectedTemplate)}
                >
                  <Download className="me-2" size={16} />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentTemplates;