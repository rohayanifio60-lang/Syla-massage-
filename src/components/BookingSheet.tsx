import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  ARRIVAL_OPTIONS,
  JAKARTA_REGIONS,
  MASSAGE_SERVICES,
  VENUE_TYPES,
  WHATSAPP_DISPLAY,
} from '../data/spaData';
import type {
  ArrivalPreference,
  BookingDraft,
  JakartaRegion,
  VenueType,
} from '../types/spa';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSheetProps {
  open: boolean;
  draft: BookingDraft;
  onChange: (next: BookingDraft) => void;
  onClose: () => void;
}

export function BookingSheet({
  open,
  draft,
  onChange,
  onClose,
}: BookingSheetProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const waUrl = buildWhatsAppUrl(draft);
  const previewMessage = buildWhatsAppMessage(draft);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#0C1814]/55 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-xl bg-white rounded-t-3xl md:rounded-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-2.5 md:hidden flex justify-center shrink-0">
          <span className="w-10 h-1.5 rounded-full bg-[#D3DDD8]" aria-hidden="true" />
        </div>

        <div className="px-5 sm:px-6 pt-3 pb-4 md:pt-5 border-b border-[#E6EDE9] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-medium text-[#14533D]">
              Pemesanan 24 Jam · WA {WHATSAPP_DISPLAY}
            </p>
            <h2
              id="booking-sheet-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#12201B]"
            >
              Booking Terapis via WhatsApp
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form booking"
            className="w-10 h-10 rounded-full bg-[#F2F6F4] hover:bg-[#E4ECE8] text-[#12201B] flex items-center justify-center shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#14533D]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          <div>
            <label
              htmlFor="booking-service"
              className="block text-xs font-semibold text-[#12201B] mb-2"
            >
              Pilih Layanan Massage
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MASSAGE_SERVICES.map((service) => {
                const active = draft.serviceName === service.name;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onChange({ ...draft, serviceName: service.name })}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold border transition-colors ${
                      active
                        ? 'bg-[#14533D] border-[#14533D] text-white'
                        : 'bg-white border-[#DFE7E3] text-[#374B44] hover:border-[#14533D]/50'
                    }`}
                  >
                    {service.name}
                  </button>
                );
              })}
            </div>
            <select
              id="booking-service"
              value={draft.serviceName}
              onChange={(e) => onChange({ ...draft, serviceName: e.target.value })}
              className="sr-only"
              aria-label="Layanan Massage"
            >
              {MASSAGE_SERVICES.map((service) => (
                <option key={service.id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-region"
                className="block text-xs font-semibold text-[#12201B] mb-2"
              >
                Wilayah Jakarta
              </label>
              <select
                id="booking-region"
                value={draft.region}
                onChange={(e) =>
                  onChange({ ...draft, region: e.target.value as JakartaRegion })
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#CBD6D0] bg-white text-sm text-[#12201B] focus:outline-none focus:border-[#14533D] focus:ring-2 focus:ring-[#14533D]/15"
              >
                {JAKARTA_REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-venue"
                className="block text-xs font-semibold text-[#12201B] mb-2"
              >
                Jenis Lokasi
              </label>
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Jenis Lokasi">
                {VENUE_TYPES.map((venue: VenueType) => {
                  const active = draft.venue === venue;
                  return (
                    <button
                      key={venue}
                      type="button"
                      onClick={() => onChange({ ...draft, venue })}
                      className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-[#14533D] border-[#14533D] text-white'
                          : 'bg-white border-[#DFE7E3] text-[#374B44] hover:border-[#14533D]/50'
                      }`}
                    >
                      {venue}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#12201B] mb-2">
              Waktu Kedatangan
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ARRIVAL_OPTIONS.map((option: ArrivalPreference) => {
                const active = draft.arrival === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onChange({ ...draft, arrival: option })}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#14533D] border-[#14533D] text-white'
                        : 'bg-white border-[#DFE7E3] text-[#374B44] hover:border-[#14533D]/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-semibold text-[#12201B] mb-1.5"
              >
                Nama (opsional)
              </label>
              <input
                id="booking-name"
                type="text"
                value={draft.customerName}
                onChange={(e) => onChange({ ...draft, customerName: e.target.value })}
                placeholder="Contoh: Andi"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#CBD6D0] bg-white text-sm text-[#12201B] placeholder:text-[#7B8E87] focus:outline-none focus:border-[#14533D] focus:ring-2 focus:ring-[#14533D]/15"
              />
            </div>

            <div>
              <label
                htmlFor="booking-note"
                className="block text-xs font-semibold text-[#12201B] mb-1.5"
              >
                Area / Nama Hotel (opsional)
              </label>
              <input
                id="booking-note"
                type="text"
                value={draft.locationNote}
                onChange={(e) => onChange({ ...draft, locationNote: e.target.value })}
                placeholder="Contoh: Menteng / Sudirman"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#CBD6D0] bg-white text-sm text-[#12201B] placeholder:text-[#7B8E87] focus:outline-none focus:border-[#14533D] focus:ring-2 focus:ring-[#14533D]/15"
              />
            </div>
          </div>

          <div className="bg-[#F4F8F6] rounded-2xl p-4 border border-[#E1EAE5]">
            <p className="text-xs font-semibold text-[#4A5D56] mb-1.5">
              Pratinjau Pesan WhatsApp
            </p>
            <p className="text-xs leading-relaxed text-[#12201B] whitespace-pre-line">
              {previewMessage}
            </p>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-[#E6EDE9] bg-white pb-safe shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="booking-wa-submit"
            className="w-full inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 py-3 rounded-2xl bg-[#168A47] hover:bg-[#12703A] active:scale-[0.99] text-white text-sm sm:text-[15px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Kirim Pemesanan ke WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
