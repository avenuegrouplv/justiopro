import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/whatsapp';
import { trackMetaWhatsAppClick } from '../config/metaPixel';

interface WhatsAppButtonProps {
  message: string;
  serviceName: string;
  placement: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'secondaryLight' | 'compact' | 'floating';
  className?: string;
  phoneNumber?: string;
}

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.07c-.24.69-1.41 1.31-1.95 1.39-.51.07-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.96-1.28-4.89-4.27-5.04-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.13.07.72-.17 1.41z" />
    </svg>
  );
}

export default function WhatsAppButton({
  message,
  serviceName,
  placement,
  label = 'Sazināties Whatsapp',
  variant = 'primary',
  className = '',
  phoneNumber,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message, phoneNumber);
  const forceFullWidth = className.includes('w-full');

  const handleClick = () => {
    trackMetaWhatsAppClick(serviceName, placement);
  };

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="Sazināties WhatsApp"
        title="Sazināties WhatsApp"
        className={`jp-landing-wa-floating inline-flex items-center justify-center gap-2 rounded-full h-12 w-12 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5 ring-1 ring-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DA851] ${className}`}
      >
        <WhatsAppIcon className="h-6 w-6 sm:h-5 sm:w-5 shrink-0" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    );
  }

  if (variant === 'compact') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`jp-landing-wa-btn inline-flex min-h-[40px] items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] ${className}`}
      >
        <WhatsAppIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  if (variant === 'secondary' || variant === 'secondaryLight') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`jp-landing-secondary-btn inline-flex w-full ${
          forceFullWidth ? 'whitespace-normal' : 'sm:w-auto sm:whitespace-nowrap shrink-0'
        } items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] ${className}`}
      >
        <WhatsAppIcon className="h-4 w-4 text-[#DFBE78] shrink-0" />
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 text-[#DFBE78] shrink-0" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`jp-landing-wa-btn inline-flex w-full ${
        forceFullWidth ? 'whitespace-normal' : 'sm:w-auto sm:whitespace-nowrap shrink-0'
      } items-center justify-center gap-2.5 rounded-xl px-5 sm:px-6 py-3.5 text-sm sm:text-base font-bold text-center shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" />
    </a>
  );
}
