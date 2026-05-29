'use client';

import React from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  Plus, 
  TrendingUp, 
  MapPin, 
  Calendar,
  DollarSign
} from 'lucide-react';
import { Quotation, QuotationStatus } from '../types';

interface DashboardProps {
  quotations: Quotation[];
  onNavigate: (page: 'dashboard' | 'create-quotation' | 'quotation-list' | 'template-editor' | 'clients' | 'settings') => void;
  onViewQuotation: (quotation: Quotation) => void;
}

export default function Dashboard({ quotations, onNavigate, onViewQuotation }: DashboardProps) {
  // Compute analytics from the quotations state list
  const totalCount = quotations.length;
  const pendingCount = quotations.filter(q => q.status === 'Sent' || q.status === 'Draft').length;
  const acceptedCount = quotations.filter(q => q.status === 'Accepted').length;
  const rejectedCount = quotations.filter(q => q.status === 'Rejected').length;

  // Calculate total revenue generated from accepted quotations
  const totalRevenue = quotations
    .filter(q => q.status === 'Accepted')
    .reduce((sum, q) => sum + q.totalAmount, 0);

  // Take the 5 most recent quotations
  const recentQuotations = [...quotations]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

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
        return 'bg-slate-100 dark:bg-zinc-800/60 text-slate-700 dark:text-zinc-400 border-slate-200/60 dark:border-zinc-800';
    }
  };

  const statCards = [
    {
      label: 'Total Quotations',
      value: totalCount,
      change: 'Lifetime metrics',
      icon: FileText,
      color: 'indigo',
      gradient: 'from-indigo-500 to-blue-600',
      shadow: 'shadow-indigo-500/10'
    },
    {
      label: 'Pending / Drafts',
      value: pendingCount,
      change: 'Awaiting feedback',
      icon: Clock,
      color: 'amber',
      gradient: 'from-amber-500 to-orange-500',
      shadow: 'shadow-amber-500/10'
    },
    {
      label: 'Accepted Quotes',
      value: acceptedCount,
      change: 'Success conversions',
      icon: CheckCircle,
      color: 'emerald',
      gradient: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/10'
    },
    {
      label: 'Rejected Quotes',
      value: rejectedCount,
      change: 'Lost opportunities',
      icon: XCircle,
      color: 'rose',
      gradient: 'from-rose-500 to-pink-500',
      shadow: 'shadow-rose-500/10'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in p-1 md:p-3">
      {/* Upper header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Overview Dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Real-time analytics and quote workflow management for your relocation business.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('create-quotation')}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/10 hover:shadow-indigo-700/20 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create Quotation</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div 
              key={idx}
              className="bg-white dark:bg-zinc-900/90 rounded-2xl p-5 border border-slate-100 dark:border-zinc-800 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">{card.label}</span>
                <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-md ${card.shadow}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-zinc-50">{card.value}</span>
                <span className="text-xs font-medium text-slate-400 dark:text-zinc-500">quotes</span>
              </div>
              <p className="text-xs text-slate-400 dark:text-zinc-500 mt-2 flex items-center gap-1.5 font-medium">
                <TrendingUp className="h-3 w-3 text-indigo-500 dark:text-indigo-400" />
                <span>{card.change}</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Recent Quotes & Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Recent Quotations List Table */}
        <div className="xl:col-span-2 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-xs p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-800 dark:text-zinc-50">Recent Quotations</h2>
              <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">Recently created moving quotes & client documents</p>
            </div>
            <button
              onClick={() => onNavigate('quotation-list')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-350 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>View all</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto -mx-6">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-zinc-800/40 text-slate-500 dark:text-zinc-400 border-y border-slate-100 dark:border-zinc-800/80">
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Customer</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Route</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Move Date</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider">Status</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-wider text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/60">
                {recentQuotations.length > 0 ? (
                  recentQuotations.map((quote) => (
                    <tr 
                      key={quote.id} 
                      onClick={() => onViewQuotation(quote)}
                      className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/20 transition-all cursor-pointer group"
                    >
                      <td className="py-3.5 px-6">
                        <div className="font-semibold text-slate-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {quote.customerName}
                        </div>
                        <div className="text-2xs text-slate-400 dark:text-zinc-500">{quote.quotationNumber}</div>
                      </td>
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-300">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          <span className="truncate max-w-[120px]">{quote.fromCity} to {quote.toCity}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400 text-xs">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          <span>{new Date(quote.moveDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-6">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-2xs font-semibold border ${getStatusStyle(quote.status)}`}>
                          {quote.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right font-bold text-slate-900 dark:text-zinc-100">
                        ${quote.totalAmount.toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400 dark:text-zinc-500">
                      No quotations found. Click "Create Quotation" to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Pane: Business Summary & Shortcuts */}
        <div className="space-y-6">
          {/* Revenue Analytics Card */}
          <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-white/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xs font-bold tracking-widest text-indigo-300 uppercase">Revenue Summary</span>
              <div className="h-7 w-7 rounded-lg bg-white/10 flex items-center justify-center text-indigo-300">
                <DollarSign className="h-4 w-4" />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold">${totalRevenue.toLocaleString()}</h3>
            <p className="text-xs text-indigo-200 mt-1 font-medium">Earned from accepted quotations</p>
            <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-indigo-300">
              <span>Conversion Rate</span>
              <span className="font-bold text-white">
                {totalCount > 0 ? Math.round((acceptedCount / totalCount) * 100) : 0}%
              </span>
            </div>
          </div>

          {/* Quick Actions Shortcuts */}
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6">
            <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-50 mb-3.5">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => onNavigate('create-quotation')}
                className="flex flex-col items-center justify-center p-4 bg-slate-50 hover:bg-slate-100/70 dark:bg-zinc-800/40 dark:hover:bg-zinc-800/70 border border-slate-100 dark:border-zinc-800/50 rounded-xl transition-all text-center group cursor-pointer"
              >
                <div className="h-8 w-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-all">
                  <Plus className="h-4.5 w-4.5" />
                </div>
                <span className="text-2xs font-bold text-slate-700 dark:text-zinc-300">New Quote</span>
              </button>
              
              <button 
                onClick={() => onNavigate('template-editor')}
                className="flex flex-col items-center justify-center p-4 bg-slate-50 hover:bg-slate-100/70 dark:bg-zinc-800/40 dark:hover:bg-zinc-800/70 border border-slate-100 dark:border-zinc-800/50 rounded-xl transition-all text-center group cursor-pointer"
              >
                <div className="h-8 w-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-all">
                  <TrendingUp className="h-4.5 w-4.5" />
                </div>
                <span className="text-2xs font-bold text-slate-700 dark:text-zinc-300">Edit Templates</span>
              </button>

              <button 
                onClick={() => onNavigate('clients')}
                className="flex flex-col items-center justify-center p-4 bg-slate-50 hover:bg-slate-100/70 dark:bg-zinc-800/40 dark:hover:bg-zinc-800/70 border border-slate-100 dark:border-zinc-800/50 rounded-xl transition-all text-center group cursor-pointer"
              >
                <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-all">
                  <Plus className="h-4.5 w-4.5" />
                </div>
                <span className="text-2xs font-bold text-slate-700 dark:text-zinc-300">Manage Clients</span>
              </button>

              <button 
                onClick={() => onNavigate('settings')}
                className="flex flex-col items-center justify-center p-4 bg-slate-50 hover:bg-slate-100/70 dark:bg-zinc-800/40 dark:hover:bg-zinc-800/70 border border-slate-100 dark:border-zinc-800/50 rounded-xl transition-all text-center group cursor-pointer"
              >
                <div className="h-8 w-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-all">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <span className="text-2xs font-bold text-slate-700 dark:text-zinc-300">Branding Settings</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
