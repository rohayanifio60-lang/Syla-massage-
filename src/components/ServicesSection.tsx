import { ArrowUpRight } from 'lucide-react';
import type { MassageService } from '../types/spa';
import { SpaImage } from './SpaImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesSectionProps {
  services: MassageService[];
  onInspectService: (service: MassageService) => void;
  onBookService: (service: MassageService) => void;
}

export function ServicesSection({
  services,
  onInspectService,
  onBookService,
}: ServicesSectionProps) {
  return (
    <section
      id="layanan"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-[#14533D] mb-2">
            Pilihan Perawatan · Tersedia 24 Jam
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#12201B]">
            Layanan Massage Pilihan
          </h2>
        </div>
        <p className="text-sm sm:text-[15px] text-[#4A5D56] max-w-md leading-relaxed">
          Tidak ada harga ditampilkan di halaman ini. Pilih layanan yang diinginkan untuk
          mendapatkan informasi lengkap dan pemesanan terapis langsung via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {services.map((service) => {
          return (
            <article
              key={service.id}
              id={`service-${service.id}`}
              className="bg-white rounded-3xl border border-[#DFE7E3] overflow-hidden flex flex-col scroll-mt-24 transition-colors hover:border-[#C5D5CE]"
            >
              <button
                type="button"
                onClick={() => onInspectService(service)}
                className="relative aspect-[16/10] w-full overflow-hidden text-left group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#14533D]"
                aria-label={`Lihat detail layanan ${service.name}`}
              >
                <SpaImage
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={service.name}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A1812]/84 via-[#0A1812]/32 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-white/90 tabular-nums">
                      Layanan {service.code} · Panggilan 24 Jam
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-semibold text-white leading-tight">
                      {service.name}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/95 text-[#14533D] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5D56]">
                    {service.summary}
                  </p>
                  <p className="mt-3 text-xs text-[#4A5D56]">
                    <span className="font-semibold text-[#12201B]">Cocok untuk: </span>
                    {service.bestFor}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6EDE9] flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onBookService(service)}
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#168A47] hover:bg-[#12703A] active:scale-[0.98] text-white text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Booking via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onInspectService(service)}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F2F6F4] hover:bg-[#E4ECE8] text-[#14533D] text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    Detail Layanan
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
