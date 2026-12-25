import { ChevronRight, MapPin } from 'lucide-react';
import type { JakartaRegion, RegionalArticle } from '../types/spa';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CoverageStripProps {
  articles: RegionalArticle[];
  onOpenArticle: (article: RegionalArticle) => void;
  onSelectRegionFilter: (region: JakartaRegion) => void;
}

export function CoverageStrip({
  articles,
  onOpenArticle,
  onSelectRegionFilter,
}: CoverageStripProps) {
  return (
    <section
      id="wilayah"
      className="bg-[#12201B] text-white py-12 md:py-16 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#9BC4B3] mb-2">
              Jangkauan Terapis Profesional · DKI Jakarta
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
              Melayani 5 Wilayah Jakarta 24 Jam
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#C8D8D1] max-w-md leading-relaxed">
            Pilih area Anda untuk membaca panduan layanan wilayah tersebut atau langsung
            menanyakan ketersediaan terapis terdekat melalui WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {articles.map((article) => {
            const waUrl = buildWhatsAppUrl({ region: article.region });
            return (
              <div
                key={article.id}
                className="bg-white/[0.06] border border-white/12 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 hover:bg-white/[0.1] transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#9BC4B3] mb-2.5">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium">Area Layanan</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {article.region}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#C8D8D1]">
                    {article.subDistricts.slice(0, 5).join(' · ')}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectRegionFilter(article.region);
                      onOpenArticle(article);
                    }}
                    className="w-full inline-flex items-center justify-between min-h-[40px] px-3 py-2 rounded-xl bg-white/10 hover:bg-white/18 text-white text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Baca Artikel</span>
                    <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl bg-[#168A47] hover:bg-[#12703A] text-white text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Booking Area Ini</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
