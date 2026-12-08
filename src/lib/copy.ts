import type { RouteKey } from './i18n';
import type { Lang } from './site';

export interface Copy {
  meta: { title: string; description: string };
  nav: Record<RouteKey, string>;
  navLabel: string;
  skip: string;
  menu: string;
  langSwitch: { label: string; aria: string };
  headerCta: string;
  footer: { tagline: string; built: string; rights: string; available: string };
  home: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    facts: string[];
    servicesTitle: string;
    servicesNote: string;
    workTitle: string;
    workNote: string;
    workAll: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutBody: string;
    aboutPoints: string[];
    aboutCta: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    intro: string;
    forWhom: string;
    deliverables: string;
    timeline: string;
    priceNote: string;
    ctaTitle: string;
    ctaBody: string;
  };
  workPage: {
    eyebrow: string;
    title: string;
    intro: string;
    countLabel: string;
    read: string;
    empty: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string[];
    principlesTitle: string;
    principles: { title: string; body: string }[];
    processTitle: string;
    processNote: string;
    process: { title: string; body: string }[];
    stackTitle: string;
    stackNote: string;
    ctaTitle: string;
    ctaBody: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    emailLabel: string;
    whatsappLabel: string;
    githubLabel: string;
    locationLabel: string;
    responseLabel: string;
    responseValue: string;
    checklistTitle: string;
    checklist: string[];
    buttonEmail: string;
    buttonWhatsapp: string;
    workLink: string;
  };
  project: {
    eyebrow: string;
    back: string;
    year: string;
    role: string;
    stack: string;
    links: string;
    more: string;
    ctaTitle: string;
    ctaBody: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
    contact: string;
  };
}

export const COPY: Record<Lang, Copy> = {
  id: {
    meta: {
      title: 'Jasa pembuatan website',
      description:
        'Saya membangun website cepat, rapi, dan mudah dirawat untuk usaha kecil dan profesional — dari company profile sampai toko online.',
    },
    nav: {
      home: 'Beranda',
      services: 'Layanan',
      work: 'Karya',
      about: 'Tentang',
      contact: 'Kontak',
    },
    navLabel: 'Navigasi utama',
    skip: 'Lewati ke konten',
    menu: 'Menu',
    langSwitch: { label: 'EN', aria: 'Ganti ke Bahasa Inggris' },
    headerCta: 'Diskusikan proyek',
    footer: {
      tagline: 'Website untuk usaha yang ingin hadir secara online dengan benar.',
      built: 'Dibangun dengan Astro.',
      rights: 'Semua hak dilindungi.',
      available: 'Terbuka untuk proyek baru',
    },
    home: {
      eyebrow: 'Jasa pembuatan website',
      title: 'Website yang bekerja untuk usaha Anda,',
      titleAccent: 'bukan sekadar terlihat bagus.',
      intro:
        'Saya membangun situs cepat, rapi, dan mudah dirawat untuk usaha kecil dan profesional — dari company profile sampai toko online.',
      primaryCta: 'Diskusikan proyek',
      secondaryCta: 'Lihat karya',
      facts: ['Build statis', 'WordPress bila perlu', 'Biaya hosting rendah'],
      servicesTitle: 'Yang bisa saya bangun',
      servicesNote:
        'Empat jenis proyek yang paling sering diminta. Tidak ada paket kaku — ruang lingkup disusun bersama.',
      workTitle: 'Karya pilihan',
      workNote: 'Proyek dan eksperimen yang bisa dibuka dan diperiksa sendiri.',
      workAll: 'Semua karya',
      aboutEyebrow: 'Cara kerja',
      aboutTitle: 'Mulai dari masalah, bukan template.',
      aboutBody:
        'Setiap proyek dimulai dari pertanyaan yang sama: halaman ini harus membuat orang melakukan apa? Desain, konten, dan kode disusun untuk menjawab itu — bukan untuk memenuhi galeri.',
      aboutPoints: [
        'Satu orang, satu penanggung jawab',
        'Kode dan konten bisa dirawat',
        'Diukur, bukan dikira-kira',
      ],
      aboutCta: 'Selengkapnya tentang saya',
      ctaTitle: 'Punya proyek yang perlu website?',
      ctaBody:
        'Ceritakan singkat kebutuhan Anda. Saya balas dengan langkah pertama yang jelas, bukan penawaran panjang.',
      ctaButton: 'Mulai diskusi',
    },
    servicesPage: {
      eyebrow: 'Layanan',
      title: 'Dibangun sesuai kebutuhan, bukan dipaksa masuk paket.',
      intro:
        'Semua proyek dimulai dari percakapan singkat tentang tujuan, isi, dan tenggat. Dari situ ruang lingkup dan harga disusun.',
      forWhom: 'Cocok untuk',
      deliverables: 'Yang Anda dapat',
      timeline: 'Perkiraan waktu',
      priceNote:
        'Penawaran mengikuti ruang lingkup, bukan daftar harga tetap. Tidak ada biaya tersembunyi.',
      ctaTitle: 'Belum yakin butuh yang mana?',
      ctaBody: 'Ceritakan situasinya. Saya bantu tentukan bentuk yang paling masuk akal.',
    },
    workPage: {
      eyebrow: 'Karya',
      title: 'Karya dan eksperimen',
      intro:
        'Portofolio ini juga tempat latihan: setiap proyek di bawah dibangun untuk menguji satu bagian alur kerja, dari struktur konten sampai deploy.',
      countLabel: 'proyek',
      read: 'Baca studi kasus',
      empty: 'Belum ada karya yang dipublikasikan.',
    },
    about: {
      eyebrow: 'Tentang',
      title: 'Situs yang bisa dirawat, bukan hanya dipamerkan.',
      lead: [
        'Saya fullstack developer yang lebih sering mengerjakan sisi yang terlihat dan tidak terlihat sekaligus: struktur halaman, tampilan, performa, dan cara konten diperbarui.',
        'Fokus saya sederhana — membuat website yang cukup cepat, cukup jelas, dan cukup rapi sehingga pemiliknya tidak perlu bergantung pada orang lain untuk hal kecil.',
      ],
      principlesTitle: 'Prinsip kerja',
      principles: [
        {
          title: 'Masalah dulu, desain kemudian',
          body: 'Sebelum memilih warna atau font, saya pastikan tahu siapa pembacanya dan tindakan apa yang diharapkan.',
        },
        {
          title: 'Sederhana yang bisa dipertahankan',
          body: 'Teknologi dipilih karena umurnya panjang dan mudah dirawat, bukan karena sedang populer.',
        },
        {
          title: 'Serahkan dengan panduan',
          body: 'Setiap proyek selesai dengan catatan cara mengubah konten, deploy, dan memulihkan bila ada masalah.',
        },
      ],
      processTitle: 'Alur kerja',
      processNote: 'Empat tahap, masing-masing dengan hasil yang bisa diperiksa.',
      process: [
        {
          title: 'Diskusi',
          body: 'Tujuan, isi yang sudah ada, tenggat, dan anggaran. Hasilnya satu catatan ruang lingkup.',
        },
        {
          title: 'Rancangan',
          body: 'Struktur halaman dan arah visual. Anda melihat bentuknya sebelum kode ditulis.',
        },
        {
          title: 'Bangun',
          body: 'Halaman dibangun bertahap dan bisa dilihat lewat tautan preview. Revisi dilakukan di sini.',
        },
        {
          title: 'Serah terima',
          body: 'Domain, deploy, panduan singkat, dan pendampingan setelah situs online.',
        },
      ],
      stackTitle: 'Perangkat yang dipakai',
      stackNote:
        'Dipilih untuk kecepatan, biaya rendah, dan kemudahan perawatan. Bukan daftar lengkap semua yang pernah saya coba.',
      ctaTitle: 'Ingin tahu apakah proyek Anda cocok?',
      ctaBody: 'Kirim satu paragraf tentang rencana Anda. Saya jawab dengan jujur.',
    },
    contact: {
      eyebrow: 'Kontak',
      title: 'Mari bicara tentang proyek Anda.',
      lead: 'Ceritakan tujuan, tenggat, dan hal yang sudah ada. Tidak perlu proposal panjang — beberapa kalimat sudah cukup untuk mulai.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      locationLabel: 'Lokasi',
      responseLabel: 'Waktu balasan',
      responseValue: 'Biasanya dalam 1×24 jam pada hari kerja.',
      checklistTitle: 'Agar balasan lebih cepat',
      checklist: [
        'Tujuan situs dalam satu kalimat',
        'Dua atau tiga contoh situs yang disukai',
        'Tenggat atau tanggal peluncuran',
        'Kisaran anggaran, kalau sudah ada',
      ],
      buttonEmail: 'Kirim email',
      buttonWhatsapp: 'Chat WhatsApp',
      workLink: 'Lihat karya dulu',
    },
    project: {
      eyebrow: 'Studi kasus',
      back: 'Semua karya',
      year: 'Tahun',
      role: 'Peran',
      stack: 'Stack',
      links: 'Tautan',
      more: 'Karya lain',
      ctaTitle: 'Butuh sesuatu yang serupa?',
      ctaBody: 'Ceritakan konteksnya. Saya bantu pilih bentuk yang paling tepat.',
    },
    notFound: {
      title: 'Halaman tidak ditemukan',
      body: 'Alamatnya mungkin salah, atau halaman sudah dipindahkan.',
      home: 'Kembali ke beranda',
      contact: 'Hubungi saya',
    },
  },
  en: {
    meta: {
      title: 'Web development services',
      description:
        'I build fast, tidy, and maintainable websites for small businesses and professionals — from company profiles to online stores.',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
    },
    navLabel: 'Main navigation',
    skip: 'Skip to content',
    menu: 'Menu',
    langSwitch: { label: 'ID', aria: 'Switch to Indonesian' },
    headerCta: 'Start a project',
    footer: {
      tagline: 'Websites for businesses that want to be online properly.',
      built: 'Built with Astro.',
      rights: 'All rights reserved.',
      available: 'Open to new projects',
    },
    home: {
      eyebrow: 'Web development services',
      title: 'Websites that work for your business,',
      titleAccent: 'not just look good.',
      intro:
        'I build fast, tidy, and maintainable sites for small businesses and professionals — from company profiles to online stores.',
      primaryCta: 'Start a project',
      secondaryCta: 'See the work',
      facts: ['Static build', 'WordPress when needed', 'Low hosting cost'],
      servicesTitle: 'What I can build',
      servicesNote:
        'Four kinds of projects people ask for most. No rigid packages — scope is agreed together.',
      workTitle: 'Selected work',
      workNote: 'Projects and experiments you can open and inspect yourself.',
      workAll: 'All work',
      aboutEyebrow: 'How I work',
      aboutTitle: 'Start from the problem, not a template.',
      aboutBody:
        'Every project begins with the same question: what should this page make people do? Design, copy, and code are arranged to answer that — not to fill a gallery.',
      aboutPoints: [
        'One person, one point of responsibility',
        'Code and content stay maintainable',
        'Measured, not guessed',
      ],
      aboutCta: 'More about me',
      ctaTitle: 'Have a project that needs a website?',
      ctaBody:
        'Tell me the short version. You get a clear first step back, not a long sales pitch.',
      ctaButton: 'Start a conversation',
    },
    servicesPage: {
      eyebrow: 'Services',
      title: 'Built around the need, not forced into a package.',
      intro:
        'Every project starts with a short conversation about goals, content, and deadlines. Scope and price follow from there.',
      forWhom: 'Good for',
      deliverables: 'What you get',
      timeline: 'Typical timeline',
      priceNote:
        'Quotes follow scope, not a fixed price list. No hidden costs.',
      ctaTitle: 'Not sure which one you need?',
      ctaBody: 'Describe the situation. I will help pick the shape that makes sense.',
    },
    workPage: {
      eyebrow: 'Work',
      title: 'Projects and experiments',
      intro:
        'This portfolio is also a practice ground: each project below was built to test one part of the workflow, from content structure to deployment.',
      countLabel: 'projects',
      read: 'Read the case study',
      empty: 'No published work yet.',
    },
    about: {
      eyebrow: 'About',
      title: 'Sites that can be maintained, not just displayed.',
      lead: [
        'I am a fullstack developer who usually works on both the visible and invisible sides: page structure, interface, performance, and how content gets updated.',
        'My focus is simple — websites that are fast enough, clear enough, and tidy enough that their owners do not depend on someone else for small changes.',
      ],
      principlesTitle: 'Working principles',
      principles: [
        {
          title: 'Problem first, design second',
          body: 'Before picking colours or fonts, I make sure I know who is reading and what they should do next.',
        },
        {
          title: 'Simple enough to keep',
          body: 'Technology is chosen for longevity and ease of maintenance, not because it is trending.',
        },
        {
          title: 'Hand over with a guide',
          body: 'Every project ends with notes on editing content, deploying, and recovering when something breaks.',
        },
      ],
      processTitle: 'The process',
      processNote: 'Four stages, each with something you can review.',
      process: [
        {
          title: 'Conversation',
          body: 'Goals, existing content, deadlines, and budget. The result is a short scope note.',
        },
        {
          title: 'Design',
          body: 'Page structure and visual direction. You see the shape before code is written.',
        },
        {
          title: 'Build',
          body: 'Pages are built in stages and shared through a preview link. Revisions happen here.',
        },
        {
          title: 'Handover',
          body: 'Domain, deployment, a short guide, and support after the site is live.',
        },
      ],
      stackTitle: 'Tools I use',
      stackNote:
        'Chosen for speed, low cost, and easy maintenance. Not an exhaustive list of everything I have tried.',
      ctaTitle: 'Want to know if your project fits?',
      ctaBody: 'Send one paragraph about the plan. You get an honest answer.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let us talk about your project.',
      lead: 'Tell me the goal, the deadline, and what already exists. No long proposal needed — a few sentences are enough to start.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      locationLabel: 'Location',
      responseLabel: 'Response time',
      responseValue: 'Usually within one business day.',
      checklistTitle: 'To get a faster reply',
      checklist: [
        'The site goal in one sentence',
        'Two or three sites you like',
        'A deadline or launch date',
        'A budget range, if you have one',
      ],
      buttonEmail: 'Send an email',
      buttonWhatsapp: 'Chat on WhatsApp',
      workLink: 'See the work first',
    },
    project: {
      eyebrow: 'Case study',
      back: 'All work',
      year: 'Year',
      role: 'Role',
      stack: 'Stack',
      links: 'Links',
      more: 'More work',
      ctaTitle: 'Need something similar?',
      ctaBody: 'Describe the context. I will help pick the right shape.',
    },
    notFound: {
      title: 'Page not found',
      body: 'The address may be wrong, or the page has moved.',
      home: 'Back to home',
      contact: 'Get in touch',
    },
  },
};
