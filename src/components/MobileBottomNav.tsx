import { BookOpen, Home, Leaf } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export type MobileTabKey = 'beranda' | 'layanan' | 'artikel';

interface MobileBottomNavProps {
  activeTab: MobileTabKey;
  onSelectTab: (tab: MobileTabKey) => void;
}

export function MobileBottomNav({ activeTab, onSelectTab }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navigasi bawah aplikasi"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe bg-white/95 backdrop-blur-md border-t border-[#DFE7E3]"
    >
      <div className="grid grid-cols-4 h-full items-center px-1">
        <button
          type="button"
          onClick={() => onSelectTab('beranda')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#14533D] ${
            activeTab === 'beranda' ? 'text-[#14533D]' : 'text-[#5A6D66]'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={activeTab === 'beranda' ? 2.4 : 1.9} aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
            Beranda
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('layanan')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#14533D] ${
            activeTab === 'layanan' ? 'text-[#14533D]' : 'text-[#5A6D66]'
          }`}
        >
          <Leaf className="w-5 h-5" strokeWidth={activeTab === 'layanan' ? 2.4 : 1.9} aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
            Layanan
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('artikel')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#14533D] ${
            activeTab === 'artikel' ? 'text-[#14533D]' : 'text-[#5A6D66]'
          }`}
        >
          <BookOpen className="w-5 h-5" strokeWidth={activeTab === 'artikel' ? 2.4 : 1.9} aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
            Artikel
          </span>
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 min-h-[48px] rounded-xl text-[#136E39] focus-visible:outline-2 focus-visible:outline-[#14533D]"
          aria-label="Booking WhatsApp 24 Jam"
        >
          <span className="w-6 h-6 rounded-full bg-[#168A47] text-white flex items-center justify-center">
            <WhatsAppIcon className="w-3.5 h-3.5" />
          </span>
          <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
            WA 24 Jam
          </span>
        </a>
      </div>
    </nav>
  );
}
