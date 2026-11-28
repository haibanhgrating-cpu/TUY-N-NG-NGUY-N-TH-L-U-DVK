import React, {useEffect, useRef, useState} from 'react';
import {BackToTop} from './components/BackToTop';
import {BeforeAfterSection} from './components/BeforeAfterSection';
import {ContactSection} from './components/ContactSection';
import {ContentAdminModal} from './components/ContentAdminModal';
import {FloatingContactFab} from './components/FloatingContactFab';
import {HeroSlider} from './components/HeroSlider';
import {IntroSection} from './components/IntroSection';
import {JourneySection} from './components/JourneySection';
import {SatelliteMapSection} from './components/SatelliteMapSection';
import {NewsSection} from './components/NewsSection';
import {OrganizationsSection} from './components/OrganizationsSection';
import {QrShareSection} from './components/QrShareSection';
import {RouteInfoSection} from './components/RouteInfoSection';
import {SiteFooter} from './components/SiteFooter';
import {SiteHeader} from './components/SiteHeader';
import {DEFAULT_SITE_CONTENT} from './data/defaultContent';
import {NEWS_ITEMS} from './data/siteExtras';
import type {RouteSiteContent} from './utils/contentSchema';
import type {CitizenFeedbackRecord} from './utils/feedbackValidation';

export default function App() {
  const [defaultBaseUrl, setDefaultBaseUrl] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    return '';
  });
  const [siteContent, setSiteContent] = useState<RouteSiteContent>(DEFAULT_SITE_CONTENT);
  const [feedbackList, setFeedbackList] = useState<CitizenFeedbackRecord[]>([]);
  const [loadingFeedback, setLoadingFeedback] = useState(true);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const qrSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let active = true;
    async function loadConfig() {
      try {
        const res = await fetch('/api/config');
        if (!res.ok) return;
        const cfg = (await res.json()) as {appUrl?: string};
        if (active && cfg.appUrl) {
          const currentIsLocal =
            window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
          if (currentIsLocal && !cfg.appUrl.includes('localhost')) {
            setDefaultBaseUrl(cfg.appUrl);
          } else {
            setDefaultBaseUrl(window.location.origin);
          }
        }
      } catch {
        // Fallback to window.location.origin
      }
    }

    async function loadContent() {
      try {
        const res = await fetch('/api/content');
        if (res.ok) {
          const data = (await res.json()) as {content?: RouteSiteContent};
          if (active && data.content) {
            setSiteContent(data.content);
          }
        }
      } catch {
        // Fallback to DEFAULT_SITE_CONTENT
      }
    }

    async function loadFeedback() {
      try {
        const res = await fetch('/api/feedback');
        if (res.ok) {
          const data = (await res.json()) as {items?: CitizenFeedbackRecord[]};
          if (active && Array.isArray(data.items)) {
            setFeedbackList(data.items);
          }
        }
      } catch {
        // Keep empty if offline
      } finally {
        if (active) setLoadingFeedback(false);
      }
    }

    loadConfig();
    loadContent();
    loadFeedback();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined' && siteContent.siteTitle) {
      document.title = siteContent.siteTitle;
    }
  }, [siteContent.siteTitle]);

  const handleFeedbackCreated = (item: CitizenFeedbackRecord) => {
    setFeedbackList((prev) => [item, ...prev]);
  };

  const handleFocusQr = () => {
    if (qrSectionRef.current) {
      qrSectionRef.current.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F9FC] pb-16 text-[#1C1917] sm:pb-0">
      <SiteHeader onFocusQr={handleFocusQr} contactEmail={siteContent.contactEmail} />
      <main>
        <HeroSlider content={siteContent} onFocusQr={handleFocusQr} />
        <IntroSection content={siteContent} />
        <RouteInfoSection content={siteContent} />
        <JourneySection photoStories={siteContent.photoStories} />
        <BeforeAfterSection />
        <SatelliteMapSection />
        {/* Sơ đồ điểm mốc cũ (số liệu mẫu 720 m) tạm ẩn cho tới khi có điểm mốc thật:
        <MapSection waypoints={siteContent.waypoints} /> */}
        <NewsSection items={NEWS_ITEMS} />
        <OrganizationsSection
          organizations={siteContent.organizations}
          feedbackList={feedbackList}
          loadingFeedback={loadingFeedback}
          onFeedbackCreated={handleFeedbackCreated}
        />
        <QrShareSection
          defaultBaseUrl={defaultBaseUrl}
          siteTitle={siteContent.siteTitle}
          sectionRef={qrSectionRef}
          onOpenAdmin={() => setAdminModalOpen(true)}
        />
      </main>
      <ContactSection />
      <SiteFooter content={siteContent} onFocusQr={handleFocusQr} />
      <BackToTop />
      <FloatingContactFab
        recipientEmail={siteContent.contactEmail}
        onFeedbackCreated={handleFeedbackCreated}
      />
      <ContentAdminModal
        open={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        content={siteContent}
        apiBaseUrl={defaultBaseUrl}
        onContentUpdated={setSiteContent}
      />
    </div>
  );
}
