import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CharityTicket,
  CheckoutSelection,
  DonationReceipt,
  Language,
} from '../types';
import { INSTAPAY_ACCOUNTS, UI_COPY } from '../data/content';
import {
  generateDonationReference,
  issueSequentialCharityTicket,
} from '../utils/ticketStorage';
import { RaffleTicketCard } from './RaffleTicketCard';

interface InstaPayCheckoutModalProps {
  isOpen: boolean;
  lang: Language;
  selection: CheckoutSelection | null;
  onClose: () => void;
  onTicketIssued: (ticket: CharityTicket) => void;
}

export function InstaPayCheckoutModal({
  isOpen,
  lang,
  selection,
  onClose,
  onTicketIssued,
}: InstaPayCheckoutModalProps) {
  const copy = UI_COPY[lang];
  const [selectedAccountId, setSelectedAccountId] = useState<'primary' | 'secondary'>(
    'primary'
  );
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [transferRef, setTransferRef] = useState('');
  const [confirmedTicket, setConfirmedTicket] = useState<CharityTicket | null>(null);
  const [confirmedReceipt, setConfirmedReceipt] = useState<DonationReceipt | null>(null);
  const [customNavAmount, setCustomNavAmount] = useState<string>('250');

  useEffect(() => {
    if (isOpen) {
      setConfirmedTicket(null);
      setConfirmedReceipt(null);
      setTransferRef('');
      setQrFailed(false);
      setCopiedHandle(false);
      setCopiedUrl(false);
    }
  }, [isOpen, selection]);

  useEffect(() => {
    setQrFailed(false);
    setCopiedHandle(false);
    setCopiedUrl(false);
  }, [selectedAccountId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const parsedCustomNav = Number(customNavAmount);
  const effectiveCustomAmount =
    Number.isFinite(parsedCustomNav) && parsedCustomNav > 0
      ? Math.round(parsedCustomNav * 100) / 100
      : 0;

  const activeSelection: CheckoutSelection = selection ?? {
    kind: 'custom',
    titleAr: copy.customTitle,
    titleEn: UI_COPY.en.customTitle,
    amountEgp: effectiveCustomAmount || 250,
  };

  const selectedAccount =
    INSTAPAY_ACCOUNTS.find((acc) => acc.id === selectedAccountId) ||
    INSTAPAY_ACCOUNTS[0];

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    selectedAccount.url
  )}`;

  const itemTitle =
    lang === 'ar' ? activeSelection.titleAr : activeSelection.titleEn;

  const handleCopyText = async (value: string, type: 'handle' | 'url') => {
    try {
      await navigator.clipboard.writeText(value);
      if (type === 'handle') {
        setCopiedHandle(true);
        setTimeout(() => setCopiedHandle(false), 2000);
      } else {
        setCopiedUrl(true);
        setTimeout(() => setCopiedUrl(false), 2000);
      }
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleInstaPayButtonClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const opened = window.open(selectedAccount.url, '_blank', 'noopener,noreferrer');
    if (opened) {
      e.preventDefault();
    }
  };

  const handleConfirmDonation = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selection && effectiveCustomAmount <= 0) {
      setCustomNavAmount('250');
    }

    if (activeSelection.kind === 'charity_draw' && activeSelection.participant) {
      const ticket = issueSequentialCharityTicket(
        activeSelection.participant,
        selectedAccount.handle,
        transferRef
      );
      setConfirmedTicket(ticket);
      onTicketIssued(ticket);
      return;
    }

    const receipt: DonationReceipt = {
      referenceCode: generateDonationReference(),
      itemTitleAr: activeSelection.titleAr,
      itemTitleEn: activeSelection.titleEn,
      amountEgp: activeSelection.amountEgp,
      instapayHandle: selectedAccount.handle,
      transferReference: transferRef.trim() || undefined,
      confirmedAtIso: new Date().toISOString(),
    };
    setConfirmedReceipt(receipt);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="instapay-checkout-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-start sm:items-center justify-center p-3 sm:p-6"
    >
      <div className="relative w-full max-w-3xl bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-4">
        {/* Top Modal Header */}
        <div className="px-5 sm:px-7 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4 no-print">
          <div>
            <h2
              id="instapay-checkout-title"
              className="text-lg sm:text-xl font-extrabold text-slate-900"
            >
              {copy.paymentTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {copy.paymentSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer shrink-0"
            aria-label={copy.paymentBackBtn}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7">
          {/* Post-Confirmation: Charity Draw Raffle Ticket */}
          {confirmedTicket ? (
            <div className="space-y-5">
              <RaffleTicketCard ticket={confirmedTicket} lang={lang} printable />
              <div className="flex justify-end no-print">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  {copy.receiptDoneBtn}
                </button>
              </div>
            </div>
          ) : confirmedReceipt ? (
            /* Post-Confirmation: Winter Aid / Custom Donation Receipt */
            <div className="py-6 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-blue-700" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  {copy.receiptThankYou}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {copy.receiptSubtitle}
                </p>
              </div>

              <div className="max-w-md mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-5 text-start space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-600">{copy.receiptRefLabel}</span>
                  <span className="font-bold text-blue-800 font-mono-nums">
                    {confirmedReceipt.referenceCode}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-600">{copy.paymentItemLabel}</span>
                  <span className="font-bold text-slate-900">
                    {lang === 'ar'
                      ? confirmedReceipt.itemTitleAr
                      : confirmedReceipt.itemTitleEn}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-600">{copy.paymentAmountLabel}</span>
                  <span className="font-extrabold text-slate-900 tabular-nums">
                    {confirmedReceipt.amountEgp.toLocaleString('en-US')} {copy.currency}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-600">{copy.receiptAccountLabel}</span>
                  <span className="font-semibold text-slate-800 font-mono-nums" dir="ltr">
                    {confirmedReceipt.instapayHandle}
                  </span>
                </div>
                {confirmedReceipt.transferReference && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-600">
                      {lang === 'ar' ? 'مرجع التحويل' : 'Transfer Note'}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {confirmedReceipt.transferReference}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer"
              >
                {copy.receiptDoneBtn}
              </button>
            </div>
          ) : (
            /* Active InstaPay Payment Screen */
            <div className="space-y-6">
              {/* Top Donation Summary Banner */}
              <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-blue-700">
                    {copy.paymentItemLabel}
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-slate-900">
                    {itemTitle}
                  </div>
                  {activeSelection.participant && (
                    <div className="text-xs sm:text-sm text-slate-700">
                      <span className="font-semibold">{copy.paymentParticipantLabel}: </span>
                      <span>{activeSelection.participant.fullName}</span>
                    </div>
                  )}
                  {!selection && (
                    <div className="pt-2 flex items-center gap-2">
                      <label
                        htmlFor="modal-custom-egp"
                        className="text-xs font-semibold text-slate-700"
                      >
                        {copy.customLabel}:
                      </label>
                      <input
                        id="modal-custom-egp"
                        type="number"
                        min="1"
                        value={customNavAmount}
                        onChange={(e) => setCustomNavAmount(e.target.value)}
                        className="w-28 px-2.5 py-1 text-sm font-bold bg-white border border-blue-300 rounded-lg tabular-nums"
                      />
                    </div>
                  )}
                </div>

                <div className="sm:text-end shrink-0">
                  <div className="text-xs font-semibold text-blue-700">
                    {copy.paymentAmountLabel}
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-900 tabular-nums">
                    {activeSelection.amountEgp.toLocaleString('en-US')}{' '}
                    <span className="text-base font-bold">{copy.currency}</span>
                  </div>
                </div>
              </div>

              {/* Two Selectable Side-by-Side InstaPay Account Cards */}
              <div className="space-y-2.5">
                <div className="text-sm font-bold text-slate-800">
                  {copy.paymentSelectAccount}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INSTAPAY_ACCOUNTS.map((account) => {
                    const isSelected = account.id === selectedAccount.id;
                    return (
                      <button
                        key={account.id}
                        type="button"
                        onClick={() => setSelectedAccountId(account.id)}
                        className={`text-start p-4 rounded-xl border-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-blue-700 bg-blue-50/70 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold text-blue-700">
                            {lang === 'ar' ? account.labelAr : account.labelEn}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'border-blue-700 bg-blue-700'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </span>
                        </div>
                        <div
                          className="text-sm sm:text-base font-extrabold text-slate-900 font-mono-nums"
                          dir="ltr"
                        >
                          {account.handle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected InstaPay Payment Details + QR Code */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
                {/* Direct Pay Button, Raw URL, & Copyable Handle */}
                <div className="md:col-span-7 space-y-4">
                  {/* Prominent Primary Blue Direct Anchor Button */}
                  <a
                    href={selectedAccount.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleInstaPayButtonClick}
                    className="w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-3 text-sm sm:text-base font-extrabold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <span>{copy.paymentInstantBtn}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>

                  {/* Clickable Raw URL Link Right Underneath */}
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-600">
                      {copy.paymentDirectLinkLabel}
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2">
                      <a
                        href={selectedAccount.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="text-xs sm:text-sm font-semibold text-blue-700 hover:underline truncate font-mono-nums"
                      >
                        {selectedAccount.url}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyText(selectedAccount.url, 'url')}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedUrl ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-700" />
                            <span>{copy.paymentCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{copy.paymentCopy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Copyable Handle Box */}
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-600">
                      {copy.paymentHandleLabel}
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2.5">
                      <span
                        dir="ltr"
                        className="text-sm sm:text-base font-extrabold text-slate-900 font-mono-nums select-all"
                      >
                        {selectedAccount.handle}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(selectedAccount.handle, 'handle')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedHandle ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-700" />
                            <span>{copy.paymentCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{copy.paymentCopy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Scannable QR Code with Offline Fallback */}
                <div className="md:col-span-5 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-4 text-center">
                  <div className="text-xs font-bold text-slate-700 mb-3">
                    {copy.paymentQrTitle}
                  </div>
                  {!qrFailed ? (
                    <img
                      src={qrImageUrl}
                      alt={`InstaPay QR Code - ${selectedAccount.handle}`}
                      width={180}
                      height={180}
                      referrerPolicy="no-referrer"
                      onError={() => setQrFailed(true)}
                      className="w-44 h-44 object-contain rounded-lg border border-slate-100"
                    />
                  ) : (
                    <div className="w-44 h-44 rounded-lg bg-slate-50 border border-dashed border-slate-300 flex flex-col items-center justify-center p-3 text-slate-600">
                      <QrCode className="w-10 h-10 text-blue-700 mb-2" />
                      <p className="text-[11px] leading-snug">{copy.paymentQrOffline}</p>
                    </div>
                  )}
                  <span
                    dir="ltr"
                    className="mt-2.5 text-xs font-semibold text-slate-500 font-mono-nums"
                  >
                    {selectedAccount.handle}
                  </span>
                </div>
              </div>

              {/* Transfer Reference Input + Confirm Donation Button */}
              <form
                onSubmit={handleConfirmDonation}
                className="pt-2 border-t border-slate-200 space-y-4"
              >
                <div>
                  <label
                    htmlFor="transfer-reference-input"
                    className="block text-sm font-bold text-slate-800 mb-1.5"
                  >
                    {copy.paymentRefLabel}
                  </label>
                  <input
                    id="transfer-reference-input"
                    type="text"
                    value={transferRef}
                    onChange={(e) => setTransferRef(e.target.value)}
                    placeholder={copy.paymentRefPlaceholder}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                  >
                    {copy.paymentBackBtn}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm sm:text-base font-extrabold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <span>{copy.paymentConfirmBtn}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
