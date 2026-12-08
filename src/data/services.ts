import type { Lang } from '../lib/site';

export interface Service {
  id: string;
  title: string;
  summary: string;
  forWhom: string;
  deliverables: string[];
  timeline: string;
  note?: string;
}

export const SERVICES: Record<Lang, Service[]> = {
  id: [
    {
      id: 'company-profile',
      title: 'Company profile',
      summary:
        'Situs 5–7 halaman untuk memperkenalkan usaha, layanan, dan alasan orang harus mempercayainya.',
      forWhom: 'Usaha jasa, konsultan, klinik, sekolah, dan komunitas.',
      deliverables: [
        'Struktur halaman dan alur baca',
        'Desain khusus, bukan template',
        'Copywriting ringkas per halaman',
        'SEO dasar, sitemap, dan WhatsApp',
      ],
      timeline: '2–3 minggu',
    },
    {
      id: 'landing-page',
      title: 'Landing page',
      summary:
        'Satu halaman yang fokus pada satu tindakan: menghubungi, mendaftar, atau membeli.',
      forWhom: 'Kampanye iklan, peluncuran produk, dan validasi ide.',
      deliverables: [
        'Satu pesan utama yang jelas',
        'Struktur penawaran dan bukti',
        'Form atau tombol WhatsApp',
        'Analytics dan pengukuran konversi',
      ],
      timeline: '1–2 minggu',
    },
    {
      id: 'toko-online',
      title: 'Toko online',
      summary:
        'Katalog produk, keranjang, pembayaran, dan ongkir yang siap dipakai berjualan.',
      forWhom: 'Usaha yang mulai menjual produk secara online.',
      deliverables: [
        'Katalog dan halaman produk',
        'Keranjang dan checkout',
        'Pembayaran dan pengiriman',
        'Panduan mengelola pesanan',
      ],
      timeline: '3–6 minggu',
      note: 'Butuh WordPress + WooCommerce, bukan situs statis.',
    },
    {
      id: 'konten-wordpress',
      title: 'Situs konten + WordPress',
      summary:
        'Blog atau portal yang tetap cepat dimuat, tetapi nyaman diisi lewat editor WordPress.',
      forWhom: 'Media, komunitas, dan bisnis yang rutin menerbitkan tulisan.',
      deliverables: [
        'WordPress headless + Astro',
        'Tampilan baca yang cepat',
        'Kategori, pencarian, dan sitemap',
        'Panduan menulis untuk editor',
      ],
      timeline: '2–4 minggu',
      note: 'Butuh hosting WordPress dan Application Password.',
    },
  ],
  en: [
    {
      id: 'company-profile',
      title: 'Company profile',
      summary:
        'A 5–7 page site that explains what you do, who it is for, and why people should trust you.',
      forWhom: 'Service businesses, consultants, clinics, schools, and communities.',
      deliverables: [
        'Page structure and reading flow',
        'Custom design, not a template',
        'Concise copy for every page',
        'Base SEO, sitemap, and WhatsApp',
      ],
      timeline: '2–3 weeks',
    },
    {
      id: 'landing-page',
      title: 'Landing page',
      summary: 'One page focused on one action: get in touch, sign up, or buy.',
      forWhom: 'Ad campaigns, product launches, and idea validation.',
      deliverables: [
        'One clear main message',
        'Offer and proof structure',
        'A form or WhatsApp button',
        'Analytics and conversion tracking',
      ],
      timeline: '1–2 weeks',
    },
    {
      id: 'toko-online',
      title: 'Online store',
      summary: 'Product catalog, cart, payments, and shipping, ready to sell.',
      forWhom: 'Businesses starting to sell products online.',
      deliverables: [
        'Catalog and product pages',
        'Cart and checkout',
        'Payments and shipping',
        'Order management guide',
      ],
      timeline: '3–6 weeks',
      note: 'Requires WordPress + WooCommerce, not a static site.',
    },
    {
      id: 'konten-wordpress',
      title: 'Content site + WordPress',
      summary:
        'A blog or publication that loads fast but is still easy to fill through the WordPress editor.',
      forWhom: 'Media, communities, and businesses that publish regularly.',
      deliverables: [
        'Headless WordPress + Astro',
        'A fast reading experience',
        'Categories, search, and sitemap',
        'A writing guide for editors',
      ],
      timeline: '2–4 weeks',
      note: 'Requires WordPress hosting and an Application Password.',
    },
  ],
};
