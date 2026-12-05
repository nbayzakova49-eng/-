import { ArrowUpRight } from 'lucide-react';
import {
  CaseStudy,
  LocalizedContent,
  ServiceItem,
} from '../data/associationData';
import { ResilientImage } from './ResilientImage';

interface ServicesAndCasesProps {
  content: LocalizedContent;
  onSelectService: (service: ServiceItem) => void;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

export function ServicesAndCases({
  content,
  onSelectService,
  onSelectCaseStudy,
}: ServicesAndCasesProps) {
  return (
    <>
      {/* Section 1: Core Capabilities — Asymmetric Bento Grid */}
      <section id="services" className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-blue-800 mb-2">
              {content.servicesSection.kicker}
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {content.servicesSection.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {content.services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className={`group text-left bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-slate-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                  service.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                      <span className="font-mono text-blue-800 mr-2 tabular-nums">
                        {service.number}
                      </span>
                      {service.title}
                    </h3>
                    <ArrowUpRight
                      className="w-5 h-5 text-slate-400 group-hover:text-blue-800 transition-colors shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-500">
                    {service.deliverable}
                  </span>
                  <span className="text-xs font-semibold text-blue-800 whitespace-nowrap shrink-0 group-hover:underline underline-offset-4">
                    {content.servicesSection.actionLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Proof of Impact / Case Studies adjacent to capabilities */}
      <section
        id="projects"
        className="py-16 lg:py-24 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-800 mb-2">
                {content.projectsSection.kicker}
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                {content.projectsSection.heading}
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              {content.projectsSection.subtext}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {content.caseStudies.map((study) => (
              <article
                key={study.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                    <ResilientImage
                      src={study.image}
                      alt={study.imageAlt}
                      fallbackTitle={study.company}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs text-slate-500 mb-2">
                      {study.kicker}
                    </p>
                    <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-3 leading-snug">
                      {study.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {study.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-end justify-between gap-4">
                  <div>
                    <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                      {study.metricValue}
                    </div>
                    <div className="text-xs text-slate-500">
                      {study.metricLabel}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(study)}
                    className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] text-xs font-semibold text-blue-800 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
                  >
                    <span>{content.projectsSection.detailsBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
