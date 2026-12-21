import { createImageSeries } from './helpers.js';

export const personal = {
  name: "Nur Muhammad Haidar",
  nickname: "Haidar",
  role: "Full-Stack Web Developer",
  tagline: {
    id: "Membangun Nilai Digital & Aplikasi Web Berkinerja Tinggi.",
    en: "Building Digital Value & High-Performance Web Applications."
  },
  location: "Kab Tangerang, Banten, Indonesia",
  email: "mhmmdhaidar1212@gmail.com",
  phone: "+6283877392831",
  bio: {
    id: "Saya adalah seorang Web Developer passionate yang berfokus pada pengembangan aplikasi web modern, antarmuka interaktif responsif, dan arsitektur sistem yang scalable. Memiliki ketertarikan tinggi pada UI/UX clean design serta pengalaman membuat berbagai solusi digital berbasis React, Next.js, dan Laravel.",
    en: "I am a passionate Web Developer focused on developing modern web applications, responsive interactive interfaces, and scalable system architectures. I have a strong interest in clean UI/UX design and experience in building various digital solutions based on React, Next.js, and Laravel."
  },
  bio_extra: {
    id: "Fokus utama saya adalah membangun solusi web yang scalable, responsif di semua perangkat, serta memiliki antarmuka yang bersih dan mudah digunakan oleh pengguna.",
    en: "My main focus is building web solutions that are scalable, responsive across all devices, and feature clean, user-friendly interfaces."
  },
  portfolioUrl: "https://haidar-portofolio.vercel.app/",
  spotifyUrl: "https://open.spotify.com/playlist/1pfIqB4U58IsW6UpDTQd4i?si=f61225d5ceff40a4",
  resumeUrl: "https://drive.google.com/uc?export=download&id=1Vv6-3Jg7wlBN6gL21fCOfkwl8U9J2RP8",
  avatarMain: "/assets/haidar2.webp",
  aboutImages: createImageSeries("/assets/aboutcard", "haidar", 5)
};

export const stats = [
  {
    label: { id: "Tahun Pengalaman", en: "Years Experience" },
    value: "2+",
    suffix: { id: "Tahun", en: "Years" }
  },
  {
    label: { id: "Teknologi Dikuasai", en: "Technologies Mastered" },
    value: "15+",
    suffix: { id: "Stack", en: "Stacks" }
  }
];

export const socials = [
  { name: "GitHub", url: "https://github.com/mhmmdHaidar/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-haidar-02998935a" },
  { name: "Instagram", url: "https://www.instagram.com/hdarrrr_12" }
];
