'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  Save,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Sparkles,
  Search,
  Upload,
  X,
  Palette,
  ChevronDown,
  ChevronUp,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Monitor,
  Smartphone,
  Pencil,
} from 'lucide-react';
import { Quotation, Item, Client, TemplateSettings } from '../types';

interface CreateQuotationProps {
  clients: Client[];
  templateSettings: TemplateSettings;
  defaultLogoUrl?: string;
  onSaveQuotation: (
    quotation: Omit<Quotation, 'id' | 'quotationNumber' | 'createdAt'> & { id?: string }
  ) => void;
  editQuotation?: Quotation | null;
  onNavigate: (
    page:
      | 'dashboard'
      | 'create-quotation'
      | 'quotation-list'
      | 'template-editor'
      | 'clients'
      | 'settings'
  ) => void;
  onUpdateTemplateSettings?: (settings: Partial<TemplateSettings>) => void;
}

const PRESET_ITEMS = [
  { name: 'Sofa (3-Seater)', price: 120 },
  { name: 'Sofa (2-Seater)', price: 80 },
  { name: 'Double Bed & Mattress', price: 150 },
  { name: 'Single Bed & Mattress', price: 90 },
  { name: 'Dining Table & 4 Chairs', price: 140 },
  { name: 'Refrigerator / Fridge', price: 110 },
  { name: 'Washing Machine', price: 95 },
  { name: 'Wardrobe (Large)', price: 160 },
  { name: 'Large Cardboard Box', price: 12 },
  { name: 'Medium Cardboard Box', price: 8 },
  { name: 'TV & Sound System', price: 75 },
  { name: 'Microwave / Kitchenware Box', price: 15 },
];

const GOOGLE_FONTS = ['Inter', 'Outfit', 'Playfair Display', 'Montserrat', 'Roboto'];

/* ─── tiny inline-editable span ─────────────────────────── */
function EditableField({
  value,
  onChange,
  placeholder,
  className = '',
  multiline = false,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  className?: string;
  multiline?: boolean;
}) {
  const base =
    'outline-none border-b border-dashed border-transparent hover:border-indigo-300 focus:border-indigo-500 transition-colors bg-transparent w-full';
  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={2}
        className={`${base} resize-none ${className}`}
      />
    );
  }
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`${base} ${className}`}
    />
  );
}

interface DocumentBodyProps {
  compact?: boolean;
  fontFamily: string;
  backgroundColor: string;
  textColor: string;
  primaryColor: string;
  fontSizeHeader: number;
  fontSizeBody: number;
  alignment: 'left' | 'center' | 'right';
  previewLogo: string;
  templateSettings: TemplateSettings;
  customerName: string;
  setCustomerName: (val: string) => void;
  customerPhone: string;
  setCustomerPhone: (val: string) => void;
  customerEmail: string;
  setCustomerEmail: (val: string) => void;
  fromCity: string;
  setFromCity: (val: string) => void;
  toCity: string;
  setToCity: (val: string) => void;
  moveDate: string;
  items: Item[];
  handleUpdateItem: (id: string, field: keyof Item, value: any) => void;
  notes: string;
  setNotes: (val: string) => void;
  totalAmount: number;
  companyName: string;
  setCompanyName: (val: string) => void;
  companyAddress: string;
  setCompanyAddress: (val: string) => void;
  companyPhone: string;
  setCompanyPhone: (val: string) => void;
  companyEmail: string;
  setCompanyEmail: (val: string) => void;
}

const DocumentBody = ({
  compact = false,
  fontFamily,
  backgroundColor,
  textColor,
  primaryColor,
  fontSizeHeader,
  fontSizeBody,
  alignment,
  previewLogo,
  templateSettings,
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  customerEmail,
  setCustomerEmail,
  fromCity,
  setFromCity,
  toCity,
  setToCity,
  moveDate,
  items,
  handleUpdateItem,
  notes,
  setNotes,
  totalAmount,
  companyName,
  setCompanyName,
  companyAddress,
  setCompanyAddress,
  companyPhone,
  setCompanyPhone,
  companyEmail,
  setCompanyEmail,
}: DocumentBodyProps) => {
  const p = compact ? 'p-4' : 'p-8';
  const headerSize = compact ? Math.max(14, fontSizeHeader - 6) : fontSizeHeader;
  const bodySize = compact ? Math.max(8, fontSizeBody - 1) : fontSizeBody;
  const tinyText = compact ? 'text-[8px]' : 'text-[10px]';
  const smallText = compact ? 'text-[9px]' : 'text-[11px]';
  const editHint = 'group relative';
  const pencilIcon =
    'absolute -right-4 top-0 opacity-0 group-hover:opacity-60 transition-opacity pointer-events-none';

  return (
    <div
      style={{ fontFamily, backgroundColor, color: textColor }}
      className={`w-full ${p} flex flex-col gap-4 transition-all duration-300`}
    >
      {/* ── Header ── */}
      <div className={`flex ${alignment === 'center' ? 'flex-col items-center text-center gap-2' : alignment === 'right' ? 'flex-row-reverse justify-between items-start gap-3 text-right' : 'flex-row justify-between items-start gap-3 text-left'}`}>
        <div className={`flex flex-col min-w-0 ${alignment === 'center' ? 'items-center text-center w-full' : alignment === 'right' ? 'items-end text-right flex-1' : 'items-start text-left flex-1'}`}>
          {previewLogo && (
            <img
              src={previewLogo}
              alt="Logo"
              className={`${compact ? 'h-7' : 'h-10'} object-contain max-w-[130px] mb-2 ${alignment === 'center' ? 'self-center' : alignment === 'right' ? 'self-end' : 'self-start'}`}
            />
          )}
          <div className={editHint} style={{ fontSize: `${headerSize}px` }}>
            <EditableField
              value={companyName || 'Your Company'}
              onChange={setCompanyName}
              placeholder="Company Name"
              className={`font-extrabold tracking-tight leading-none`}
            />
            <Pencil className={`h-2.5 w-2.5 ${pencilIcon}`} />
          </div>
          <p className={`${tinyText} text-slate-400 uppercase tracking-widest font-bold mt-0.5`}>
            Relocation Quotation
          </p>
        </div>
        <div className={`${alignment === 'center' ? 'text-center w-full mt-1' : 'space-y-1.5 shrink-0 w-48'} ${tinyText} text-slate-400`}>
          {alignment === 'center' ? (
            <div className="flex flex-wrap justify-center items-center gap-x-2.5 gap-y-0.5">
              <div className={editHint}>
                <EditableField
                  value={companyAddress}
                  onChange={setCompanyAddress}
                  placeholder="Address"
                  className="text-center"
                />
              </div>
              <span className="opacity-40">&bull;</span>
              <div className={editHint}>
                <EditableField
                  value={companyPhone}
                  onChange={setCompanyPhone}
                  placeholder="Phone"
                  className="text-center"
                />
              </div>
              <span className="opacity-40">&bull;</span>
              <div className={editHint}>
                <EditableField
                  value={companyEmail}
                  onChange={setCompanyEmail}
                  placeholder="Email"
                  className="text-center"
                />
              </div>
            </div>
          ) : (
            <div className={`flex flex-col gap-1 ${alignment === 'right' ? 'items-start text-left' : 'items-end text-right'}`}>
              <div className={editHint}>
                <EditableField
                  value={companyAddress}
                  onChange={setCompanyAddress}
                  placeholder="Address"
                  className={alignment === 'right' ? 'text-left font-semibold' : 'text-right font-semibold'}
                />
              </div>
              <div className={editHint}>
                <EditableField
                  value={companyPhone}
                  onChange={setCompanyPhone}
                  placeholder="Phone"
                  className={alignment === 'right' ? 'text-left' : 'text-right'}
                />
              </div>
              <div className={editHint}>
                <EditableField
                  value={companyEmail}
                  onChange={setCompanyEmail}
                  placeholder="Email"
                  className={alignment === 'right' ? 'text-left' : 'text-right'}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Client + Move Info (INLINE EDITABLE) ── */}
      <div
        className="grid grid-cols-2 gap-3 border-y py-3"
        style={{ borderColor: `${primaryColor}22` }}
      >
        <div className="space-y-0.5">
          <p className={`${tinyText} text-slate-400 uppercase tracking-widest font-bold mb-1`}>
            Quoted For
          </p>
          <div className={`${editHint} font-bold`} style={{ fontSize: `${bodySize + 1}px` }}>
            <EditableField
              value={customerName}
              onChange={setCustomerName}
              placeholder="Customer Name"
              className="font-bold"
            />
            <Pencil className={`h-2.5 w-2.5 ${pencilIcon}`} />
          </div>
          <div className={`${editHint} ${smallText} text-slate-500`}>
            <EditableField
              value={customerPhone}
              onChange={setCustomerPhone}
              placeholder="Phone"
              className={`${smallText} text-slate-500`}
            />
          </div>
          <div className={`${editHint} ${smallText} text-slate-500`}>
            <EditableField
              value={customerEmail}
              onChange={setCustomerEmail}
              placeholder="Email"
              className={`${smallText} text-slate-500`}
            />
          </div>
        </div>
        <div className="space-y-0.5">
          <p className={`${tinyText} text-slate-400 uppercase tracking-widest font-bold mb-1`}>
            Move Plan
          </p>
          <div className="flex gap-1 items-center font-bold" style={{ fontSize: `${bodySize + 1}px` }}>
            <EditableField
              value={fromCity}
              onChange={setFromCity}
              placeholder="From City"
              className="font-bold flex-1"
            />
            <span className="text-slate-300 shrink-0">➔</span>
            <EditableField
              value={toCity}
              onChange={setToCity}
              placeholder="To City"
              className="font-bold flex-1"
            />
          </div>
          <p className={`${smallText} text-slate-500`}>
            {moveDate
              ? new Date(moveDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })
              : '[Date]'}
          </p>
        </div>
      </div>

      {/* ── Items Table (INLINE EDITABLE) ── */}
      <table className="w-full border-collapse" style={{ fontSize: `${bodySize}px` }}>
        <thead>
          <tr
            className={`border-b-2 text-slate-400 font-bold uppercase tracking-wider ${tinyText}`}
            style={{ borderColor: `${primaryColor}33` }}
          >
            <th className="py-1.5 text-left">Item</th>
            <th className="py-1.5 text-center w-8">Qty</th>
            <th className="py-1.5 text-right w-14">Unit</th>
            <th className="py-1.5 text-right w-14">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              className="border-b group/row"
              style={{ borderColor: `${primaryColor}11` }}
            >
              <td className="py-1 pr-1">
                <EditableField
                  value={item.name}
                  onChange={(v) => handleUpdateItem(item.id, 'name', v)}
                  placeholder="Item name"
                  className="font-medium"
                />
              </td>
              <td className="py-1 text-center text-slate-500 w-8">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => handleUpdateItem(item.id, 'qty', e.target.value)}
                  className="w-8 text-center bg-transparent outline-none border-b border-dashed border-transparent hover:border-indigo-300 focus:border-indigo-500 transition-colors"
                />
              </td>
              <td className="py-1 text-right text-slate-500 w-14">
                <div className="flex items-center justify-end gap-0.5">
                  <span>$</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(e) => handleUpdateItem(item.id, 'price', e.target.value)}
                    className="w-12 text-right bg-transparent outline-none border-b border-dashed border-transparent hover:border-indigo-300 focus:border-indigo-500 transition-colors"
                  />
                </div>
              </td>
              <td className="py-1 text-right font-semibold w-14">
                ${(item.qty * item.price).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ── Notes (INLINE EDITABLE) ── */}
      {(notes || true) && (
        <div
          className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-slate-500"
          style={{ fontSize: `${bodySize}px` }}
        >
          <span className="font-bold text-slate-700 block mb-0.5" style={{ fontSize: `${bodySize}px` }}>
            Special Instructions:
          </span>
          <EditableField
            value={notes}
            onChange={setNotes}
            placeholder="Click to add special instructions..."
            multiline
            className="text-slate-500"
          />
        </div>
      )}

      {/* ── Total ── */}
      <div className="flex justify-between items-baseline pt-2 border-t" style={{ borderColor: `${primaryColor}22` }}>
        <span className={`${tinyText} font-bold text-slate-400 uppercase tracking-widest`}>
          Total Moving Cost:
        </span>
        <span style={{ color: primaryColor, fontSize: compact ? '18px' : '24px' }} className="font-black">
          ${totalAmount.toLocaleString()}
        </span>
      </div>

      <p
        style={{ fontSize: `${Math.max(8, bodySize - 1)}px` }}
        className="text-slate-400 text-center leading-relaxed opacity-70"
      >
        {templateSettings.termsAndConditions}
      </p>
    </div>
  );
};

export default function CreateQuotation({
  clients,
  templateSettings,
  defaultLogoUrl = '',
  onSaveQuotation,
  editQuotation,
  onNavigate,
  onUpdateTemplateSettings,
}: CreateQuotationProps) {
  /* ── view toggle ── */
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [showStylePanel, setShowStylePanel] = useState(false);

  /* ── company branding state ── */
  const [companyName, setCompanyName] = useState(templateSettings.companyName);
  const [companyAddress, setCompanyAddress] = useState(templateSettings.companyAddress);
  const [companyPhone, setCompanyPhone] = useState(templateSettings.companyPhone);
  const [companyEmail, setCompanyEmail] = useState(templateSettings.companyEmail);

  useEffect(() => {
    setCompanyName(templateSettings.companyName);
  }, [templateSettings.companyName]);
  useEffect(() => {
    setCompanyAddress(templateSettings.companyAddress);
  }, [templateSettings.companyAddress]);
  useEffect(() => {
    setCompanyPhone(templateSettings.companyPhone);
  }, [templateSettings.companyPhone]);
  useEffect(() => {
    setCompanyEmail(templateSettings.companyEmail);
  }, [templateSettings.companyEmail]);

  const handleUpdateCompanyName = (val: string) => {
    setCompanyName(val);
    if (onUpdateTemplateSettings) {
      onUpdateTemplateSettings({ companyName: val });
    }
  };
  const handleUpdateCompanyAddress = (val: string) => {
    setCompanyAddress(val);
    if (onUpdateTemplateSettings) {
      onUpdateTemplateSettings({ companyAddress: val });
    }
  };
  const handleUpdateCompanyPhone = (val: string) => {
    setCompanyPhone(val);
    if (onUpdateTemplateSettings) {
      onUpdateTemplateSettings({ companyPhone: val });
    }
  };
  const handleUpdateCompanyEmail = (val: string) => {
    setCompanyEmail(val);
    if (onUpdateTemplateSettings) {
      onUpdateTemplateSettings({ companyEmail: val });
    }
  };

  /* ── form state ── */
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [moveDate, setMoveDate] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<Item[]>([]);

  /* ── style overrides ── */
  const [logoUrl, setLogoUrl] = useState('');
  const [fontFamily, setFontFamily] = useState(templateSettings.fontFamily);
  const [fontSizeHeader, setFontSizeHeader] = useState(templateSettings.fontSizeHeader);
  const [fontSizeBody, setFontSizeBody] = useState(templateSettings.fontSizeBody);
  const [primaryColor, setPrimaryColor] = useState(templateSettings.primaryColor);
  const [backgroundColor, setBackgroundColor] = useState(templateSettings.backgroundColor);
  const [textColor, setTextColor] = useState(templateSettings.textColor);
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>(
    templateSettings.alignment
  );

  /* ── client search ── */
  const [clientSearch, setClientSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);

  /* ── populate on edit ── */
  useEffect(() => {
    if (editQuotation) {
      setCustomerName(editQuotation.customerName);
      setCustomerPhone(editQuotation.customerPhone);
      setCustomerEmail(editQuotation.customerEmail);
      setFromCity(editQuotation.fromCity);
      setToCity(editQuotation.toCity);
      setMoveDate(editQuotation.moveDate);
      setItems(editQuotation.items);
      setNotes(editQuotation.notes || '');
      setLogoUrl(editQuotation.logoUrl || '');
      setFontFamily(editQuotation.fontFamily || templateSettings.fontFamily);
      setFontSizeHeader(editQuotation.fontSizeHeader || templateSettings.fontSizeHeader);
      setFontSizeBody(editQuotation.fontSizeBody || templateSettings.fontSizeBody);
      setPrimaryColor(editQuotation.primaryColor || templateSettings.primaryColor);
      setBackgroundColor(editQuotation.backgroundColor || templateSettings.backgroundColor);
      setTextColor(editQuotation.textColor || templateSettings.textColor);
      setAlignment(editQuotation.alignment || templateSettings.alignment);
    } else {
      setCustomerName('');
      setCustomerPhone('');
      setCustomerEmail('');
      setFromCity('');
      setToCity('');
      setMoveDate(new Date().toISOString().split('T')[0]);
      setItems([
        { id: '1', name: 'Sofa (3-Seater)', qty: 1, price: 120 },
        { id: '2', name: 'Double Bed & Mattress', qty: 1, price: 150 },
        { id: '3', name: 'Large Cardboard Box', qty: 10, price: 12 },
      ]);
      setNotes('');
      setLogoUrl('');
      setFontFamily(templateSettings.fontFamily);
      setFontSizeHeader(templateSettings.fontSizeHeader);
      setFontSizeBody(templateSettings.fontSizeBody);
      setPrimaryColor(templateSettings.primaryColor);
      setBackgroundColor(templateSettings.backgroundColor);
      setTextColor(templateSettings.textColor);
      setAlignment(templateSettings.alignment);
    }
  }, [editQuotation, templateSettings]);

  useEffect(() => {
    if (!clientSearch.trim()) return setFilteredClients([]);
    setFilteredClients(
      clients.filter(
        (c) =>
          c.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
          c.email.toLowerCase().includes(clientSearch.toLowerCase())
      )
    );
  }, [clientSearch, clients]);

  const selectClient = (c: Client) => {
    setCustomerName(c.name);
    setCustomerPhone(c.phone);
    setCustomerEmail(c.email);
    setClientSearch('');
    setShowSuggestions(false);
  };

  const handleAddItem = (presetIndex?: number) => {
    const id = Math.random().toString(36).substring(2, 9);
    if (presetIndex !== undefined && presetIndex >= 0) {
      const p = PRESET_ITEMS[presetIndex];
      setItems((prev) => [...prev, { id, name: p.name, qty: 1, price: p.price }]);
    } else {
      setItems((prev) => [...prev, { id, name: '', qty: 1, price: 0 }]);
    }
  };

  const handleUpdateItem = (id: string, field: keyof Item, value: any) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === 'qty') return { ...item, qty: Math.max(1, parseInt(value) || 1) };
        if (field === 'price') return { ...item, price: Math.max(0, parseFloat(value) || 0) };
        return { ...item, [field]: value };
      })
    );
  };

  const handleRemoveItem = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setLogoUrl(URL.createObjectURL(e.target.files[0]));
  };

  const totalAmount = items.reduce((s, i) => s + i.qty * i.price, 0);
  const previewLogo = logoUrl || defaultLogoUrl;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !fromCity || !toCity || !moveDate) {
      alert('Please fill out all required fields.');
      return;
    }
    if (items.some((i) => !i.name.trim())) {
      alert('Please provide a name for all moving items.');
      return;
    }
    onSaveQuotation({
      id: editQuotation?.id,
      customerName,
      customerPhone,
      customerEmail,
      fromCity,
      toCity,
      moveDate,
      items,
      totalAmount,
      status: editQuotation?.status || 'Draft',
      notes,
      terms: templateSettings.termsAndConditions,
      logoUrl,
      fontFamily,
      fontSizeHeader,
      fontSizeBody,
      primaryColor,
      backgroundColor,
      textColor,
      alignment,
    });
  };

  // Inner DocumentBody removed to prevent recreated React component state focus loss. 
  // It has been defined as a proper top-level component at the top of this file.

  /* ─────────────────────────────────────────────────────────────
     RENDER
  ───────────────────────────────────────────────────────────── */
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            {editQuotation ? 'Edit Quotation' : 'Create New Quotation'}
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Fill the form or click any field in the preview to edit it directly.
          </p>
        </div>
        <button
          onClick={() => onNavigate('quotation-list')}
          className="px-4 py-2 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        {/* ══════════════════════════════════════
            LEFT COLUMN — Form
        ══════════════════════════════════════ */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Details */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800/80 pb-3">
              <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-50 uppercase tracking-wider flex items-center gap-2">
                <User className="h-4 w-4 text-indigo-500" />
                Customer Details
              </h2>
              {/* Client search */}
              <div className="relative">
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(e) => { setClientSearch(e.target.value); setShowSuggestions(true); }}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Search existing client..."
                  className="pl-7 pr-3 py-1 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg text-xs w-44 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <Search className="h-3 w-3 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                {showSuggestions && filteredClients.length > 0 && (
                  <div className="absolute right-0 mt-1 w-56 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-lg z-50 divide-y divide-slate-100 dark:divide-zinc-800 max-h-48 overflow-y-auto">
                    {filteredClients.map((client) => (
                      <button
                        key={client.id}
                        type="button"
                        onClick={() => selectClient(client)}
                        className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-zinc-800/60 text-xs flex flex-col"
                      >
                        <span className="font-bold text-slate-700 dark:text-zinc-200">{client.name}</span>
                        <span className="text-slate-400 dark:text-zinc-500 text-[10px]">{client.email}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Customer Name *</label>
                <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-zinc-200" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-zinc-200" />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="email" required value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-zinc-200" />
                </div>
              </div>
            </div>
          </div>

          {/* Moving Details */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-50 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800/80 pb-3">
              <MapPin className="h-4 w-4 text-indigo-500" />
              Moving Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">From City *</label>
                <input type="text" required value={fromCity} onChange={(e) => setFromCity(e.target.value)}
                  placeholder="New York, NY"
                  className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-zinc-200" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">To City *</label>
                <input type="text" required value={toCity} onChange={(e) => setToCity(e.target.value)}
                  placeholder="Boston, MA"
                  className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-zinc-200" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Move Date *</label>
                <div className="relative">
                  <Calendar className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="date" required value={moveDate} onChange={(e) => setMoveDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-zinc-200" />
                </div>
              </div>
            </div>
          </div>

          {/* Logo Upload */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-3">
            <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-50 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800/80 pb-3">
              <Upload className="h-4 w-4 text-indigo-500" />
              Company Logo <span className="font-normal text-slate-400 normal-case">(Optional – overrides Settings logo)</span>
            </h2>
            {previewLogo && (
              <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-zinc-800/30 rounded-xl border border-slate-150 dark:border-zinc-800">
                <img src={previewLogo} alt="Active logo" className="h-9 object-contain max-w-[140px]" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                    {logoUrl ? 'Custom logo for this quotation' : 'Using logo from Settings'}
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">
                    {logoUrl ? 'This logo is saved only for this quote.' : 'Upload below to override for this quote only.'}
                  </p>
                </div>
                {logoUrl && (
                  <button type="button" onClick={() => setLogoUrl('')}
                    className="flex items-center gap-1 px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 rounded-lg text-xs font-semibold cursor-pointer transition-all">
                    <X className="h-3 w-3" /> Remove
                  </button>
                )}
              </div>
            )}
            <div className="flex items-center justify-between p-3 border border-dashed border-slate-200 dark:border-zinc-700 rounded-xl bg-slate-50/50 dark:bg-zinc-800/10">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 bg-slate-100 dark:bg-zinc-800 text-slate-400 rounded-lg flex items-center justify-center border border-slate-200 dark:border-zinc-700">
                  <Upload className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-zinc-300">Upload quote-specific logo</p>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500">PNG, JPG, SVG accepted</p>
                </div>
              </div>
              <input type="file" id="quote-logo-input" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              <label htmlFor="quote-logo-input"
                className="px-3 py-1.5 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-50 rounded-lg text-xs font-semibold cursor-pointer transition-all">
                Choose File
              </label>
            </div>
          </div>

          {/* Style Overrides Accordion */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 overflow-hidden">
            <button type="button" onClick={() => setShowStylePanel(!showStylePanel)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-zinc-800/20 transition-colors cursor-pointer">
              <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-50 uppercase tracking-wider flex items-center gap-2">
                <Palette className="h-4 w-4 text-indigo-500" />
                🎨 Customize Document Design
              </h2>
              {showStylePanel ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </button>
            {showStylePanel && (
              <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-zinc-800 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Font Family</label>
                    <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none text-slate-700 dark:text-zinc-300 cursor-pointer">
                      {GOOGLE_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Text Alignment</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['left', 'center', 'right'] as const).map((a) => (
                        <button key={a} type="button" onClick={() => setAlignment(a)}
                          className={`py-2 border rounded-xl flex items-center justify-center gap-1 text-xs font-semibold transition-all cursor-pointer ${alignment === a
                            ? 'bg-indigo-50 border-indigo-300 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-800 dark:text-indigo-400'
                            : 'border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-800/50'}`}>
                          {a === 'left' && <AlignLeft className="h-3.5 w-3.5" />}
                          {a === 'center' && <AlignCenter className="h-3.5 w-3.5" />}
                          {a === 'right' && <AlignRight className="h-3.5 w-3.5" />}
                          <span className="capitalize hidden sm:inline">{a}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-2">Colors</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Accent', val: primaryColor, set: setPrimaryColor },
                      { label: 'Background', val: backgroundColor, set: setBackgroundColor },
                      { label: 'Text', val: textColor, set: setTextColor },
                    ].map(({ label, val, set }) => (
                      <div key={label} className="flex flex-col items-center gap-1.5">
                        <span className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">{label}</span>
                        <input type="color" value={val} onChange={(e) => set(e.target.value)}
                          className="w-10 h-10 rounded-xl border border-slate-200 dark:border-zinc-700 cursor-pointer p-0 overflow-hidden bg-transparent" />
                        <span className="text-[10px] font-mono text-slate-400">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">
                      Header Size <span className="text-indigo-500">{fontSizeHeader}px</span>
                    </label>
                    <input type="range" min="16" max="32" value={fontSizeHeader} onChange={(e) => setFontSizeHeader(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">
                      Body Size <span className="text-indigo-500">{fontSizeBody}px</span>
                    </label>
                    <input type="range" min="8" max="14" value={fontSizeBody} onChange={(e) => setFontSizeBody(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Items List */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-zinc-800/80 pb-3">
              <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-50 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-500" />
                Furniture & Items
              </h2>
              <select onChange={(e) => { if (e.target.value !== '') { handleAddItem(parseInt(e.target.value)); e.target.value = ''; } }}
                className="px-2.5 py-1 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg text-xs font-semibold focus:outline-none text-slate-700 dark:text-zinc-300 cursor-pointer">
                <option value="">+ Add Quick Preset</option>
                {PRESET_ITEMS.map((p, i) => <option key={i} value={i}>{p.name} (${p.price})</option>)}
              </select>
            </div>
            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {items.map((item, index) => (
                <div key={item.id} className="flex gap-2 items-center">
                  <span className="text-[10px] font-bold text-slate-300 dark:text-zinc-700 w-4 shrink-0">{index + 1}</span>
                  <input type="text" required value={item.name} onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                    placeholder="Item name"
                    className="flex-grow px-2.5 py-1.5 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-zinc-200 min-w-0" />
                  <input type="number" min="1" value={item.qty} onChange={(e) => handleUpdateItem(item.id, 'qty', e.target.value)}
                    className="w-14 px-2 py-1.5 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-center text-slate-800 dark:text-zinc-200 shrink-0" />
                  <div className="relative w-20 shrink-0">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">$</span>
                    <input type="number" min="0" step="0.01" value={item.price} onChange={(e) => handleUpdateItem(item.id, 'price', e.target.value)}
                      className="w-full pl-5 pr-1.5 py-1.5 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-right text-slate-800 dark:text-zinc-200" />
                  </div>
                  <button type="button" onClick={() => handleRemoveItem(item.id)}
                    className="p-1.5 text-rose-400 hover:text-rose-600 transition-colors shrink-0">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-zinc-800/80">
              <button type="button" onClick={() => handleAddItem()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100/70 dark:bg-indigo-950/30 dark:hover:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg text-xs font-semibold transition-all cursor-pointer">
                <Plus className="h-3.5 w-3.5" /> Add Custom Row
              </button>
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Subtotal:</span>
                <span className="text-xl font-black text-slate-900 dark:text-zinc-100">${totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-3">
            <label className="block text-sm font-bold text-slate-800 dark:text-zinc-50 uppercase tracking-wider">
              Notes & Special Instructions
            </label>
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Fragile glassware requires bubble wrapping..."
              className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-800 dark:text-zinc-200 resize-none" />
          </div>

          <button type="submit"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-2 cursor-pointer">
            <Save className="h-4 w-4" />
            Save & Generate Document
          </button>
        </form>

        {/* ══════════════════════════════════════
            RIGHT COLUMN — Live Preview
        ══════════════════════════════════════ */}
        <div className="sticky top-6 space-y-3">

          {/* ── Preview Toolbar ── */}
          <div className="flex items-center justify-between px-1">
            {/* label */}
            <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-wider text-xs">
              <Pencil className="h-3.5 w-3.5" />
              Live Preview — Click any field to edit
            </div>

            {/* Desktop / Mobile toggle */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-zinc-800 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setViewMode('desktop')}
                title="Desktop view"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'desktop'
                    ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-400 dark:text-zinc-500 hover:text-slate-600 dark:hover:text-zinc-300'
                }`}
              >
                <Monitor className="h-4 w-4" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewMode('mobile')}
                title="Mobile view"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'mobile'
                    ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-400 dark:text-zinc-500 hover:text-slate-600 dark:hover:text-zinc-300'
                }`}
              >
                <Smartphone className="h-4 w-4" />
                Mobile
              </button>
            </div>
          </div>

          {/* ── DESKTOP PREVIEW ── */}
          {viewMode === 'desktop' && (
            <div className="w-full max-h-[82vh] overflow-y-auto rounded-2xl shadow-xl shadow-slate-200/30 dark:shadow-none border border-slate-200 dark:border-zinc-800">
              <DocumentBody 
                compact={false}
                fontFamily={fontFamily}
                backgroundColor={backgroundColor}
                textColor={textColor}
                primaryColor={primaryColor}
                fontSizeHeader={fontSizeHeader}
                fontSizeBody={fontSizeBody}
                alignment={alignment}
                previewLogo={previewLogo}
                templateSettings={templateSettings}
                customerName={customerName}
                setCustomerName={setCustomerName}
                customerPhone={customerPhone}
                setCustomerPhone={setCustomerPhone}
                customerEmail={customerEmail}
                setCustomerEmail={setCustomerEmail}
                fromCity={fromCity}
                setFromCity={setFromCity}
                toCity={toCity}
                setToCity={setToCity}
                moveDate={moveDate}
                items={items}
                handleUpdateItem={handleUpdateItem}
                notes={notes}
                setNotes={setNotes}
                totalAmount={totalAmount}
                companyName={companyName}
                setCompanyName={handleUpdateCompanyName}
                companyAddress={companyAddress}
                setCompanyAddress={handleUpdateCompanyAddress}
                companyPhone={companyPhone}
                setCompanyPhone={handleUpdateCompanyPhone}
                companyEmail={companyEmail}
                setCompanyEmail={handleUpdateCompanyEmail}
              />
            </div>
          )}
 
          {/* ── MOBILE PREVIEW ── */}
          {viewMode === 'mobile' && (
            <div className="flex justify-center py-2">
              {/*
                Phone frame built with CSS borders + padding only.
                NO absolute overlay — the content sits directly inside
                so it is never blocked.
              */}
              <div
                style={{ width: 300 }}
                className="relative"
              >
                {/* Physical side buttons — purely decorative, outside the frame */}
                <div className="absolute -left-2 top-16 w-1 h-7 bg-slate-700 dark:bg-zinc-600 rounded-l-md" />
                <div className="absolute -left-2 top-28 w-1 h-5 bg-slate-700 dark:bg-zinc-600 rounded-l-md" />
                <div className="absolute -left-2 top-36 w-1 h-5 bg-slate-700 dark:bg-zinc-600 rounded-l-md" />
                <div className="absolute -right-2 top-20 w-1 h-9 bg-slate-700 dark:bg-zinc-600 rounded-r-md" />
 
                {/* Phone body */}
                <div className="rounded-[2.5rem] border-[8px] border-slate-800 dark:border-zinc-700 bg-slate-800 dark:bg-zinc-800 shadow-2xl overflow-hidden flex flex-col"
                  style={{ height: 620 }}>
 
                  {/* Status bar + notch */}
                  <div className="flex-none bg-slate-900 dark:bg-zinc-900 flex items-center justify-center py-1.5 relative">
                    {/* Notch pill */}
                    <div className="w-20 h-4 bg-slate-800 dark:bg-zinc-800 rounded-full" />
                    {/* Time */}
                    <span className="absolute left-4 text-[9px] font-bold text-white/60">9:41</span>
                    {/* Signal/wifi icons */}
                    <span className="absolute right-4 text-[9px] text-white/60">●●●</span>
                  </div>
 
                  {/* ── SCREEN CONTENT — scrollable, fully visible ── */}
                  <div className="flex-1 overflow-y-auto bg-white dark:bg-white">
                    <DocumentBody 
                      compact={true}
                      fontFamily={fontFamily}
                      backgroundColor={backgroundColor}
                      textColor={textColor}
                      primaryColor={primaryColor}
                      fontSizeHeader={fontSizeHeader}
                      fontSizeBody={fontSizeBody}
                      alignment={alignment}
                      previewLogo={previewLogo}
                      templateSettings={templateSettings}
                      customerName={customerName}
                      setCustomerName={setCustomerName}
                      customerPhone={customerPhone}
                      setCustomerPhone={setCustomerPhone}
                      customerEmail={customerEmail}
                      setCustomerEmail={setCustomerEmail}
                      fromCity={fromCity}
                      setFromCity={setFromCity}
                      toCity={toCity}
                      setToCity={setToCity}
                      moveDate={moveDate}
                      items={items}
                      handleUpdateItem={handleUpdateItem}
                      notes={notes}
                      setNotes={setNotes}
                      totalAmount={totalAmount}
                      companyName={companyName}
                      setCompanyName={handleUpdateCompanyName}
                      companyAddress={companyAddress}
                      setCompanyAddress={handleUpdateCompanyAddress}
                      companyPhone={companyPhone}
                      setCompanyPhone={handleUpdateCompanyPhone}
                      companyEmail={companyEmail}
                      setCompanyEmail={handleUpdateCompanyEmail}
                    />
                  </div>
 
                  {/* Home bar */}
                  <div className="flex-none bg-white dark:bg-white flex justify-center items-center py-2">
                    <div className="w-20 h-1 bg-slate-300 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
