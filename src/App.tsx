/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { CharityTicket, CheckoutSelection, Language } from './types';
import { getIssuedTickets } from './utils/ticketStorage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { CharityDrawSection } from './components/CharityDrawSection';
import { ContactFooter } from './components/ContactFooter';
import { InstaPayCheckoutModal } from './components/InstaPayCheckoutModal';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutSelection, setCheckoutSelection] =
    useState<CheckoutSelection | null>(null);
  const [issuedTickets, setIssuedTickets] = useState<CharityTicket[]>(() =>
    getIssuedTickets()
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleSelectCheckout = (selection: CheckoutSelection) => {
    setCheckoutSelection(selection);
    setCheckoutOpen(true);
  };

  const handleOpenPaymentNav = () => {
    setCheckoutSelection(null);
    setCheckoutOpen(true);
  };

  const handleTicketIssued = (newTicket: CharityTicket) => {
    setIssuedTickets((prev) => [newTicket, ...prev]);
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900"
    >
      <Header
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        onOpenPayment={handleOpenPaymentNav}
      />

      <main className="flex-1">
        <Hero lang={lang} />

        <CatalogSection lang={lang} onSelectCheckout={handleSelectCheckout} />

        <CharityDrawSection
          lang={lang}
          issuedTickets={issuedTickets}
          onSubmitRegistration={handleSelectCheckout}
        />
      </main>

      <ContactFooter lang={lang} onOpenPayment={handleOpenPaymentNav} />

      <InstaPayCheckoutModal
        isOpen={checkoutOpen}
        lang={lang}
        selection={checkoutSelection}
        onClose={() => setCheckoutOpen(false)}
        onTicketIssued={handleTicketIssued}
      />
    </div>
  );
}
