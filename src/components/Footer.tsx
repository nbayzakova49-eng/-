import { Language, LocalizedContent } from '../data/associationData';

interface FooterProps {
  content: LocalizedContent;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'ky', label: 'Кыргызча' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export function Footer({
  content,
  language,
  onChangeLanguage,
}: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-lg font-bold tracking-tight text-white">
              <span className="inline-flex items-center justify-center bg-white rounded-lg p-1.5 shrink-0">
                <img src="/logo.webp" alt="" width="56" height="36" className="h-9 w-auto" />
              </span>
              <span>{content.brandFull}</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {content.footer.description}
            </p>
            <div
              role="group"
              aria-label={content.hero.languageLabel}
              className="inline-flex items-center gap-1 p-1 bg-slate-800 rounded-lg"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const active = language === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => onChangeLanguage(option.code)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400 ${
                      active
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="font-semibold text-white">
              {content.footer.sectionsTitle}
            </div>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {content.nav.services}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  {content.nav.projects}
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-white transition-colors">
                  {content.nav.directory}
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-white transition-colors">
                  {content.nav.events}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  {content.nav.location}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="font-semibold text-white">
              {content.footer.officeTitle}
            </div>
            <p className="text-slate-400">{content.footer.address}</p>
            <p className="font-mono text-slate-300 tabular-nums space-x-3">
              <a href="https://wa.me/996772244459" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors whitespace-nowrap">WhatsApp +996 772 244 459</a>
              <br />
              <a href="https://wa.me/996708501411" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors whitespace-nowrap">WhatsApp +996 708 501 411</a>
            </p>
            <p className="text-slate-300 break-all">
              <a
                href="mailto:kochkorbusinnesassociation@gmail.com"
                className="hover:text-white transition-colors"
              >
                kochkorbusinnesassociation@gmail.com
              </a>
            </p>
            <p className="text-xs text-slate-500 pt-1">
              {content.footer.hours}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{content.footer.copyright}</p>
          <p>{content.footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}
