export const ROUTES = {
  home: "/",
  projects: "/projects",
  experiences: "/experiences",
} as const;

export const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export const TECH = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  rust: "Rust",
  go: "Go",
  php: "PHP",
  java: "Java",
  html: "HTML",
  css: "CSS",
  gpui: "GPUI",
  win32: "Win32",
  react: "React",
  nextjs: "Next.js",
  reactNative: "React Native",
  tailwind: "Tailwind CSS",
  daisyUi: "DaisyUI",
  bootstrap5: "Bootstrap 5",
  vite: "Vite",
  pwa: "PWA",
  blade: "Blade",
  nodejs: "Node.js",
  bun: "Bun",
  express: "Express",
  nestjs: "NestJS",
  hapi: "Hapi.js",
  laravel: "Laravel",
  cloudflareWorkers: "Cloudflare Workers",
  supabase: "Supabase",
  apolloGraphql: "Apollo GraphQL",
  socketIo: "Socket.IO",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  mongodb: "MongoDB",
  mongoose: "Mongoose",
  redis: "Redis",
  firestore: "Cloud Firestore",
  firebase: "Firebase",
  tensorflow: "TensorFlow.js",
  aws: "AWS",
  gcp: "GCP",
  docker: "Docker",
  linux: "Linux",
} as const;

export type Tech = (typeof TECH)[keyof typeof TECH];

export const site = {
  name: "Arya Wibowo Jati",
  handle: "jateez",
  url: "https://jateez.my.id",
  email: "arya.wjati@gmail.com",
  title: "Arya | Software Engineer",
  description: "Arya Wibowo Jati's personal website and software engineering portfolio.",
  cvUrl: "https://cv.jateez.workers.dev",
  credlyUrl: "https://www.credly.com/badges/fa3218ce-66f6-4bb7-a9e1-6444f079b9a9/public_url",
} as const;

export const navLinks = [
  { href: ROUTES.home, label: "about" },
  { href: ROUTES.projects, label: "projects" },
  { href: ROUTES.experiences, label: "experiences" },
] as const;

export const socialLinks = [
  { href: "https://www.x.com/aryawjati", label: "twitter" },
  { href: "https://www.linkedin.com/in/aryawjati", label: "linkedin" },
  { href: "https://www.github.com/jateez", label: "github" },
  { href: `mailto:${site.email}`, label: "mail" },
] as const;

export const skillGroups: { title: string; skills: Tech[] }[] = [
  { title: "Languages", skills: [TECH.typescript, TECH.javascript, TECH.go, TECH.rust, TECH.php] },
  {
    title: "Frontend & Mobile",
    skills: [TECH.react, TECH.nextjs, TECH.reactNative, TECH.tailwind],
  },
  {
    title: "Backend & Database",
    skills: [TECH.express, TECH.laravel, TECH.mysql, TECH.postgresql],
  },
  { title: "Others", skills: [TECH.aws, TECH.gcp, TECH.docker, TECH.linux] },
];
