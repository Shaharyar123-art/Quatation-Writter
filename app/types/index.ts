export interface Item {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export type QuotationStatus = 'Draft' | 'Sent' | 'Accepted' | 'Rejected';

export interface Quotation {
  id: string;
  quotationNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  fromCity: string;
  toCity: string;
  moveDate: string;
  items: Item[];
  totalAmount: number;
  status: QuotationStatus;
  createdAt: string;
  notes?: string;
  terms?: string;
  
  // Quotation-specific optional styling overrides
  logoUrl?: string;
  fontFamily?: string;
  fontSizeHeader?: number;
  fontSizeBody?: number;
  primaryColor?: string;
  backgroundColor?: string;
  textColor?: string;
  alignment?: 'left' | 'center' | 'right';
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  createdAt: string;
  quotationsCount: number;
  totalValue: number;
}

export interface TimelineEvent {
  id: string;
  clientId: string;
  type: 'created' | 'sent' | 'status_change' | 'note';
  title: string;
  description: string;
  date: string;
}

export interface TemplateSettings {
  fontFamily: string;
  fontSizeHeader: number; // in pixels
  fontSizeBody: number; // in pixels
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  alignment: 'left' | 'center' | 'right';
  companyName: string;
  companyPhone: string;
  companyEmail: string;
  companyAddress: string;
  termsAndConditions: string;
  sectionOrder: string[]; // e.g. ['header', 'details', 'items', 'totals', 'terms']
}

export interface SystemSettings {
  defaultFontFamily: string;
  defaultFontSize: number;
  themeColor: string;
  logoUrl: string;
  footerText: string;
  backgroundStyle: 'solid' | 'gradient' | 'minimal';
}
