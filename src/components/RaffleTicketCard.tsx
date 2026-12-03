import React from 'react';
import { Award, CheckCircle2, Download, Printer } from 'lucide-react';
import { CharityTicket, Language } from '../types';
import { UI_COPY } from '../data/content';
import { downloadTicketAsPng, formatTicketNumber } from '../utils/ticketStorage';

interface RaffleTicketCardProps {
  ticket: CharityTicket;
  lang: Language;
  printable?: boolean;
}

export function RaffleTicketCard({
  ticket,
  lang,
  printable = true,
}: RaffleTicketCardProps) {
  const copy = UI_COPY[lang];
  const formattedNumber = formatTicketNumber(ticket.ticketNumber);
  const issuedDate = new Date(ticket.issuedAtIso).toLocaleDateString(
    lang === 'ar' ? 'ar-EG' : 'en-GB',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPng = () => {
    downloadTicketAsPng(ticket, lang);
  };

  return (
    <div
      className={`${
        printable ? 'printable-ticket' : ''
      } rounded-2xl overflow-hidden bg-gradient-to-br from-[#081F3D] via-[#0D2E57] to-[#0A2540] text-white border border-amber-400/50 shadow-lg`}
    >
      {/* Top Header Strip */}
      <div className="px-6 py-4 bg-blue-950/60 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-sm font-bold text-white">{copy.ticketHeader}</span>
        </div>
        <span className="text-xs font-bold text-amber-300 font-mono-nums">
          {copy.ticketAmountPaid}
        </span>
      </div>

      {/* Main Ticket Body */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Prize Banner & Sequential Ticket Number */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-dashed border-white/20">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-blue-200">
              {copy.ticketNumberLabel}
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-mono-nums">
                {formattedNumber}
              </span>
              <span className="text-xs text-blue-200 font-mono-nums">
                ({ticket.ticketNumber.toLocaleString('en-US')} {copy.ticketOutOf})
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400/15 border border-amber-400/50 text-amber-300">
            <Award className="w-5 h-5 shrink-0 text-amber-400" />
            <span className="text-xs sm:text-sm font-extrabold">
              {copy.ticketPrizeBanner}
            </span>
          </div>
        </div>

        {/* Participant Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-blue-200 mb-1">
              {lang === 'ar' ? 'الاسم رباعي' : 'Quadruple Name'}
            </div>
            <div className="font-bold text-white text-base">{ticket.fullName}</div>
          </div>

          <div>
            <div className="text-xs text-blue-200 mb-1">
              {lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
            </div>
            <div className="font-semibold text-white font-mono-nums" dir="ltr">
              {ticket.phone}
            </div>
          </div>

          <div>
            <div className="text-xs text-blue-200 mb-1">
              {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
            </div>
            <div className="font-medium text-blue-100 break-all" dir="ltr">
              {ticket.email}
            </div>
          </div>

          <div>
            <div className="text-xs text-blue-200 mb-1">
              {lang === 'ar' ? 'حساب التحويل وتاريخ الإصدار' : 'InstaPay & Issue Date'}
            </div>
            <div className="font-medium text-blue-100 font-mono-nums">
              {ticket.instapayHandle} · {issuedDate}
            </div>
          </div>
        </div>

        {ticket.transferReference && (
          <div className="text-xs text-blue-200 pt-2 border-t border-white/10">
            {lang === 'ar' ? 'مرجع التحويل:' : 'Transfer Ref:'}{' '}
            <span className="font-mono-nums text-white font-semibold">
              {ticket.transferReference}
            </span>
          </div>
        )}

        {/* Print / Save Actions */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3 no-print">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>{copy.ticketPrintBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{copy.ticketSaveImgBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
