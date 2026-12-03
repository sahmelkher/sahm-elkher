import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { UI_COPY } from '../data/content';
import { SahmLogoMark } from './BrandIcons';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: () => void;
  onOpenPayment: () => void;
}

export function Header({ lang, onToggleLanguage, onOpenPayment }: HeaderProps) {
  const copy = UI_COPY[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavPayment = () => {
    setMobileMenuOpen(false);
    onOpenPayment();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-lg"
        >
          <SahmLogoMark className="w-8 h-8 shrink-0" />
          <span className="text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0">
            {copy.brandName}
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600"
        >
          <a
            href="#catalog"
            className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-600 whitespace-nowrap shrink-0"
          >
            {copy.navCatalog}
          </a>
          <a
            href="#charity-draw"
            className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-600 whitespace-nowrap shrink-0"
          >
            {copy.navDraw}
          </a>
          <button
            type="button"
            onClick={handleNavPayment}
            className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.navPayment}
          </button>
          <a
            href="#contact"
            className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-600 whitespace-nowrap shrink-0"
          >
            {copy.navContact}
          </a>
        </nav>

        {/* Zone 3: Primary action (Language Switcher) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-sm font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>{copy.langToggle}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-slate-700 hover:text-blue-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <a
            href="#catalog"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
          >
            {copy.navCatalog}
          </a>
          <a
            href="#charity-draw"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
          >
            {copy.navDraw}
          </a>
          <button
            type="button"
            onClick={handleNavPayment}
            className="w-full text-start block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
          >
            {copy.navPayment}
          </button>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
          >
            {copy.navContact}
          </a>
        </nav>
      )}
    </header>
  );
}
