import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Save,
  Eye,
  Send,
  Code,
  Palette,
  Type,
  Image,
  Link,
  Layout,
  Smartphone,
  Monitor,
  Tablet,
  Undo,
  Redo,
  Copy,
  Download,
  Upload,
  Settings,
  Plus,
  Trash2,
  Edit3,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Divide
} from 'lucide-react';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  previewText: string;
  variables: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  category: string;
  tags: string[];
}

interface EmailBlock {
  id: string;
  type: 'text' | 'image' | 'button' | 'divider' | 'spacer' | 'social' | 'footer';
  content: any;
  styles: Record<string, any>;
  position: number;
}

interface StyleOptions {
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  color: string;
  backgroundColor: string;
  textAlign: 'left' | 'center' | 'right';
  padding: { top: number; right: number; bottom: number; left: number };
  margin: { top: number; right: number; bottom: number; left: number };
  borderRadius: number;
  borderWidth: number;
  borderColor: string;
}

const EmailTemplateEditor: React.FC = () => {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [currentTemplate, setCurrentTemplate] = useState<EmailTemplate | null>(null);
  const [blocks, setBlocks] = useState<EmailBlock[]>([]);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showCodeView, setShowCodeView] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'design' | 'blocks' | 'settings' | 'preview'>('design');
  const [undoStack, setUndoStack] = useState<EmailBlock[][]>([]);
  const [redoStack, setRedoStack] = useState<EmailBlock[][]>([]);

  const [globalStyles, setGlobalStyles] = useState({
    backgroundColor: '#ffffff',
    containerWidth: 600,
    fontFamily: 'Arial, sans-serif',
    primaryColor: '#007bff',
    secondaryColor: '#6c757d',
    textColor: '#333333',
    linkColor: '#007bff'
  });

  const [testData, setTestData] = useState({
    recipient: '',
    variables: {} as Record<string, any>
  });

  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockTemplates: EmailTemplate[] = [
        {
          id: '1',
          name: 'Welcome Email',
          subject: 'Welcome to TripLink, {{firstName}}!',
          htmlContent: '<html><body><h1>Welcome!</h1><p>Thank you for joining TripLink.</p></body></html>',
          textContent: 'Welcome! Thank you for joining TripLink.',
          previewText: 'Welcome to TripLink - Your journey starts here',
          variables: ['firstName', 'companyName'],
          isActive: true,
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-03-10T14:30:00Z',
          category: 'user_onboarding',
          tags: ['welcome', 'onboarding']
        },
        {
          id: '2',
          name: 'Trip Confirmation',
          subject: 'Trip Confirmed - {{tripId}}',
          htmlContent: '<html><body><h2>Trip Confirmed</h2><p>Your trip has been confirmed.</p></body></html>',
          textContent: 'Trip Confirmed - Your trip has been confirmed.',
          previewText: 'Your trip booking has been confirmed',
          variables: ['tripId', 'customerName', 'pickupTime', 'destination'],
          isActive: true,
          createdAt: '2024-02-01T09:15:00Z',
          updatedAt: '2024-03-05T16:45:00Z',
          category: 'booking',
          tags: ['confirmation', 'trip']
        },
        {
          id: '3',
          name: 'Monthly Newsletter',
          subject: 'TripLink Newsletter - {{monthYear}}',
          htmlContent: '<html><body><h1>Newsletter</h1><p>Latest updates and news.</p></body></html>',
          textContent: 'Newsletter - Latest updates and news.',
          previewText: 'Your monthly TripLink newsletter is here',
          variables: ['monthYear', 'userName', 'unsubscribeLink'],
          isActive: false,
          createdAt: '2024-02-15T11:30:00Z',
          updatedAt: '2024-02-20T08:20:00Z',
          category: 'marketing',
          tags: ['newsletter', 'marketing']
        }
      ];

      setTemplates(mockTemplates);
      if (mockTemplates.length > 0) {
        setCurrentTemplate(mockTemplates[0]);
        loadTemplateBlocks(mockTemplates[0]);
      }
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTemplateBlocks = (template: EmailTemplate) => {
    // Convert HTML content to blocks (simplified)
    const mockBlocks: EmailBlock[] = [
      {
        id: '1',
        type: 'text',
        content: {
          text: 'Welcome to TripLink!',
          tag: 'h1'
        },
        styles: {
          fontSize: 32,
          fontWeight: 'bold',
          color: '#333333',
          textAlign: 'center',
          padding: { top: 20, right: 20, bottom: 10, left: 20 }
        },
        position: 0
      },
      {
        id: '2',
        type: 'text',
        content: {
          text: 'Thank you for joining our transportation platform. We\'re excited to have you on board!',
          tag: 'p'
        },
        styles: {
          fontSize: 16,
          fontWeight: 'normal',
          color: '#666666',
          textAlign: 'left',
          padding: { top: 10, right: 20, bottom: 20, left: 20 }
        },
        position: 1
      },
      {
        id: '3',
        type: 'button',
        content: {
          text: 'Get Started',
          url: 'https://triplink.com/dashboard',
          target: '_blank'
        },
        styles: {
          backgroundColor: '#007bff',
          color: '#ffffff',
          fontSize: 16,
          fontWeight: 'bold',
          textAlign: 'center',
          padding: { top: 12, right: 24, bottom: 12, left: 24 },
          borderRadius: 6,
          borderWidth: 0
        },
        position: 2
      }
    ];

    setBlocks(mockBlocks);
  };

  const createNewTemplate = () => {
    const newTemplate: EmailTemplate = {
      id: Date.now().toString(),
      name: 'New Email Template',
      subject: 'New Email Subject',
      htmlContent: '',
      textContent: '',
      previewText: '',
      variables: [],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      category: 'general',
      tags: []
    };

    setCurrentTemplate(newTemplate);
    setBlocks([]);
    setSelectedBlock(null);
  };

  const saveTemplate = async () => {
    if (!currentTemplate) return;

    try {
      setLoading(true);
      const htmlContent = generateHtmlFromBlocks();
      const textContent = generateTextFromBlocks();
      
      const updatedTemplate = {
        ...currentTemplate,
        htmlContent,
        textContent,
        updatedAt: new Date().toISOString()
      };

      if (currentTemplate.id && templates.find(t => t.id === currentTemplate.id)) {
        setTemplates(prev => prev.map(template => 
          template.id === currentTemplate.id ? updatedTemplate : template
        ));
      } else {
        setTemplates(prev => [updatedTemplate, ...prev]);
      }

      setCurrentTemplate(updatedTemplate);
      
      // Show success message (you could use a toast library)
      alert('Template saved successfully!');
    } catch (error) {
      console.error('Failed to save template:', error);
      alert('Failed to save template');
    } finally {
      setLoading(false);
    }
  };

  const addBlock = (type: EmailBlock['type']) => {
    const newBlock: EmailBlock = {
      id: Date.now().toString(),
      type,
      content: getDefaultBlockContent(type),
      styles: getDefaultBlockStyles(type),
      position: blocks.length
    };

    // Save current state to undo stack
    setUndoStack(prev => [...prev, blocks]);
    setRedoStack([]);
    
    setBlocks(prev => [...prev, newBlock]);
    setSelectedBlock(newBlock.id);
  };

  const getDefaultBlockContent = (type: EmailBlock['type']) => {
    switch (type) {
      case 'text':
        return { text: 'Enter your text here', tag: 'p' };
      case 'image':
        return { src: '', alt: 'Image', width: 300, height: 200 };
      case 'button':
        return { text: 'Click Here', url: '#', target: '_blank' };
      case 'divider':
        return { style: 'solid' };
      case 'spacer':
        return { height: 20 };
      case 'social':
        return { 
          platforms: [
            { name: 'facebook', url: '#', icon: 'facebook' },
            { name: 'twitter', url: '#', icon: 'twitter' },
            { name: 'linkedin', url: '#', icon: 'linkedin' }
          ]
        };
      case 'footer':
        return { 
          text: '© 2024 TripLink. All rights reserved.',
          companyAddress: '123 Main St, City, State 12345',
          unsubscribeLink: '{{unsubscribeLink}}'
        };
      default:
        return {};
    }
  };

  const getDefaultBlockStyles = (type: EmailBlock['type']): Record<string, any> => {
    const baseStyles = {
      padding: { top: 10, right: 20, bottom: 10, left: 20 },
      margin: { top: 0, right: 0, bottom: 0, left: 0 }
    };

    switch (type) {
      case 'text':
        return {
          ...baseStyles,
          fontSize: 16,
          fontWeight: 'normal',
          color: '#333333',
          textAlign: 'left'
        };
      case 'button':
        return {
          ...baseStyles,
          backgroundColor: '#007bff',
          color: '#ffffff',
          fontSize: 16,
          fontWeight: 'bold',
          textAlign: 'center',
          borderRadius: 6,
          borderWidth: 0,
          display: 'inline-block'
        };
      case 'divider':
        return {
          ...baseStyles,
          borderColor: '#e0e0e0',
          borderWidth: 1,
          margin: { top: 20, right: 0, bottom: 20, left: 0 }
        };
      case 'image':
        return {
          ...baseStyles,
          textAlign: 'center'
        };
      default:
        return baseStyles;
    }
  };

  const updateBlock = (blockId: string, updates: Partial<EmailBlock>) => {
    // Save current state to undo stack
    setUndoStack(prev => [...prev, blocks]);
    setRedoStack([]);
    
    setBlocks(prev => prev.map(block => 
      block.id === blockId ? { ...block, ...updates } : block
    ));
  };

  const deleteBlock = (blockId: string) => {
    // Save current state to undo stack
    setUndoStack(prev => [...prev, blocks]);
    setRedoStack([]);
    
    setBlocks(prev => prev.filter(block => block.id !== blockId));
    if (selectedBlock === blockId) {
      setSelectedBlock(null);
    }
  };

  const moveBlock = (blockId: string, direction: 'up' | 'down') => {
    const blockIndex = blocks.findIndex(block => block.id === blockId);
    if (blockIndex === -1) return;

    const newIndex = direction === 'up' ? blockIndex - 1 : blockIndex + 1;
    if (newIndex < 0 || newIndex >= blocks.length) return;

    // Save current state to undo stack
    setUndoStack(prev => [...prev, blocks]);
    setRedoStack([]);

    const newBlocks = [...blocks];
    [newBlocks[blockIndex], newBlocks[newIndex]] = [newBlocks[newIndex], newBlocks[blockIndex]];
    
    // Update positions
    newBlocks.forEach((block, index) => {
      block.position = index;
    });

    setBlocks(newBlocks);
  };

  const undo = () => {
    if (undoStack.length === 0) return;
    
    const previousState = undoStack[undoStack.length - 1];
    setRedoStack(prev => [blocks, ...prev]);
    setUndoStack(prev => prev.slice(0, -1));
    setBlocks(previousState);
  };

  const redo = () => {
    if (redoStack.length === 0) return;
    
    const nextState = redoStack[0];
    setUndoStack(prev => [...prev, blocks]);
    setRedoStack(prev => prev.slice(1));
    setBlocks(nextState);
  };

  const generateHtmlFromBlocks = (): string => {
    const blockHtml = blocks
      .sort((a, b) => a.position - b.position)
      .map(block => generateBlockHtml(block))
      .join('\n');

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${currentTemplate?.subject || 'Email Template'}</title>
    <style>
        body { 
            margin: 0; 
            padding: 0; 
            font-family: ${globalStyles.fontFamily}; 
            background-color: ${globalStyles.backgroundColor};
            color: ${globalStyles.textColor};
        }
        .email-container { 
            max-width: ${globalStyles.containerWidth}px; 
            margin: 0 auto; 
            background-color: #ffffff;
        }
        .block { margin: 0; }
        a { color: ${globalStyles.linkColor}; }
    </style>
</head>
<body>
    <div class="email-container">
        ${blockHtml}
    </div>
</body>
</html>`;
  };

  const generateBlockHtml = (block: EmailBlock): string => {
    const styles = block.styles;
    const styleString = Object.entries(styles)
      .map(([key, value]) => {
        if (key === 'padding' && typeof value === 'object') {
          return `padding: ${value.top}px ${value.right}px ${value.bottom}px ${value.left}px`;
        }
        if (key === 'margin' && typeof value === 'object') {
          return `margin: ${value.top}px ${value.right}px ${value.bottom}px ${value.left}px`;
        }
        if (key === 'textAlign') {
          return `text-align: ${value}`;
        }
        if (key === 'fontSize') {
          return `font-size: ${value}px`;
        }
        if (key === 'fontWeight') {
          return `font-weight: ${value}`;
        }
        if (key === 'backgroundColor') {
          return `background-color: ${value}`;
        }
        if (key === 'borderRadius') {
          return `border-radius: ${value}px`;
        }
        return `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`;
      })
      .join('; ');

    switch (block.type) {
      case 'text':
        const tag = block.content.tag || 'p';
        return `<${tag} class="block" style="${styleString}">${block.content.text}</${tag}>`;
      
      case 'image':
        return `<div class="block" style="${styleString}">
          <img src="${block.content.src}" alt="${block.content.alt}" 
               width="${block.content.width}" height="${block.content.height}" 
               style="max-width: 100%; height: auto;" />
        </div>`;
      
      case 'button':
        return `<div class="block" style="text-align: center; ${styleString}">
          <a href="${block.content.url}" target="${block.content.target}" 
             style="display: inline-block; ${styleString}; text-decoration: none;">
            ${block.content.text}
          </a>
        </div>`;
      
      case 'divider':
        return `<hr class="block" style="${styleString}" />`;
      
      case 'spacer':
        return `<div class="block" style="height: ${block.content.height}px; ${styleString}"></div>`;
      
      case 'footer':
        return `<div class="block" style="${styleString}; text-align: center; font-size: 12px; color: #666;">
          <p>${block.content.text}</p>
          <p>${block.content.companyAddress}</p>
          <p><a href="${block.content.unsubscribeLink}">Unsubscribe</a></p>
        </div>`;
      
      default:
        return `<div class="block" style="${styleString}"></div>`;
    }
  };

  const generateTextFromBlocks = (): string => {
    return blocks
      .sort((a, b) => a.position - b.position)
      .map(block => {
        switch (block.type) {
          case 'text':
            return block.content.text;
          case 'button':
            return `${block.content.text}: ${block.content.url}`;
          case 'footer':
            return `${block.content.text}\n${block.content.companyAddress}`;
          default:
            return '';
        }
      })
      .filter(text => text.trim())
      .join('\n\n');
  };

  const sendTestEmail = async () => {
    if (!currentTemplate || !testData.recipient) {
      alert('Please enter a recipient email address');
      return;
    }

    try {
      setLoading(true);
      // Mock API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Test email sent to ${testData.recipient}`);
    } catch (error) {
      console.error('Failed to send test email:', error);
      alert('Failed to send test email');
    } finally {
      setLoading(false);
    }
  };

  const getPreviewWidth = () => {
    switch (previewMode) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  if (!currentTemplate) {
    return (
      <div className="p-6">
        <div className="text-center py-5">
          <Mail className="mx-auto mb-3 text-muted" size={48} />
          <h3>No Template Selected</h3>
          <p className="text-muted">Select a template to start editing or create a new one.</p>
          <button className="btn btn-primary" onClick={createNewTemplate}>
            <Plus className="me-2" size={16} />
            Create New Template
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="email-editor h-100 d-flex flex-column">
      {/* Header */}
      <div className="border-bottom bg-white p-3">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <select 
              className="form-select" 
              style={{ width: '200px' }}
              value={currentTemplate.id}
              onChange={(e) => {
                const template = templates.find(t => t.id === e.target.value);
                if (template) {
                  setCurrentTemplate(template);
                  loadTemplateBlocks(template);
                }
              }}
            >
              {templates.map(template => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="form-control"
              style={{ width: '250px' }}
              value={currentTemplate.name}
              onChange={(e) => setCurrentTemplate(prev => prev ? { ...prev, name: e.target.value } : null)}
              placeholder="Template Name"
            />
          </div>
          
          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={undo}
              disabled={undoStack.length === 0}
              title="Undo"
            >
              <Undo size={14} />
            </button>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={redo}
              disabled={redoStack.length === 0}
              title="Redo"
            >
              <Redo size={14} />
            </button>
            
            <div className="btn-group" role="group">
              <button
                className={`btn btn-outline-secondary btn-sm ${previewMode === 'desktop' ? 'active' : ''}`}
                onClick={() => setPreviewMode('desktop')}
                title="Desktop Preview"
              >
                <Monitor size={14} />
              </button>
              <button
                className={`btn btn-outline-secondary btn-sm ${previewMode === 'tablet' ? 'active' : ''}`}
                onClick={() => setPreviewMode('tablet')}
                title="Tablet Preview"
              >
                <Tablet size={14} />
              </button>
              <button
                className={`btn btn-outline-secondary btn-sm ${previewMode === 'mobile' ? 'active' : ''}`}
                onClick={() => setPreviewMode('mobile')}
                title="Mobile Preview"
              >
                <Smartphone size={14} />
              </button>
            </div>

            <button
              className="btn btn-outline-info btn-sm"
              onClick={() => setShowCodeView(!showCodeView)}
            >
              <Code size={14} className="me-1" />
              {showCodeView ? 'Design' : 'Code'}
            </button>
            
            <button
              className="btn btn-outline-success btn-sm"
              onClick={() => setShowPreview(true)}
            >
              <Eye size={14} className="me-1" />
              Preview
            </button>
            
            <button
              className="btn btn-primary btn-sm"
              onClick={saveTemplate}
              disabled={loading}
            >
              {loading ? (
                <span className="spinner-border spinner-border-sm me-1" />
              ) : (
                <Save size={14} className="me-1" />
              )}
              Save
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex">
        {/* Sidebar */}
        <div className="bg-light border-end" style={{ width: '280px' }}>
          <ul className="nav nav-tabs nav-fill">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'blocks' ? 'active' : ''}`}
                onClick={() => setActiveTab('blocks')}
              >
                Blocks
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                Settings
              </button>
            </li>
          </ul>

          <div className="p-3" style={{ height: 'calc(100vh - 200px)', overflowY: 'auto' }}>
            {activeTab === 'blocks' && (
              <div>
                <h6 className="mb-3">Add Blocks</h6>
                <div className="d-grid gap-2">
                  <button
                    className="btn btn-outline-primary btn-sm text-start"
                    onClick={() => addBlock('text')}
                  >
                    <Type size={14} className="me-2" />
                    Text
                  </button>
                  <button
                    className="btn btn-outline-primary btn-sm text-start"
                    onClick={() => addBlock('image')}
                  >
                    <Image size={14} className="me-2" />
                    Image
                  </button>
                  <button
                    className="btn btn-outline-primary btn-sm text-start"
                    onClick={() => addBlock('button')}
                  >
                    <Link size={14} className="me-2" />
                    Button
                  </button>
                  <button
                    className="btn btn-outline-primary btn-sm text-start"
                    onClick={() => addBlock('divider')}
                  >
                    <Divide size={14} className="me-2" />
                    Divider
                  </button>
                  <button
                    className="btn btn-outline-primary btn-sm text-start"
                    onClick={() => addBlock('spacer')}
                  >
                    <Layout size={14} className="me-2" />
                    Spacer
                  </button>
                  <button
                    className="btn btn-outline-primary btn-sm text-start"
                    onClick={() => addBlock('footer')}
                  >
                    <Mail size={14} className="me-2" />
                    Footer
                  </button>
                </div>

                {selectedBlock && (
                  <div className="mt-4">
                    <h6>Block Properties</h6>
                    <BlockEditor 
                      block={blocks.find(b => b.id === selectedBlock)!}
                      onUpdate={(updates) => updateBlock(selectedBlock, updates)}
                    />
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h6 className="mb-3">Template Settings</h6>
                
                <div className="mb-3">
                  <label className="form-label">Subject Line</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={currentTemplate.subject}
                    onChange={(e) => setCurrentTemplate(prev => prev ? { ...prev, subject: e.target.value } : null)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Preview Text</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={currentTemplate.previewText}
                    onChange={(e) => setCurrentTemplate(prev => prev ? { ...prev, previewText: e.target.value } : null)}
                    placeholder="Text shown in email preview"
                  />
                </div>

                <h6 className="mb-3 mt-4">Global Styles</h6>
                
                <div className="mb-3">
                  <label className="form-label">Container Width</label>
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    value={globalStyles.containerWidth}
                    onChange={(e) => setGlobalStyles(prev => ({ ...prev, containerWidth: parseInt(e.target.value) || 600 }))}
                    min="300"
                    max="800"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Font Family</label>
                  <select
                    className="form-select form-select-sm"
                    value={globalStyles.fontFamily}
                    onChange={(e) => setGlobalStyles(prev => ({ ...prev, fontFamily: e.target.value }))}
                  >
                    <option value="Arial, sans-serif">Arial</option>
                    <option value="Georgia, serif">Georgia</option>
                    <option value="'Times New Roman', serif">Times New Roman</option>
                    <option value="Helvetica, sans-serif">Helvetica</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Primary Color</label>
                  <input
                    type="color"
                    className="form-control form-control-color form-control-sm"
                    value={globalStyles.primaryColor}
                    onChange={(e) => setGlobalStyles(prev => ({ ...prev, primaryColor: e.target.value }))}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Background Color</label>
                  <input
                    type="color"
                    className="form-control form-control-color form-control-sm"
                    value={globalStyles.backgroundColor}
                    onChange={(e) => setGlobalStyles(prev => ({ ...prev, backgroundColor: e.target.value }))}
                  />
                </div>

                <h6 className="mb-3 mt-4">Test Email</h6>
                
                <div className="mb-3">
                  <label className="form-label">Recipient Email</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    value={testData.recipient}
                    onChange={(e) => setTestData(prev => ({ ...prev, recipient: e.target.value }))}
                    placeholder="test@example.com"
                  />
                </div>

                <button
                  className="btn btn-outline-success btn-sm w-100"
                  onClick={sendTestEmail}
                  disabled={!testData.recipient || loading}
                >
                  <Send size={14} className="me-1" />
                  Send Test Email
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-grow-1 bg-white position-relative">
          <div className="h-100 p-3" style={{ overflowY: 'auto' }}>
            {showCodeView ? (
              <textarea
                className="form-control font-monospace h-100"
                value={generateHtmlFromBlocks()}
                onChange={(e) => {
                  // Handle HTML code changes
                  // This would require parsing HTML back to blocks
                }}
                style={{ resize: 'none', fontSize: '14px' }}
              />
            ) : (
              <div 
                className="email-preview mx-auto border"
                style={{ 
                  width: getPreviewWidth(),
                  maxWidth: `${globalStyles.containerWidth}px`,
                  backgroundColor: '#ffffff',
                  minHeight: '500px'
                }}
              >
                {blocks
                  .sort((a, b) => a.position - b.position)
                  .map(block => (
                    <BlockRenderer
                      key={block.id}
                      block={block}
                      isSelected={selectedBlock === block.id}
                      onSelect={() => setSelectedBlock(block.id)}
                      onDelete={() => deleteBlock(block.id)}
                      onMoveUp={() => moveBlock(block.id, 'up')}
                      onMoveDown={() => moveBlock(block.id, 'down')}
                    />
                  ))}
                
                {blocks.length === 0 && (
                  <div className="text-center py-5 text-muted">
                    <Mail size={48} className="mb-3" />
                    <p>Start building your email by adding blocks from the sidebar.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Block Editor Component
interface BlockEditorProps {
  block: EmailBlock;
  onUpdate: (updates: Partial<EmailBlock>) => void;
}

const BlockEditor: React.FC<BlockEditorProps> = ({ block, onUpdate }) => {
  const updateContent = (contentUpdates: any) => {
    onUpdate({ content: { ...block.content, ...contentUpdates } });
  };

  const updateStyles = (styleUpdates: any) => {
    onUpdate({ styles: { ...block.styles, ...styleUpdates } });
  };

  return (
    <div className="block-editor">
      {block.type === 'text' && (
        <div>
          <div className="mb-2">
            <label className="form-label small">Text</label>
            <textarea
              className="form-control form-control-sm"
              value={block.content.text}
              onChange={(e) => updateContent({ text: e.target.value })}
              rows={3}
            />
          </div>
          <div className="mb-2">
            <label className="form-label small">Tag</label>
            <select
              className="form-select form-select-sm"
              value={block.content.tag}
              onChange={(e) => updateContent({ tag: e.target.value })}
            >
              <option value="p">Paragraph</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
            </select>
          </div>
        </div>
      )}

      {block.type === 'button' && (
        <div>
          <div className="mb-2">
            <label className="form-label small">Button Text</label>
            <input
              type="text"
              className="form-control form-control-sm"
              value={block.content.text}
              onChange={(e) => updateContent({ text: e.target.value })}
            />
          </div>
          <div className="mb-2">
            <label className="form-label small">URL</label>
            <input
              type="url"
              className="form-control form-control-sm"
              value={block.content.url}
              onChange={(e) => updateContent({ url: e.target.value })}
            />
          </div>
        </div>
      )}

      <div className="border-top pt-2 mt-2">
        <h6 className="small">Styling</h6>
        
        <div className="mb-2">
          <label className="form-label small">Font Size</label>
          <input
            type="number"
            className="form-control form-control-sm"
            value={block.styles.fontSize || 16}
            onChange={(e) => updateStyles({ fontSize: parseInt(e.target.value) || 16 })}
            min="8"
            max="48"
          />
        </div>

        <div className="mb-2">
          <label className="form-label small">Text Color</label>
          <input
            type="color"
            className="form-control form-control-color form-control-sm"
            value={block.styles.color || '#333333'}
            onChange={(e) => updateStyles({ color: e.target.value })}
          />
        </div>

        {block.type === 'button' && (
          <div className="mb-2">
            <label className="form-label small">Background Color</label>
            <input
              type="color"
              className="form-control form-control-color form-control-sm"
              value={block.styles.backgroundColor || '#007bff'}
              onChange={(e) => updateStyles({ backgroundColor: e.target.value })}
            />
          </div>
        )}

        <div className="mb-2">
          <label className="form-label small">Text Align</label>
          <select
            className="form-select form-select-sm"
            value={block.styles.textAlign || 'left'}
            onChange={(e) => updateStyles({ textAlign: e.target.value })}
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
      </div>
    </div>
  );
};

// Block Renderer Component
interface BlockRendererProps {
  block: EmailBlock;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

const BlockRenderer: React.FC<BlockRendererProps> = ({ 
  block, 
  isSelected, 
  onSelect, 
  onDelete, 
  onMoveUp, 
  onMoveDown 
}) => {
  const renderContent = () => {
    const styles = {
      ...block.styles,
      padding: block.styles.padding 
        ? `${block.styles.padding.top}px ${block.styles.padding.right}px ${block.styles.padding.bottom}px ${block.styles.padding.left}px`
        : '10px 20px',
      margin: block.styles.margin 
        ? `${block.styles.margin.top}px ${block.styles.margin.right}px ${block.styles.margin.bottom}px ${block.styles.margin.left}px`
        : '0',
      fontSize: block.styles.fontSize ? `${block.styles.fontSize}px` : '16px',
      color: block.styles.color || '#333333',
      textAlign: block.styles.textAlign || 'left',
      backgroundColor: block.styles.backgroundColor,
      borderRadius: block.styles.borderRadius ? `${block.styles.borderRadius}px` : undefined
    };

    switch (block.type) {
      case 'text':
        const Tag = block.content.tag || 'p';
        return React.createElement(Tag, { style: styles }, block.content.text);
      
      case 'button':
        return (
          <div style={{ textAlign: 'center', ...styles }}>
            <a 
              href={block.content.url}
              style={{
                display: 'inline-block',
                backgroundColor: block.styles.backgroundColor || '#007bff',
                color: block.styles.color || '#ffffff',
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: `${block.styles.borderRadius || 6}px`,
                fontSize: `${block.styles.fontSize || 16}px`,
                fontWeight: block.styles.fontWeight || 'bold'
              }}
            >
              {block.content.text}
            </a>
          </div>
        );
      
      case 'divider':
        return <hr style={{ ...styles, border: `${block.styles.borderWidth || 1}px solid ${block.styles.borderColor || '#e0e0e0'}` }} />;
      
      case 'spacer':
        return <div style={{ height: `${block.content.height}px`, ...styles }}></div>;
      
      case 'image':
        return (
          <div style={styles}>
            <img 
              src={block.content.src || 'https://via.placeholder.com/300x200'} 
              alt={block.content.alt} 
              style={{ maxWidth: '100%', height: 'auto' }}
              width={block.content.width}
              height={block.content.height}
            />
          </div>
        );
      
      case 'footer':
        return (
          <div style={{ ...styles, textAlign: 'center', fontSize: '12px', color: '#666666' }}>
            <p>{block.content.text}</p>
            <p>{block.content.companyAddress}</p>
            <p><a href={block.content.unsubscribeLink}>Unsubscribe</a></p>
          </div>
        );
      
      default:
        return <div style={styles}>Unknown block type</div>;
    }
  };

  return (
    <div 
      className={`block-wrapper position-relative ${isSelected ? 'border border-primary' : ''}`}
      onClick={onSelect}
      style={{ cursor: 'pointer' }}
    >
      {isSelected && (
        <div className="position-absolute top-0 end-0 p-1 bg-primary text-white small">
          <button className="btn btn-sm btn-link text-white p-0 me-1" onClick={onMoveUp} title="Move Up">
            ↑
          </button>
          <button className="btn btn-sm btn-link text-white p-0 me-1" onClick={onMoveDown} title="Move Down">
            ↓
          </button>
          <button className="btn btn-sm btn-link text-white p-0" onClick={onDelete} title="Delete">
            <Trash2 size={12} />
          </button>
        </div>
      )}
      {renderContent()}
    </div>
  );
};

export default EmailTemplateEditor;