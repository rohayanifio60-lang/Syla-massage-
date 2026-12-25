import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { MassageService } from '../types/spa';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SpaImage } from './SpaImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceDetailSheetProps {
  service: MassageService | null;
  onClose: () => void;
  onBookService: (service: MassageService) => void;
}

export function ServiceDetailSheet({
  service,
  onClose,
  onBookService,
}: ServiceDetailSheetProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  if (!service) return null;

  const directWaUrl = buildWhatsAppUrl({ serviceName: service.name });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#0C1814]/55 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-2xl bg-white rounded-t-3xl md:rounded-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 sm:h-64 w-full shrink-0 overflow-hidden">
          <SpaImage
            src={service.imageUrl}
            alt={service.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={service.name}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1814]/80 via-[#0C1814]/25 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail layanan"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#12201B] flex items-center justify-center shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#14533D]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs font-medium text-white/85 tabular-nums">
              Layanan {service.code} · Syla Massage Home Spa
            </p>
            <h2
              id="service-detail-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-semibold leading-tight"
            >
              {service.name}
            </h2>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#374B44]">
            {service.description}
          </p>

          <div>
            <h3 className="text-sm font-semibold text-[#12201B] mb-3">
              Manfaat Utama
            </h3>
            <ul className="space-y-2.5">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-[#4A5D56] leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#14533D] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#12201B] mb-3">
              Alur Sesi Perawatan
            </h3>
            <ol className="space-y-2.5">
              {service.sessionFlow.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-[#4A5D56] leading-relaxed"
                >
                  <span className="font-semibold text-[#14533D] tabular-nums shrink-0">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-[#F4F8F6] rounded-2xl p-4">
            <p className="text-xs font-medium text-[#4A5D56]">
              Informasi layanan dan pemesanan terapis tersedia 24 jam tanpa daftar harga di
              aplikasi. Hubungi admin resmi WhatsApp untuk konsultasi langsung.
            </p>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-[#E6EDE9] bg-white flex flex-col sm:flex-row gap-2.5 pb-safe shrink-0">
          <button
            type="button"
            onClick={() => onBookService(service)}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-2xl bg-[#168A47] hover:bg-[#12703A] text-white text-sm font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Atur Lokasi & Booking WA</span>
          </button>
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-2xl bg-[#EEF4F1] hover:bg-[#E1ECE7] text-[#14533D] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            Chat Langsung
          </a>
        </div>
      </div>
    </div>
  );
}
