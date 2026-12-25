import { site, TECH, type Tech } from "@/data/site";

export type Project = {
  name: string;
  description: string;
  techStacks: Tech[];
  repoUrl?: string;
  appUrl?: string;
  /** Path inside /public */
  image?: string;
  ongoing?: boolean;
  note?: string;
  /** Shown on the home page */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Qurir",
    description:
      "Fast, offline-first API client built with Rust and GPUI. Designed as a lightweight, keyboard-driven replacement for Postman and Bruno with Vim motions, collections, environments, and Windows Credential Manager support.",
    techStacks: [TECH.rust, TECH.gpui, TECH.win32],
    repoUrl: "https://github.com/jateez/qurir",
    appUrl: "https://github.com/jateez/qurir/releases/latest",
    image: "/projects/qurir.png",
    featured: true,
  },
  {
    name: "Fintrack",
    description:
      "Offline-first personal spending tracker PWA that automatically captures Indonesian bank emails and payment notifications via Cloudflare Workers, Supabase, and IndexedDB sync.",
    techStacks: [
      TECH.typescript,
      TECH.react,
      TECH.vite,
      TECH.tailwind,
      TECH.pwa,
      TECH.cloudflareWorkers,
      TECH.supabase,
      TECH.postgresql,
    ],
    repoUrl: "https://github.com/jateez/fintrack",
    appUrl: "https://fintrack.aryawjati.workers.dev",
    image: "/projects/fintrack.png",
    featured: true,
  },
  {
    name: "Gymtrack",
    description:
      "Offline-first personal workout tracker PWA with progressive overload charts, rest timers, IndexedDB sync, and interactive 3D exercise demos.",
    techStacks: [
      TECH.typescript,
      TECH.react,
      TECH.vite,
      TECH.tailwind,
      TECH.pwa,
      TECH.cloudflareWorkers,
      TECH.supabase,
      TECH.postgresql,
    ],
    repoUrl: "https://github.com/jateez/gymtrack",
    image: "/projects/gymtrack.png",
  },
  {
    name: "Mencatat",
    description:
      "Minimalist, native Windows text editor with Vim motions, zero-dependency syntax highlighting across 19 developer formats, split panes, and instant startup.",
    techStacks: [TECH.rust, TECH.gpui, TECH.win32],
    repoUrl: "https://github.com/jateez/mencatat",
    appUrl: "https://github.com/jateez/mencatat/releases/latest",
    image: "/projects/mencatat.png",
  },
  {
    name: "Snappingshot",
    description:
      "Lightweight, keyboard-driven Windows screen snipping and recording tool built in Rust with GPUI, Direct3D capture, annotations, QR decoding, and offline OCR.",
    techStacks: [TECH.rust, TECH.gpui, TECH.win32],
    repoUrl: "https://github.com/jateez/snappingshot",
    appUrl: "https://github.com/jateez/snappingshot/releases/latest",
    image: "/projects/snappingshot.png",
  },
  {
    name: "Wi-Fi Switcheroo",
    description:
      "Windows system tray utility that automatically switches between prioritized Wi-Fi networks based on the active desktop app or browser URL.",
    techStacks: [TECH.rust, TECH.win32],
    repoUrl: "https://github.com/jateez/wifi-switcheroo",
    appUrl: "https://github.com/jateez/wifi-switcheroo/releases/latest",
    image: "/projects/wifi-switcheroo.png",
  },
  {
    name: "YangTu",
    description:
      "A service platform that enables users to order home cleaning and shopping delivery services in a single app. Users can choose to be Jalu (service requester) or Yusa (task performer).",
    techStacks: [
      TECH.typescript,
      TECH.javascript,
      TECH.nodejs,
      TECH.express,
      TECH.react,
      TECH.reactNative,
      TECH.redis,
      TECH.tailwind,
      TECH.daisyUi,
      TECH.aws,
      TECH.mongodb,
      TECH.mongoose,
    ],
    repoUrl: "https://github.com/orgs/Graduation-Team-SBY/",
    appUrl: "https://yangtu-final-project.web.app/",
    image: "/projects/yangtu.png",
    note: "Developed within two weeks as part of a six-member team, I was responsible for designing the application architecture and managing the development and deployments of both backend and mobile applications. Balancing a robust backend with responsive interfaces presented challenges, but ultimately led to a rewarding, user-centered outcome.",
    featured: true,
  },
  {
    name: "FitMeLook",
    description:
      "A mobile app using AI to personalize outfit recommendations based on facial features and seasonal color palettes. Tailored for women, this app marries fashion with cutting-edge technology for an engaging user experience.",
    techStacks: [
      TECH.typescript,
      TECH.nodejs,
      TECH.nestjs,
      TECH.firestore,
      TECH.firebase,
      TECH.gcp,
      TECH.tensorflow,
    ],
    repoUrl: "https://github.com/orgs/Bangkit-Project-FitMe/",
    image: "/projects/fitmelook.png",
    note: "Led the team as project manager, while also collaborating with my partner on backend development and cloud infrastructure. Through problem-oriented data exploration, we designed FitMeLook with iterative AI adjustments to enhance the accuracy of personalized recommendations.",
  },
  {
    name: "Pndk.in",
    description:
      "An application to shorten your URL. Pndk.in means Pendekin (shorten it in Indonesian).",
    techStacks: [TECH.go, TECH.postgresql, TECH.react],
    repoUrl: "https://github.com/jateez/pndk.in/",
    appUrl: "https://pndkin.xyz",
  },
  {
    name: "Roastify",
    description:
      "A web app to generate personalized roast based on Spotify profile, favourite tracks and artists data.",
    techStacks: [TECH.go, TECH.bun, TECH.typescript, TECH.react, TECH.tailwind, TECH.vite],
    repoUrl: "https://github.com/jateez/Roastify",
    appUrl: "https://roastify.jateez.my.id",
  },
  {
    name: "MauMelali",
    description:
      "A responsive website for Travel Agency to assist travelers in finding unique European experiences, complete with a custom blogging server.",
    techStacks: [
      TECH.typescript,
      TECH.bun,
      TECH.nodejs,
      TECH.express,
      TECH.react,
      TECH.tailwind,
      TECH.daisyUi,
    ],
    appUrl: "https://maumelali-client.pages.dev/",
    image: "/projects/maumelali.png",
    ongoing: true,
  },
  {
    name: "Portfolio Website",
    description:
      "A simple portfolio website. This project was created to showcase my works and help me hone my Next.js competencies.",
    techStacks: [TECH.typescript, TECH.nextjs, TECH.react, TECH.tailwind],
    repoUrl: "https://github.com/jateez/portfolio-athena",
    appUrl: site.url,
    image: "/projects/portfolio-athena.png",
    ongoing: true,
  },
  {
    name: "Idolniso",
    description:
      "An e-commerce platform designed for idol merchandise. Developed with Next.js, it creates a smooth and engaging shopping experience.",
    techStacks: [
      TECH.typescript,
      TECH.nodejs,
      TECH.express,
      TECH.react,
      TECH.nextjs,
      TECH.redis,
      TECH.tailwind,
      TECH.daisyUi,
      TECH.aws,
    ],
    repoUrl: "https://github.com/jateez/Idolniso-Public",
    appUrl: "https://idolniso.vercel.app/",
    image: "/projects/idolniso.png",
  },
  {
    name: "Idolstagram",
    description:
      "A mobile app inspired by Instagram, created for idol fans to connect and share content. Built to learn mobile app development, it provides an interactive experience for users interested in idols.",
    techStacks: [
      TECH.javascript,
      TECH.nodejs,
      TECH.apolloGraphql,
      TECH.reactNative,
      TECH.redis,
      TECH.aws,
    ],
    repoUrl: "https://github.com/jateez/Idolstagram-Public",
  },
  {
    name: "LingoLandSaga",
    description:
      "A real-time, competitive typing game designed to boost users' typing speed through a fun, interactive environment. Compete with others online to level up your typing skills in real time.",
    techStacks: [
      TECH.javascript,
      TECH.nodejs,
      TECH.express,
      TECH.react,
      TECH.tailwind,
      TECH.daisyUi,
      TECH.socketIo,
      TECH.aws,
    ],
    repoUrl: "https://github.com/orgs/LingoLandSaga/",
    appUrl: "https://lingo-land-saga.web.app/",
    image: "/projects/lingolandsaga.png",
    note: "Collaborating with a partner, I implemented real-time Socket.IO connections to create dynamic and fluid gameplay, significantly enhancing the user experience.",
  },
  {
    name: "Restaurant App",
    description:
      "A simple restaurant app, developed for the purpose of learning while in Hacktiv8.",
    techStacks: [
      TECH.javascript,
      TECH.nodejs,
      TECH.react,
      TECH.tailwind,
      TECH.daisyUi,
      TECH.aws,
      TECH.firebase,
    ],
    repoUrl: "https://github.com/jateez/Restaurant-App-Public",
  },
  {
    name: "Simple Social Media Web App",
    description:
      "A social media platform designed for people with similar interests. It prioritizes user privacy by allowing members to create custom personas, ensuring a privacy-first experience while connecting with like-minded individuals.",
    techStacks: [TECH.javascript, TECH.nodejs, TECH.express, TECH.tailwind, TECH.daisyUi],
    repoUrl: "https://github.com/jateez/Pair-Project-Phase-1",
  },
  {
    name: "Krusty Krab Fun Minigame",
    description:
      "A fun minigame web app where you play as an outsource worker. This project was built for Hacktiv8 Phase 0 Hackathon.",
    techStacks: [TECH.html, TECH.css, TECH.javascript],
    repoUrl: "https://github.com/jateez/H8-P0-Hackacton",
    appUrl: "https://jateez.github.io/H8-P0-Hackacton/",
    image: "/projects/krusty-krab.png",
  },
  {
    name: "Simple Personal Website",
    description:
      "A responsive personal website. This project was built for Dicoding course submission.",
    techStacks: [TECH.html, TECH.css],
    repoUrl: "https://github.com/jateez/simple-personal-web-bangkit",
    appUrl: "https://jateez.github.io/simple-personal-web-bangkit/",
  },
  {
    name: "Kang Haerin Fan Website",
    description:
      "A responsive fan website made for NewJeans Kang Haerin. This project was built for Dicoding course submission.",
    techStacks: [TECH.html, TECH.css],
    repoUrl: "https://github.com/jateez/front-end-dicoding-submission",
    appUrl: "https://jateez.github.io/front-end-dicoding-submission/",
  },
  {
    name: "CRUD App",
    description:
      "A simple app for creating, reading, updating, and deleting data, developed with Java. This project was built for Pemrograman Berbasis Penggunaan Ulang class.",
    techStacks: [TECH.java],
    repoUrl: "https://github.com/jateez/data_access_framework_pbpu",
  },
  {
    name: "Lib-Karangturi",
    description:
      "Lib-Karangturi was a project that I built during the Mahasiswa Mengabdi 1000 Desa program. It is an app designed to be used for publishing information regarding Karangturi village's Library Community.",
    techStacks: [TECH.php, TECH.javascript, TECH.laravel, TECH.blade, TECH.bootstrap5, TECH.mysql],
    repoUrl: "https://github.com/jateez/fun-nodejs-pdf-scraper",
  },
  {
    name: "Expense Manager App",
    description:
      "A simple app to manage your expenses, developed with Java. This project was built for Pemrograman Berbasis Penggunaan Ulang class.",
    techStacks: [TECH.java],
    repoUrl: "https://github.com/jateez/expensemanager_pbpu",
  },
  {
    name: "Notes App API",
    description:
      "A RESTful API for creating, reading, updating, and deleting notes. This project was built for Dicoding course submission.",
    techStacks: [TECH.nodejs, TECH.javascript, TECH.hapi],
    repoUrl: "https://github.com/jateez/notes-app-back-end",
  },
  {
    name: "Bookshelf API",
    description:
      "A RESTful API for creating, reading, updating, and deleting books. This project was built for Dicoding course submission.",
    techStacks: [TECH.nodejs, TECH.javascript, TECH.hapi],
    repoUrl: "https://github.com/jateez/bookshelf-api-dicoding",
  },
  {
    name: "Todoo",
    description: "To-do list web app.",
    techStacks: [TECH.php, TECH.javascript, TECH.laravel, TECH.blade, TECH.bootstrap5, TECH.mysql],
    repoUrl: "https://github.com/jateez/todoo-app",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
