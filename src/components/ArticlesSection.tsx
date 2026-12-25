import { ArrowRight } from 'lucide-react';
import { JAKARTA_REGIONS } from '../data/spaData';
import type { JakartaRegion, RegionalArticle } from '../types/spa';
import { buildWhatsAppUrl, filterArticlesByRegion } from '../utils/whatsapp';
import { SpaImage } from './SpaImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArticlesSectionProps {
  articles: RegionalArticle[];
  activeRegion: JakartaRegion | 'Semua';
  onChangeRegion: (region: JakartaRegion | 'Semua') => void;
  onOpenArticle: (article: RegionalArticle) => void;
}

export function ArticlesSection({
  articles,
  activeRegion,
  onChangeRegion,
  onOpenArticle,
}: ArticlesSectionProps) {
  const filterOptions: (JakartaRegion | 'Semua')[] = ['Semua', ...JAKARTA_REGIONS];
  const visibleArticles = filterArticlesByRegion(articles, activeRegion);

  return (
    <section
      id="artikel"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 scroll-mt-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-[#14533D] mb-2">
            Artikel & Panduan Wilayah · Terapis Profesional
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#12201B]">
            Artikel Massage Seluruh Jakarta
          </h2>
        </div>
        <p className="text-sm sm:text-[15px] text-[#4A5D56] max-w-md leading-relaxed">
          Informasi lengkap layanan massage 24 jam terpercaya untuk Jakarta Pusat,
          Jakarta Selatan, Jakarta Timur, Jakarta Utara, dan Jakarta Barat.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter artikel berdasarkan wilayah Jakarta"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-6"
      >
        {filterOptions.map((option) => {
          const isSelected = activeRegion === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onChangeRegion(option)}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] ${
                isSelected
                  ? 'bg-[#14533D] text-white'
                  : 'bg-white border border-[#DFE7E3] text-[#374B44] hover:border-[#14533D]/40 hover:text-[#14533D]'
              }`}
            >
              {option === 'Semua' ? 'Semua Wilayah' : option}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleArticles.map((article, idx) => {
          const isWideSingle = visibleArticles.length === 1;
          const isFeaturedDesktop = activeRegion === 'Semua' && idx === 0;
          const waUrl = buildWhatsAppUrl({ region: article.region });

          return (
            <article
              key={article.id}
              className={`bg-white rounded-3xl border border-[#DFE7E3] overflow-hidden flex flex-col hover:border-[#C5D5CE] transition-colors ${
                isWideSingle
                  ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12'
                  : isFeaturedDesktop
                    ? 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12'
                    : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className={`relative overflow-hidden text-left group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#14533D] ${
                  isWideSingle
                    ? 'aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:col-span-5 lg:min-h-[300px]'
                    : isFeaturedDesktop
                      ? 'aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:col-span-5 lg:min-h-[320px]'
                      : 'aspect-[16/10] w-full'
                }`}
                aria-label={`Baca artikel lengkap ${article.title}`}
              >
                <SpaImage
                  src={article.heroImageUrl}
                  alt={`Layanan massage 24 jam wilayah ${article.region}`}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={article.region}
                />
              </button>

              <div
                className={`p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 ${
                  isWideSingle || isFeaturedDesktop ? 'lg:col-span-7 lg:p-7' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D56] mb-2.5">
                    <span className="font-semibold text-[#14533D]">{article.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>24 Jam</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#12201B]">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="text-left hover:text-[#14533D] transition-colors focus-visible:outline-2 focus-visible:outline-[#14533D] rounded"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D56]">
                    {article.excerpt}
                  </p>

                  {(isWideSingle || isFeaturedDesktop) && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5D56]">
                      {article.paragraphs[0]}
                    </p>
                  )}

                  <p className="mt-3 text-xs text-[#4A5D56]">
                    <span className="font-medium text-[#12201B]">Area: </span>
                    {article.subDistricts
                      .slice(0, isWideSingle || isFeaturedDesktop ? 8 : 5)
                      .join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6EDE9] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#14533D] hover:text-[#0E3D2C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] rounded"
                  >
                    <span>Baca Artikel Lengkap</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#168A47] hover:bg-[#12703A] text-white text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                    aria-label={`Pesan massage ${article.region} lewat WhatsApp`}
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>WA {article.shortRegion}</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
