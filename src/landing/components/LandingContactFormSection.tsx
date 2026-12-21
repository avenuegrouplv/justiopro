import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { ContactFormData } from '../../types';

interface LandingContactFormSectionProps {
  serviceName: string;
}

/**
 * Mērķlapu iebūvētā pieteikuma forma ar identisku lauku izkārtojumu kā pamata JustioPro mājaslapā,
 * pielāgota mērķlapu tumši grafīta un zelta dizainam. Novietota tieši virs sadaļas "Par mums".
 */
export default function LandingContactFormSection({
  serviceName,
}: LandingContactFormSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    practiceArea: serviceName,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage('Lūdzu, aizpildiet visus ar sarkanu zvaigznīti (*) atzīmētos laukus.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service: serviceName,
      message: formData.message.trim(),
    };

    try {
      let response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok && (response.status === 404 || response.status === 502)) {
        try {
          const fallbackRes = await fetch('/.netlify/functions/send-email', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
          });
          if (
            fallbackRes.ok ||
            fallbackRes.status === 400 ||
            fallbackRes.status === 500
          ) {
            response = fallbackRes;
          }
        } catch {
          // turpinām ar sākotnējo atbildi
        }
      }

      let result: { success?: boolean; error?: string; message?: string } | null = null;
      try {
        result = await response.json();
      } catch {
        throw new Error(
          'Serveris neatgrieza derīgu atbildi. Lūdzu, mēģiniet vēlreiz vai sazinieties pa tālruni.'
        );
      }

      if (response.ok && result?.success) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
          practiceArea: serviceName,
        });
      } else {
        setErrorMessage(
          result?.error ||
            result?.message ||
            'Neizdevās nosūtīt ziņu. Lūdzu, mēģiniet vēlreiz vai sazinieties ar mums pa tālruni.'
        );
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      setErrorMessage(
        msg
          ? `Kļūda: ${msg}`
          : 'Neizdevās sazināties ar e-pasta serveri. Lūdzu, mēģiniet vēlreiz.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="pieteikuma-forma"
      className="jp-landing-canvas-graphite scroll-mt-20 border-t border-[#C9A45C]/30 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-8 sm:mb-10 space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
            Saziņa un konsultācijas
          </div>
          <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            Piesakiet juridisko pakalpojumu vai konsultāciju
          </h2>
          <p className="text-sm sm:text-base font-light text-slate-200 leading-relaxed">
            Rakstiet mums un mēs ar Jums sazināsimies tuvāko dažu stundu laikā
          </p>
        </div>

        <div className="jp-landing-card-obsidian mx-auto max-w-3xl rounded-3xl border-[#C9A45C]/35 p-6 sm:p-10 shadow-2xl">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C9A45C]/15 border border-[#C9A45C]/60 text-[#DFBE78] mb-5 shadow-lg">
                <CheckCircle2 className="h-9 w-9 text-[#DFBE78]" aria-hidden="true" />
              </div>
              <h3 className="jp-landing-display text-xl sm:text-2xl font-semibold text-white mb-2">
                Paldies! Jūsu ziņa ir nosūtīta.
              </h3>
              <p className="max-w-md text-sm font-light text-slate-300 mb-6 leading-relaxed">
                Mēs esam saņēmuši Jūsu pieprasījumu un tuvākajā laikā ar Jums sazināsimies uz norādīto e-pasta adresi vai tālruni.
              </p>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="jp-landing-secondary-btn rounded-xl px-6 py-2.5 text-sm font-semibold text-[#DFBE78] cursor-pointer"
              >
                Nosūtīt vēl vienu ziņu
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
              {errorMessage && (
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/60 p-4 text-sm text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
                {/* Vārds, Uzvārds * */}
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="landing-contact-name"
                    className="text-sm sm:text-xs font-semibold tracking-wide text-slate-200"
                  >
                    Vārds, Uzvārds <span className="text-red-400 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    id="landing-contact-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="rounded-xl border border-white/20 bg-[#10141C] px-4 py-3 text-base sm:text-sm text-white font-normal placeholder-slate-500 transition-colors focus:border-[#DFBE78] focus:bg-[#141923] focus:outline-none focus:ring-1 focus:ring-[#DFBE78]"
                  />
                </div>

                {/* E-pasts * */}
                <div className="flex flex-col space-y-1.5">
                  <label
                    htmlFor="landing-contact-email"
                    className="text-sm sm:text-xs font-semibold tracking-wide text-slate-200"
                  >
                    E-pasts <span className="text-red-400 font-bold">*</span>
                  </label>
                  <input
                    type="email"
                    id="landing-contact-email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="rounded-xl border border-white/20 bg-[#10141C] px-4 py-3 text-base sm:text-sm text-white font-normal placeholder-slate-500 transition-colors focus:border-[#DFBE78] focus:bg-[#141923] focus:outline-none focus:ring-1 focus:ring-[#DFBE78]"
                  />
                </div>
              </div>

              {/* Tālrunis * */}
              <div className="flex flex-col space-y-1.5">
                <label
                  htmlFor="landing-contact-phone"
                  className="text-sm sm:text-xs font-semibold tracking-wide text-slate-200"
                >
                  Tālrunis <span className="text-red-400 font-bold">*</span>
                </label>
                <input
                  type="tel"
                  id="landing-contact-phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="rounded-xl border border-white/20 bg-[#10141C] px-4 py-3 text-base sm:text-sm text-white font-normal placeholder-slate-500 transition-colors focus:border-[#DFBE78] focus:bg-[#141923] focus:outline-none focus:ring-1 focus:ring-[#DFBE78]"
                />
              </div>

              {/* Ziņa * */}
              <div className="flex flex-col space-y-1.5">
                <label
                  htmlFor="landing-contact-message"
                  className="text-sm sm:text-xs font-semibold tracking-wide text-slate-200"
                >
                  Ziņa <span className="text-red-400 font-bold">*</span>
                </label>
                <textarea
                  id="landing-contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Lūdzu īsi aprakstiet savu situāciju vai jautājumu, kurā Jums ir nepieciešama juridiskā palīdzība"
                  className="rounded-xl border border-white/20 bg-[#10141C] px-4 py-3 text-base sm:text-sm text-white font-normal placeholder-slate-500 transition-colors focus:border-[#DFBE78] focus:bg-[#141923] focus:outline-none focus:ring-1 focus:ring-[#DFBE78]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-300 font-light">
                  <span className="text-red-400 font-bold">*</span> Obligāti aizpildāmie lauki
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="jp-landing-wa-btn inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold shadow-md disabled:opacity-50 cursor-pointer w-full sm:w-auto"
                >
                  <Send className="h-4 w-4 text-[#090C11]" aria-hidden="true" />
                  <span>{isSubmitting ? 'Nosūta...' : 'Sūtīt ziņu'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
