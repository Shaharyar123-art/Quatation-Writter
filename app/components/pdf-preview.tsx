'use client';

import React from 'react';
import { 
  Mail, 
  Edit, 
  ArrowLeft, 
  Printer, 
  MapPin, 
  Calendar
} from 'lucide-react';
import { Quotation, TemplateSettings } from '../types';

interface PDFPreviewProps {
  quotation: Quotation;
  templateSettings: TemplateSettings;
  defaultLogoUrl?: string; // Global logo from Settings as fallback
  onNavigate: (page: 'dashboard' | 'create-quotation' | 'quotation-list' | 'template-editor' | 'clients' | 'settings') => void;
  onEdit: (quotation: Quotation) => void;
  onSendEmail: (quotation: Quotation) => void;
}

export default function PDFPreview({ 
  quotation, 
  templateSettings,
  defaultLogoUrl = '',
  onNavigate, 
  onEdit, 
  onSendEmail 
}: PDFPreviewProps) {

  const handlePrint = () => window.print();

  // Resolve styles: per-quotation override → template default
  const font          = quotation.fontFamily      || templateSettings.fontFamily;
  const sizeH         = quotation.fontSizeHeader  || templateSettings.fontSizeHeader;
  const sizeB         = quotation.fontSizeBody    || templateSettings.fontSizeBody;
  const colorPrimary  = quotation.primaryColor    || templateSettings.primaryColor;
  const colorBg       = quotation.backgroundColor || templateSettings.backgroundColor;
  const colorText     = quotation.textColor       || templateSettings.textColor;
  const align         = quotation.alignment       || templateSettings.alignment;

  // Resolve logo: per-quotation → Settings default → nothing
  const activeLogo = quotation.logoUrl || defaultLogoUrl;

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Action bar – hidden during print */}
      <div className="no-print flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-zinc-900/90 border border-slate-100 dark:border-zinc-800 p-5 rounded-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('quotation-list')}
            className="p-2 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/60 rounded-xl text-slate-500 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-slate-800 dark:text-zinc-50">Document Viewer</h1>
            <p className="text-xs text-slate-400 dark:text-zinc-500 font-medium mt-0.5">
              RQ-{quotation.quotationNumber} &bull; {quotation.status}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onEdit(quotation)}
            className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <Edit className="h-4 w-4" />
            Edit Quotation
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
          <button
            onClick={() => onSendEmail(quotation)}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/10 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Mail className="h-4 w-4" />
            Send to Client
          </button>
        </div>
      </div>

      {/* ── Document sheet ── */}
      <div className="flex justify-center py-4 print:py-0">
        {/*
          print-area grows with its content (no fixed aspect-ratio / overflow:hidden).
          The @media print rule in globals.css makes it fill the paper perfectly.
        */}
        <div
          style={{ fontFamily: font, backgroundColor: colorBg, color: colorText }}
          className="print-area w-full max-w-3xl border border-slate-200 shadow-xl print:shadow-none print:border-0 p-12 md:p-16 flex flex-col gap-8"
        >

          {/* ── Header ── */}
          <div className={`flex ${align === 'center' ? 'flex-col items-center text-center gap-4' : align === 'right' ? 'flex-row-reverse justify-between items-start gap-6 text-right' : 'flex-row justify-between items-start gap-6 text-left'}`}>
            <div className={`flex flex-col ${align === 'center' ? 'items-center text-center w-full' : align === 'right' ? 'items-end text-right flex-1' : 'items-start text-left flex-1'}`}>
              {activeLogo && (
                <img
                  src={activeLogo}
                  alt="Company logo"
                  className={`h-14 object-contain max-w-[200px] mb-3 ${align === 'center' ? 'self-center' : align === 'right' ? 'self-end' : 'self-start'}`}
                />
              )}
              <h2
                style={{ fontSize: `${sizeH + 2}px`, color: colorText }}
                className="font-black tracking-tight leading-none"
              >
                {templateSettings.companyName}
              </h2>
              <p className="text-xs font-extrabold uppercase tracking-widest mt-1" style={{ color: colorPrimary }}>
                Official Moving Quotation
              </p>
            </div>
            <div className={`${align === 'center' ? 'text-center flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-500' : align === 'right' ? 'text-left text-xs text-slate-500 space-y-0.5 shrink-0 mt-1' : 'text-right text-xs text-slate-500 space-y-0.5 shrink-0 mt-1'}`}>
              {align === 'center' ? (
                <>
                  {templateSettings.companyAddress && <span className="font-semibold text-slate-850 dark:text-zinc-100">{templateSettings.companyAddress}</span>}
                  {templateSettings.companyPhone && (
                    <>
                      <span className="opacity-40">&bull;</span>
                      <span>Phone: {templateSettings.companyPhone}</span>
                    </>
                  )}
                  {templateSettings.companyEmail && (
                    <>
                      <span className="opacity-40">&bull;</span>
                      <span>Email: {templateSettings.companyEmail}</span>
                    </>
                  )}
                </>
              ) : (
                <>
                  <p className="font-semibold text-slate-800 dark:text-zinc-100">{templateSettings.companyAddress}</p>
                  <p>Phone: {templateSettings.companyPhone}</p>
                  <p>Email: {templateSettings.companyEmail}</p>
                </>
              )}
            </div>
          </div>

          {/* ── Client / Move details ── */}
          <div className="grid grid-cols-2 gap-6 border-y-2 py-5 text-sm leading-relaxed" style={{ borderColor: `${colorPrimary}22` }}>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">Prepared For</p>
              <p className="font-extrabold text-slate-800 dark:text-zinc-100 text-base">{quotation.customerName}</p>
              <p className="text-slate-500 text-xs flex items-center gap-1.5"><Mail className="h-3 w-3 text-slate-400" /> {quotation.customerEmail}</p>
              {quotation.customerPhone && <p className="text-slate-500 text-xs flex items-center gap-1.5"><Phone className="h-3 w-3 text-slate-400" /> {quotation.customerPhone}</p>}
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">Relocation Plan</p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-zinc-800/40 border border-slate-150 dark:border-zinc-800 rounded-lg mt-0.5">
                <span className="font-extrabold text-xs text-slate-800 dark:text-zinc-200">{quotation.fromCity}</span>
                <span className="text-slate-350 dark:text-zinc-500 font-bold text-[10px]">➔</span>
                <span className="font-extrabold text-xs text-slate-800 dark:text-zinc-200">{quotation.toCity}</span>
              </div>
              <p className="text-slate-500 text-xs flex items-center gap-1.5 pt-1">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                Move Date:&nbsp;
                <span className="font-bold text-slate-800 dark:text-zinc-100">
                  {new Date(quotation.moveDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </p>
              <p className="text-slate-400 text-[10px] tracking-wide">Doc Ref: RQ-{quotation.quotationNumber}</p>
            </div>
          </div>

          {/* ── Items table ── grows naturally, no overflow hidden */}
          <div className="flex flex-col gap-5">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider border-b-2 pb-2" style={{ borderColor: `${colorPrimary}22` }}>
                  <th className="py-2.5 text-left">Item Description</th>
                  <th className="py-2.5 text-center w-16">Qty</th>
                  <th className="py-2.5 text-right w-24">Unit Cost</th>
                  <th className="py-2.5 text-right w-24">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ '--tw-divide-opacity': 1 } as React.CSSProperties}>
                {quotation.items.map(item => (
                  <tr key={item.id} style={{ borderColor: `${colorPrimary}11` }}>
                    <td className="py-3 font-semibold text-slate-800 dark:text-zinc-200">{item.name}</td>
                    <td className="py-3 text-center text-slate-500 font-medium">{item.qty}</td>
                    <td className="py-3 text-right text-slate-500 font-medium">${item.price.toFixed(2)}</td>
                    <td className="py-3 text-right font-bold text-slate-800 dark:text-zinc-100">${(item.qty * item.price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {quotation.notes && (
              <div 
                className="p-4 rounded-xl border-l-4 text-xs leading-relaxed text-slate-600 shadow-3xs"
                style={{ borderLeftColor: colorPrimary, backgroundColor: `${colorPrimary}04` }}
              >
                <span className="font-extrabold block mb-1 uppercase tracking-widest text-[9px]" style={{ color: colorPrimary }}>
                  Special Handling Instructions
                </span>
                <p className="text-slate-655 font-medium">{quotation.notes}</p>
              </div>
            )}
          </div>

          {/* ── Total + Terms ── */}
          <div className="flex flex-col gap-4 pt-3 border-t-2" style={{ borderColor: `${colorPrimary}22` }}>
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Guaranteed Total Moving Cost:
              </span>
              <span style={{ color: colorPrimary }} className="text-4xl font-black">
                ${quotation.totalAmount.toLocaleString()}
              </span>
            </div>
            <p
              style={{ fontSize: `${sizeB}px`, color: colorText }}
              className="text-slate-400 leading-relaxed text-center uppercase border-t border-slate-100 pt-4 opacity-70"
            >
              {templateSettings.termsAndConditions}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
