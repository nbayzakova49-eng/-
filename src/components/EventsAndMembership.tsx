import { FormEvent, useState } from 'react';
import { Calendar, CheckCircle2, MapPin } from 'lucide-react';
import {
  BusinessEvent,
  FORUM_IMAGE_SRC,
  LocalizedContent,
} from '../data/associationData';
import { ResilientImage } from './ResilientImage';

interface EventsAndMembershipProps {
  content: LocalizedContent;
  registeredEventIds: string[];
  onRegisterEvent: (event: BusinessEvent) => void;
  selectedTierId: string;
  onSelectTierId: (id: string) => void;
}

export function EventsAndMembership({
  content,
  registeredEventIds,
  onRegisterEvent,
  selectedTierId,
  onSelectTierId,
}: EventsAndMembershipProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [sector, setSector] = useState('agro');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedApplication, setSubmittedApplication] = useState<{
    companyName: string;
    tierId: string;
  } | null>(null);

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (companyName.trim().length < 2) {
      nextErrors.companyName = content.membershipSection.errors.company;
    }
    if (contactName.trim().length < 2) {
      nextErrors.contactName = content.membershipSection.errors.director;
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanPhone)) {
      nextErrors.phone = content.membershipSection.errors.phone;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = content.membershipSection.errors.email;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmittedApplication({
      companyName: companyName.trim(),
      tierId: selectedTierId,
    });
  };

  const selectedTierName =
    content.tiers.find((t) => t.id === selectedTierId)?.name ??
    content.tiers[1]?.name ??
    '';

  const submittedTierName = submittedApplication
    ? content.tiers.find((t) => t.id === submittedApplication.tierId)?.name ??
      selectedTierName
    : '';

  return (
    <>
      {/* Section 4: Upcoming Business Events & Forum */}
      <section
        id="events"
        className="py-16 lg:py-24 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-blue-800 mb-2">
              {content.eventsSection.kicker}
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {content.eventsSection.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={FORUM_IMAGE_SRC}
                  alt={content.eventsSection.imageAlt}
                  fallbackTitle={content.eventsSection.imageFallback}
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-slate-200 border-y border-slate-200">
              {content.events.map((ev) => {
                const isRegistered = registeredEventIds.includes(ev.id);
                return (
                  <div
                    key={ev.id}
                    className="py-6 first:pt-5 last:pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                  >
                    <div className="space-y-2 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-medium text-slate-800 tabular-nums">
                          {ev.date} · {ev.time}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.format}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {ev.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="w-3.5 h-3.5 text-slate-400"
                            aria-hidden="true"
                          />
                          {ev.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-slate-500">
                          <Calendar
                            className="w-3.5 h-3.5 text-slate-400"
                            aria-hidden="true"
                          />
                          {content.eventsSection.seatsLabel}:{' '}
                          {isRegistered ? ev.seatsLeft - 1 : ev.seatsLeft}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">{ev.speaker}</p>
                    </div>

                    <div className="shrink-0">
                      {isRegistered ? (
                        <span className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg whitespace-nowrap">
                          <CheckCircle2
                            className="w-4 h-4 text-teal-700"
                            aria-hidden="true"
                          />
                          {content.eventsSection.registeredBadge}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRegisterEvent(ev)}
                          className="px-4 py-2.5 min-h-[40px] text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:border-blue-800 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
                        >
                          {content.eventsSection.registerBtn}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Membership Tiers & Validated Application Form */}
      <section
        id="join"
        className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Membership Tiers */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-medium text-blue-800 mb-2">
                  {content.membershipSection.kicker}
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  {content.membershipSection.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {content.membershipSection.description}
                </p>
              </div>

              <div className="space-y-4">
                {content.tiers.map((tier) => {
                  const isSelected = selectedTierId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onSelectTierId(tier.id)}
                      className={`w-full text-left p-5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800 ${
                        isSelected
                          ? 'bg-white border-blue-800 ring-1 ring-blue-800'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                        <span className="text-base font-bold text-slate-900">
                          {tier.name}
                        </span>
                        <span className="font-mono text-base font-semibold text-blue-800 tabular-nums">
                          {tier.monthlyFee} {content.membershipSection.perMonth}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mb-3">
                        {tier.audience} · {tier.annualNote}
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <span
                              className="text-blue-800 font-semibold"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Validated Application Form */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {submittedApplication ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {content.membershipSection.successTitle}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {content.membershipSection.successBody(
                      submittedApplication.companyName,
                      submittedTierName
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedApplication(null);
                      setCompanyName('');
                      setContactName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-2 px-5 py-2.5 min-h-[40px] text-sm font-semibold text-blue-800 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {content.membershipSection.newApplicationBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {content.membershipSection.formTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {content.membershipSection.selectedTierLabel}{' '}
                      <span className="font-semibold text-slate-800">
                        {selectedTierName}
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="join-company"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {content.membershipSection.companyLabel}
                      </label>
                      <input
                        id="join-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder={content.membershipSection.companyPlaceholder}
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800"
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="join-director"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {content.membershipSection.directorLabel}
                      </label>
                      <input
                        id="join-director"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={
                          content.membershipSection.directorPlaceholder
                        }
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800"
                      />
                      {errors.contactName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.contactName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="join-sector"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {content.membershipSection.sectorLabel}
                      </label>
                      <select
                        id="join-sector"
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800"
                      >
                        {content.membershipSection.sectorOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="join-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {content.membershipSection.phoneLabel}
                      </label>
                      <input
                        id="join-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+996 700 000 000"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 font-mono focus:outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="join-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {content.membershipSection.emailLabel}
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.kg"
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-message"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {content.membershipSection.messageLabel}
                    </label>
                    <textarea
                      id="join-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={content.membershipSection.messagePlaceholder}
                      className="w-full p-3.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 min-h-[44px] text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    {content.membershipSection.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
