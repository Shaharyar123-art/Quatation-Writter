'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  FileText, 
  Palette, 
  Users, 
  Settings as SettingsIcon, 
  LogOut, 
  Truck, 
  Menu, 
  X,
  User
} from 'lucide-react';

export type PageName = 'dashboard' | 'create-quotation' | 'quotation-list' | 'template-editor' | 'clients' | 'settings';

interface SidebarProps {
  activePage: PageName;
  setActivePage: (page: PageName) => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function Sidebar({ 
  activePage, 
  setActivePage, 
  user, 
  onLogout,
  mobileOpen,
  setMobileOpen
}: SidebarProps) {
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'create-quotation', label: 'Create Quotation', icon: PlusCircle },
    { id: 'quotation-list', label: 'Quotation List', icon: FileText },
    { id: 'template-editor', label: 'Template Editor', icon: Palette },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ] as const;

  const handleNavClick = (pageId: PageName) => {
    setActivePage(pageId);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 border-r border-slate-800 dark:bg-zinc-950 dark:border-zinc-900 transition-all duration-300">
      {/* Sidebar Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-850 dark:border-zinc-900 gap-3">
        <div className="h-9 w-9 rounded-xl bg-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
          <Truck className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-sm tracking-wide text-white">ReloQuo Pro</span>
          <span className="text-2xs text-indigo-400 font-semibold uppercase tracking-wider">Movers SaaS</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer group ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 dark:hover:bg-zinc-900/50'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-105 ${
                isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'
              }`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-slate-850 dark:border-zinc-900 bg-slate-950/40 dark:bg-black/20">
        <div className="flex items-center gap-3 mb-3.5 px-2">
          <div className="h-9 w-9 rounded-full bg-slate-800 dark:bg-zinc-900 border border-slate-700 dark:border-zinc-800 flex items-center justify-center text-indigo-400">
            <User className="h-4.5 w-4.5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-white truncate">{user?.name || 'Quick Admin'}</span>
            <span className="text-2xs text-slate-500 truncate">{user?.email || 'admin@quickmove.com'}</span>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-rose-400 hover:text-rose-350 hover:bg-rose-500/10 transition-all cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 flex-shrink-0 select-none z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Hamburger Toggle Header */}
      <div className="lg:hidden h-16 bg-slate-900 text-slate-100 flex items-center justify-between px-4 sticky top-0 z-40 border-b border-slate-800 no-print">
        <div className="flex items-center gap-2">
          <Truck className="h-5 w-5 text-indigo-400" />
          <span className="font-bold text-sm text-white">ReloQuo</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-400 hover:text-slate-100 transition-colors"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Overlay Sidebar Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" 
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer content */}
          <div className="relative w-64 max-w-xs flex-col flex h-full">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
