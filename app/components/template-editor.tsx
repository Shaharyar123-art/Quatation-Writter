'use client';

import React, { useState } from 'react';
import { 
  Palette, 
  Type, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  ArrowUp, 
  ArrowDown, 
  Save, 
  RefreshCw,
  FileText,
  Smartphone,
  Monitor,
  Sparkles
} from 'lucide-react';
import { TemplateSettings } from '../types';

interface TemplateEditorProps {
  templateSettings: TemplateSettings;
  onSaveTemplate: (settings: TemplateSettings) => void;
}

const GOOGLE_FONTS = [
  'Inter',
  'Outfit',
  'Playfair Display',
  'Montserrat',
  'Roboto',
];

export default function TemplateEditor({ templateSettings, onSaveTemplate }: TemplateEditorProps) {
  // Local states for settings control
  const [fontFamily, setFontFamily] = useState(templateSettings.fontFamily);
  const [fontSizeHeader, setFontSizeHeader] = useState(templateSettings.fontSizeHeader);
  const [fontSizeBody, setFontSizeBody] = useState(templateSettings.fontSizeBody);
  const [primaryColor, setPrimaryColor] = useState(templateSettings.primaryColor);
  const [backgroundColor, setBackgroundColor] = useState(templateSettings.backgroundColor);
  const [textColor, setTextColor] = useState(templateSettings.textColor);
  const [alignment, setAlignment] = useState(templateSettings.alignment);
  const [companyName, setCompanyName] = useState(templateSettings.companyName);
  const [companyPhone, setCompanyPhone] = useState(templateSettings.companyPhone);
  const [companyEmail, setCompanyEmail] = useState(templateSettings.companyEmail);
  const [companyAddress, setCompanyAddress] = useState(templateSettings.companyAddress);
  const [termsAndConditions, setTermsAndConditions] = useState(templateSettings.termsAndConditions);
  const [sectionOrder, setSectionOrder] = useState<string[]>(templateSettings.sectionOrder || ['header', 'details', 'items', 'totals', 'terms']);
  const [isSaved, setIsSaved] = useState(false);

  // Quick preset colors
  const colorPresets = [
    { label: 'Indigo Royal', primary: '#4f46e5', text: '#0f172a', bg: '#ffffff' },
    { label: 'Emerald Mint', primary: '#059669', text: '#111827', bg: '#f9fafb' },
    { label: 'Deep Ocean', primary: '#0284c7', text: '#0f172a', bg: '#f8fafc' },
    { label: 'Charcoal Minimal', primary: '#27272a', text: '#18181b', bg: '#ffffff' },
    { label: 'Warm Amber', primary: '#d97706', text: '#292524', bg: '#fffbeb' },
  ];

  const handleApplyPreset = (preset: typeof colorPresets[0]) => {
    setPrimaryColor(preset.primary);
    setTextColor(preset.text);
    setBackgroundColor(preset.bg);
  };

  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === sectionOrder.length - 1) return;

    const newOrder = [...sectionOrder];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    
    // Swap elements
    const temp = newOrder[index];
    newOrder[index] = newOrder[targetIdx];
    newOrder[targetIdx] = temp;

    setSectionOrder(newOrder);
  };

  const handleSave = () => {
    onSaveTemplate({
      fontFamily,
      fontSizeHeader,
      fontSizeBody,
      primaryColor,
      backgroundColor,
      textColor,
      alignment,
      companyName,
      companyPhone,
      companyEmail,
      companyAddress,
      termsAndConditions,
      sectionOrder
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const renderSection = (section: string) => {
    switch (section) {
      case 'header':
        return (
          <div key="header" className={`p-4 border border-dashed border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-zinc-800/10 mb-4 text-${alignment} relative group`}>
            <div className="absolute right-2 top-2 hidden group-hover:flex gap-1 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-1 shadow-sm z-10 no-print">
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('header'), 'up')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('header'), 'down')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
            <div className={`flex ${alignment === 'center' ? 'flex-col items-center text-center gap-2' : alignment === 'right' ? 'flex-row-reverse justify-between items-start gap-4 text-right' : 'flex-row justify-between items-start gap-4 text-left'}`}>
              <div className={`flex flex-col min-w-0 ${alignment === 'center' ? 'items-center text-center w-full' : alignment === 'right' ? 'items-end text-right flex-1' : 'items-start text-left flex-1'}`}>
                <input 
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  style={{ fontSize: `${fontSizeHeader}px`, fontFamily: fontFamily, color: textColor }}
                  className={`font-extrabold bg-transparent border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none w-64 transition-all ${alignment === 'center' ? 'text-center' : alignment === 'right' ? 'text-right' : 'text-left'}`}
                />
                <p className="text-3xs text-slate-400 mt-1 uppercase tracking-widest font-bold">Relocation Quotation</p>
              </div>
              <div className={`${alignment === 'center' ? 'text-center flex flex-wrap justify-center items-center gap-x-2 gap-y-1 mt-1 w-full' : alignment === 'right' ? 'text-left text-3xs text-slate-400 space-y-1 shrink-0' : 'text-right text-3xs text-slate-400 space-y-1 shrink-0'}`}>
                {alignment === 'center' ? (
                  <>
                    <input 
                      type="text"
                      value={companyAddress}
                      onChange={(e) => setCompanyAddress(e.target.value)}
                      className="bg-transparent text-center border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none w-36 text-3xs"
                      placeholder="Address"
                    />
                    <span className="opacity-40 text-slate-350">&bull;</span>
                    <input 
                      type="text"
                      value={companyPhone}
                      onChange={(e) => setCompanyPhone(e.target.value)}
                      className="bg-transparent text-center border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none w-28 text-3xs"
                      placeholder="Phone"
                    />
                    <span className="opacity-40 text-slate-350">&bull;</span>
                    <input 
                      type="text"
                      value={companyEmail}
                      onChange={(e) => setCompanyEmail(e.target.value)}
                      className="bg-transparent text-center border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none w-36 text-3xs"
                      placeholder="Email"
                    />
                  </>
                ) : (
                  <>
                    <input 
                      type="text"
                      value={companyAddress}
                      onChange={(e) => setCompanyAddress(e.target.value)}
                      className={`bg-transparent border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none w-48 text-3xs block ${alignment === 'right' ? 'text-left mr-auto' : 'text-right ml-auto'}`}
                      placeholder="Address"
                    />
                    <input 
                      type="text"
                      value={companyPhone}
                      onChange={(e) => setCompanyPhone(e.target.value)}
                      className={`bg-transparent border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none w-36 text-3xs block ${alignment === 'right' ? 'text-left mr-auto' : 'text-right ml-auto'}`}
                      placeholder="Phone"
                    />
                    <input 
                      type="text"
                      value={companyEmail}
                      onChange={(e) => setCompanyEmail(e.target.value)}
                      className={`bg-transparent border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none w-48 text-3xs block ${alignment === 'right' ? 'text-left mr-auto' : 'text-right ml-auto'}`}
                      placeholder="Email"
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        );
      case 'details':
        return (
          <div key="details" className="p-4 border border-dashed border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-zinc-800/10 mb-4 relative group">
            <div className="absolute right-2 top-2 hidden group-hover:flex gap-1 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-1 shadow-sm z-10 no-print">
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('details'), 'up')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('details'), 'down')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <p className="text-3xs text-slate-400 uppercase tracking-widest font-bold">Quoted For</p>
                <p className="font-bold text-slate-800 dark:text-zinc-200">Sarah Jenkins</p>
                <p className="text-slate-500">+1 (555) 349-2049</p>
                <p className="text-slate-500">sarah.jenkins@example.com</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xs text-slate-400 uppercase tracking-widest font-bold">Move Plan</p>
                <p className="font-bold text-slate-800 dark:text-zinc-200">San Francisco, CA ➔ Seattle, WA</p>
                <p className="text-slate-500">Move Date: Jun 14, 2026</p>
                <p className="text-slate-400">Quote ID: RQ-839201</p>
              </div>
            </div>
          </div>
        );
      case 'items':
        return (
          <div key="items" className="p-4 border border-dashed border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-zinc-800/10 mb-4 relative group">
            <div className="absolute right-2 top-2 hidden group-hover:flex gap-1 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-1 shadow-sm z-10 no-print">
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('items'), 'up')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('items'), 'down')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
            <table className="w-full text-3xs border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-150 dark:border-zinc-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-2 text-left">Item Description</th>
                  <th className="py-2 text-center w-12">Qty</th>
                  <th className="py-2 text-right w-20">Unit Price</th>
                  <th className="py-2 text-right w-20">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-850">
                <tr>
                  <td className="py-2 font-medium text-slate-700 dark:text-zinc-300">Sofa (3-Seater)</td>
                  <td className="py-2 text-center text-slate-500">1</td>
                  <td className="py-2 text-right text-slate-500">$120.00</td>
                  <td className="py-2 text-right font-semibold text-slate-800 dark:text-zinc-200">$120.00</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium text-slate-700 dark:text-zinc-300">Double Bed & Mattress</td>
                  <td className="py-2 text-center text-slate-500">1</td>
                  <td className="py-2 text-right text-slate-500">$150.00</td>
                  <td className="py-2 text-right font-semibold text-slate-800 dark:text-zinc-200">$150.00</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium text-slate-700 dark:text-zinc-300">Large Cardboard Box</td>
                  <td className="py-2 text-center text-slate-500">10</td>
                  <td className="py-2 text-right text-slate-500">$12.00</td>
                  <td className="py-2 text-right font-semibold text-slate-800 dark:text-zinc-200">$120.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      case 'totals':
        return (
          <div key="totals" className="p-4 border border-dashed border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-zinc-800/10 mb-4 relative group">
            <div className="absolute right-2 top-2 hidden group-hover:flex gap-1 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-1 shadow-sm z-10 no-print">
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('totals'), 'up')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('totals'), 'down')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Total Moving Cost:</span>
              <span 
                style={{ color: primaryColor }}
                className="text-2xl font-black"
              >
                $390.00
              </span>
            </div>
          </div>
        );
      case 'terms':
        return (
          <div key="terms" className="p-4 border border-dashed border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-zinc-800/10 mb-4 relative group text-center">
            <div className="absolute right-2 top-2 hidden group-hover:flex gap-1 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg p-1 shadow-sm z-10 no-print">
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('terms'), 'up')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button 
                onClick={() => handleMoveSection(sectionOrder.indexOf('terms'), 'down')}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-500 cursor-pointer"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
            <textarea
              value={termsAndConditions}
              onChange={(e) => setTermsAndConditions(e.target.value)}
              style={{ fontSize: `${fontSizeBody}px`, color: textColor }}
              rows={2}
              className="w-full text-center bg-transparent border border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none text-3xs text-slate-400 dark:text-zinc-500 leading-relaxed font-medium resize-none"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Document Template Editor
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Customize typography, color branding, layouts, and reorder document layers. Direct inline edits allowed.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/10 hover:shadow-indigo-700/20 active:scale-[0.98] transition-all cursor-pointer"
        >
          <Save className="h-4.5 w-4.5" />
          <span>{isSaved ? 'Settings Saved!' : 'Save Template'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Controls Panel (5 columns) */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* Preset templates */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-3.5">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-100 uppercase tracking-widest flex items-center gap-2">
              <Palette className="h-4 w-4 text-indigo-500" />
              Theme Brand Presets
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {colorPresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleApplyPreset(preset)}
                  className="p-3 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-800/40 dark:hover:bg-zinc-800 border border-slate-150 dark:border-zinc-800/80 rounded-xl text-left text-xs font-semibold text-slate-700 dark:text-zinc-350 transition-all flex flex-col gap-1 cursor-pointer"
                >
                  <span>{preset.label}</span>
                  <div className="flex gap-1.5 mt-1.5">
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-200 dark:border-zinc-700 shadow-3xs" style={{ backgroundColor: preset.primary }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-200 dark:border-zinc-700 shadow-3xs" style={{ backgroundColor: preset.bg }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-200 dark:border-zinc-700 shadow-3xs" style={{ backgroundColor: preset.text }} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Typography Controls */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-100 uppercase tracking-widest flex items-center gap-2">
              <Type className="h-4 w-4 text-indigo-500" />
              Typography Design
            </h3>

            {/* Font selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Google Font Family</label>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800/50 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none text-slate-750 dark:text-zinc-250 cursor-pointer"
              >
                {GOOGLE_FONTS.map(font => (
                  <option key={font} value={font}>{font}</option>
                ))}
              </select>
            </div>

            {/* Font sizes */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Header Size ({fontSizeHeader}px)</label>
                <input
                  type="range"
                  min="16"
                  max="32"
                  value={fontSizeHeader}
                  onChange={(e) => setFontSizeHeader(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Body/Footer ({fontSizeBody}px)</label>
                <input
                  type="range"
                  min="8"
                  max="14"
                  value={fontSizeBody}
                  onChange={(e) => setFontSizeBody(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>

            {/* Alignment Options */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Header & Company Alignment</label>
              <div className="grid grid-cols-3 gap-2">
                {(['left', 'center', 'right'] as const).map(align => (
                  <button
                    key={align}
                    type="button"
                    onClick={() => setAlignment(align)}
                    className={`py-2 px-3 border rounded-xl flex items-center justify-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      alignment === align
                        ? 'bg-indigo-50 border-indigo-250 text-indigo-600 dark:bg-indigo-950/40 dark:border-indigo-900/50 dark:text-indigo-400 shadow-2xs'
                        : 'border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    {align === 'left' && <AlignLeft className="h-3.5 w-3.5" />}
                    {align === 'center' && <AlignCenter className="h-3.5 w-3.5" />}
                    {align === 'right' && <AlignRight className="h-3.5 w-3.5" />}
                    <span className="capitalize">{align}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Color pickers */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-100 uppercase tracking-widest flex items-center gap-2">
              <Palette className="h-4 w-4 text-indigo-500" />
              Theme Colors Customizer
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center">
                <span className="text-3xs font-bold text-slate-400 dark:text-zinc-500 uppercase mb-1.5">Brand Accent</span>
                <div className="relative">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-12 h-12 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-3xs cursor-pointer bg-transparent p-0 overflow-hidden"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-3xs font-bold text-slate-400 dark:text-zinc-500 uppercase mb-1.5">Background</span>
                <div className="relative">
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-12 h-12 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-3xs cursor-pointer bg-transparent p-0 overflow-hidden"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-3xs font-bold text-slate-400 dark:text-zinc-500 uppercase mb-1.5">Primary Text</span>
                <div className="relative">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-12 h-12 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-3xs cursor-pointer bg-transparent p-0 overflow-hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Layer order */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-3.5">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-100 uppercase tracking-widest flex items-center gap-2">
              <RefreshCw className="h-4 w-4 text-indigo-500" />
              Layout Layer Ordering
            </h3>
            <p className="text-3xs text-slate-400 dark:text-zinc-500 leading-normal">
              Hover over sections on the right document canvas and click Up/Down arrows to arrange document blocks instantly.
            </p>
            <div className="space-y-2">
              {sectionOrder.map((section, index) => (
                <div key={section} className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-800/40 border border-slate-150 dark:border-zinc-800/80 rounded-xl text-xs font-semibold text-slate-700 dark:text-zinc-350">
                  <span className="capitalize">{section === 'details' ? 'Client Details' : section === 'items' ? 'Furniture items table' : section === 'totals' ? 'Summary Total Cost' : section === 'terms' ? 'Terms & footer conditions' : section}</span>
                  <div className="flex gap-1.5">
                    <button
                      disabled={index === 0}
                      onClick={() => handleMoveSection(index, 'up')}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-zinc-850 rounded text-slate-500 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      disabled={index === sectionOrder.length - 1}
                      onClick={() => handleMoveSection(index, 'down')}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-zinc-850 rounded text-slate-500 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Document Canva Editor (7 columns) */}
        <div className="xl:col-span-7 sticky top-6">
          <div className="flex items-center justify-between mb-2.5 px-2">
            <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-wider text-xs">
              <FileText className="h-3.5 w-3.5" />
              <span>Interactive document canvas (Inline editable)</span>
            </div>
            <div className="flex gap-2 text-slate-400 text-3xs border border-slate-200 dark:border-zinc-800 rounded-lg p-0.5">
              <button type="button" className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded text-slate-400"><Smartphone className="h-3.5 w-3.5" /></button>
              <button type="button" className="p-1 bg-white dark:bg-zinc-850 shadow-3xs rounded text-indigo-500"><Monitor className="h-3.5 w-3.5" /></button>
            </div>
          </div>

          {/* Interactive Document Sheet */}
          <div 
            style={{ 
              fontFamily: fontFamily,
              backgroundColor: backgroundColor,
              color: textColor 
            }}
            className="w-full aspect-[1/1.4] bg-white rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 p-8 shadow-xl shadow-slate-200/10 flex flex-col justify-between overflow-hidden relative transition-all duration-300"
          >
            {/* Design guides */}
            <div className="absolute inset-0 border border-indigo-500/10 pointer-events-none rounded-2xl" />
            
            {sectionOrder.map(section => renderSection(section))}

          </div>
        </div>

      </div>
    </div>
  );
}
