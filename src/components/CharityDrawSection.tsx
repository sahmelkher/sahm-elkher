import React, { useState } from 'react';
import { Award, ShieldCheck, Ticket } from 'lucide-react';
import { CharityTicket, CheckoutSelection, DrawParticipant, Language } from '../types';
import { UI_COPY } from '../data/content';
import { RaffleTicketCard } from './RaffleTicketCard';

interface CharityDrawSectionProps {
  lang: Language;
  issuedTickets: CharityTicket[];
  onSubmitRegistration: (selection: CheckoutSelection) => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function CharityDrawSection({
  lang,
  issuedTickets,
  onSubmitRegistration,
}: CharityDrawSectionProps) {
  const copy = UI_COPY[lang];
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const validateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    const words = fullName.trim().split(/\s+/).filter(Boolean);
    if (words.length < 4) {
      nextErrors.fullName = copy.drawErrors.fullName;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = copy.drawErrors.email;
    }

    const digitsOnly = phone.replace(/[\s\-()+]/g, '');
    if (!/^\d{8,15}$/.test(digitsOnly)) {
      nextErrors.phone = copy.drawErrors.phone;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const participant: DrawParticipant = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
    };

    // CRITICAL: Do NOT generate or show any ticket number here.
    // Route directly to the Unified InstaPay Checkout Screen pre-filled with 100 EGP.
    onSubmitRegistration({
      kind: 'charity_draw',
      titleAr: 'تذكرة سحب الخير التضامني',
      titleEn: 'Sahm Elkher Charity Draw Ticket',
      amountEgp: 100,
      participant,
    });
  };

  return (
    <section
      id="charity-draw"
      className="py-16 sm:py-20 bg-[#0A2540] text-white border-y border-blue-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left/Start Column: Dark-Blue Banner & Gold Prize Accent */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-semibold text-blue-200">{copy.drawKicker}</p>

            {/* Gold Accent Prize Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-amber-400/15 border border-amber-400/60 text-amber-300">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <span className="text-sm sm:text-base font-extrabold">
                {copy.drawPrizeBadge}
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {copy.drawTitle}
            </h2>

            <p className="text-base text-blue-100 leading-relaxed max-w-xl">
              {copy.drawSubtitle}
            </p>

            {/* Clear 2-Step Transparency Explanation */}
            <div className="pt-4 border-t border-white/15 space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-blue-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                  1
                </span>
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === 'ar'
                      ? 'تسجيل الاسم رباعي وبيانات التواصل'
                      : 'Register Quadruple Name & Contact Details'}
                  </div>
                  <p className="text-xs sm:text-sm text-blue-200 mt-0.5">
                    {lang === 'ar'
                      ? 'تُحفظ بياناتك لضمان التواصل مع الفائز بالجائزة.'
                      : 'Your details are recorded to notify the prize winner.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                  2
                </span>
                <div>
                  <div className="text-sm font-bold text-white">
                    {lang === 'ar'
                      ? 'الدفع عبر إنستا باي (100 ج.م) واستلام التذكرة'
                      : 'Pay 100 EGP via InstaPay & Reveal Sequential Ticket'}
                  </div>
                  <p className="text-xs sm:text-sm text-blue-200 mt-0.5">
                    {lang === 'ar'
                      ? 'يصدر رقم التذكرة التسلسلي (1 إلى 1,000,000) فور تأكيد التحويل.'
                      : 'Your sequential ticket (1 to 1,000,000) is issued right after confirming transfer.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right/End Column: Step 1 Registration Form */}
          <div className="lg:col-span-6">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xl">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-200">
                <Ticket className="w-5 h-5 text-blue-700 shrink-0" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  {copy.drawStep1Title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                {copy.drawStep1Note}
              </p>

              <form onSubmit={validateAndProceed} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="draw-full-name"
                    className="block text-sm font-bold text-slate-800 mb-1.5"
                  >
                    {copy.drawFullNameLabel}
                  </label>
                  <input
                    id="draw-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                    }}
                    placeholder={copy.drawFullNamePlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                  {errors.fullName && (
                    <p role="alert" className="text-xs font-semibold text-red-600 mt-1.5">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="draw-email"
                    className="block text-sm font-bold text-slate-800 mb-1.5"
                  >
                    {copy.drawEmailLabel}
                  </label>
                  <input
                    id="draw-email"
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder={copy.drawEmailPlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs font-semibold text-red-600 mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="draw-phone"
                    className="block text-sm font-bold text-slate-800 mb-1.5"
                  >
                    {copy.drawPhoneLabel}
                  </label>
                  <input
                    id="draw-phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder={copy.drawPhonePlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 font-mono-nums"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs font-semibold text-red-600 mt-1.5">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm sm:text-base font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <span>{copy.drawSubmitBtn}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Post-Payment Issued Tickets Showcase (Only populated AFTER InstaPay confirmation) */}
        {issuedTickets.length > 0 && (
          <div className="mt-12 pt-10 border-t border-white/15 space-y-6">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              {copy.issuedTicketsTitle}
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {issuedTickets.map((ticket) => (
                <RaffleTicketCard
                  key={ticket.ticketNumber}
                  ticket={ticket}
                  lang={lang}
                  printable={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
