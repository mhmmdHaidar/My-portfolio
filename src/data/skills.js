export const skillCategories = [
  {
    title: { id: "Frontend Development", en: "Frontend Development" },
    skills: [
      { name: "React.js", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "react" },
      { name: "Next.js", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "nextdotjs" },
      { name: "TypeScript / JS", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "typescript" },
      { name: "Tailwind CSS", level: { id: "Ahli", en: "Expert" }, iconSlug: "tailwindcss" },
      { name: "Framer Motion", level: { id: "Menengah", en: "Intermediate" }, iconSlug: "framer" },
      { name: "HTML5 / CSS3", level: { id: "Ahli", en: "Expert" }, iconSlug: "html5" }
    ]
  },
  {
    title: { id: "Backend & Database", en: "Backend & Database" },
    skills: [
      { name: "Node.js / Express", level: { id: "Menengah", en: "Intermediate" }, iconSlug: "nodedotjs" },
      { name: "Laravel (PHP)", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "laravel" },
      { name: "Python", level: { id: "Menengah", en: "Intermediate" }, iconSlug: "python" },
      { name: "RESTful API", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: null, fallbackIcon: "webhook" },
      { name: "MySQL / MariaDB", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "mysql" },
      { name: "PostgreSQL", level: { id: "Menengah", en: "Intermediate" }, iconSlug: "postgresql" },
      { name: "Supabase", level: { id: "Menengah", en: "Intermediate" }, iconSlug: "supabase" }
    ]
  },
  {
    title: { id: "Tools & Workflow", en: "Tools & Workflow" },
    skills: [
      { name: "Git & GitHub", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "git" },
      { name: "Vite / Webpack", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "vite" },
      { name: "Figma (UI/UX)", level: { id: "Menengah", en: "Intermediate" }, iconSlug: "figma" },
      { name: "VS Code", level: { id: "Ahli", en: "Expert" }, iconSlug: null, fallbackIcon: "terminal" },
      { name: "Vercel / Netlify", level: { id: "Lanjutan", en: "Advanced" }, iconSlug: "vercel" }
    ]
  }
];
