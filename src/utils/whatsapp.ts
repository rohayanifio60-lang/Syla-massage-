import { WHATSAPP_E164 } from '../data/spaData';
import type { BookingDraft, JakartaRegion, MassageService, RegionalArticle } from '../types/spa';

export function normalizeIndonesianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('62')) {
    return digits;
  }
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppMessage(draft: Partial<BookingDraft> = {}): string {
  const lines: string[] = [
    'Halo Syla Massage Home Spa, saya ingin informasi pemesanan & booking terapis.',
  ];

  if (draft.serviceName) {
    lines.push(`Layanan: ${draft.serviceName}`);
  }
  if (draft.region) {
    lines.push(`Wilayah: ${draft.region}`);
  }
  if (draft.venue) {
    lines.push(`Lokasi: ${draft.venue}`);
  }
  if (draft.arrival) {
    lines.push(`Waktu: ${draft.arrival}`);
  }
  if (draft.customerName && draft.customerName.trim().length > 0) {
    lines.push(`Nama: ${draft.customerName.trim()}`);
  }
  if (draft.locationNote && draft.locationNote.trim().length > 0) {
    lines.push(`Alamat/Patokan: ${draft.locationNote.trim()}`);
  }

  lines.push('Mohon info ketersediaan terapis. Terima kasih.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  draft: Partial<BookingDraft> = {},
  phone: string = WHATSAPP_E164
): string {
  const normalizedPhone = normalizeIndonesianPhone(phone);
  const message = buildWhatsAppMessage(draft);
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

export function filterArticlesByRegion(
  articles: RegionalArticle[],
  region: JakartaRegion | 'Semua'
): RegionalArticle[] {
  if (region === 'Semua') {
    return articles;
  }
  return articles.filter((article) => article.region === region);
}

export function getServiceById(
  services: MassageService[],
  id: string
): MassageService | undefined {
  return services.find((service) => service.id === id);
}

export function getArticleByRegion(
  articles: RegionalArticle[],
  region: JakartaRegion
): RegionalArticle | undefined {
  return articles.find((article) => article.region === region);
}

export function containsPricePattern(text: string): boolean {
  const pattern = /\b(rp\.?\s*\d|idr\s*\d|\d{2,3}[.,]000|harga|tarif|biaya)\b/i;
  return pattern.test(text);
}
