import { useEffect } from 'react';
import { MapPin, X } from 'lucide-react';
import { MASSAGE_SERVICES, WHATSAPP_DISPLAY } from '../data/spaData';
import type { MassageService, RegionalArticle } from '../types/spa';
import { buildWhatsAppUrl, getServiceById } from '../utils/whatsapp';
import { SpaImage } from './SpaImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArticleReaderSheetProps {
  article: RegionalArticle | null;
  onClose: () => void;
  onBookWithRegion: (article: RegionalArticle, service?: MassageService) => void;
}

export function ArticleReaderSheet({
  article,
  onClose,
  onBookWithRegion,
}: ArticleReaderSheetProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [article, onClose]);

  if (!article) return null;

  const waUrl = buildWhatsAppUrl({ region: article.region });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#0C1814]/55 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-reader-title"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-2xl bg-white rounded-t-3xl md:rounded-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-60 w-full shrink-0 overflow-hidden">
          <SpaImage
            src={article.heroImageUrl}
            alt={`Artikel layanan massage ${article.region}`}
            className="w-full h-full object-cover"
            fallbackTitle={article.region}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1814]/82 via-[#0C1814]/25 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup artikel"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#12201B] flex items-center justify-center shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#14533D]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs font-medium text-white/90">
              {article.region} · {article.readTime} · Layanan 24 Jam
            </p>
            <h2
              id="article-reader-title"
              className="mt-1 font-display text-xl sm:text-2xl font-semibold leading-snug"
            >
              {article.title}
            </h2>
          </div>
        </div>

        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-5">
          <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#4A5D56] pb-4 border-b border-[#E6EDE9]">
            <MapPin className="w-4 h-4 text-[#14533D] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold text-[#12201B]">Cakupan Area: </span>
              {article.subDistricts.join(' · ')}
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-[15px] leading-[1.7] text-[#374B44]">
            {article.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="bg-[#EEF4F1] rounded-2xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-[#14533D] mb-1">
              Catatan Wilayah {article.region}
            </p>
            <p className="text-sm leading-relaxed text-[#2F433C]">{article.localTip}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#12201B] mb-3">
              Layanan Favorit di {article.region}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {article.recommendedServices.map((svcId) => {
                const svc = getServiceById(MASSAGE_SERVICES, svcId);
                if (!svc) return null;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => onBookWithRegion(article, svc)}
                    className="p-3.5 rounded-2xl border border-[#DFE7E3] hover:border-[#14533D] bg-white text-left transition-colors"
                  >
                    <p className="text-sm font-semibold text-[#12201B]">{svc.name}</p>
                    <p className="mt-1 text-xs font-medium text-[#15803D]">
                      Booking WA →
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-[#E6EDE9] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-safe shrink-0">
          <div className="hidden sm:block">
            <p className="text-xs text-[#4A5D56]">WhatsApp Resmi 24 Jam</p>
            <p className="text-sm font-semibold text-[#12201B] tabular-nums">
              {WHATSAPP_DISPLAY}
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl bg-[#168A47] hover:bg-[#12703A] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Pesan Area {article.region}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
