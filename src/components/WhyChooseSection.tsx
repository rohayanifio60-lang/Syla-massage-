import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  BOOKING_STEPS,
  BRAND_NAME,
  TRUST_PILLARS,
  WHATSAPP_DISPLAY,
} from '../data/spaData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhyChooseSectionProps {
  onOpenBooking: () => void;
}

export function WhyChooseSection({ onOpenBooking }: WhyChooseSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="kontak"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 md:pb-20 scroll-mt-20"
    >
      <div className="bg-white rounded-3xl border border-[#DFE7E3] overflow-hidden">
        <div className="p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#14533D] mb-2">
                Cara Pesan & Standar Layanan
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#12201B]">
                Pemesanan Terapis Cepat Langsung via WhatsApp
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4A5D56]">
                {BRAND_NAME} tidak menampilkan harga di website agar Anda dapat berkonsultasi
                langsung mengenai durasi, pilihan layanan, dan ketersediaan terapis di lokasi
                Anda selama 24 jam.
              </p>
            </div>

            <div className="mt-7 space-y-5">
              {BOOKING_STEPS.map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="font-display text-lg font-semibold text-[#14533D] tabular-nums shrink-0 w-7">
                    {item.step}.
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#12201B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5D56] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8 pt-7 border-t border-[#E6EDE9] lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#E6EDE9] lg:pl-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="pb-5 border-b border-[#E6EDE9] sm:border-b-0 sm:pb-0"
                >
                  <p className="text-xs font-medium text-[#14533D] tabular-nums mb-1.5">
                    {pillar.index}
                  </p>
                  <h3 className="text-base font-semibold text-[#12201B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A5D56]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#EEF4F1] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#4A5D56]">
                  WhatsApp Resmi · 24 Jam
                </p>
                <p className="mt-0.5 font-display text-2xl sm:text-[26px] font-semibold text-[#12201B] tabular-nums">
                  {WHATSAPP_DISPLAY}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#F8FAF9] text-[#12201B] text-sm font-semibold border border-[#D4DFD9] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#14533D]" aria-hidden="true" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#4A5D56]" aria-hidden="true" />
                      <span>Salin Nomor</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#168A47] hover:bg-[#12703A] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Chat WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
