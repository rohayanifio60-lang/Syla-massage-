import {
  BRAND_NAME,
  JAKARTA_REGIONS,
  MASSAGE_SERVICES,
  SERVICE_HOURS_LABEL,
  WHATSAPP_DISPLAY,
} from '../data/spaData';
import type { JakartaRegion, MassageService } from '../types/spa';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onSelectService: (service: MassageService) => void;
  onSelectRegion: (region: JakartaRegion) => void;
  onScrollTop?: () => void;
}

export function Footer({ onSelectService, onSelectRegion, onScrollTop }: FooterProps) {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    onScrollTop?.();
  };

  return (
    <footer className="bg-white border-t border-[#DFE7E3] pb-24 md:pb-10 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-[#E6EDE9]">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold text-[#12201B]">
              {BRAND_NAME}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D56] max-w-sm">
              Layanan massage dan home spa panggilan terpercaya dengan terapis profesional
              untuk seluruh wilayah DKI Jakarta. {SERVICE_HOURS_LABEL}.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#168A47] hover:bg-[#12703A] text-white text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">{WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-[#12201B] mb-3">
              Layanan Massage
            </p>
            <ul className="space-y-2 text-sm text-[#4A5D56]">
              {MASSAGE_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="hover:text-[#14533D] transition-colors text-left"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#12201B] mb-3">
              Wilayah Layanan Jakarta
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#4A5D56]">
              {JAKARTA_REGIONS.map((region) => (
                <li key={region}>
                  <button
                    type="button"
                    onClick={() => onSelectRegion(region)}
                    className="hover:text-[#14533D] transition-colors text-left"
                  >
                    {region}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4A5D56]">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. Seluruh hak cipta dilindungi.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>WhatsApp Resmi {WHATSAPP_DISPLAY}</p>
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1 font-semibold text-[#14533D] hover:text-[#0E3D2C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] rounded"
            >
              <span>Kembali ke atas</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
