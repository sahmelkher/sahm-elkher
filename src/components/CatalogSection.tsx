import React, { useState } from 'react';
import { HeartHandshake, Package, ShoppingBag } from 'lucide-react';
import { CheckoutSelection, DonationCategory, DonationItem, Language } from '../types';
import { DONATION_ITEMS, UI_COPY } from '../data/content';
import { ApparelStudioIllustration } from './BrandIcons';

interface CatalogSectionProps {
  lang: Language;
  onSelectCheckout: (selection: CheckoutSelection) => void;
}

const CUSTOM_PRESETS = [100, 300, 500, 1000];

export function CatalogSection({ lang, onSelectCheckout }: CatalogSectionProps) {
  const copy = UI_COPY[lang];
  const [activeCategory, setActiveCategory] = useState<DonationCategory>('all');
  const [customAmount, setCustomAmount] = useState<string>('300');
  const [customError, setCustomError] = useState<string>('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'all'
      ? DONATION_ITEMS
      : DONATION_ITEMS.filter((item) => item.category === activeCategory);

  const showCustomCard = activeCategory === 'all' || activeCategory === 'relief';

  const handleDonateItem = (item: DonationItem) => {
    onSelectCheckout({
      kind: 'item',
      titleAr: item.titleAr,
      titleEn: item.titleEn,
      amountEgp: item.priceEgp,
    });
  };

  const handleDonateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(customAmount);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setCustomError(copy.customError);
      return;
    }
    setCustomError('');
    onSelectCheckout({
      kind: 'custom',
      titleAr: copy.customTitle,
      titleEn: UI_COPY.en.customTitle,
      amountEgp: Math.round(parsed * 100) / 100,
    });
  };

  const categoryTabs: { key: DonationCategory; label: string }[] = [
    { key: 'all', label: copy.categories.all },
    { key: 'blankets_heaters', label: copy.categories.blankets_heaters },
    { key: 'clothing', label: copy.categories.clothing },
    { key: 'relief', label: copy.categories.relief },
  ];

  return (
    <section id="catalog" className="py-14 sm:py-20 bg-slate-50 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {copy.catalogTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {copy.catalogSubtitle}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصنيفات التبرع' : 'Donation Categories'}
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl self-start lg:self-auto"
          >
            {categoryTabs.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const title = lang === 'ar' ? item.titleAr : item.titleEn;
            const desc = lang === 'ar' ? item.descriptionAr : item.descriptionEn;
            const categoryLabel = copy.categoryNames[item.category];
            const isBroken = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Uniform 4:3 visual container */}
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                  {item.imageUrl && !isBroken ? (
                    <img
                      src={item.imageUrl}
                      alt={title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : item.illustrationKey ? (
                    <ApparelStudioIllustration variant={item.illustrationKey} />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-slate-100 flex flex-col items-center justify-center p-6 text-center">
                      <Package className="w-10 h-10 text-blue-700 mb-2" />
                      <span className="text-sm font-semibold text-slate-700">{title}</span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-blue-700">
                      {categoryLabel}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                  </div>

                  {/* Price & CTA Baseline */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xl font-extrabold text-slate-900 tabular-nums">
                        {item.priceEgp.toLocaleString('en-US')}
                      </span>{' '}
                      <span className="text-sm font-semibold text-slate-600">
                        {copy.currency}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDonateItem(item)}
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <ShoppingBag className="w-4 h-4 shrink-0" />
                      <span>{copy.donateBtn}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Custom Amount Donation Card */}
          {showCustomCard && (
            <article className="bg-white border border-blue-200 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="aspect-[4/3] w-full bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 p-6 flex flex-col justify-between text-white border-b border-blue-950/20">
                <div className="flex items-center justify-between">
                  <HeartHandshake className="w-9 h-9 text-amber-400" />
                  <span className="text-xs font-semibold text-blue-200 font-mono-nums">
                    EGP · InstaPay
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-blue-200">{copy.customCategory}</div>
                  <h3 className="text-xl font-extrabold">{copy.customTitle}</h3>
                </div>
              </div>

              <form
                onSubmit={handleDonateCustom}
                className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {copy.customDesc}
                  </p>

                  {/* Quick Amount Presets */}
                  <div className="grid grid-cols-4 gap-2">
                    {CUSTOM_PRESETS.map((preset) => {
                      const active = Number(customAmount) === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setCustomAmount(String(preset));
                            setCustomError('');
                          }}
                          className={`py-2 text-xs font-bold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                            active
                              ? 'bg-blue-50 border-blue-600 text-blue-800'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {preset}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="custom-egp-input"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {copy.customLabel}
                    </label>
                    <input
                      id="custom-egp-input"
                      type="number"
                      min="1"
                      step="any"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        if (customError) setCustomError('');
                      }}
                      placeholder={copy.customPlaceholder}
                      className="w-full min-h-[42px] px-3.5 py-2 text-base font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 tabular-nums"
                    />
                    {customError && (
                      <p role="alert" className="text-xs font-semibold text-red-600 mt-1.5">
                        {customError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <HeartHandshake className="w-4 h-4 shrink-0" />
                    <span>{copy.donateBtn}</span>
                  </button>
                </div>
              </form>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
