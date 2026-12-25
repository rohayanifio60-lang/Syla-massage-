import { BRAND_SHORT } from '../data/spaData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const quickWaUrl = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-white/92 backdrop-blur-md border-b border-[#DFE7E3]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('beranda');
          }}
          className="font-display text-xl md:text-[22px] font-semibold tracking-tight text-[#12201B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14533D] rounded"
        >
          {BRAND_SHORT}
        </a>

        <div className="shrink-0">
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-[#168A47] hover:bg-[#12703A] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            aria-label="Hubungi WhatsApp Syla Massage Home Spa 081401610376"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Pesan WA</span>
          </a>
        </div>
      </div>
    </header>
  );
}
