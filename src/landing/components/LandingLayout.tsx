import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe } from 'lucide-react';
import '../landing.css';
import { PolicyModalType } from '../../types';
import { COMPANY_INFO } from '../../data/content';
import { trackMetaPageView } from '../config/metaPixel';
import WhatsAppButton from './WhatsAppButton';
import AuthorContactSection from './AuthorContactSection';

export interface LandingNavAnchor {
  id: string;
  label: string;
}

interface LandingLayoutProps {
  children: React.ReactNode;
  navAnchors: LandingNavAnchor[];
  whatsappMessage: string;
  serviceName: string;
  onOpenPolicy: (type: PolicyModalType) => void;
}

export default function LandingLayout({
  children,
  navAnchors,
  whatsappMessage,
  serviceName,
  onOpenPolicy,
}: LandingLayoutProps) {
  const location = useLocation();

  // GDPR-compliant Meta Pixel PageView tracking (only fires when Pixel ID is configured AND marketing consent granted)
  useEffect(() => {
    trackMetaPageView(location.pathname);

    const handleConsentUpdate = () => {
      trackMetaPageView(location.pathname);
    };

    window.addEventListener('cookie_consent_updated', handleConsentUpdate);
    return () => {
      window.removeEventListener('cookie_consent_updated', handleConsentUpdate);
    };
  }, [location.pathname]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="jp-landing-root flex flex-col">
      {/* 3-Zone Top Bar on brushed pewter-silver surface so Logo_new.png renders crisply in original deep blue & gold tones */}
      <header className="sticky top-0 z-40 border-b border-[#C9A45C]/45 bg-[#CBD3DF]/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-8 px-3.5 py-2 sm:py-2.5 sm:px-6 lg:px-8">
          {/* Zone 1: New Logo (+8% larger) with black subtitle in original deep blue & gold tones */}
          <Link
            to="/"
            aria-label="JustioPro Galvenā mājaslapa"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
          >
            <img
              src="/logo-share/Logo_new_landing.png"
              alt="JustioPro Juridiskie Pakalpojumi Logo"
              width={231}
              height={54}
              decoding="async"
              className="h-[34px] sm:h-[51px] w-auto object-contain"
            />
          </Link>

          {/* Zone 2: Concise section anchors (4 items, single-line) */}
          <nav
            aria-label="Lapas sadaļas"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#0B1F33]"
          >
            {navAnchors.slice(0, 4).map((anchor) => (
              <a
                key={anchor.id}
                href={`#${anchor.id}`}
                onClick={(e) => scrollToSection(e, anchor.id)}
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#7A591C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A45C]"
              >
                {anchor.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary WhatsApp CTA */}
          <div className="flex items-center shrink-0">
            <WhatsAppButton
              message={whatsappMessage}
              serviceName={serviceName}
              placement="header_cta"
              label="Sazināties Whatsapp"
              variant="compact"
            />
          </div>
        </div>
      </header>

      {/* Main Landing Page Content */}
      <main className="flex-grow">{children}</main>

      {/* Shared Understated Dark Graphite Author & Contact Section */}
      <AuthorContactSection
        whatsappMessage={whatsappMessage}
        serviceName={serviceName}
      />

      {/* Quiet Obsidian Footer */}
      <footer className="border-t border-white/10 bg-[#090C11] py-6 text-xs text-slate-400">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left leading-relaxed">
            <span className="font-medium text-slate-200">{COMPANY_INFO.year} @ Visas tiesības aizsargātas.</span>
            <span aria-hidden="true">·</span>
            <span>JustioPro – profesionāli juridiskie risinājumi Jūsu biznesam un ikdienai.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 py-1.5 hover:text-[#DFBE78] transition-colors whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
              <span>justiopro.lv</span>
            </Link>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="py-1.5 hover:text-[#DFBE78] transition-colors cursor-pointer whitespace-nowrap"
            >
              Privātuma politika
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenPolicy('cookies')}
              className="py-1.5 hover:text-[#DFBE78] transition-colors cursor-pointer whitespace-nowrap"
            >
              Sīkdatņu politika
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
