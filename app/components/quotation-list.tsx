'use client';

import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Calendar, 
  MoreVertical, 
  Eye, 
  Edit, 
  Copy, 
  Trash2, 
  Mail,
  ArrowUpDown,
  Plus
} from 'lucide-react';
import { Quotation, QuotationStatus } from '../types';

interface QuotationListProps {
  quotations: Quotation[];
  onNavigate: (page: 'dashboard' | 'create-quotation' | 'quotation-list' | 'template-editor' | 'clients' | 'settings') => void;
  onViewQuotation: (quotation: Quotation) => void;
  onEditQuotation: (quotation: Quotation) => void;
  onDuplicateQuotation: (quotation: Quotation) => void;
  onDeleteQuotation: (id: string) => void;
  onSendQuotation: (quotation: Quotation) => void;
}

export default function QuotationList({ 
  quotations, 
  onNavigate, 
  onViewQuotation, 
  onEditQuotation, 
  onDuplicateQuotation, 
  onDeleteQuotation,
  onSendQuotation
}: QuotationListProps) {
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'date' | 'value'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Toggle sorting order
  const handleSort = (type: 'date' | 'value') => {
    if (sortBy === type) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('desc');
    }
  };

  const getStatusStyle = (status: QuotationStatus) => {
    switch (status) {
      case 'Accepted':
        return 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50';
      case 'Rejected':
        return 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-900/50';
      case 'Sent':
        return 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-900/50';
      case 'Draft':
      default:
        return 'bg-slate-100 dark:bg-zinc-800/60 text-slate-700 dark:text-zinc-400 border-slate-205 dark:border-zinc-850';
    }
  };

  // Filter and sort quotations
  const filteredQuotations = quotations
    .filter(q => {
      const matchesSearch = 
        q.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.quotationNumber.includes(searchTerm) ||
        q.fromCity.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.toCity.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || q.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else {
        comparison = a.totalAmount - b.totalAmount;
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });

  const toggleActionMenu = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (activeMenuId === id) {
      setActiveMenuId(null);
    } else {
      setActiveMenuId(id);
    }
  };

  // Close menus on container click
  React.useEffect(() => {
    const closeMenu = () => setActiveMenuId(null);
    window.addEventListener('click', closeMenu);
    return () => window.removeEventListener('click', closeMenu);
  }, []);

  return (
    <div className="space-y-6 animate-fade-in p-1">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Quotation Database
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Browse through all moving estimates, search routes, filter statuses, and execute administrative functions.
          </p>
        </div>
        <button
          onClick={() => onNavigate('create-quotation')}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/10 active:scale-[0.98] transition-all cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>New Quotation</span>
        </button>
      </div>

      {/* SEARCH AND FILTERS BAR */}
      <div className="bg-white dark:bg-zinc-900/90 border border-slate-100 dark:border-zinc-800 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer, quote ID, city..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-205 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-200 placeholder:text-slate-400"
          />
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Status Filter Tab Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {['All', 'Draft', 'Sent', 'Accepted', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                statusFilter === status
                  ? 'bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-slate-900 dark:border-zinc-100 shadow-3xs'
                  : 'bg-white hover:bg-slate-50 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-slate-650 dark:text-zinc-400 border-slate-200 dark:border-zinc-850'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto border-t md:border-t-0 border-slate-100 pt-3 md:pt-0 justify-end">
          <SlidersHorizontal className="h-4 w-4 text-slate-400 hidden md:block" />
          <button
            onClick={() => handleSort('date')}
            className={`flex items-center gap-1 text-xs font-semibold px-2 py-1.5 rounded-lg transition-colors cursor-pointer ${
              sortBy === 'date' ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-450'
            }`}
          >
            <span>Date</span>
            <ArrowUpDown className="h-3 w-3" />
          </button>
          <button
            onClick={() => handleSort('value')}
            className={`flex items-center gap-1 text-xs font-semibold px-2 py-1.5 rounded-lg transition-colors cursor-pointer ${
              sortBy === 'value' ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-450'
            }`}
          >
            <span>Value</span>
            <ArrowUpDown className="h-3 w-3" />
          </button>
        </div>

      </div>

      {/* TABLE DATABASE */}
      <div className="bg-white dark:bg-zinc-900/90 border border-slate-100 dark:border-zinc-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-zinc-800/40 text-slate-500 dark:text-zinc-400 border-b border-slate-100 dark:border-zinc-800/80">
                <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Quote Reference</th>
                <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Customer Name</th>
                <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Relocation Route</th>
                <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Scheduled Date</th>
                <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Status Badge</th>
                <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider text-right">Moving Quote</th>
                <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider text-center w-16">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/60">
              {filteredQuotations.length > 0 ? (
                filteredQuotations.map((quote) => (
                  <tr 
                    key={quote.id} 
                    onClick={() => onViewQuotation(quote)}
                    className="hover:bg-slate-50/40 dark:hover:bg-zinc-800/10 cursor-pointer transition-colors group relative"
                  >
                    <td className="py-4 px-6 font-mono text-xs font-bold text-slate-450 dark:text-zinc-550 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      RQ-{quote.quotationNumber}
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-800 dark:text-zinc-200">{quote.customerName}</div>
                      <div className="text-3xs text-slate-400 dark:text-zinc-500 font-medium">{quote.customerEmail}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1 text-slate-655 dark:text-zinc-350">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        <span>{quote.fromCity} ➔ {quote.toCity}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400 text-xs">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>{new Date(quote.moveDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-3xs font-extrabold border ${getStatusStyle(quote.status)}`}>
                        {quote.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-black text-slate-900 dark:text-zinc-100 text-sm">
                      ${quote.totalAmount.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-center relative w-16" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={(e) => toggleActionMenu(e, quote.id)}
                        className="p-1.5 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {activeMenuId === quote.id && (
                        <div className="absolute right-6 mt-1 w-44 bg-white dark:bg-zinc-950 border border-slate-205 dark:border-zinc-800 rounded-xl shadow-lg z-50 divide-y divide-slate-100 dark:divide-zinc-900 animate-scale-up text-left">
                          <div className="py-1">
                            <button
                              onClick={() => {
                                onViewQuotation(quote);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-850 cursor-pointer transition-colors"
                            >
                              <Eye className="h-3.5 w-3.5 text-slate-400" />
                              <span>View PDF Document</span>
                            </button>
                            <button
                              onClick={() => {
                                onEditQuotation(quote);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-850 cursor-pointer transition-colors"
                            >
                              <Edit className="h-3.5 w-3.5 text-slate-400" />
                              <span>Edit Content</span>
                            </button>
                            <button
                              onClick={() => {
                                onSendQuotation(quote);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-850 cursor-pointer transition-colors"
                            >
                              <Mail className="h-3.5 w-3.5 text-slate-400" />
                              <span>Send Quote Email</span>
                            </button>
                          </div>
                          <div className="py-1">
                            <button
                              onClick={() => {
                                onDuplicateQuotation(quote);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-850 cursor-pointer transition-colors"
                            >
                              <Copy className="h-3.5 w-3.5 text-slate-400" />
                              <span>Duplicate Quote</span>
                            </button>
                          </div>
                          <div className="py-1">
                            <button
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this quotation permanently?')) {
                                  onDeleteQuotation(quote.id);
                                }
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 cursor-pointer transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                              <span>Delete Estimate</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 dark:text-zinc-550">
                    No quotations found. Make adjustments to your search terms or create a new quote!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
