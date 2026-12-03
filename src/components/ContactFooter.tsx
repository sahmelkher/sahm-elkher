import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { Language } from '../types';
import { CONTACT_INFO, UI_COPY } from '../data/content';
import {
  FacebookIcon,
  InstagramIcon,
  SahmLogoMark,
  ThreadsIcon,
  XTwitterIcon,
} from './BrandIcons';

interface ContactFooterProps {
  lang: Language;
  onOpenPayment: () => void;
}

export function ContactFooter({ lang, onOpenPayment }: ContactFooterProps) {
  const copy = UI_COPY[lang];
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const renderSocialIcon = (id: 'instagram' | 'x' | 'threads' | 'facebook') => {
    switch (id) {
      case 'instagram':
        return <InstagramIcon className="w-5 h-5" />;
      case 'x':
        return <XTwitterIcon className="w-5 h-5" />;
      case 'threads':
        return <ThreadsIcon className="w-5 h-5" />;
      case 'facebook':
        return <FacebookIcon className="w-5 h-5" />;
    }
  };

  return (
    <footer id="contact" className="bg-white border-t border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Brand & Slogan */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <SahmLogoMark className="w-10 h-10 shrink-0" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {copy.brandFull}
              </h2>
            </div>

            <p className="text-base font-semibold text-blue-800 leading-relaxed">
              {copy.slogan}
            </p>

            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              {copy.contactSubtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-600">
              <a href="#catalog" className="hover:text-blue-700 transition-colors">
                {copy.navCatalog}
              </a>
              <a href="#charity-draw" className="hover:text-blue-700 transition-colors">
                {copy.navDraw}
              </a>
              <button
                type="button"
                onClick={onOpenPayment}
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                {copy.navPayment}
              </button>
            </div>
          </div>

          {/* Email & Social Media Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Prominent Clickable Email Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{copy.contactEmailTitle}</span>
                </div>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  dir="ltr"
                  className="block text-base sm:text-lg font-extrabold text-slate-900 hover:text-blue-700 transition-colors break-all font-mono-nums"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{lang === 'ar' ? 'إرسال رسالة' : 'Send Email'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-blue-700 shrink-0" />
                      <span>{copy.paymentCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" />
                      <span>{copy.paymentCopy}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Official Social Media Channels */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="text-xs font-bold text-blue-700">
                {copy.contactSocialTitle}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {CONTACT_INFO.social.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 min-h-[46px] px-3.5 py-2.5 bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-800 border border-slate-200 hover:border-blue-300 rounded-xl transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-blue-700 shrink-0">
                        {renderSocialIcon(item.id)}
                      </span>
                      <span className="text-xs sm:text-sm font-bold truncate">
                        {item.name}
                      </span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>{copy.footerRights}</span>
          <span>{copy.brandFull}</span>
        </div>
      </div>
    </footer>
  );
}
