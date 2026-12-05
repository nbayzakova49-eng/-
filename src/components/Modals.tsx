import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Users, X } from 'lucide-react';
import {
  BusinessEvent,
  CaseStudy,
  LocalizedContent,
  MemberCompany,
  ServiceItem,
} from '../data/associationData';
import { ResilientImage } from './ResilientImage';

interface ModalShellProps {
  onClose: () => void;
  titleId: string;
  children: ReactNode;
}

function ModalShell({ onClose, titleId, children }: ModalShellProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl">
        {children}
      </div>
    </div>
  );
}

export function CaseStudyModal({
  content,
  study,
  onClose,
  onJoinClick,
}: {
  content: LocalizedContent;
  study: CaseStudy;
  onClose: () => void;
  onJoinClick: () => void;
}) {
  return (
    <ModalShell onClose={onClose} titleId="case-study-modal-title">
      <div className="aspect-[16/9] w-full bg-slate-100 border-b border-slate-200 overflow-hidden relative">
        <ResilientImage
          src={study.image}
          alt={study.imageAlt}
          fallbackTitle={study.company}
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label={content.modals.closeAria}
          className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-white/95 text-slate-800 border border-slate-200 flex items-center justify-center hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs text-slate-500 mb-1.5">{study.kicker}</p>
          <h3
            id="case-study-modal-title"
            className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug"
          >
            {study.title}
          </h3>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-mono text-xl font-semibold text-blue-800 tabular-nums">
            {study.metricValue}
          </span>
          <span className="text-xs sm:text-sm text-slate-600">
            {study.metricLabel}
          </span>
        </div>

        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <div>
            <h4 className="font-semibold text-slate-900 mb-1">
              {content.modals.challengeTitle}
            </h4>
            <p>{study.challenge}</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-1">
              {content.modals.solutionTitle}
            </h4>
            <p>{study.solution}</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">
              {content.modals.outcomesTitle}
            </h4>
            <ul className="space-y-1.5">
              {study.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="text-blue-800 font-semibold"
                    aria-hidden="true"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 min-h-[40px] text-sm font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            {content.modals.closeBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onJoinClick();
            }}
            className="px-5 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer"
          >
            {content.modals.startSimilarProject}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function MemberDetailModal({
  content,
  member,
  onClose,
}: {
  content: LocalizedContent;
  member: MemberCompany;
  onClose: () => void;
}) {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [inquiryError, setInquiryError] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = senderPhone.replace(/[\s\-()]/g, '');
    if (senderName.trim().length < 2 || !/^\+?\d{9,15}$/.test(cleanPhone)) {
      setInquiryError(content.modals.b2bValidationError);
      return;
    }
    setInquiryError('');
    setInquirySent(true);
  };

  return (
    <ModalShell onClose={onClose} titleId="member-modal-title">
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500 mb-1">
              {member.sectorLabel} · {content.modals.foundedLabel}:{' '}
              {member.foundedYear}
            </p>
            <h3
              id="member-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900"
            >
              {member.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.modals.closeAria}
            className="w-10 h-10 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {member.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
          <div>
            <div className="text-xs text-slate-500">
              {content.modals.directorLabel}
            </div>
            <div className="font-semibold text-slate-900 mt-0.5">
              {member.director}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">
              {content.modals.capacityLabel}
            </div>
            <div className="font-mono font-medium text-slate-900 tabular-nums mt-0.5">
              {member.capacity}
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <span>{member.location}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 font-mono tabular-nums">
            <Users className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <span>
              {member.employees} {content.modals.employeesUnit}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 font-mono tabular-nums">
            <Phone className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <a
              href={`tel:${member.phone.replace(/\s/g, '')}`}
              className="hover:text-blue-800"
            >
              {member.phone}
            </a>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <a href={`mailto:${member.email}`} className="hover:text-blue-800 truncate">
              {member.email}
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200">
          {inquirySent ? (
            <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg flex items-center gap-3 text-sm text-teal-900">
              <CheckCircle2
                className="w-5 h-5 text-teal-700 shrink-0"
                aria-hidden="true"
              />
              <span>{content.modals.b2bSent(member.name)}</span>
            </div>
          ) : (
            <form onSubmit={handleInquiry} className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">
                {content.modals.b2bTitle}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={content.modals.yourNamePlaceholder}
                  aria-label={content.modals.yourNamePlaceholder}
                  className="h-10 px-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-800"
                />
                <input
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder={content.modals.yourPhonePlaceholder}
                  aria-label={content.modals.yourPhonePlaceholder}
                  className="h-10 px-3 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:border-blue-800"
                />
              </div>
              {inquiryError && (
                <p className="text-xs text-red-700">{inquiryError}</p>
              )}
              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  {content.modals.closeBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 min-h-[40px] text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer"
                >
                  {content.modals.sendInquiryBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </ModalShell>
  );
}

export function EventRsvpModal({
  content,
  event,
  onClose,
  onConfirmRsvp,
}: {
  content: LocalizedContent;
  event: BusinessEvent;
  onClose: () => void;
  onConfirmRsvp: (eventId: string) => void;
}) {
  const [participantName, setParticipantName] = useState('');
  const [participantPhone, setParticipantPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = participantPhone.replace(/[\s\-()]/g, '');
    if (participantName.trim().length < 2 || !/^\+?\d{9,15}$/.test(cleanPhone)) {
      setError(content.modals.rsvpValidationError);
      return;
    }
    onConfirmRsvp(event.id);
    onClose();
  };

  return (
    <ModalShell onClose={onClose} titleId="event-rsvp-title">
      <div className="p-6 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-blue-800 tabular-nums mb-1">
              {event.date} · {event.time}
            </p>
            <h3
              id="event-rsvp-title"
              className="text-lg sm:text-xl font-bold text-slate-900 leading-snug"
            >
              {event.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.modals.closeAria}
            className="w-10 h-10 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-slate-600">
          {event.location} · {content.modals.rsvpSpeakerPrefix} {event.speaker}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {content.modals.rsvpNameLabel}
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              placeholder={content.modals.rsvpNamePlaceholder}
              className="w-full h-11 px-3.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-800"
            />
          </div>

          <div>
            <label
              htmlFor="rsvp-phone"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {content.modals.rsvpPhoneLabel}
            </label>
            <input
              id="rsvp-phone"
              type="tel"
              value={participantPhone}
              onChange={(e) => setParticipantPhone(e.target.value)}
              placeholder="+996 700 000 000"
              className="w-full h-11 px-3.5 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:border-blue-800"
            />
          </div>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              {content.modals.rsvpCancelBtn}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer"
            >
              {content.modals.rsvpConfirmBtn}
            </button>
          </div>
        </form>
      </div>
    </ModalShell>
  );
}

export function ServiceInquiryModal({
  content,
  service,
  onClose,
  onGoToMembership,
}: {
  content: LocalizedContent;
  service: ServiceItem;
  onClose: () => void;
  onGoToMembership: () => void;
}) {
  return (
    <ModalShell onClose={onClose} titleId="service-modal-title">
      <div className="p-6 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-blue-800 tabular-nums mb-1">
              {service.number} {content.modals.serviceKickerSuffix}
            </p>
            <h3
              id="service-modal-title"
              className="text-xl font-bold text-slate-900 leading-snug"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.modals.closeAria}
            className="w-10 h-10 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {service.summary}
        </p>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600">
          <span className="font-semibold text-slate-900 block mb-1">
            {content.modals.serviceDeliverablesTitle}
          </span>
          {service.deliverable}
        </div>

        <div className="pt-2 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            {content.modals.closeBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToMembership();
            }}
            className="px-5 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer"
          >
            {content.modals.serviceCtaBtn}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
