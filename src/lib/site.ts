/**
 * Identitas dan kontak situs. Satu tempat untuk semua data yang dipakai
 * di beberapa halaman.
 *
 * `email` boleh kosong: baris email akan disembunyikan dan tombol kontak
 * memakai WhatsApp. Isi `whatsapp` dengan format 62xxx tanpa + dan spasi.
 */
export type Lang = 'id' | 'en';

interface SiteConfig {
  name: string;
  tagline: Record<Lang, string>;
  email: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  location: Record<Lang, string>;
  available: boolean;
}

export const SITE: SiteConfig = {
  name: overrideName(import.meta.env.SITE_NAME, 'Andromedia Digital'),
  tagline: {
    id: 'Fullstack developer & pembangun website',
    en: 'Fullstack developer & web builder',
  },
  email: '',
  whatsapp: '6282137067558',
  github: 'https://github.com/Mikoalive',
  linkedin: '',
  location: {
    id: 'Indonesia · bekerja remote',
    en: 'Indonesia · working remotely',
  },
  available: true,
};

/** Tujuan tombol kontak utama: WhatsApp kalau ada, kalau tidak email. */
export function contactHref(): string {
  const number = SITE.whatsapp.replace(/\D/g, '');
  if (number.length > 0) return `https://wa.me/${number}`;
  return SITE.email ? `mailto:${SITE.email}` : '#main';
}

function overrideName(value: unknown, fallback: string): string {
  const text = typeof value === 'string' ? value.trim() : '';
  return text.length > 0 ? text : fallback;
}
