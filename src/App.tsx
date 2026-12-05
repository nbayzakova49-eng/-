import { useEffect, useState } from 'react';
import { ChatWidget } from './components/ChatWidget';
import { EventsAndMembership } from './components/EventsAndMembership';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MemberDirectory } from './components/MemberDirectory';
import {
  CaseStudyModal,
  EventRsvpModal,
  MemberDetailModal,
  ServiceInquiryModal,
} from './components/Modals';
import { OfficeMapSection } from './components/OfficeMapSection';
import { ServicesAndCases } from './components/ServicesAndCases';
import {
  LOCALIZED_CONTENT,
  Language,
} from './data/associationData';

export default function App() {
  const [language, setLanguage] = useState<Language>('ky');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(
    null
  );
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [activeEventIdForRsvp, setActiveEventIdForRsvp] = useState<
    string | null
  >(null);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [selectedTierId, setSelectedTierId] = useState<string>('medium');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const content = LOCALIZED_CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.metaTitle;
  }, [language, content.metaTitle]);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const selectedService = selectedServiceId
    ? content.services.find((s) => s.id === selectedServiceId) ?? null
    : null;
  const selectedCaseStudy = selectedCaseStudyId
    ? content.caseStudies.find((c) => c.id === selectedCaseStudyId) ?? null
    : null;
  const selectedMember = selectedMemberId
    ? content.members.find((m) => m.id === selectedMemberId) ?? null
    : null;
  const activeEventForRsvp = activeEventIdForRsvp
    ? content.events.find((e) => e.id === activeEventIdForRsvp) ?? null
    : null;

  const scrollToMembershipForm = () => {
    const el = document.getElementById('join');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      const firstInput = document.getElementById('join-company');
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 400);
      }
    }
  };

  const handleConfirmEventRsvp = (eventId: string) => {
    setRegisteredEventIds((prev) =>
      prev.includes(eventId) ? prev : [...prev, eventId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        content={content}
        onOpenMembershipModal={scrollToMembershipForm}
      />

      <main className="flex-1">
        <HeroSection
          content={content}
          language={language}
          onChangeLanguage={setLanguage}
          onOpenMembershipModal={scrollToMembershipForm}
        />

        <ServicesAndCases
          content={content}
          onSelectService={(service) => setSelectedServiceId(service.id)}
          onSelectCaseStudy={(study) => setSelectedCaseStudyId(study.id)}
        />

        <MemberDirectory
          content={content}
          onSelectMember={(member) => setSelectedMemberId(member.id)}
        />

        <EventsAndMembership
          content={content}
          registeredEventIds={registeredEventIds}
          onRegisterEvent={(ev) => setActiveEventIdForRsvp(ev.id)}
          selectedTierId={selectedTierId}
          onSelectTierId={setSelectedTierId}
        />

        <OfficeMapSection content={content} language={language} />
      </main>

      <Footer
        content={content}
        language={language}
        onChangeLanguage={setLanguage}
      />

      {selectedService && (
        <ServiceInquiryModal
          content={content}
          service={selectedService}
          onClose={() => setSelectedServiceId(null)}
          onGoToMembership={scrollToMembershipForm}
        />
      )}

      {selectedCaseStudy && (
        <CaseStudyModal
          content={content}
          study={selectedCaseStudy}
          onClose={() => setSelectedCaseStudyId(null)}
          onJoinClick={scrollToMembershipForm}
        />
      )}

      {selectedMember && (
        <MemberDetailModal
          content={content}
          member={selectedMember}
          onClose={() => setSelectedMemberId(null)}
        />
      )}

      {activeEventForRsvp && (
        <EventRsvpModal
          content={content}
          event={activeEventForRsvp}
          onClose={() => setActiveEventIdForRsvp(null)}
          onConfirmRsvp={handleConfirmEventRsvp}
        />
      )}

      <ChatWidget language={language} />
    </div>
  );
}
