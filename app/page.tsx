'use client';

import React, { useState } from 'react';
import { Quotation, Client, TimelineEvent, TemplateSettings, SystemSettings } from './types';
import Login from './components/login';
import Sidebar, { PageName } from './components/sidebar';
import Dashboard from './components/dashboard';
import CreateQuotation from './components/create-quotation';
import TemplateEditor from './components/template-editor';
import PDFPreview from './components/pdf-preview';
import ClientManagement from './components/client-management';
import Settings from './components/settings';
import QuotationList from './components/quotation-list';
import SendQuotation from './components/send-quotation';

// ==========================================
// PRE-POPULATED HIGH-FIDELITY MOCK DATA WITH DYNAMIC STYLING OVERRIDES
// ==========================================

const INITIAL_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@example.com',
    phone: '+1 (555) 349-2049',
    company: 'Chevron Corp',
    address: '425 Market St, San Francisco, CA',
    createdAt: '2026-02-10T10:00:00Z',
    quotationsCount: 2,
    totalValue: 2450
  },
  {
    id: 'c2',
    name: 'David Miller',
    email: 'd.miller@gmail.com',
    phone: '+1 (555) 890-4105',
    company: '',
    address: '109 Pine St, Boston, MA',
    createdAt: '2026-03-15T14:30:00Z',
    quotationsCount: 1,
    totalValue: 890
  },
  {
    id: 'c3',
    name: 'Emily Thompson',
    email: 'emily.t@redwood-tech.io',
    phone: '+1 (555) 233-9041',
    company: 'Redwood Tech',
    address: '900 Broadway, New York, NY',
    createdAt: '2026-04-01T09:15:00Z',
    quotationsCount: 1,
    totalValue: 1200
  },
  {
    id: 'c4',
    name: 'Marcus Brody',
    email: 'marcus@brody-law.com',
    phone: '+1 (555) 789-0123',
    company: 'Brody & Associates',
    address: '711 Louisiana St, Houston, TX',
    createdAt: '2026-04-20T11:00:00Z',
    quotationsCount: 0,
    totalValue: 0
  }
];

const INITIAL_QUOTATIONS: Quotation[] = [
  {
    id: 'q1',
    quotationNumber: '394029',
    customerName: 'Sarah Jenkins',
    customerPhone: '+1 (555) 349-2049',
    customerEmail: 'sarah.jenkins@example.com',
    fromCity: 'San Francisco, CA',
    toCity: 'Seattle, WA',
    moveDate: '2026-06-14',
    items: [
      { id: 'i1', name: 'Sofa (3-Seater)', qty: 1, price: 120 },
      { id: 'i2', name: 'Double Bed & Mattress', qty: 1, price: 150 },
      { id: 'i3', name: 'Dining Table & 4 Chairs', qty: 1, price: 140 },
      { id: 'i4', name: 'Large Cardboard Box', qty: 15, price: 12 },
      { id: 'i5', name: 'Refrigerator / Fridge', qty: 1, price: 110 }
    ],
    totalAmount: 700,
    status: 'Accepted',
    createdAt: '2026-05-10T12:00:00Z',
    notes: 'Fragile glassware in boxes. Narrow stairwell at origin, elevator at destination.',
    
    // Custom style override for Quote 1 (Default brand styles)
    fontFamily: 'Inter',
    fontSizeHeader: 24,
    fontSizeBody: 10,
    primaryColor: '#4f46e5',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    alignment: 'left'
  },
  {
    id: 'q2',
    quotationNumber: '839201',
    customerName: 'Sarah Jenkins',
    customerPhone: '+1 (555) 349-2049',
    customerEmail: 'sarah.jenkins@example.com',
    fromCity: 'San Francisco, CA',
    toCity: 'Portland, OR',
    moveDate: '2026-07-22',
    items: [
      { id: 'i6', name: 'Sofa (2-Seater)', qty: 1, price: 80 },
      { id: 'i7', name: 'Wardrobe (Large)', qty: 1, price: 160 },
      { id: 'i8', name: 'TV & Sound System', qty: 1, price: 75 },
      { id: 'i9', name: 'Medium Cardboard Box', qty: 20, price: 8 }
    ],
    totalAmount: 1750,
    status: 'Sent',
    createdAt: '2026-05-15T09:30:00Z',
    notes: 'Requires bubble wrapping for TV, high-value art handling requested.',
    
    // Custom style override for Quote 2 (Montserrat, warm amber themed, center-aligned)
    fontFamily: 'Montserrat',
    fontSizeHeader: 26,
    fontSizeBody: 11,
    primaryColor: '#d97706',
    backgroundColor: '#fffbeb',
    textColor: '#292524',
    alignment: 'center'
  },
  {
    id: 'q3',
    quotationNumber: '109204',
    customerName: 'David Miller',
    customerPhone: '+1 (555) 890-4105',
    customerEmail: 'd.miller@gmail.com',
    fromCity: 'Boston, MA',
    toCity: 'New York, NY',
    moveDate: '2026-06-05',
    items: [
      { id: 'i10', name: 'Single Bed & Mattress', qty: 1, price: 90 },
      { id: 'i11', name: 'Washing Machine', qty: 1, price: 95 },
      { id: 'i12', name: 'Medium Cardboard Box', qty: 8, price: 8 }
    ],
    totalAmount: 890,
    status: 'Draft',
    createdAt: '2026-05-20T16:00:00Z',
    notes: 'Ground floor to 3rd floor move. Parking permit required in Boston.',

    // Custom style override for Quote 3 (Outfit, deep ocean teal themed, right-aligned)
    fontFamily: 'Outfit',
    fontSizeHeader: 22,
    fontSizeBody: 10,
    primaryColor: '#0284c7',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    alignment: 'right'
  },
  {
    id: 'q4',
    quotationNumber: '748291',
    customerName: 'Emily Thompson',
    customerPhone: '+1 (555) 233-9041',
    customerEmail: 'emily.t@redwood-tech.io',
    fromCity: 'New York, NY',
    toCity: 'Austin, TX',
    moveDate: '2026-06-30',
    items: [
      { id: 'i13', name: 'Double Bed & Mattress', qty: 1, price: 150 },
      { id: 'i14', name: 'Dining Table & 4 Chairs', qty: 1, price: 140 },
      { id: 'i15', name: 'Refrigerator / Fridge', qty: 1, price: 110 },
      { id: 'i16', name: 'Large Cardboard Box', qty: 30, price: 12 },
      { id: 'i17', name: 'Washing Machine', qty: 1, price: 95 }
    ],
    totalAmount: 1200,
    status: 'Sent',
    createdAt: '2026-05-24T11:45:00Z',
    notes: 'Corporate relocation. Packing service requested for all items.',

    // Custom style override for Quote 4 (Playfair Display elegant style)
    fontFamily: 'Playfair Display',
    fontSizeHeader: 28,
    fontSizeBody: 12,
    primaryColor: '#27272a',
    backgroundColor: '#ffffff',
    textColor: '#18181b',
    alignment: 'left'
  }
];

const INITIAL_TIMELINE: TimelineEvent[] = [
  {
    id: 't1',
    clientId: 'c1',
    type: 'created',
    title: 'Sarah Jenkins Created',
    description: 'Sarah Jenkins registered in CRM database.',
    date: '2026-02-10T10:00:00Z'
  },
  {
    id: 't2',
    clientId: 'c1',
    type: 'sent',
    title: 'Quotation RQ-394029 Emailed',
    description: 'Email sent containing relocation details SF to Seattle.',
    date: '2026-05-10T12:15:00Z'
  },
  {
    id: 't3',
    clientId: 'c1',
    type: 'status_change',
    title: 'Quotation RQ-394029 Accepted',
    description: 'Sarah clicked acceptance link. Scheduled relocation confirmed.',
    date: '2026-05-12T15:20:00Z'
  },
  {
    id: 't4',
    clientId: 'c2',
    type: 'created',
    title: 'David Miller Created',
    description: 'David Miller registered in CRM database.',
    date: '2026-03-15T14:30:00Z'
  },
  {
    id: 't5',
    clientId: 'c3',
    type: 'created',
    title: 'Emily Thompson Created',
    description: 'Emily Thompson registered in CRM database.',
    date: '2026-04-01T09:15:00Z'
  },
  {
    id: 't6',
    clientId: 'c3',
    type: 'sent',
    title: 'Quotation RQ-748291 Emailed',
    description: 'Email sent containing relocation details NY to Austin.',
    date: '2026-05-24T12:00:00Z'
  }
];

const DEFAULT_TEMPLATE_SETTINGS: TemplateSettings = {
  fontFamily: 'Inter',
  fontSizeHeader: 24,
  fontSizeBody: 10,
  primaryColor: '#4f46e5',
  backgroundColor: '#ffffff',
  textColor: '#0f172a',
  alignment: 'left',
  companyName: 'QuickMove Logistics',
  companyPhone: '+1 (555) 880-9201',
  companyEmail: 'quotes@quickmove.com',
  companyAddress: '100 Industrial Parkway, Suite A, SF, CA',
  termsAndConditions: 'TERMS & CONDITIONS: This quotation is an estimate only and is subject to change based on actual weight, packing requirements, or route adjustments. Items not listed in this inventory checklist are subject to additional transport fees.',
  sectionOrder: ['header', 'details', 'items', 'totals', 'terms']
};

const DEFAULT_SYSTEM_SETTINGS: SystemSettings = {
  defaultFontFamily: 'Inter',
  defaultFontSize: 12,
  themeColor: '#4f46e5',
  logoUrl: '',
  footerText: '© 2026 ReloQuo Movers SaaS. All rights reserved.',
  backgroundStyle: 'gradient'
};

export default function App() {
  // Global states
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [activePage, setActivePage] = useState<PageName>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  
  // Dynamic Data Lists
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [quotations, setQuotations] = useState<Quotation[]>(INITIAL_QUOTATIONS);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(INITIAL_TIMELINE);
  
  // Custom Settings States
  const [templateSettings, setTemplateSettings] = useState<TemplateSettings>(DEFAULT_TEMPLATE_SETTINGS);
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(DEFAULT_SYSTEM_SETTINGS);

  // Sub-navigation view flows (for PDF Previews and Send Composer states)
  const [selectedQuotationForPreview, setSelectedQuotationForPreview] = useState<Quotation | null>(null);
  const [selectedQuotationForSend, setSelectedQuotationForSend] = useState<Quotation | null>(null);
  const [editQuotationData, setEditQuotationData] = useState<Quotation | null>(null);

  // ==========================================
  // STATE MANAGEMENT REDUCERS / HANDLERS
  // ==========================================

  const handleLogin = (userInfo: { email: string; name: string }) => {
    setUser(userInfo);
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage('dashboard');
  };

  const handleAddClient = (newClientData: Omit<Client, 'id' | 'createdAt' | 'quotationsCount' | 'totalValue'>) => {
    const newId = `c${clients.length + 1}`;
    const newClient: Client = {
      ...newClientData,
      id: newId,
      createdAt: new Date().toISOString(),
      quotationsCount: 0,
      totalValue: 0
    };

    setClients([newClient, ...clients]);

    // Append CRM timeline log
    const timelineId = `t${timelineEvents.length + 1}`;
    const newTimelineEvent: TimelineEvent = {
      id: timelineId,
      clientId: newId,
      type: 'created',
      title: `${newClient.name} Registered`,
      description: `Client profile created via CRM interface.`,
      date: new Date().toISOString()
    };
    setTimelineEvents([newTimelineEvent, ...timelineEvents]);
  };

  const handleSaveQuotation = (quotationForm: Omit<Quotation, 'id' | 'quotationNumber' | 'createdAt'> & { id?: string }) => {
    if (quotationForm.id) {
      // EDIT FLOW
      setQuotations(quotations.map(q => {
        if (q.id === quotationForm.id) {
          return {
            ...q,
            ...quotationForm,
            totalAmount: quotationForm.totalAmount
          } as Quotation;
        }
        return q;
      }));

      // Update active client volume metric
      updateClientMetrics(quotationForm.customerEmail);

      alert('Quotation updated successfully!');
    } else {
      // CREATE FLOW
      const newId = `q${quotations.length + 1}`;
      const quoteRefNumber = Math.floor(100000 + Math.random() * 900000).toString();
      const newQuotation: Quotation = {
        ...quotationForm,
        id: newId,
        quotationNumber: quoteRefNumber,
        createdAt: new Date().toISOString(),
      } as Quotation;

      setQuotations([newQuotation, ...quotations]);

      // Find client profile if exists to create timeline log
      const client = clients.find(c => c.email.toLowerCase() === quotationForm.customerEmail.toLowerCase());
      if (client) {
        const timelineId = `t${timelineEvents.length + 1}`;
        const newTimelineEvent: TimelineEvent = {
          id: timelineId,
          clientId: client.id,
          type: 'created',
          title: `Quotation RQ-${quoteRefNumber} Created`,
          description: `Relocation quote generated for ${newQuotation.fromCity} to ${newQuotation.toCity}. Subtotal: $${newQuotation.totalAmount.toLocaleString()}`,
          date: new Date().toISOString()
        };
        setTimelineEvents([newTimelineEvent, ...timelineEvents]);
      }

      // Update client stats
      updateClientMetrics(quotationForm.customerEmail);
      alert('New quotation generated successfully!');
    }

    setEditQuotationData(null);
    setActivePage('quotation-list');
  };

  const updateClientMetrics = (email: string) => {
    setClients(prevClients => 
      prevClients.map(c => {
        if (c.email.toLowerCase() === email.toLowerCase()) {
          const clientQuotes = quotations.filter(q => q.customerEmail.toLowerCase() === email.toLowerCase());
          const count = clientQuotes.length + 1; // including new
          const totalVal = clientQuotes.reduce((sum, q) => sum + q.totalAmount, 0);
          return {
            ...c,
            quotationsCount: count,
            totalValue: totalVal
          };
        }
        return c;
      })
    );
  };

  const handleDuplicateQuotation = (quotation: Quotation) => {
    const newId = `q${quotations.length + 1}`;
    const quoteRefNumber = Math.floor(100000 + Math.random() * 900000).toString();
    const duplicated: Quotation = {
      ...quotation,
      id: newId,
      quotationNumber: quoteRefNumber,
      status: 'Draft',
      createdAt: new Date().toISOString()
    };

    setQuotations([duplicated, ...quotations]);
    alert(`Quotation RQ-${quotation.quotationNumber} duplicated successfully as Draft RQ-${quoteRefNumber}!`);
  };

  const handleDeleteQuotation = (id: string) => {
    setQuotations(quotations.filter(q => q.id !== id));
  };

  const handleSendComplete = (quotationId: string, subject: string, message: string) => {
    // Update quotation status in list to "Sent"
    let targetQuote: Quotation | null = null;
    setQuotations(quotations.map(q => {
      if (q.id === quotationId) {
        targetQuote = q;
        return {
          ...q,
          status: 'Sent'
        };
      }
      return q;
    }));

    if (targetQuote) {
      // Find client profile to record timeline
      const client = clients.find(c => c.email.toLowerCase() === (targetQuote as Quotation).customerEmail.toLowerCase());
      if (client) {
        const timelineId = `t${timelineEvents.length + 1}`;
        const newTimelineEvent: TimelineEvent = {
          id: timelineId,
          clientId: client.id,
          type: 'sent',
          title: `Quotation Emailed to Client`,
          description: `Subject: "${subject}" • Relocation package successfully transmitted.`,
          date: new Date().toISOString()
        };
        setTimelineEvents([newTimelineEvent, ...timelineEvents]);
      }
    }

    // Go back to list
    setSelectedQuotationForSend(null);
    setSelectedQuotationForPreview(null);
    setActivePage('quotation-list');
  };

  const handleSaveTemplate = (settings: TemplateSettings) => {
    setTemplateSettings(settings);
  };

  const handleSaveSettings = (settings: SystemSettings) => {
    setSystemSettings(settings);
    // Apply default font globally if customized
    setTemplateSettings(prev => ({
      ...prev,
      fontFamily: settings.defaultFontFamily
    }));
  };

  // Navigational wrappers to handle sub-flows
  const handleViewQuotation = (quote: Quotation) => {
    setSelectedQuotationForPreview(quote);
    setSelectedQuotationForSend(null);
    setEditQuotationData(null);
    setActivePage('quotation-list'); // layout view wrapper maintains selection overrides
  };

  const handleEditQuotationRedirect = (quote: Quotation) => {
    setEditQuotationData(quote);
    setSelectedQuotationForPreview(null);
    setSelectedQuotationForSend(null);
    setActivePage('create-quotation');
  };

  const handleSendQuotationRedirect = (quote: Quotation) => {
    setSelectedQuotationForSend(quote);
    setSelectedQuotationForPreview(null);
    setEditQuotationData(null);
    setActivePage('quotation-list');
  };

  // ==========================================
  // VIEW ROUTER RENDERER
  // ==========================================

  const renderActiveScreen = () => {
    // Override page rendering if active sub-flows are active
    if (selectedQuotationForSend) {
      return (
        <SendQuotation
          quotation={selectedQuotationForSend}
          onNavigate={(page) => {
            setSelectedQuotationForSend(null);
            setActivePage(page);
          }}
          onSendComplete={handleSendComplete}
        />
      );
    }

    if (selectedQuotationForPreview) {
      return (
        <PDFPreview
          quotation={selectedQuotationForPreview}
          templateSettings={templateSettings}
          defaultLogoUrl={systemSettings.logoUrl}
          onNavigate={(page) => {
            setSelectedQuotationForPreview(null);
            setActivePage(page);
          }}
          onEdit={handleEditQuotationRedirect}
          onSendEmail={handleSendQuotationRedirect}
        />
      );
    }

    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard 
            quotations={quotations}
            onNavigate={setActivePage}
            onViewQuotation={handleViewQuotation}
          />
        );
      case 'create-quotation':
        return (
          <CreateQuotation
            clients={clients}
            templateSettings={templateSettings}
            defaultLogoUrl={systemSettings.logoUrl}
            onSaveQuotation={handleSaveQuotation}
            editQuotation={editQuotationData}
            onNavigate={(page) => {
              setEditQuotationData(null);
              setActivePage(page);
            }}
            onUpdateTemplateSettings={(settings) => setTemplateSettings(prev => ({ ...prev, ...settings }))}
          />
        );
      case 'quotation-list':
        return (
          <QuotationList
            quotations={quotations}
            onNavigate={setActivePage}
            onViewQuotation={handleViewQuotation}
            onEditQuotation={handleEditQuotationRedirect}
            onDuplicateQuotation={handleDuplicateQuotation}
            onDeleteQuotation={handleDeleteQuotation}
            onSendQuotation={handleSendQuotationRedirect}
          />
        );
      case 'template-editor':
        return (
          <TemplateEditor
            templateSettings={templateSettings}
            onSaveTemplate={handleSaveTemplate}
          />
        );
      case 'clients':
        return (
          <ClientManagement
            clients={clients}
            quotations={quotations}
            timelineEvents={timelineEvents}
            onAddClient={handleAddClient}
            onViewQuotation={handleViewQuotation}
          />
        );
      case 'settings':
        return (
          <Settings
            settings={systemSettings}
            onSaveSettings={handleSaveSettings}
          />
        );
      default:
        return (
          <div className="text-center py-20">
            <p className="text-slate-500">View page component not found.</p>
          </div>
        );
    }
  };

  // If user is not logged in, force Login screen
  if (!user) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  // Application backdrops based on Settings configuration
  const getAppBgStyle = () => {
    switch (systemSettings.backgroundStyle) {
      case 'gradient':
        return 'bg-gradient-to-br from-slate-50 via-zinc-100 to-indigo-50/30 dark:from-zinc-950 dark:via-zinc-900 dark:to-slate-950';
      case 'minimal':
        return 'bg-slate-50 dark:bg-black';
      case 'solid':
      default:
        return 'bg-white dark:bg-zinc-900';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row ${getAppBgStyle()} transition-colors duration-300 font-sans`}>
      {/* Sidebar navigation */}
      <Sidebar 
        activePage={activePage}
        setActivePage={(page) => {
          // Clear sub-flow overlays on page transitions
          setSelectedQuotationForPreview(null);
          setSelectedQuotationForSend(null);
          setEditQuotationData(null);
          setActivePage(page);
        }}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      {/* Main content body container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 lg:px-8 overflow-x-hidden min-h-[calc(100vh-64px)] lg:min-h-screen">
        {renderActiveScreen()}

        {/* Global Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-200/60 dark:border-zinc-800/80 text-center text-3xs text-slate-400 dark:text-zinc-500 font-medium no-print">
          {systemSettings.footerText}
        </footer>
      </main>
    </div>
  );
}
