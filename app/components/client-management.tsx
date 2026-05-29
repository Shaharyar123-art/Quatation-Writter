'use client';

import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  User, 
  Phone, 
  Mail, 
  Building, 
  MapPin, 
  FileText, 
  TrendingUp, 
  History,
  Calendar,
  X,
  PlusCircle,
  ArrowUpRight
} from 'lucide-react';
import { Client, Quotation, TimelineEvent } from '../types';

interface ClientManagementProps {
  clients: Client[];
  quotations: Quotation[];
  timelineEvents: TimelineEvent[];
  onAddClient: (client: Omit<Client, 'id' | 'createdAt' | 'quotationsCount' | 'totalValue'>) => void;
  onViewQuotation: (quotation: Quotation) => void;
}

export default function ClientManagement({ 
  clients, 
  quotations, 
  timelineEvents, 
  onAddClient,
  onViewQuotation
}: ClientManagementProps) {
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Client Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');

  // Filter clients based on search
  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.company && c.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Selected client details
  const selectedClient = clients.find(c => c.id === selectedClientId) || clients[0];

  // Selected client timeline events
  const selectedClientEvents = timelineEvents
    .filter(e => e.clientId === selectedClient?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Selected client past quotations
  const selectedClientQuotations = quotations
    .filter(q => q.customerEmail.toLowerCase() === selectedClient?.email.toLowerCase())
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert('Please fill in Name, Email, and Phone fields.');
      return;
    }

    onAddClient({ name, email, phone, company, address });

    // Reset Form
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setAddress('');
    setIsModalOpen(false);
  };

  const getTimelineIconStyle = (type: string) => {
    switch (type) {
      case 'created':
        return 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/50';
      case 'sent':
        return 'bg-blue-50 dark:bg-blue-950/40 text-blue-650 dark:text-blue-400 border-blue-100 dark:border-blue-900/50';
      case 'status_change':
        return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-650 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50';
      case 'note':
      default:
        return 'bg-slate-50 dark:bg-zinc-800/40 text-slate-650 dark:text-zinc-400 border-slate-100 dark:border-zinc-800';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            Client Directory
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Manage your client profiles, track quote metrics, and trace moving service interaction logs.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/10 active:scale-[0.98] transition-all cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Add Client</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Client Directory (4 columns) */}
        <div className="lg:col-span-4 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-5 flex flex-col space-y-4">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search clients..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-200 placeholder:text-slate-400"
            />
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="space-y-2 overflow-y-auto max-h-[500px] pr-1">
            {filteredClients.length > 0 ? (
              filteredClients.map((client) => {
                const isSelected = selectedClient?.id === client.id;
                return (
                  <button
                    key={client.id}
                    onClick={() => setSelectedClientId(client.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                      isSelected 
                        ? 'bg-indigo-50/70 border-indigo-200 dark:bg-indigo-950/20 dark:border-indigo-900/40 text-indigo-950 dark:text-zinc-50' 
                        : 'border-slate-100 dark:border-zinc-800/80 hover:bg-slate-50 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-xs uppercase ${
                        isSelected 
                          ? 'bg-indigo-600 text-white shadow-sm' 
                          : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400 border border-slate-200/50 dark:border-zinc-700'
                      }`}>
                        {client.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className={`text-sm font-semibold truncate ${isSelected ? 'text-indigo-950 dark:text-indigo-300' : 'text-slate-700 dark:text-zinc-200'}`}>
                          {client.name}
                        </span>
                        {client.company && (
                          <span className="text-3xs text-slate-400 dark:text-zinc-500 truncate flex items-center gap-1 mt-0.5 font-medium">
                            <Building className="h-3 w-3" />
                            {client.company}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <span className="text-3xs font-semibold text-slate-400 dark:text-zinc-500">{client.quotationsCount} quotes</span>
                      <span className="text-2xs font-extrabold text-slate-800 dark:text-zinc-300 mt-0.5">${client.totalValue.toLocaleString()}</span>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="text-center py-8 text-xs text-slate-400 dark:text-zinc-500">
                No clients match your search query.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Client Profile Viewer (8 columns) */}
        <div className="lg:col-span-8 space-y-6">
          {selectedClient ? (
            <>
              {/* Profile Card Header */}
              <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-indigo-500/15">
                    {selectedClient.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-800 dark:text-zinc-50 flex items-center gap-2">{selectedClient.name}</h2>
                    {selectedClient.company && <p className="text-xs text-slate-400 dark:text-zinc-400 flex items-center gap-1.5 mt-0.5"><Building className="h-3.5 w-3.5" />{selectedClient.company}</p>}
                    <p className="text-3xs text-slate-400 dark:text-zinc-500 uppercase tracking-widest font-semibold mt-2.5">Member since {new Date(selectedClient.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-zinc-350 bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800/60 p-4 rounded-xl">
                  <div className="flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <span>{selectedClient.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span>{selectedClient.email}</span>
                  </div>
                  {selectedClient.address && (
                    <div className="flex items-center gap-1.5 md:col-span-2">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      <span className="truncate max-w-[200px]">{selectedClient.address}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Financial & Quotation Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-5">
                  <div className="flex justify-between items-center text-slate-400 mb-2">
                    <span className="text-2xs font-bold uppercase tracking-wider">Total Sales Volume</span>
                    <TrendingUp className="h-4.5 w-4.5 text-indigo-500" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 dark:text-zinc-50">${selectedClient.totalValue.toLocaleString()}</h3>
                  <p className="text-3xs text-slate-400 mt-1">Sum of all generated relocation quotes</p>
                </div>
                <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-5">
                  <div className="flex justify-between items-center text-slate-400 mb-2">
                    <span className="text-2xs font-bold uppercase tracking-wider">Total Quotes Issued</span>
                    <FileText className="h-4.5 w-4.5 text-indigo-500" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 dark:text-zinc-50">{selectedClient.quotationsCount}</h3>
                  <p className="text-3xs text-slate-400 mt-1">Pending, Sent, Accepted, or Rejected</p>
                </div>
              </div>

              {/* Two Panel Flow: Past quotes vs Activity timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Past Quotations Table */}
                <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-5 flex flex-col">
                  <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-150 uppercase tracking-widest flex items-center gap-1.5 mb-4 pb-2 border-b border-slate-100 dark:border-zinc-800/80">
                    <FileText className="h-4.5 w-4.5 text-indigo-500" />
                    Quotation History
                  </h3>

                  <div className="space-y-3 overflow-y-auto max-h-[250px] flex-grow pr-1">
                    {selectedClientQuotations.length > 0 ? (
                      selectedClientQuotations.map(quote => (
                        <div 
                          key={quote.id}
                          onClick={() => onViewQuotation(quote)}
                          className="p-3 bg-slate-50 hover:bg-slate-100/70 dark:bg-zinc-800/40 dark:hover:bg-zinc-800/80 border border-slate-150 dark:border-zinc-800/60 rounded-xl cursor-pointer transition-all flex items-center justify-between group"
                        >
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 block group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                              RQ-{quote.quotationNumber}
                            </span>
                            <span className="text-3xs text-slate-400 dark:text-zinc-500 flex items-center gap-1.5 mt-1 font-medium">
                              <Calendar className="h-3 w-3" />
                              {new Date(quote.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </div>
                          <div className="text-right flex items-center gap-2">
                            <span className="text-xs font-black text-slate-800 dark:text-zinc-300">${quote.totalAmount.toLocaleString()}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-3xs text-slate-400 dark:text-zinc-500 py-6 text-center">No quotations generated yet.</p>
                    )}
                  </div>
                </div>

                {/* History Timeline */}
                <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-5 flex flex-col">
                  <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-150 uppercase tracking-widest flex items-center gap-1.5 mb-4 pb-2 border-b border-slate-100 dark:border-zinc-800/80">
                    <History className="h-4.5 w-4.5 text-indigo-500" />
                    Activity Logs
                  </h3>

                  <div className="space-y-4 overflow-y-auto max-h-[250px] flex-grow pr-1 relative pl-4 border-l border-slate-100 dark:border-zinc-800 ml-2 py-1">
                    {selectedClientEvents.length > 0 ? (
                      selectedClientEvents.map(event => (
                        <div key={event.id} className="relative text-xs">
                          {/* Timeline dot */}
                          <div className={`absolute -left-[24px] top-0.5 h-4 w-4 rounded-full border-2 flex items-center justify-center shadow-3xs ${getTimelineIconStyle(event.type)}`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-755 dark:text-zinc-200 block">{event.title}</span>
                            <span className="text-slate-400 dark:text-zinc-500 text-3xs mt-0.5 leading-normal block">{event.description}</span>
                            <span className="text-3xs text-slate-450 dark:text-zinc-550 block mt-1 font-medium">
                              {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-3xs text-slate-400 dark:text-zinc-500 py-6 text-center">No activity history logs recorded.</p>
                    )}
                  </div>
                </div>

              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-12 text-center text-slate-400 dark:text-zinc-500">
              Please add a client to get started.
            </div>
          )}
        </div>

      </div>

      {/* ADD CLIENT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setIsModalOpen(false)} />
          
          {/* Modal Container */}
          <div className="relative bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800/80 w-full max-w-md rounded-2xl p-6 shadow-xl animate-scale-up">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 p-1.5 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-400 rounded-lg transition-colors cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <h3 className="text-lg font-bold text-slate-800 dark:text-zinc-50 flex items-center gap-2 mb-4">
              <PlusCircle className="h-5 w-5 text-indigo-500" />
              Add New Client
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@doe.com"
                    className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 234-9201"
                    className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Company Name</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Corp (Optional)"
                  className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Street Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, City, Zipcode"
                  className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-705 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-100"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
              >
                Create Client Profile
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
