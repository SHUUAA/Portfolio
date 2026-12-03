// Shared portfolio content. Used by the React pages and by the build-time
// prerender in vite.config.ts (static HTML for crawlers), so keep this file
// free of React/browser imports.

export const SITE_URL = 'https://joshuarobertrebadomia.vercel.app';
// Must match <title> and meta description in index.html.
export const HOME_TITLE = 'Joshua Rebadomia | AI Engineer, Data Analyst & Full-Stack Developer in Cebu';
export const HOME_DESCRIPTION =
  'AI Engineer, Data Analyst & Full-Stack Developer in Cebu, Philippines. Joshua Rebadomia builds AI automation, RAG chatbots, Power BI dashboards and web apps.';
export const PROJECTS_TITLE = 'Projects | Joshua Rebadomia, AI Engineer, Data Analyst & Full-Stack Developer';
export const PROJECTS_DESCRIPTION =
  'Projects by Joshua Rebadomia: Power BI report portals, agentic AI automation, RAG chatbots, CRM platforms, IoT systems and full-stack web and mobile apps.';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  date: string;
  repo: string;
  image: string;
}

export const PROJECT_INDEX: Project[] = [
  {
    title: "LYGO",
    description: "CRM & marketing platform for Daan Bantayan Scuba Diving. Designed and developed a comprehensive web and mobile CRM application featuring automated workflows for lead generation, customer retention, social media publishing, and email marketing.",
    tech: ["React", "React Native", "TypeScript", "Node.js", "PostgreSQL", "TailwindCSS"],
    date: "2026-10-15",
    repo: "SHUUAA",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "ATUA MIDTOWN",
    description: "Tourist one-stop shop & local artist marketplace. Designed and developed a digital one-stop-shop platform for tourists visiting Atua Midtown, featuring an interactive directory, shop listings, and floor plans, plus a dedicated space for local artists to promote and sell their artwork.",
    tech: ["React", "TypeScript", "TailwindCSS", "Node.js", "PostgreSQL", "Figma"],
    date: "2026-09-15",
    repo: "SHUUAA",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800"
  },
  // Hidden for now
  // {
  //   title: "AI Agent Automation",
  //   description: "Built AI agents using OpenClaw to handle assistant-style tasks including social media marketing coordination, documentation, tracking, and reporting/analytics. Reduced manual effort and improved accuracy and consistency across recurring tasks.",
  //   tech: ["OpenClaw", "n8n", "Claude AI", "RAG", "Vector Embeddings", "pgvector"],
  //   date: "2026-08-01",
  //   repo: "SHUUAA",
  //   image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&q=80&w=800"
  // },
  {
    title: "PBIDashboard",
    description: "Power BI report portal for browsing, searching, and viewing embedded reports organized into folders, with a command palette, pinned reports, role-based access, and an admin panel for reports and Excel data sources.",
    tech: ["Next.js", "Power BI", "Supabase", "TailwindCSS", "Vercel"],
    date: "2026-08-01",
    repo: "SHUUAA",
    image: "/videos/pbi-dashboard.jpg"
  },
  {
    title: "HRIS-201",
    description: "Human Resource Information System for managing employee records, 201 files, and HR workflows, built with a modern React + TypeScript stack on Supabase.",
    tech: ["React", "TypeScript", "Supabase", "Vite"],
    date: "2026-05-26",
    repo: "SHUUAA/HRIS-201",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "LumiNote",
    description: "Intelligent markdown note-taking and knowledge management platform featuring real-time synchronization, AI-assisted summaries, dynamic workspace organization, and structured tag analytics.",
    tech: ["React", "TypeScript", "Supabase", "TailwindCSS", "Vite", "OpenAI API"],
    date: "2026-04-15",
    repo: "SHUUAA/LumiNote",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "LiftApp",
    description: "Timed exam and annotation platform for historical record transcription across five exam types with automatic scoring, retake support, and an admin panel for managing content.",
    tech: ["React", "TypeScript", "Supabase", "Chart.js", "TailwindCSS", "Vercel"],
    date: "2026-04-12",
    repo: "SHUUAA/LiftApp",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "AI Interviewer",
    description: "AI pre-screening platform with CV upload and real-time 10-minute voice interview using ElevenLabs AI agent 'Cebee.' Transcripts auto-processed via Google Sheets.",
    tech: ["Next.js 16", "TypeScript", "React", "ElevenLabs AI", "Google Sheets API"],
    date: "2026-02-20",
    repo: "PierceBorinaga/AI_Interviewer_V2_PH",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "OJT Monitoring System",
    description: "Internship monitoring and evaluation platform for Lifewood with real-time tracking, performance evaluation, and ranking of interns with a premium lab-inspired aesthetic.",
    tech: ["React", "JavaScript", "Supabase", "PLpgSQL"],
    date: "2026-02-19",
    repo: "ChristianCants/OJT_LW_App",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "CampusEats",
    description: "Full-stack food delivery system with user registration, food ordering, order management, dasher applications, and secure payments via PayMongo API integration.",
    tech: ["React", "Java", "JavaScript", "MongoDB", "Spring Boot"],
    date: "2026-04-10",
    repo: "SHUUAA/campus_eats",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "TaskFlowLW",
    description: "Internal task flow management application for Lifewood with Kanban boards, assignment tracking, and PostgreSQL-backed persistence.",
    tech: ["TypeScript", "JavaScript", "PLpgSQL", "React"],
    date: "2026-02-27",
    repo: "Adrian6204/TaskFlowLW",
    image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Digital Flipbook",
    description: "Interactive digital flipbook application with page-turn animations, PDF rendering, and a content management backend.",
    tech: ["TypeScript", "JavaScript", "PLpgSQL", "CSS"],
    date: "2026-02-04",
    repo: "Jaimes-Onix/digital-flipbook",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Data Cleaner",
    description: "Automated data cleaning utility for processing and normalizing datasets, ensuring accuracy for downstream AI workflows.",
    tech: ["TypeScript", "React", "Supabase"],
    date: "2025-11-07",
    repo: "SHUUAA/data-cleaner",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "TimeAdmin",
    description: "Time administration tool for managing work schedules, shift tracking, and attendance analytics.",
    tech: ["TypeScript", "React"],
    date: "2025-10-13",
    repo: "jvb2820/TimeAdmin",
    image: "https://images.unsplash.com/photo-1508921234172-b68ed335b3e6?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Lifewood Time Manager",
    description: "Workforce time management system with clock-in/out, overtime calculation, and reporting dashboards.",
    tech: ["TypeScript", "React"],
    date: "2025-10-10",
    repo: "jvb2820/Lifewood-Time-Manager",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "BYU Training Program",
    description: "Interactive web-based training program with module progression, quizzes, and completion tracking.",
    tech: ["JavaScript", "HTML", "CSS"],
    date: "2025-05-19",
    repo: "SHUUAA/BYU-Training-Program",
    image: "https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "DingTalk Manual",
    description: "Modern, responsive instruction manual for DingTalk with searchable content and step-by-step guides.",
    tech: ["JavaScript", "HTML", "CSS"],
    date: "2025-05-08",
    repo: "jvb2820/LW_DingTalk_Manual",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Synapse",
    description: "Cross-platform neural network utility built with C++ and Python for computational modeling and data processing.",
    tech: ["C++", "Python", "Shell"],
    date: "2025-05-05",
    repo: "SHUUAA/Synapse",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Converter",
    description: "Multi-language file and data format converter supporting batch transformations across Python, JavaScript, and C++.",
    tech: ["Python", "JavaScript", "C++"],
    date: "2025-03-05",
    repo: "SHUUAA/converter",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Lifewood Website",
    description: "Company website with application forms, admin panel, automated email notifications via EmailJS, and Firebase backend.",
    tech: ["React", "Firebase", "Ant Design", "EmailJS"],
    date: "2025-02-13",
    repo: "SHUUAA/Baba",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Vet Management System",
    description: "Backend API for a veterinary clinic management system handling appointments, patient records, and billing.",
    tech: ["C#", ".NET"],
    date: "2024-12-16",
    repo: "Dumosse/vet-management-system-backend",
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Portfolio",
    description: "This portfolio, built with React, TypeScript, GSAP animations, Three.js, Lenis smooth scroll, and TailwindCSS.",
    tech: ["React", "TypeScript", "GSAP", "Three.js", "TailwindCSS"],
    date: "2024-12-15",
    repo: "SHUUAA/Portfolio",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Streamlit App",
    description: "Python/Streamlit file converter application for transforming between data formats with a drag-and-drop interface.",
    tech: ["Python", "Streamlit"],
    date: "2024-09-01",
    repo: "SHUUAA/basic-steamlit-app",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "CampusEats Inventory",
    description: "Inventory management integration module for the CampusEats food delivery platform with stock tracking and alerts.",
    tech: ["TypeScript", "CSS", "HTML"],
    date: "2024-04-12",
    repo: "SHUUAA/Inventory-Integration-Campus-Eats",
    image: "https://images.unsplash.com/photo-1586528116311-ad86d5c5897?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "CampusEats V1",
    description: "Initial version of the CampusEats food delivery system with core ordering and user management features.",
    tech: ["Java", "JavaScript", "Spring Boot"],
    date: "2024-04-02",
    repo: "shannandrei/campus_eats",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "CampusEats Platform",
    description: "Frontend platform layer for the CampusEats ecosystem with restaurant browsing, cart, and order status.",
    tech: ["JavaScript", "HTML", "React"],
    date: "2024-04-01",
    repo: "shexiee/campus-eats",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Car Rental System",
    description: "Full-stack car rental booking system with vehicle catalog, availability calendar, and user management.",
    tech: ["Python", "HTML", "Flask"],
    date: "2023-12-24",
    repo: "SHUUAA/Car_Rental",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800"
  },
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export const SKILLS = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Python', 'Java',
  'Node.js', 'Spring Boot', 'React Native', 'Vite',
  'Supabase', 'Firebase', 'MongoDB', 'MySQL',
  'n8n', 'OpenClaw', 'Claude AI', 'LLM Integration', 'Prompt Engineering',
  'RAG', 'Vector Embeddings', 'pgvector', 'Chatbot Development',
  'Meta Ads', 'Google Analytics', 'UTM Parameters', 'Campaign Tracking',
  'HubSpot', 'GoHighLevel',
  'TailwindCSS', 'Three.js', 'GSAP', 'Git', 'Figma', 'Power BI', 'Postman',
];

export const EXPERIENCE = [
  {
    company: 'Polaris Dev',
    role: 'Backend Developer & AI Engineer',
    period: 'Oct 2026 — Present',
    duration: 'Current',
    description:
      'Designing and maintaining scalable server-side systems, RESTful APIs, and AI-powered features for Polaris Dev. Building LLM integrations, intelligent automation pipelines, and data-driven backend services that power the platform.',
    location: 'Cebu, Philippines',
  },
  {
    company: 'Lifewood Data Technology Ltd.',
    role: 'AI Executive & Project Coordinator',
    period: 'Apr 2025 — Oct 2026',
    duration: '1 yr 6 mos',
    description:
      'Coordinated AI-driven projects and built agentic automation pipelines using n8n, OpenClaw, and Claude AI. Led training programs, oversaw data workflows for global AI initiatives, and automated repetitive workflows through prompt engineering and LLM integration.',
    location: 'Cebu, Philippines · On-site',
  },
  {
    company: 'Lifewood Data Technology Ltd.',
    role: 'IT Intern',
    period: 'Jan 2025 — Mar 2025',
    duration: '3 mos',
    description:
      'Built responsive apps using React Vite, Ant Design, Firebase, and EmailJS, including a Python/Streamlit file converter. Maintained websites, ensured dataset accuracy, and supported data management and IT operations.',
    location: 'Cebu, Philippines · On-site',
  },
];

export const CAPABILITIES = [
  { title: 'Agentics & AI Integration', desc: 'Building agentic automation pipelines with n8n, OpenClaw, and Claude AI, from prompt engineering and LLM integration to fully autonomous task workflows. Leverages RAG, vector embeddings, and pgvector for intelligent retrieval.', tags: ['n8n', 'OpenClaw', 'Claude AI', 'LLM', 'RAG', 'Vector Embeddings', 'pgvector'] },
  { title: 'Chatbot & RAG Systems', desc: 'Designing conversational AI chatbots powered by retrieval-augmented generation, connecting LLMs to custom knowledge bases for context-aware, accurate responses.', tags: ['RAG', 'LLM', 'Chatbot'] },
  { title: 'Data Analytics', desc: 'Turning raw operational, sales, and campaign data into decisions, building Power BI reports and dashboards, modeling and cleaning data with SQL, Python, and Excel, and shipping report portals with role-based access.', tags: ['Power BI', 'SQL', 'Python', 'Excel', 'Data Visualization'] },
  { title: 'Marketing & Tracking', desc: 'End-to-end campaign management and analytics, running Meta Ads, implementing UTM parameters, integrating GA4 tagging, and tracking campaign performance through HubSpot and GoHighLevel dashboards.', tags: ['Meta Ads', 'GA4', 'UTM Parameters', 'HubSpot', 'GoHighLevel'] },
  { title: 'Full Stack Development', desc: 'End-to-end architecture with React, Next.js, TypeScript, Supabase, and Spring Boot, designing scalable systems from database to deployment.', tags: ['React', 'Next.js', 'Supabase'] },
  { title: 'Web & Mobile Development', desc: 'Crafting performant web experiences with Vite and Tailwind, and cross-platform mobile apps with React Native (Expo) and push notifications.', tags: ['Vite', 'React Native', 'Expo'] },
  { title: 'Hardware–Software Integration', desc: 'Bridging physical and digital with ESP32/MFRC522 RFID systems, IoT sensor networks, and real-time data sync to cloud dashboards.', tags: ['ESP32', 'RFID', 'IoT'] },
];

// Featured on the home page (Selected Work).
export const FEATURED_PROJECTS = [
  // Hidden for now; video assets are kept in public/videos/ai-agent-automation.*
  // {
  //   title: 'AI Agent Automation',
  //   category: 'AI AUTOMATION SYSTEM',
  //   year: '2026',
  //   description:
  //     'Built AI agents using OpenClaw to handle assistant-style tasks including social media marketing coordination, documentation, tracking, and reporting/analytics. Reduced manual effort and improved accuracy and consistency across recurring tasks.',
  //   tech: ['OpenClaw', 'n8n', 'Claude AI', 'RAG', 'Vector Embeddings', 'pgvector'],
  //   video: '/videos/ai-agent-automation.mp4',
  //   poster: '/videos/ai-agent-automation.jpg',
  //   github: 'https://github.com/SHUUAA',
  //   live: '#',
  //   role: 'AI Automation Developer',
  // },
  {
    title: 'PBIDashboard',
    category: 'DATA ANALYTICS PORTAL',
    year: '2026',
    description:
      'Power BI report portal that lets authenticated users browse, search, and view embedded reports organized into folders. Features a Ctrl+K command palette, pinned reports and history, role-based access, and an admin panel for managing reports, categories, and Excel data sources.',
    tech: ['Next.js', 'Power BI', 'Supabase', 'TailwindCSS', 'Vercel'],
    video: '/videos/pbi-dashboard.mp4',
    poster: '/videos/pbi-dashboard.jpg',
    github: 'https://github.com/SHUUAA',
    live: '#',
  },
  {
    title: 'LumiNote',
    category: 'AI NOTE & KNOWLEDGE SYSTEM',
    year: '2026',
    description:
      'Intelligent markdown note-taking and knowledge management platform featuring real-time synchronization, AI-assisted summaries, dynamic workspace organization, and structured tag analytics.',
    tech: ['React', 'TypeScript', 'Supabase', 'TailwindCSS', 'Vite', 'OpenAI API'],
    video: '/videos/luminote.mp4',
    poster: '/videos/luminote.jpg',
    github: 'https://github.com/SHUUAA',
    live: '#',
  },
  {
    title: 'AI Interviewer',
    category: 'AI-POWERED PLATFORM',
    year: '2025',
    description:
      "AI pre-screening platform where candidates submit applications with CV upload and engage in a real-time 10-minute voice interview with ElevenLabs AI agent 'Cebee.' Transcripts are auto-processed and logged via Google Sheets integration.",
    tech: ['Next.js 16', 'TypeScript', 'React', 'ElevenLabs AI', 'Google Sheets API'],
    video: '/videos/ai-interviewer.mp4',
    poster: '/videos/ai-interviewer.jpg',
    github: 'https://github.com/PierceBorinaga/AI_Interviewer_V2_PH',
    live: '#',
  },
  {
    title: 'LiftApp',
    category: 'EXAM & ANNOTATION PLATFORM',
    year: '2025',
    description:
      'Timed exam and annotation platform for historical record transcription across five exam types. Users annotate scanned documents into structured tables with automatic scoring, retake support, and an admin panel for managing images, answer keys, and progress.',
    tech: ['React', 'TypeScript', 'Supabase', 'Chart.js', 'TailwindCSS', 'Vercel'],
    video: '/videos/liftapp.mp4',
    poster: '/videos/liftapp.jpg',
    github: 'https://github.com/SHUUAA',
    live: '#',
  },
];

export const CERTIFICATES = [
  // AI Community certificates (with local images)
  {
    title: 'Ship Mobile AI · Skip the Cloud',
    issuer: 'AI Cebu Community × FrontierAI',
    date: 'May 10, 2026',
    location: 'Online',
    image: '/Certificate%20-%20Joshua%20Robert%20Rebadomia_page-0001.jpg',
  },
  {
    title: 'Agents & AI at the Frontier!',
    issuer: 'AI Cebu Community × FrontierAI',
    date: 'Mar 28, 2026',
    location: 'Zero-Ten Park, Mandaue',
    image: '/Certificate%20-%20Joshua%20Robert%20Rebadomia%20(1)_page-0001.jpg',
  },
  // Anthropic Skilljar certificates
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/zntifbx2gqos',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/ion7fmvbhwzs',
  },
  {
    title: 'Introduction to Claude Cowork',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/up635d4rvuo9',
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/xuj4zwn5jtue',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/ktp3jah6jq2z',
  },
  {
    title: 'Building with the Claude API',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/ftoiptrqg893',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/ovqiq9oifkqd',
  },
  {
    title: 'AI Fluency for Educators',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/esru58apzchj',
  },
  {
    title: 'AI Fluency for Students',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/jnqp2xjp3fnf',
  },
  {
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/335yw6rjbk67',
  },
  {
    title: 'Claude with Amazon Bedrock',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/hn9ohk3twetn',
  },
  {
    title: 'Claude with Google Cloud Vertex AI',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/h4igf8yn8w9m',
  },
  {
    title: 'Teaching AI Fluency',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/ms2r4edrwujf',
  },
  {
    title: 'AI Fluency for Nonprofits',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/7crf99a2iv95',
  },
  {
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/n8yx924r566m',
  },
  {
    title: 'Introduction to Subagents',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/mum7ngn58cyn',
  },
  {
    title: 'AI Capabilities and Limitations',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/rf7ka66c7b23',
  },
  {
    title: 'AI Fluency for Small Businesses',
    issuer: 'Anthropic',
    date: '2026',
    location: 'Online',
    verifyUrl: 'https://verify.skilljar.com/c/vf38h4oh7k9j',
  },
  // Kaggle certificates
  {
    title: 'Intro to Programming',
    issuer: 'Kaggle',
    date: 'Aug 30, 2023',
    location: 'Online',
    image: '/certificates/kaggle-intro-to-programming.png',
    verifyUrl: 'https://www.kaggle.com/learn/certification/joshuarobertrebadomia/intro-to-programming',
  },
  {
    title: 'Pandas',
    issuer: 'Kaggle',
    date: 'Sep 9, 2023',
    location: 'Online',
    image: '/certificates/kaggle-pandas.png',
    verifyUrl: 'https://www.kaggle.com/learn/certification/joshuarobertrebadomia/pandas',
  },
  {
    title: 'Data Visualization',
    issuer: 'Kaggle',
    date: 'Sep 23, 2023',
    location: 'Online',
    image: '/certificates/kaggle-data-visualization.png',
    verifyUrl: 'https://www.kaggle.com/learn/certification/joshuarobertrebadomia/data-visualization',
  },
  // SoloLearn certificates
  {
    title: 'Introduction to Java',
    issuer: 'SoloLearn',
    date: 'Feb 1, 2023',
    location: 'Online',
    image: '/certificates/sololearn-java.jpg',
    verifyUrl: 'https://www.sololearn.com/certificates/CC-TRLIOBLZ',
  },
  {
    title: 'PHP',
    issuer: 'SoloLearn',
    date: 'May 5, 2023',
    location: 'Online',
    image: '/certificates/sololearn-php.jpg',
    verifyUrl: 'https://www.sololearn.com/certificates/CT-CHUNLYM7',
  },
  {
    title: 'Introduction to SQL',
    issuer: 'SoloLearn',
    date: 'Apr 24, 2023',
    location: 'Online',
    image: '/certificates/sololearn-sql.jpg',
    verifyUrl: 'https://www.sololearn.com/certificates/CC-4Z3J2MR3',
  },
  // Huawei Talent Online certificates
  {
    title: 'Information Representation & Data Organization',
    issuer: 'Huawei Talent Online',
    date: 'Feb 11, 2022',
    location: 'Online',
    image: '/certificates/huawei-data-organization.jpg',
    verifyUrl: 'https://ilearningx.huawei.com/portal/certificates/b4506cf82ee246cf8a97ce2d10543049',
  },
  {
    title: 'HCIA-Storage Course',
    issuer: 'Huawei Talent Online',
    date: 'Feb 22, 2022',
    location: 'Online',
    image: '/certificates/huawei-hcia-storage.jpg',
    verifyUrl: 'https://ilearningx.huawei.com/portal/certificates/6235aeb95d22480c8a963771ba3658d1',
  },
  {
    title: 'HCIP-Storage Course',
    issuer: 'Huawei Talent Online',
    date: 'Mar 10, 2022',
    location: 'Online',
    image: '/certificates/huawei-hcip-storage.jpg',
    verifyUrl: 'https://ilearningx.huawei.com/portal/certificates/aeaf0e42bc104823b6480df456bd49b7',
  },
  {
    title: 'HCIE-Storage Course',
    issuer: 'Huawei Talent Online',
    date: 'Apr 5, 2022',
    location: 'Online',
    image: '/certificates/huawei-hcie-storage.jpg',
    verifyUrl: 'https://ilearningx.huawei.com/portal/certificates/25299aaca0594ada9619ac120a85f711',
  },
];
