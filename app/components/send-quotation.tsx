'use client';

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Send, 
  Share2, 
  FileText, 
  Paperclip, 
  X, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';
import { Quotation } from '../types';

interface SendQuotationProps {
  quotation: Quotation;
  onNavigate: (page: 'dashboard' | 'create-quotation' | 'quotation-list' | 'template-editor' | 'clients' | 'settings') => void;
  onSendComplete: (quotationId: string, subject: string, message: string) => void;
}

export default function SendQuotation({ 
  quotation, 
  onNavigate, 
  onSendComplete 
}: SendQuotationProps) {
  
  const [recipient, setRecipient] = useState(quotation.customerEmail);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [attachPDF, setAttachPDF] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Auto-compose professional email body based on quotation data
  useEffect(() => {
    setSubject(`Moving Relocation Estimate: RQ-${quotation.quotationNumber} from ${quotation.fromCity} to ${quotation.toCity}`);
    
    const formattedBody = `Dear ${quotation.customerName},

Thank you for choosing us for your upcoming relocation service! We are pleased to provide you with a comprehensive moving quotation.

Here is a summary of your scheduled move details:
----------------------------------------------
Quote Number: RQ-${quotation.quotationNumber}
Moving Route: ${quotation.fromCity} to ${quotation.toCity}
Scheduled Move Date: ${new Date(quotation.moveDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
Guaranteed Total Cost: $${quotation.totalAmount.toLocaleString()}

Please review the attached PDF quotation document for the full itemized list and terms. 

If you have any questions or are ready to lock in this date, you can reply directly to this email or contact us at +1 (555) 880-9201.

Warm regards,
Customer Success Team
ReloQuo Pro Movers`;

    setMessage(formattedBody);
  }, [quotation]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !subject || !message) {
      alert('Recipient, Subject, and Message are required.');
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setTimeout(() => {
        onSendComplete(quotation.id, subject, message);
      }, 1500);
    }, 1500);
  };

  const handleWhatsAppShare = () => {
    const text = `*QuickMove Quotation RQ-${quotation.quotationNumber}*\n\n` +
      `Hello ${quotation.customerName},\n` +
      `Here is your relocation estimate from *${quotation.fromCity}* to *${quotation.toCity}*.\n` +
      `*Move Date:* ${new Date(quotation.moveDate).toLocaleDateString()}\n` +
      `*Total Estimate:* $${quotation.totalAmount.toLocaleString()}\n\n` +
      `View your full invoice and items listing here: https://reloquo-moves.com/view/rq-${quotation.quotationNumber}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${quotation.customerPhone.replace(/[^0-9]/g, '')}&text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('quotation-list')}
          className="p-2 border border-slate-205 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/60 rounded-xl text-slate-500 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Send Quotation to Client
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Dispatch quotation packages via official email structures or compose instant WhatsApp text messages.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Email Composer (8 columns) */}
        <div className="xl:col-span-8 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 shadow-xs relative">
          
          {isSent && (
            <div className="absolute inset-0 bg-white/95 dark:bg-zinc-900/95 rounded-2xl flex flex-col items-center justify-center space-y-3 z-40 animate-fade-in">
              <div className="h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-md">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <span className="font-bold text-slate-850 dark:text-zinc-150 text-sm">Quotation Dispatched Successfully!</span>
              <span className="text-3xs text-slate-400 dark:text-zinc-500 font-medium">Updating database and client history logs...</span>
            </div>
          )}

          <form onSubmit={handleSend} className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-150 uppercase tracking-widest flex items-center gap-2 border-b border-slate-105 dark:border-zinc-800 pb-3">
              <Mail className="h-4 w-4 text-indigo-500" />
              Official Email Composer
            </h3>

            {/* Recipient info */}
            <div>
              <label className="block text-3xs font-bold text-slate-450 dark:text-zinc-450 mb-1 uppercase tracking-wider">Recipient Email</label>
              <input
                type="email"
                required
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="client@email.com"
                className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-200"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-3xs font-bold text-slate-455 dark:text-zinc-450 mb-1 uppercase tracking-wider">Subject Title</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter email subject line..."
                className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-200"
              />
            </div>

            {/* Message Body Editor */}
            <div>
              <label className="block text-3xs font-bold text-slate-455 dark:text-zinc-450 mb-1 uppercase tracking-wider">Email Message Body</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={10}
                placeholder="Compose custom email body text..."
                className="w-full px-3 py-2.5 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-200 font-mono leading-relaxed"
              />
            </div>

            {/* Attachment Toggle bar */}
            <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-zinc-800/40 rounded-xl border border-slate-150 dark:border-zinc-800/60 text-xs">
              <div className="flex items-center gap-2">
                <Paperclip className="h-4 w-4 text-slate-400" />
                <div className="flex flex-col">
                  <span className="font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-indigo-500" />
                    Quotation-RQ-{quotation.quotationNumber}.pdf
                  </span>
                  <span className="text-3xs text-slate-400 dark:text-zinc-550 font-medium">File Size: 185 KB • Status: Generated</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-3xs font-bold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Attach Document</span>
                <button
                  type="button"
                  onClick={() => setAttachPDF(!attachPDF)}
                  className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-all cursor-pointer ${
                    attachPDF ? 'bg-indigo-650 justify-end' : 'bg-slate-250 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isSending}
                className="flex-grow py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                <Send className="h-4 w-4" />
                <span>{isSending ? 'Transmitting Data...' : 'Dispatch Quote Package'}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-emerald-600/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
                <span>Share via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Summary and Guidelines (4 columns) */}
        <div className="xl:col-span-4 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-5 space-y-4">
          <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-150 uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800 pb-3">
            <AlertCircle className="h-4 w-4 text-indigo-500" />
            Outbox Guidelines
          </h3>
          <div className="space-y-3.5 text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">
            <p>
              Sending a quotation performs several automated operations in our CRM systems:
            </p>
            <ul className="list-disc pl-4 space-y-1.5 text-3xs uppercase tracking-wider font-extrabold text-slate-400 dark:text-zinc-500">
              <li>CRM Quotation Status transitions to <span className="text-indigo-650 dark:text-indigo-400">"Sent"</span></li>
              <li>A digital tracking stamp is generated on the PDF</li>
              <li>An activity timeline event is appended to client history</li>
              <li>Email statistics are updated on the dashboard overview</li>
            </ul>
            <p className="border-t border-slate-100 dark:border-zinc-850 pt-3">
              If client prefers immediate mobile notifications, use the **Share via WhatsApp** button to construct pre-formated copy details that you can paste directly.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
