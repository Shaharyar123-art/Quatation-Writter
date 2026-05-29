'use client';

import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Upload, 
  Type, 
  Palette, 
  FileText, 
  Save, 
  Sparkles,
  Check,
  ImageIcon,
  X
} from 'lucide-react';
import { SystemSettings } from '../types';

interface SettingsProps {
  settings: SystemSettings;
  onSaveSettings: (settings: SystemSettings) => void;
}

const GOOGLE_FONTS = [
  'Inter',
  'Outfit',
  'Playfair Display',
  'Montserrat',
  'Roboto',
];

export default function Settings({ settings, onSaveSettings }: SettingsProps) {
  const [defaultFontFamily, setDefaultFontFamily] = useState(settings.defaultFontFamily);
  const [defaultFontSize, setDefaultFontSize] = useState(settings.defaultFontSize);
  const [themeColor, setThemeColor] = useState(settings.themeColor);
  const [logoUrl, setLogoUrl] = useState(settings.logoUrl || '');
  const [footerText, setFooterText] = useState(settings.footerText);
  const [backgroundStyle, setBackgroundStyle] = useState(settings.backgroundStyle);
  const [isSaved, setIsSaved] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      defaultFontFamily,
      defaultFontSize,
      themeColor,
      logoUrl,
      footerText,
      backgroundStyle
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
            System Branding Settings
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Configure system-wide typography settings, brand themes, background styles, and quotation footer assets.
          </p>
        </div>
        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/10 hover:shadow-indigo-700/20 active:scale-[0.98] transition-all cursor-pointer"
        >
          <Save className="h-4.5 w-4.5" />
          <span>{isSaved ? 'All Saved!' : 'Save Configurations'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* PANEL 1: Logo & Color Theme (1 column) */}
        <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-150 uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800 pb-3">
              <Palette className="h-4 w-4 text-indigo-500" />
              Asset & Logo Branding
            </h3>

            {/* Logo uploader */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400">Company Logo Upload</label>
              
              {logoUrl ? (
                <div className="relative border border-slate-205 dark:border-zinc-800 rounded-xl p-4 bg-slate-50/50 dark:bg-zinc-800/15 flex flex-col items-center group">
                  <img src={logoUrl} alt="Company Logo" className="h-16 object-contain max-w-[200px]" />
                  <button
                    type="button"
                    onClick={() => setLogoUrl('')}
                    className="absolute top-2 right-2 p-1 bg-white/95 dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:text-rose-600 rounded-lg border border-slate-200 dark:border-zinc-800 transition-all shadow-3xs cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                    dragActive 
                      ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/10' 
                      : 'border-slate-200 dark:border-zinc-800 hover:border-slate-350 dark:hover:border-zinc-700'
                  }`}
                >
                  <input
                    type="file"
                    id="logo-input"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <label htmlFor="logo-input" className="cursor-pointer flex flex-col items-center">
                    <div className="h-10 w-10 bg-slate-50 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 rounded-xl flex items-center justify-center mb-3 border border-slate-150 dark:border-zinc-700/80">
                      <Upload className="h-4.5 w-4.5 animate-bounce-slow" />
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-zinc-350 block">Upload Logo Image</span>
                    <span className="text-3xs text-slate-400 dark:text-zinc-500 mt-1 block">Drag and drop, or click to browse (PNG, JPG)</span>
                  </label>
                </div>
              )}
            </div>

            {/* Custom Theme color */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400">Primary Theme Accent</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={themeColor}
                  onChange={(e) => setThemeColor(e.target.value)}
                  className="w-10 h-10 rounded-xl border border-slate-200 dark:border-zinc-700 shadow-3xs cursor-pointer bg-transparent p-0 overflow-hidden"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-mono font-bold text-slate-700 dark:text-zinc-200 uppercase">{themeColor}</span>
                  <span className="text-3xs text-slate-400 dark:text-zinc-500 font-medium">Used for primary buttons & highlights</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 2: Typography & Styling (1 column) */}
        <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-150 uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800 pb-3">
              <Type className="h-4 w-4 text-indigo-500" />
              Typography & Aesthetics
            </h3>

            {/* Default Font family */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Default System Font</label>
              <select
                value={defaultFontFamily}
                onChange={(e) => setDefaultFontFamily(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800/50 border border-slate-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none text-slate-750 dark:text-zinc-250 cursor-pointer"
              >
                {GOOGLE_FONTS.map(font => (
                  <option key={font} value={font}>{font}</option>
                ))}
              </select>
            </div>

            {/* Default Font size */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Default Base Font Size ({defaultFontSize}px)</label>
              <input
                type="range"
                min="10"
                max="16"
                value={defaultFontSize}
                onChange={(e) => setDefaultFontSize(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            {/* Aesthetic style settings */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400">Application Canvas Backdrop Style</label>
              <div className="grid grid-cols-3 gap-2">
                {(['solid', 'gradient', 'minimal'] as const).map(style => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setBackgroundStyle(style)}
                    className={`py-2 px-1 border rounded-xl flex items-center justify-center font-bold text-3xs uppercase transition-all cursor-pointer ${
                      backgroundStyle === style
                        ? 'bg-indigo-50 border-indigo-250 text-indigo-650 dark:bg-indigo-950/40 dark:border-indigo-900/50 dark:text-indigo-400 shadow-2xs'
                        : 'border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <span>{style}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 3: Footer copy and metadata (1 column) */}
        <div className="bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800 p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-zinc-150 uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 dark:border-zinc-800 pb-3">
              <FileText className="h-4 w-4 text-indigo-500" />
              Terms Copywriting
            </h3>

            {/* Quotation Footer copy */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1.5">Quotation Footer Default Copy</label>
              <textarea
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                rows={6}
                placeholder="This quotation is an estimated valuation..."
                className="w-full px-3 py-2 bg-slate-50/50 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all text-slate-800 dark:text-zinc-100 placeholder:text-slate-400 leading-normal"
              />
            </div>
          </div>
        </div>

      </div>
    </form>
  );
}
