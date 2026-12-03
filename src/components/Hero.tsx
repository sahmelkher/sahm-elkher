import React, { useState } from 'react';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { HERO_IMAGE_PATH, UI_COPY } from '../data/content';

interface HeroProps {
  lang: Language;
}

export function Hero({ lang }: HeroProps) {
  const copy = UI_COPY[lang];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-sm font-semibold text-blue-700 tracking-normal">
                {copy.heroKicker}
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 leading-[1.2]"
                style={{ textWrap: 'balance' }}
              >
                {copy.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {copy.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowDown className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href="#charity-draw"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm sm:text-base font-bold text-slate-800 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>{copy.heroSecondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Clean unboxed trust strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              {copy.heroStats.map((stat) => (
                <div key={stat.value} className="space-y-1">
                  <div className="text-lg sm:text-xl font-extrabold text-blue-800 font-mono-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt={
                    lang === 'ar'
                      ? 'متطوعو سهم الخير يجهزون البطانيات الشتوية وكراتين الإغاثة'
                      : 'Sahm Elkher volunteers preparing winter blankets and relief boxes'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 flex flex-col items-center justify-center p-8 text-center text-white">
                  <ShieldCheck className="w-12 h-12 text-amber-400 mb-3" />
                  <p className="text-xl font-bold">{copy.brandFull}</p>
                  <p className="text-sm text-blue-100 mt-1 max-w-md">{copy.slogan}</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent p-5 sm:p-6">
                <p className="text-sm font-semibold text-white/95">
                  {copy.slogan}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
