import { ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import {
  BRAND_NAME,
  HERO_IMAGE_URL,
  SERVICE_HOURS_LABEL,
  WHATSAPP_DISPLAY,
} from '../data/spaData';
import { SpaImage } from './SpaImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onScrollToServices: () => void;
}

export function HeroSection({ onOpenBooking, onScrollToServices }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 md:pt-8 md:pb-14"
    >
      <div className="bg-white rounded-3xl overflow-hidden border border-[#DFE7E3] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-5 sm:p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4A5D56] mb-3">
            <span>{SERVICE_HOURS_LABEL}</span>
            <span aria-hidden="true">·</span>
            <span>Seluruh Jakarta</span>
          </div>

          <h1 className="font-display text-[clamp(1.75rem,3.8vw,3.35rem)] leading-[1.09] font-semibold tracking-tight text-[#12201B]">
            Relaksasi Home Spa 24 Jam Langsung ke Lokasi Anda
          </h1>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5D56] max-w-xl">
            {BRAND_NAME} melayani pijat panggilan profesional untuk rumah, apartemen,
            dan hotel di Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Utara,
            serta Jakarta Barat. Tanpa harga di web — langsung terhubung ke WhatsApp resmi.
          </p>

          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-2xl bg-[#168A47] hover:bg-[#12703A] active:scale-[0.98] text-white text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Booking via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={onScrollToServices}
              className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#EEF4F1] hover:bg-[#E1ECE7] active:scale-[0.98] text-[#14533D] text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              <span>Lihat 4 Layanan</span>
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-[#E6EDE9] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#4A5D56]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#12201B] tabular-nums">
              <WhatsAppIcon className="w-4 h-4 text-[#168A47] shrink-0" />
              {WHATSAPP_DISPLAY}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#14533D] shrink-0" aria-hidden="true" />
              <span>Siaga 24 Jam</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#14533D] shrink-0" aria-hidden="true" />
              <span>Terapis Profesional</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 relative h-44 sm:h-64 lg:h-auto lg:min-h-full order-1 lg:order-2">
          <SpaImage
            src={HERO_IMAGE_URL}
            alt="Ruang home spa privat Syla Massage dengan tempat tidur linen putih, lilin hangat, bunga kamboja, dan pemandangan gedung Jakarta di malam hari"
            className="w-full h-full object-cover lg:h-full"
            fallbackTitle={BRAND_NAME}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D1A15]/68 via-transparent to-transparent lg:hidden"
          />
          <div className="absolute bottom-3 left-4 right-4 text-white lg:hidden">
            <p className="text-[11px] font-medium text-white/95">
              Jakarta Pusat · Selatan · Timur · Utara · Barat
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { value: '24 Jam', label: 'Jam operasional setiap hari' },
          { value: '5 Wilayah', label: 'Seluruh DKI Jakarta terjangkau' },
          { value: '4 Layanan', label: 'Body, Scrub, Vitality, B2B' },
          { value: 'Langsung WA', label: 'Tanpa harga, tanya & booking' },
        ].map((item) => (
          <div
            key={item.value}
            className="bg-white rounded-2xl border border-[#DFE7E3] px-4 py-3.5 sm:px-5 sm:py-4"
          >
            <p className="font-display text-lg sm:text-xl font-semibold text-[#14533D] tabular-nums">
              {item.value}
            </p>
            <p className="mt-0.5 text-xs text-[#4A5D56]">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
