import { useEffect, useState } from 'react';
import { ArticleReaderSheet } from './components/ArticleReaderSheet';
import { ArticlesSection } from './components/ArticlesSection';
import { BookingSheet } from './components/BookingSheet';
import { CoverageStrip } from './components/CoverageStrip';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav, type MobileTabKey } from './components/MobileBottomNav';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ServiceDetailSheet } from './components/ServiceDetailSheet';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { MASSAGE_SERVICES, REGIONAL_ARTICLES } from './data/spaData';
import type {
  BookingDraft,
  JakartaRegion,
  MassageService,
  RegionalArticle,
} from './types/spa';
import { getArticleByRegion } from './utils/whatsapp';

const DEFAULT_DRAFT: BookingDraft = {
  serviceName: MASSAGE_SERVICES[0].name,
  region: 'Jakarta Pusat',
  venue: 'Rumah',
  arrival: 'Secepatnya',
  customerName: '',
  locationNote: '',
};

export default function App() {
  const [mobileTab, setMobileTab] = useState<MobileTabKey>('beranda');
  const [articleRegionFilter, setArticleRegionFilter] = useState<JakartaRegion | 'Semua'>('Semua');
  const [selectedService, setSelectedService] = useState<MassageService | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<RegionalArticle | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>(DEFAULT_DRAFT);

  useEffect(() => {
    const handleScroll = () => {
      const artikelEl = document.getElementById('artikel');
      const layananEl = document.getElementById('layanan');
      const offset = window.scrollY + 180;

      if (artikelEl && offset >= artikelEl.offsetTop) {
        setMobileTab('artikel');
      } else if (layananEl && offset >= layananEl.offsetTop) {
        setMobileTab('layanan');
      } else {
        setMobileTab('beranda');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeaderNavigate = (sectionId: string) => {
    if (sectionId === 'beranda') {
      setMobileTab('beranda');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId === 'layanan') {
      setMobileTab('layanan');
    } else if (sectionId === 'artikel') {
      setMobileTab('artikel');
    }
    scrollToSection(sectionId);
  };

  const openBookingWith = (partial?: Partial<BookingDraft>) => {
    setSelectedService(null);
    setSelectedArticle(null);
    setBookingDraft((prev) => ({
      ...prev,
      ...partial,
    }));
    setBookingOpen(true);
  };

  const handleMobileTab = (tab: MobileTabKey) => {
    setMobileTab(tab);
    if (tab === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'layanan') {
      scrollToSection('layanan');
    } else if (tab === 'artikel') {
      scrollToSection('artikel');
    }
  };

  const handleFooterSelectRegion = (region: JakartaRegion) => {
    setArticleRegionFilter(region);
    setMobileTab('artikel');
    const article = getArticleByRegion(REGIONAL_ARTICLES, region);
    scrollToSection('artikel');
    if (article) {
      setSelectedArticle(article);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#12201B]">
      <Header onNavigate={handleHeaderNavigate} />

      <main className="flex-1">
        <HeroSection
          onOpenBooking={() => openBookingWith()}
          onScrollToServices={() => handleHeaderNavigate('layanan')}
        />

        <ServicesSection
          services={MASSAGE_SERVICES}
          onInspectService={(service) => {
            setSelectedService(service);
          }}
          onBookService={(service) =>
            openBookingWith({ serviceName: service.name })
          }
        />

        <CoverageStrip
          articles={REGIONAL_ARTICLES}
          onSelectRegionFilter={(region) => setArticleRegionFilter(region)}
          onOpenArticle={(article) => setSelectedArticle(article)}
        />

        <ArticlesSection
          articles={REGIONAL_ARTICLES}
          activeRegion={articleRegionFilter}
          onChangeRegion={(region) => setArticleRegionFilter(region)}
          onOpenArticle={(article) => setSelectedArticle(article)}
        />

        <WhyChooseSection onOpenBooking={() => openBookingWith()} />
      </main>

      <Footer
        onSelectService={(service) => {
          setSelectedService(service);
        }}
        onSelectRegion={handleFooterSelectRegion}
        onScrollTop={() => setMobileTab('beranda')}
      />

      <ScrollToTopButton onScrollTop={() => setMobileTab('beranda')} />

      <MobileBottomNav activeTab={mobileTab} onSelectTab={handleMobileTab} />

      <ServiceDetailSheet
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(service) =>
          openBookingWith({ serviceName: service.name })
        }
      />

      <ArticleReaderSheet
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onBookWithRegion={(article, service) =>
          openBookingWith({
            region: article.region,
            serviceName: service?.name ?? bookingDraft.serviceName,
          })
        }
      />

      <BookingSheet
        open={bookingOpen}
        draft={bookingDraft}
        onChange={setBookingDraft}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
