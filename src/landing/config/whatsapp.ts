/**
 * Centralizēta WhatsApp Business konfigurācija visām reklāmas mērķlapām.
 *
 * SVARĪGI: Aizvietojiet `phoneNumber` ar īsto WhatsApp Business tālruņa numuru
 * starptautiskajā formātā bez "+" un atstarpēm (piemēram: "37126841758").
 */
export const WHATSAPP_CONFIG = {
  // Vietturis — nomainiet uz īsto WhatsApp numuru pirms reklāmas palaišanas
  phoneNumber: '37100000000',
  isPlaceholder: true,
};

export const LANDING_WHATSAPP_MESSAGES = {
  debtRecovery:
    'Labdien! Vēlos saņemt konsultāciju par parādu vai zaudējumu piedziņu ar JustioPro.',
  usCompany:
    'Labdien! Interesē uzņēmuma dibināšana ASV (LLC reģistrācija, EIN, bankas un Stripe konts).',
  businessServices:
    'Labdien! Vēlos pieteikt konsultāciju par juridiskajiem pakalpojumiem uzņēmumam.',
} as const;

/**
 * Izveido drošu WhatsApp Business saiti ar iepriekš aizpildītu ziņojumu.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanDigits = WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encodedText}`;
}
