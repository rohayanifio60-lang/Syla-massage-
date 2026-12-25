export type ServiceId =
  | 'body-massage'
  | 'body-massage-scrub'
  | 'massage-vitality'
  | 'massage-body-to-body';

export type JakartaRegion =
  | 'Jakarta Pusat'
  | 'Jakarta Selatan'
  | 'Jakarta Timur'
  | 'Jakarta Utara'
  | 'Jakarta Barat';

export type VenueType = 'Rumah' | 'Apartemen' | 'Hotel';

export type ArrivalPreference = 'Secepatnya' | 'Malam Ini' | 'Besok' | 'Jadwal Khusus';

export interface MassageService {
  id: ServiceId;
  code: string;
  name: string;
  shortLabel: string;
  summary: string;
  description: string;
  benefits: string[];
  sessionFlow: string[];
  bestFor: string;
  imageUrl: string;
  imageAlt: string;
}

export interface RegionalArticle {
  id: string;
  region: JakartaRegion;
  shortRegion: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  subDistricts: string[];
  paragraphs: string[];
  localTip: string;
  recommendedServices: ServiceId[];
  coverAccent: string;
  heroImageUrl: string;
}

export interface BookingDraft {
  serviceName: string;
  region: JakartaRegion;
  venue: VenueType;
  arrival: ArrivalPreference;
  customerName: string;
  locationNote: string;
}
