export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  detailText: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'kegiatan_harian' | 'mpls' | 'acara_tahunan';
  imageUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string; // e.g., "Wali Murid TK A", "Orang Tua Alumnus"
  text: string;
  rating: number;
  avatarUrl: string;
}

export interface SPMBStep {
  step: number;
  title: string;
  description: string;
}

export interface AgendaItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
}
