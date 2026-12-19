/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useState} from 'react';
import {ArrowLeft, MessageCircle} from 'lucide-react';
import {CaseDetailModal} from './components/CaseDetailModal';
import {CaseEvaluatorModal} from './components/CaseEvaluatorModal';
import {CommitmentAndTestimonials} from './components/CommitmentAndTestimonials';
import {CookieConsentBanner} from './components/CookieConsentBanner';
import {CookiePreferencesModal} from './components/CookiePreferencesModal';
import {FaqSection} from './components/FaqSection';
import {FinalCTA} from './components/FinalCTA';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {InteractiveJusticeSection} from './components/InteractiveJusticeSection';
import {LegalCenterModal} from './components/LegalCenterModal';
import {LegalProcess} from './components/LegalProcess';
import {PracticeAreas} from './components/PracticeAreas';
import {Reveal} from './components/Reveal';
import {WhyChooseUs} from './components/WhyChooseUs';
import {ConsentProvider, useConsent} from './context/ConsentContext';
import {ThemeProvider} from './context/ThemeContext';
import {buildWhatsAppUrl, FIRM_INFO, type PracticeArea} from './data/legalData';
import {trackEvent} from './lib/analytics';

const LEGAL_TITLE_MAP = {
  privacy: 'Política de Privacidad',
  terms: 'Términos y Condiciones',
  arco: 'Derechos ARCO (Ley 25.326)',
  audit: 'Auditoría y Cumplimiento',
} as const;

const BASE_TITLE =
  'Estudio Jurídico Mario Femenia | Abogados en Resistencia, Chaco';

function SeoMetadataSync() {
  const {activeLegalView} = useConsent();

  useEffect(() => {
    const canonicalHref = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalHref;
  }, []);

  useEffect(() => {
    document.title = activeLegalView
      ? `${LEGAL_TITLE_MAP[activeLegalView]} | ${FIRM_INFO.fullName}`
      : BASE_TITLE;
  }, [activeLegalView]);

  return null;
}

function NotFoundView() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <main
      id="contenido-principal"
      className="flex min-h-[75vh] flex-col items-center justify-center bg-[#F6F2EA] px-4 py-28 text-center text-[#1C1A17] dark:bg-[#121316] dark:text-[#F2EDE4]"
    >
      <p className="text-xs font-medium tracking-[0.2em] text-[#8C6823] uppercase dark:text-[#C6A156]">
        Error 404
      </p>
      <h1 className="font-display mt-3 text-4xl font-medium text-[#1C1A17] sm:text-5xl dark:text-[#FAF8F3]">
        Página no encontrada
      </h1>
      <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#4E4942] dark:text-[#C4BEB3]">
        La dirección solicitada no existe o fue movida. Podés volver a la página
        principal del {FIRM_INFO.fullName} o contactarnos directamente por
        WhatsApp.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-[2px] bg-[#181A1D] px-5 py-3 text-sm font-medium text-[#F6F2EA] transition-colors hover:bg-[#2A2E33] dark:bg-[#C6A156] dark:text-[#181A1D] dark:hover:bg-[#D7B670]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al inicio</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[2px] border border-[#1C1A17]/25 bg-[#FAF8F3] px-5 py-3 text-sm font-medium text-[#1C1A17] transition-colors hover:border-[#8C6823] dark:border-[#FAF8F3]/22 dark:bg-[#1E2126] dark:text-[#F2EDE4] dark:hover:border-[#C6A156]"
        >
          <MessageCircle className="h-4 w-4 text-[#8C6823] dark:text-[#C6A156]" aria-hidden="true" />
          <span>Consultar por WhatsApp</span>
        </a>
      </div>
    </main>
  );
}

export default function App() {
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const [evaluatorOpen, setEvaluatorOpen] = useState(false);

  const isUnknownPath =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  const handleSelectArea = useCallback((area: PracticeArea) => {
    setSelectedArea(area);
    trackEvent('practice_area_open', {area_id: area.id});
  }, []);

  return (
    <ThemeProvider>
      <ConsentProvider>
        <SeoMetadataSync />
        <div className="min-h-screen bg-[#F6F2EA] text-[#1C1A17] transition-colors duration-200 dark:bg-[#121316] dark:text-[#F2EDE4]">
          {/* WCAG 2.2 Skip Navigation Link */}
          <a
            href="#contenido-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[2px] focus:bg-[#181A1D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F6F2EA]"
          >
            Saltar al contenido principal
          </a>

          <Header />

          {isUnknownPath ? (
            <NotFoundView />
          ) : (
            <main id="contenido-principal">
              <Hero onOpenEvaluator={() => setEvaluatorOpen(true)} />
              <Reveal>
                <PracticeAreas onSelectArea={handleSelectArea} />
              </Reveal>
              <Reveal>
                <LegalProcess />
              </Reveal>
              <InteractiveJusticeSection />
              <Reveal>
                <WhyChooseUs />
              </Reveal>
              <Reveal>
                <CommitmentAndTestimonials />
              </Reveal>
              <Reveal>
                <FaqSection />
              </Reveal>
              <Reveal>
                <FinalCTA />
              </Reveal>
            </main>
          )}

          <Footer onSelectArea={handleSelectArea} />
          <FloatingWhatsApp />

          <CookieConsentBanner />
          <CookiePreferencesModal />
          <LegalCenterModal />

          <CaseDetailModal
            area={selectedArea}
            onClose={() => setSelectedArea(null)}
          />
          <CaseEvaluatorModal
            open={evaluatorOpen}
            onClose={() => setEvaluatorOpen(false)}
          />
        </div>
      </ConsentProvider>
    </ThemeProvider>
  );
}
