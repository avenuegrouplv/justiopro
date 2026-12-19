import React from 'react';
import { Mail, MapPin, Phone, Scale, Clock, Languages, UserRound } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

/**
 * Vienota "Par mums" / juristu profilu un kontaktinformācijas sadaļa mērķlapu noslēgumā.
 * Kad būs pieejams portreta foto, norādiet faila ceļu `AUTHOR_PHOTO_URL` (piem., '/kaspars-linters.webp').
 */
export const AUTHOR_PHOTO_URL = '';
export const SECOND_LAWYER_PHOTO_URL = '';

interface AuthorContactSectionProps {
  whatsappMessage: string;
  serviceName: string;
}

export default function AuthorContactSection({
  whatsappMessage,
  serviceName,
}: AuthorContactSectionProps) {
  return (
    <section
      id="par-mums"
      className="border-t border-white/10 bg-[#141820] py-12 sm:py-16 text-slate-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
            JustioPro komanda
          </div>
          <h2 className="jp-landing-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            Par mums
          </h2>
        </div>

        {/* Divas vienāda izmēra profila kartītes horizontāli blakus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* 1. Kartiņa: Mag. iur. Kaspars Linters */}
          <article className="h-full flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1D222D] p-5 sm:p-6 shadow-lg space-y-5">
            <div className="space-y-5 flex-1 flex flex-col">
              {/* Foto rāmītis (+8% lielāks: 104px / 121px) un vārds zem foto */}
              <div className="flex flex-col items-center text-center gap-3.5 pb-4 border-b border-white/10">
                {AUTHOR_PHOTO_URL ? (
                  <div className="h-[104px] w-[104px] sm:h-[121px] sm:w-[121px] overflow-hidden rounded-full border-2 border-[#C9A45C]/60 bg-[#161A22] shadow-md shrink-0">
                    <img
                      src={AUTHOR_PHOTO_URL}
                      alt="Mag. iur. Kaspars Linters — JustioPro jurists"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <div
                    aria-label="Apaļš portreta foto vietturis — Mag. iur. Kaspars Linters"
                    className="flex h-[104px] w-[104px] sm:h-[121px] sm:w-[121px] flex-col items-center justify-center gap-1 overflow-hidden rounded-full border-2 border-[#C9A45C]/45 bg-gradient-to-b from-[#2A3140] to-[#171B24] p-2 text-center shadow-md shrink-0"
                  >
                    <Scale className="h-5 w-5 text-[#DFBE78]" aria-hidden="true" />
                    <div className="jp-landing-display text-sm font-semibold tracking-wider text-white leading-none">
                      KL
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-slate-400 leading-none">
                      Foto
                    </div>
                  </div>
                )}

                <h3 className="jp-landing-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  Mag. iur. Kaspars Linters
                </h3>
              </div>

              {/* Specializācija un pieredzes apraksts */}
              <div className="space-y-2.5 text-xs sm:text-sm font-light leading-relaxed text-slate-300 flex-1">
                <p className="text-slate-200">
                  <span className="font-semibold text-[#DFBE78]">Specializācija:</span>{' '}
                  civiltiesības, līgumtiesības, komerctiesības un korporatīvās tiesības, e-komercijas uzņēmumu juridiskā apkalpošana, parādu piedziņa, nekustamo īpašumu darījumi un normatīvās atbilstības (Compliance) jautājumi.
                </p>
                <p>
                  Vairāk nekā 20 gadu pieredze juridiskajā darbā, konsultējot uzņēmumus un privātpersonas civiltiesību, līgumtiesību un komerctiesību jautājumos, tostarp nodrošinot juridisko apkalpošanu e-komercijas uzņēmumiem.
                </p>
                <p>
                  Profesionālā specializācija ietver līgumu sagatavošanu, izvērtēšanu un saskaņošanu, uzņēmumu korporatīvo jautājumu risināšanu, juridisko izpēti (<em>Due Diligence</em>), uzņēmumu ikdienas juridisko jautājumu risināšanu, izsniegto kredītu apkalpošanas jautājumus, kā arī strīdu risināšanu ārpustiesas un tiesas ceļā.
                </p>
              </div>

              {/* Kontaktinformācijas un darba kārtības lauki */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm pt-1">
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5">
                  <Languages className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Saziņas valodas
                    </div>
                    <div className="font-medium text-slate-100 text-xs">
                      latviešu, krievu, angļu
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5">
                  <MapPin className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Tikšanās
                    </div>
                    <div className="font-medium text-slate-100 text-xs">
                      attālināti vai klienta birojā
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5">
                  <Clock className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Darba laiks
                    </div>
                    <div className="font-medium text-slate-100 text-xs jp-landing-numerals">
                      P.–Pk. 09.00–18.00
                    </div>
                  </div>
                </div>

                <a
                  href="tel:+37126841758"
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5 transition-colors hover:border-[#C9A45C]/60"
                >
                  <Phone className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Tālrunis
                    </div>
                    <div className="font-semibold text-white jp-landing-numerals truncate">
                      +371 26 841 758
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:info@justiopro.lv"
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5 transition-colors hover:border-[#C9A45C]/60 sm:col-span-2"
                >
                  <Mail className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      E-pasts
                    </div>
                    <div className="font-semibold text-white truncate">info@justiopro.lv</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                message={whatsappMessage}
                serviceName={serviceName}
                placement="author_contact_section"
                label="Sazināties WhatsApp"
                variant="compact"
                className="w-full sm:w-auto py-2.5 px-4"
              />
            </div>
          </article>

          {/* 2. Kartiņa: Otrā profila sagatave identiskā formā */}
          <article className="h-full flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1D222D] p-5 sm:p-6 shadow-lg space-y-5">
            <div className="space-y-5 flex-1 flex flex-col">
              {/* Foto rāmītis (+8% lielāks: 104px / 121px) un vārds zem foto */}
              <div className="flex flex-col items-center text-center gap-3.5 pb-4 border-b border-white/10">
                {SECOND_LAWYER_PHOTO_URL ? (
                  <div className="h-[104px] w-[104px] sm:h-[121px] sm:w-[121px] overflow-hidden rounded-full border-2 border-[#C9A45C]/60 bg-[#161A22] shadow-md shrink-0">
                    <img
                      src={SECOND_LAWYER_PHOTO_URL}
                      alt="Vārds, uzvārds — JustioPro jurists"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <div
                    aria-label="Apaļš portreta foto vietturis — Vārds, uzvārds"
                    className="flex h-[104px] w-[104px] sm:h-[121px] sm:w-[121px] flex-col items-center justify-center gap-1 overflow-hidden rounded-full border-2 border-[#C9A45C]/45 bg-gradient-to-b from-[#2A3140] to-[#171B24] p-2 text-center shadow-md shrink-0"
                  >
                    <UserRound className="h-5 w-5 text-[#DFBE78]" aria-hidden="true" />
                    <div className="text-[9px] uppercase tracking-wider text-slate-400 leading-none">
                      Foto
                    </div>
                  </div>
                )}

                <h3 className="jp-landing-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  Vārds, uzvārds
                </h3>
              </div>

              {/* Specializācija (tukša vieta sagatavei) */}
              <div className="space-y-2.5 text-xs sm:text-sm font-light leading-relaxed text-slate-300 flex-1">
                <p className="text-slate-200 min-h-[4.5rem]">
                  <span className="font-semibold text-[#DFBE78]">Specializācija:</span>{' '}
                </p>
              </div>

              {/* Identiska kontaktinformācijas un darba kārtības lauku forma */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm pt-1">
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5">
                  <Languages className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Saziņas valodas
                    </div>
                    <div className="font-medium text-slate-100 text-xs">
                      latviešu, krievu, angļu
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5">
                  <MapPin className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Tikšanās
                    </div>
                    <div className="font-medium text-slate-100 text-xs">
                      attālināti vai klienta birojā
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5">
                  <Clock className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Darba laiks
                    </div>
                    <div className="font-medium text-slate-100 text-xs jp-landing-numerals">
                      P.–Pk. 09.00–18.00
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5">
                  <Phone className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Tālrunis
                    </div>
                    <div className="font-semibold text-white jp-landing-numerals min-h-[1.25rem]">
                      {'\u00A0'}
                    </div>
                  </div>
                </div>

                <a
                  href="mailto:info@justiopro.lv"
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#252C3A] px-3.5 py-2.5 transition-colors hover:border-[#C9A45C]/60 sm:col-span-2"
                >
                  <Mail className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      E-pasts
                    </div>
                    <div className="font-semibold text-white truncate">info@justiopro.lv</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                message={whatsappMessage}
                serviceName={serviceName}
                placement="author_contact_section_second"
                label="Sazināties WhatsApp"
                variant="compact"
                className="w-full sm:w-auto py-2.5 px-4"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
