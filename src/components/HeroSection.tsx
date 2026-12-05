import { ArrowRight } from 'lucide-react';
import {
  HERO_IMAGE_SRC,
  Language,
  LocalizedContent,
} from '../data/associationData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  content: LocalizedContent;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenMembershipModal: () => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'ky', label: 'Кыргызча' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export function HeroSection({
  content,
  language,
  onChangeLanguage,
  onOpenMembershipModal,
}: HeroSectionProps) {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pt-8 lg:pb-20">
        {/* Top utility strip inside Hero: regional kicker + segmented language selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 lg:pb-10">
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            {content.hero.kicker}
          </p>

          <div
            role="group"
            aria-label={content.hero.languageLabel}
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onChangeLanguage(option.code)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Hero Split with balanced items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <h1
                className="font-bold tracking-tight text-slate-900 leading-[1.12] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                {content.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                {content.hero.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onOpenMembershipModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-sm sm:text-base font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#directory"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-slate-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800"
              >
                <span>{content.hero.secondaryLink}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={HERO_IMAGE_SRC}
                alt={content.hero.imageAlt}
                className="w-full h-full lg:h-full object-cover"
                fallbackTitle={content.hero.imageFallback}
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip immediately below the hero split */}
        <div className="mt-12 lg:mt-16 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.impactStats.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-800">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500">{stat.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
