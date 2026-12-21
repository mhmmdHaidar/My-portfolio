import { createImageSeries } from './helpers.js';

export const projects = [
  {
    id: "proj-10",
    title: "GIS Data Bangda — Kemendagri RI",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Portal GIS publik Ditjen Bangda Kemendagri RI (proyek magang) untuk memetakan data urusan pemerintahan di 38 provinsi & 514 kab/kota dengan Leaflet.js dan Highcharts.",
      en: "Public GIS portal for Ditjen Bangda, Ministry of Home Affairs RI (internship project) mapping regional government affairs across 38 provinces & 514 regencies/cities."
    },
    fullDesc: {
      id: "Sistem Informasi Geografis (GIS) Data Bangda yang dikembangkan pada masa magang di Direktorat Jenderal Bina Pembangunan Daerah (Ditjen Bangda) Kementerian Dalam Negeri RI. Pada proyek ini, saya berfokus mengembangkan sisi antarmuka pengguna (User GIS Portal) berbasis CodeIgniter 3, PostgreSQL, Leaflet.js, dan Highcharts yang terintegrasi dengan data urusan daerah dari panel admin. Portal ini mencakup peta interaktif nasional 38 provinsi & 514 kab/kota (layer Peta/Satelit/Topografi & MarkerCluster), drill-down profil wilayah, katalog data multi-filter berbasis AJAX, tabel hierarki dataset teroptimasi tanpa N+1 query, pembacaan file Excel (XLSX) BLOB, endpoint REST API JSON, serta dashboard statistik kepatuhan SPM nasional.",
      en: "A Geographic Information System (GIS) portal developed during an internship at the Directorate General of Regional Development (Ditjen Bangda), Ministry of Home Affairs of the Republic of Indonesia. I focused on building the user-facing GIS portal using CodeIgniter 3, PostgreSQL, Leaflet.js, and Highcharts, seamlessly displaying regional government affairs data managed through the admin system. Features include an interactive national map covering 38 provinces & 514 regencies/cities (Street/Satellite/Topo layers & MarkerCluster), regional drill-down profiles, an AJAX multi-filter data catalog, N+1-optimized hierarchical dataset views, database BLOB Excel (XLSX) streaming, a JSON REST API endpoint, and an executive Highcharts compliance analytics dashboard."
    },
    thumbnail: "/assets/project/gis-kemendagri/gk1.webp",
    images: createImageSeries("/assets/project/gis-kemendagri", "gk", 5),
    tags: ["CodeIgniter 3", "PHP", "PostgreSQL", "Leaflet.js", "Highcharts", "REST API"],
    liveUrl: "#",
    githubUrl: "#",
    features: {
      id: [
        "Peta GIS Interaktif 38 Provinsi & 514 Kab/Kota (Leaflet.js, MarkerCluster & 3 Layer Peta/Satelit/Topografi)",
        "Eksplorasi Drill-Down Profil Provinsi & Kabupaten/Kota Lengkap dengan Konteks Wilayah Tetangga",
        "Katalog Data Bangda Multi-Filter (Provinsi, Kab/Kota, Urusan, Tahun, Jenis Data) Berbasis AJAX",
        "Detail Dataset Hierarki (Bebas N+1 Query), Viewer Binary Excel (XLSX) BLOB & Endpoint REST API JSON",
        "Dashboard Laporan & Statistik Kepatuhan SPM Nasional Interaktif dengan Highcharts"
      ],
      en: [
        "Interactive GIS Map Across 38 Provinces & 514 Regencies/Cities (Leaflet.js, MarkerCluster & 3 Base Layers)",
        "Provincial & Regency/City Drill-Down Profiles with Neighboring Region Map Context",
        "AJAX Multi-Filter Data Catalog (Province, Regency, Sectoral Affairs, Year & Dataset Type)",
        "Hierarchical Dataset Detail View (N+1 Query Optimized), Database BLOB Excel (XLSX) Reader & JSON REST API",
        "Executive National SPM Compliance & Sectoral Analytics Dashboard Powered by Highcharts"
      ]
    }
  },
  {
    id: "proj-6",
    title: "Uangku — Personal Finance PWA",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Aplikasi web mobile (PWA) pengelolaan keuangan pribadi dengan multi-dompet kartu digital, anggaran bulanan, grafik arus kas, dan asisten interaktif Tupi.",
      en: "Installable mobile-first personal finance PWA featuring multi-wallet digital cards, monthly budgeting, interactive cashflow analytics, and the Tupi help assistant."
    },
    fullDesc: {
      id: "Uangku adalah aplikasi Progressive Web App (PWA) manajemen keuangan pribadi berbasis Laravel, Inertia.js, React, Supabase, dan Tailwind CSS yang dirancang mobile-first dengan dukungan mode gelap/terang. Pengguna dapat mengelola banyak dompet (Bank, Cash, E-Wallet, Investasi) bergaya kartu digital yang dapat dikustomisasi, mencatat pemasukan, pengeluaran, dan transfer antar dompet secara cepat, mengatur anggaran bulanan per kategori, menganalisis tren arus kas & rasio tabungan dengan grafik interaktif, mengekspor laporan CSV, hingga mengikuti tur panduan 9 langkah dan bertanya langsung lewat asisten Tupi.",
      en: "Uangku is a mobile-first Personal Finance Progressive Web App (PWA) built with Laravel, Inertia.js, React, Supabase, and Tailwind CSS with full Light/Dark mode support. Users can manage multiple wallets (Bank, Cash, E-Wallet, Investment) styled as customizable digital cards, quickly record income, expenses, and balance-neutral inter-wallet transfers, set monthly category budgets, analyze cashflow trends and savings ratios with interactive charts, export filtered CSV reports, and explore features via a 9-step mascot-guided onboarding tour and built-in Tupi Q&A assistant."
    },
    thumbnail: "/assets/project/uangku/u1.webp",
    images: createImageSeries("/assets/project/uangku", "u", 8),
    tags: ["Laravel", "React", "Inertia.js", "Supabase", "Tailwind CSS", "PWA"],
    liveUrl: "https://uangku-beta-two.vercel.app/",
    githubUrl: "https://github.com/mhmmdHaidar/uangku",
    features: {
      id: [
        "Installable Mobile-First PWA dengan Bottom Navigation & Mode Gelap/Terang",
        "Multi-Dompet Kartu Digital (Bank, E-Wallet, Cash, Investasi) dengan 8 Tema Gradien",
        "Pencatatan Kilat Pemasukan, Pengeluaran, Transfer Antar Dompet & Kategori Kustom",
        "Anggaran Bulanan per Kategori, Analisis Alokasi & Evaluasi Rasio Tabungan Otomatis",
        "Grafik Tren Arus Kas Interaktif (Bar/Area), Filter Multi-Periode & Ekspor CSV",
        "Tur Panduan Interaktif 9 Langkah & Asisten Bantuan Tanya Tupi"
      ],
      en: [
        "Installable Mobile-First PWA with Bottom Navigation & Light/Dark Mode",
        "Multi-Wallet Digital Cards (Bank, E-Wallet, Cash, Investment) with 8 Gradient Themes",
        "Quick Income, Expense, Balance-Neutral Inter-Wallet Transfers & Custom Categories",
        "Monthly Category Budgeting, Allocation Breakdown & Automated Savings-Ratio Evaluation",
        "Interactive Cashflow Trend Charts (Bar/Area), Multi-Period Filtering & CSV Export",
        "9-Step Interactive Spotlight Onboarding Tour & Built-In Tanya Tupi Assistant"
      ]
    }
  },
  {
    id: "proj-7",
    title: "Netto — Marketplace HPP & Margin Calculator",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Kalkulator HPP, simulasi potongan admin marketplace 2026 (Shopee & Tokopedia/TikTok Shop), dan rekomendasi harga jual berbasis browser.",
      en: "Browser-based COGS (HPP), 2026 marketplace fee simulator (Shopee & Tokopedia/TikTok Shop), and selling price recommendation calculator."
    },
    fullDesc: {
      id: "Netto adalah aplikasi web kalkulator profitabilitas khusus seller e-commerce Indonesia yang memproses seluruh perhitungan 100% di browser tanpa perlu login atau mengirim data ke server. Dilengkapi rincian HPP & operasional, preset potongan marketplace 2026 (Shopee Non-Mall, Tokopedia / TikTok Shop, serta Kustom) lengkap dengan batas maksimal (cap) biaya program, biaya proses pesanan, toggle PPh Pasal 22 (0,5%), mode Cek Profit dan Rekomendasi Harga Jual Minimum dengan pembulatan otomatis, grafik donat proporsi harga jual, tabel komparasi lintas marketplace, katalog SKU tersimpan di LocalStorage dengan fitur ekspor CSV, serta modal kamus 18 istilah bisnis yang dapat dicari.",
      en: "Netto is a 100% client-side profitability calculator built for Indonesian e-commerce sellers with zero login or server data transmission. It includes itemized COGS (HPP) & operational breakdowns, editable 2026 marketplace fee presets (Shopee Non-Mall, Tokopedia / TikTok Shop, and Custom) with promo fee caps, order processing fees, and PPh Article 22 (0.5%) tax toggle, dual Profit Check & Minimum Price Recommendation modes with automatic price rounding, an interactive SVG donut proportion chart, a side-by-side cross-marketplace comparison table, a LocalStorage-persisted SKU catalog with CSV export, and a searchable 18-term business glossary modal."
    },
    thumbnail: "/assets/project/netto/n1.webp",
    images: createImageSeries("/assets/project/netto", "n", 6),
    tags: ["React", "Vite", "Tailwind CSS v4", "JavaScript ES6+", "LocalStorage", "CSV Export"],
    liveUrl: "https://netto-neon-theta.vercel.app/",
    githubUrl: "https://github.com/mhmmdHaidar/Netto",
    features: {
      id: [
        "Rincian Modal HPP & Preset Potongan Marketplace 2026 (Shopee, Tokopedia/TikTok Shop, Kustom)",
        "Mode Cek Profit & Rekomendasi Harga Jual Minimum dengan Pembulatan Otomatis (Rp100 / Rp500)",
        "Grafik Donat Proporsi Harga Jual (Modal, Potongan Platform, & Laba Bersih) + Alert Kesehatan Margin",
        "Tabel Komparasi Profitabilitas Lintas Marketplace dengan Penanda Opsi Terbaik",
        "Katalog Daftar SKU Lokal (LocalStorage), Muat 3 Skenario Contoh, & Ekspor CSV",
        "Modal Petunjuk & Kamus Bisnis Interaktif (18 Istilah) dengan Pencarian & Filter Kategori"
      ],
      en: [
        "COGS (HPP) Breakdown & 2026 Marketplace Fee Presets (Shopee, Tokopedia/TikTok Shop, Custom)",
        "Profit Check & Minimum Selling Price Recommendation Modes with Auto-Rounding (Rp100 / Rp500)",
        "Interactive Price Proportion Donut Chart (COGS, Platform Fees, & Net Profit) + Margin Health Alerts",
        "Side-by-Side Cross-Marketplace Comparison Table Highlighting the Best Option",
        "LocalStorage SKU Catalog with 3 Curated Sample Scenarios & 1-Click CSV Export",
        "Searchable & Filterable Help & Terminology Glossary Modal (18 Entries)"
      ]
    }
  },
  {
    id: "proj-8",
    title: "Sora Style — Fashion E-Commerce Platform",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Platform e-commerce fashion full-stack berbasis Laravel 11 & MySQL dengan fitur voucher diskon, checkout multi-alamat, panel admin, dan ekspor laporan PDF/Excel.",
      en: "Full-stack Laravel 11 & MySQL fashion e-commerce platform featuring coupon codes, multi-address checkout, an admin CMS, and PDF/Excel report exports."
    },
    fullDesc: {
      id: "Sora Style adalah aplikasi web e-commerce fashion full-stack yang dibangun menggunakan Laravel 11 (PHP 8.2), MySQL, Blade, Bootstrap 5, jQuery, dan Swiper.js. Mencakup etalase toko bergaya editorial (hero slider, kategori, hot deals, featured products), katalog dengan filter multi-kategori, brand, dan slider rentang harga, pencarian live AJAX, keranjang belanja & wishlist dengan sistem kupon diskon (fixed/persen), alur checkout dengan pemilihan alamat & rekening bank transfer, manajemen pesanan pelanggan, serta dashboard admin lengkap (CRUD Produk dengan Intervention Image, Kategori, Brand, Kupon, Slide, Bank, Pesanan, Pengguna) hingga ekspor laporan Order, User, dan Produk ke PDF (DomPDF) dan Excel (Maatwebsite Excel).",
      en: "Sora Style is a full-stack fashion e-commerce web application built with Laravel 11 (PHP 8.2), MySQL, Blade, Bootstrap 5, jQuery, and Swiper.js. It encompasses an editorial storefront (hero slider, category carousel, hot deals, featured products), a catalog with multi-facet category, brand, and price range filters, real-time AJAX search, shopping cart & wishlist with a coupon/voucher engine, multi-address & bank-transfer checkout, customer order tracking, and a comprehensive Admin Panel (CRUD for Products with Intervention Image, Categories, Brands, Coupons, Slides, Bank Accounts, Orders, Users) plus date-filtered PDF (DomPDF) and Excel (Maatwebsite Excel) report exports."
    },
    thumbnail: "/assets/project/sorastyle/ss1.webp",
    images: createImageSeries("/assets/project/sorastyle", "ss", 16),
    tags: ["Laravel 11", "MySQL", "Blade", "Bootstrap 5", "jQuery", "DomPDF & Excel"],
    liveUrl: "#",
    githubUrl: "https://github.com/mhmmdHaidar/E-commerce-projek",
    features: {
      id: [
        "Etalase Editorial, Katalog Multi-Filter (Kategori, Brand, Harga) & Pencarian Live AJAX",
        "Keranjang Belanja, Wishlist & Sistem Kupon Diskon (Fixed & Persentase)",
        "Checkout Terintegrasi Multi-Alamat, Pemilihan Rekening Bank & Pelacakan Pesanan",
        "Panel Admin Lengkap (Produk, Kategori, Brand, Kupon, Slide, Bank, Pesanan & User)",
        "Ekspor Laporan Pesanan, Pengguna & Produk Berdasarkan Rentang Tanggal ke PDF & Excel"
      ],
      en: [
        "Editorial Storefront, Multi-Facet Catalog Filtering (Category, Brand, Price) & Live AJAX Search",
        "Shopping Cart, Wishlist & Coupon/Voucher Engine (Fixed & Percentage Discounts)",
        "Multi-Address Checkout, Bank Transfer Selection & Customer Order Tracking",
        "Full Admin Panel (Products, Categories, Brands, Coupons, Slides, Banks, Orders & Users)",
        "Date-Filtered Order, User & Product Report Exports to PDF & Excel"
      ]
    }
  },
  {
    id: "proj-9",
    title: "Bagas Barbershop — Premium Grooming Landing Page",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Landing page barbershop modern berbasis React 19 & Tailwind CSS v4 dengan animasi hero sinematik, kartu layanan 3D tilt, lookbook parallax, dan booking WhatsApp.",
      en: "Modern barbershop landing page built with React 19 & Tailwind CSS v4 featuring a cinematic scroll-driven hero, 3D tilt service cards, parallax lookbook, and WhatsApp booking."
    },
    fullDesc: {
      id: "Bagas Barbershop adalah website landing page bergaya modern dan elegan yang dibangun dengan React 19, Vite, Tailwind CSS v4, dan Framer Motion. Menghadirkan pengalaman visual interaktif mulai dari hero sinematik berbasis scroll (split-door reveal & animasi gunting wipe-cut), tombol magnetik, kartu layanan dengan efek 3D tilt, galeri lookbook 3 kolom parallax otomatis, profil & statistik cabang, testimoni pelanggan, direktori multi-cabang terintegrasi Google Maps & booking WhatsApp per cabang, mode Gelap/Terang, lazy-loaded sections, serta struktur SEO JSON-LD LocalBusiness.",
      en: "Bagas Barbershop is a modern, elegant grooming landing page built with React 19, Vite, Tailwind CSS v4, and Framer Motion. It delivers rich interactive experiences including a scroll-driven cinematic hero (split-door reveal & giant scissor wipe-cut animation), magnetic CTA buttons, 3D tilt service cards with pre-filled WhatsApp booking, a continuous 3-column parallax masonry lookbook, brand statistics, customer testimonials, a multi-branch locator with Google Maps & branch-specific WhatsApp booking, Dark/Light mode, lazy-loaded below-the-fold sections, and LocalBusiness JSON-LD SEO metadata."
    },
    thumbnail: "/assets/project/bagasbarbershop/bb1.webp",
    images: createImageSeries("/assets/project/bagasbarbershop", "bb", 6),
    tags: ["React 19", "Vite", "Tailwind CSS v4", "Framer Motion", "Lucide React"],
    liveUrl: "#",
    githubUrl: "https://github.com/mhmmdHaidar/BagasBarbershop",
    features: {
      id: [
        "Hero Sinematik Berbasis Scroll (Split-Door Reveal, Animasi Gunting Wipe-Cut & Magnetic Button)",
        "Kartu Layanan Interaktif dengan Efek 3D Tilt & Direct Booking WhatsApp Otomatis",
        "Galeri Lookbook Masonry 3 Kolom dengan Animasi Parallax Berkelanjutan",
        "Direktori Multi-Cabang dengan Tautan Google Maps, Booking per Cabang & Floating WhatsApp",
        "Mode Gelap / Terang (Dark/Light Mode), Lazy Loading Komponen & SEO JSON-LD LocalBusiness"
      ],
      en: [
        "Scroll-Driven Cinematic Hero (Split-Door Reveal, Scissor Wipe-Cut Animation & Magnetic Buttons)",
        "Interactive 3D Tilt Service Cards with Pre-Filled WhatsApp Booking Links",
        "Continuous 3-Column Parallax Masonry Haircut Lookbook Gallery",
        "Multi-Branch Locator with Google Maps, Per-Branch WhatsApp Booking & Floating CTA",
        "Dark / Light Mode Toggle, Below-the-Fold Lazy Loading & LocalBusiness JSON-LD SEO"
      ]
    }
  },
  {
    id: "proj-1",
    title: "Monoalphabetic Cipher",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Simulator untuk enkripsi presisi. Ubah teks biasa menjadi sandi rahasia dalam hitungan detik menggunakan algoritma Monoalphabetic Cipher berbasis web.",
      en: "Precision encryption simulator. Turn plain text into secret cipher in seconds using a web-based Monoalphabetic Cipher algorithm."
    },
    fullDesc: {
      id: "Aplikasi web ini merupakan transformasi dan modernisasi dari konsep tersebut ke dalam bentuk antarmuka web interaktif (React.js), yang memungkinkan pengguna untuk memvisualisasikan bagaimana permutasi kunci dan distribusi frekuensi karakter bekerja secara real-time.",
      en: "This web app is a transformation and modernization of the encryption concept into an interactive web interface (React.js), allowing users to visualize how key permutations and character frequency distributions work in real-time."
    },
    thumbnail: "/assets/project/monoalphabetic/ma1.webp",
    images: createImageSeries("/assets/project/monoalphabetic", "ma", 3),
    tags: ["React", "Vanilla CSS", "JavaScript ES6+", "Vite"],
    liveUrl: "#",
    githubUrl: "https://github.com/mhmmdHaidar/Monoalphabetic-app",
    features: {
      id: [
        "Simulator ini berjalan sepenuhnya di sisi klien (Client-Side)",
        "Animasi 3D interaktif",
        "Mode Gelap / Terang responsif",
        "Enkripsi & dekripsi teks dengan algoritma Monoalphabetic Cipher"
      ],
      en: [
        "100% Client-Side Simulator",
        "Interactive 3D Animations",
        "Responsive Dark / Light Mode",
        "Text Encryption & Decryption using Monoalphabetic Cipher"
      ]
    }
  },
  {
    id: "proj-2",
    title: "Smart Inventory & Asset Management",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Sistem inventaris enterprise berbasis Laravel untuk pencatatan barang dan pelaporan transaksi otomatis.",
      en: "Enterprise inventory system based on Laravel for item tracking and automated transaction reporting."
    },
    fullDesc: {
      id: "Sistem manajemen stok & inventaris perusahaan dengan modul role-based access control (RBAC), audit logging, barcode scanner, dan laporan ekspor PDF/Excel.",
      en: "Company stock & inventory management system with role-based access control (RBAC), audit logging, barcode scanner, and PDF/Excel export reports."
    },
    thumbnail: "/assets/project/smartinventory/smartinventory1.webp",
    images: [
      "/assets/project/smartinventory/si2.webp",
      "/assets/project/smartinventory/smartinventory1.webp",
      "/assets/project/smartinventory/si3.webp",
      "/assets/project/smartinventory/si4.webp"
    ],
    tags: ["Laravel 11", "MySQL", "Tailwind CSS", "Chart.js", "Alpine.js"],
    liveUrl: "#",
    githubUrl: "https://github.com/mhmmdHaidar/smart-inventory",
    features: {
      id: [
        "Role-Based Access Control (Superadmin, Manager, Staff)",
        "Log Keluar/Masuk Stok Otomatis & Notifikasi Stok Menipis",
        "Dashboard Analitik Keuangan & Transaksi Interaktif",
        "Ekspor Laporan PDF & Excel 1-Klik"
      ],
      en: [
        "Role-Based Access Control (Superadmin, Manager, Staff)",
        "Automated Stock In/Out Logs & Low Stock Notifications",
        "Interactive Financial & Transaction Analytics Dashboard",
        "1-Click PDF & Excel Report Export"
      ]
    }
  },
  {
    id: "proj-3",
    title: "CareerAI - Job Matcher & Skill Gap Analyzer",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "CareerAI adalah platform berbasis AI yang dirancang untuk membantu mahasiswa dan fresh graduate mempersiapkan diri menghadapi dunia kerja profesional.",
      en: "CareerAI is an AI-driven platform designed to help students and fresh graduates prepare for the professional workforce."
    },
    fullDesc: {
      id: "CareerAI adalah platform berbasis AI yang dirancang untuk membantu mahasiswa dan fresh graduate mempersiapkan diri menghadapi dunia kerja profesional. Dengan CareerAI, pengguna dapat mengunggah CV mereka dan mendapatkan analisis mendalam mengenai kekuatan, kelemahan, serta rekomendasi peningkatan yang dipersonalisasi. Selain itu, platform ini menyediakan fitur simulasi wawancara kerja interaktif yang menggunakan teknologi AI canggih untuk memberikan pengalaman wawancara yang realistis dan membantu pengguna membangun kepercayaan diri.",
      en: "CareerAI is an AI-driven platform designed to help students and fresh graduates prepare for the professional workforce. Users can upload their CV to receive an in-depth analysis of their strengths, weaknesses, and personalized improvement recommendations. Additionally, the platform features interactive AI mock interviews offering realistic experience to build user confidence."
    },
    thumbnail: "/assets/project/career/c1.webp",
    images: createImageSeries("/assets/project/career", "c", 6),
    tags: ["Laravel", "React", "API Gemini", "Tailwind CSS", "MySQL", "Inertia.js"],
    liveUrl: "#",
    githubUrl: "https://github.com/mhmmdHaidar/AI-Career",
    features: {
      id: [
        "Ekstraksi CV PDF Instan",
        "Analisis Skill Gap & Rekomendasi Karir",
        "Simulasi Wawancara Interaktif",
        "Peta Skill Gap & Roadmap"
      ],
      en: [
        "Instant PDF CV Extraction",
        "Skill Gap Analysis & Career Recommendations",
        "Interactive AI Mock Interviews",
        "Skill Gap Mapping & Roadmap"
      ]
    }
  },
  {
    id: "proj-4",
    title: "Landing Page Coffee Shop",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Landing page untuk coffee shop dengan desain modern dan interaktif.",
      en: "Landing page for a coffee shop featuring a modern and interactive design."
    },
    fullDesc: {
      id: "Aplikasi website berkonsep Company Profile & Digital Menu untuk bisnis coffee shop. Dibangun dari hulu ke hilir memadukan keandalan Laravel sebagai backend dan React.js lewat jembatan Inertia.js untuk pengalaman antarmuka SPA (Single Page Application) yang mulus dengan tema visual yang modern.",
      en: "A Company Profile & Digital Menu web application for coffee shop businesses. Built end-to-end utilizing the reliability of Laravel as backend and React.js via Inertia.js for a smooth SPA (Single Page Application) interface, emphasizing a modern visual theme."
    },
    thumbnail: "/assets/project/coffeeshop/khi1.webp",
    images: createImageSeries("/assets/project/coffeeshop", "khi", 3),
    tags: ["React", "Laravel", "Tailwind CSS", "Framer Motion", "Filament"],
    liveUrl: "#",
    githubUrl: "https://github.com/mhmmdHaidar/CoffeeShop-Landing-Page",
    features: {
      id: [
        "Desain Modern & Responsif",
        "Digital Menu Interaktif",
        "Galeri & Ambience",
        "Admin Panel Manajemen Konten",
        "Informasi Bisnis Terintegrasi"
      ],
      en: [
        "Modern & Responsive Design",
        "Interactive Digital Menu",
        "Gallery & Environment Showcases",
        "Content Management Admin Panel",
        "Integrated Business Information"
      ]
    }
  },
  {
    id: "proj-5",
    title: "Digital Khitanan Invitation Web",
    category: { id: "Web", en: "Web" },
    shortDesc: {
      id: "Website undangan khitanan digital dwibahasa (ID/EN) bertema Islami modern dengan animasi cover pintu ganda, nama tamu dinamis, dan RSVP real-time.",
      en: "Modern Islamic-themed bilingual (ID/EN) digital circumcision invitation web app featuring split-door cover animation, dynamic guest URLs, and real-time RSVP."
    },
    fullDesc: {
      id: "Aplikasi web undangan khitanan digital berkonsep mobile-first dengan estetika navy & emas bergaya geometris Islami. Dilengkapi animasi pembuka pintu ganda, personalisasi nama tamu melalui parameter URL (?to=), pengalih bahasa ID/EN instan, kontrol musik latar, hitung mundur acara, integrasi Google Maps & Google Calendar, galeri foto interaktif, serta buku ucapan & RSVP berbasis Firebase Firestore.",
      en: "A mobile-first digital circumcision invitation web application featuring an elegant navy-and-gold Islamic geometric aesthetic. Built with an animated split-door cover, dynamic guest personalization via URL query parameters (?to=), instant ID/EN language switching, background audio controls, live event countdown, Google Maps & Google Calendar integration, interactive photo gallery, and a real-time RSVP & guestbook powered by Firebase Firestore."
    },
    thumbnail: "/assets/project/undangan-digital/khitan-titan/uk1.webp",
    images: createImageSeries("/assets/project/undangan-digital/khitan-titan", "uk", 9),
    tags: ["Vite", "JavaScript ES6+", "Tailwind CSS", "Firebase Firestore", "AOS"],
    liveUrl: "https://undangan-khitan-titan-mhahardika-ba.vercel.app/",
    githubUrl: "https://github.com/mhmmdHaidar/Undangan-khitan-Titan-Mhahardika-Bachtiar",
    features: {
      id: [
        "Animasi Cover Pintu Ganda & Personalisasi Nama Tamu via URL (?to=)",
        "Dukungan Dwibahasa Instan (Indonesia / Inggris) & Kontrol Musik Latar",
        "Live Countdown Acara, Embed Google Maps & Tombol Save to Calendar",
        "Buku Ucapan & Konfirmasi Kehadiran (RSVP) Real-Time dengan Firebase Firestore",
        "Galeri Foto Interaktif dengan Lightbox & Animasi Scroll (AOS)"
      ],
      en: [
        "Split-Door Cover Animation & Dynamic Guest Name via URL (?to=)",
        "Instant Bilingual Switcher (ID / EN) & Background Music Controls",
        "Live Event Countdown, Embedded Google Maps & Save to Calendar Integration",
        "Real-Time RSVP & Guestbook Wishes powered by Firebase Firestore",
        "Interactive Photo Gallery Lightbox & Scroll Animations (AOS)"
      ]
    }
  }
];
