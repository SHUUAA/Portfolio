import type { IconType } from 'react-icons';
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiOpenjdk,
  SiNodedotjs,
  SiSpringboot,
  SiVite,
  SiNextdotjs,
  SiSupabase,
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiN8N,
  SiClaude,
  SiTailwindcss,
  SiThreedotjs,
  SiGreensock,
  SiGit,
  SiFigma,
  SiPostman,
  SiVercel,
  SiExpo,
  SiGooglesheets,
  SiChartdotjs,
  SiEspressif,
  SiElevenlabs,
  SiGoogleanalytics,
  SiHubspot,
  SiMeta,
} from 'react-icons/si';
import { Cpu, Database, Brain, MessageSquare, Cog, BarChart2, Target, Link2, PieChart, Table } from 'lucide-react';

// Map tech-tag string → react-icons component.
// Names below match the values used in PROJECTS.tech and CAPABILITIES.tags.
const ICONS: Record<string, IconType> = {
  React: SiReact,
  'React Native': SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  Java: SiOpenjdk,
  'Node.js': SiNodedotjs,
  'Spring Boot': SiSpringboot,
  Vite: SiVite,
  'Next.js': SiNextdotjs,
  'Next.js 16': SiNextdotjs,
  Supabase: SiSupabase,
  Firebase: SiFirebase,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  PLpgSQL: SiPostgresql,
  n8n: SiN8N,
  'Claude AI': SiClaude,
  TailwindCSS: SiTailwindcss,
  'Three.js': SiThreedotjs,
  GSAP: SiGreensock,
  Git: SiGit,
  Figma: SiFigma,
  Postman: SiPostman,
  Vercel: SiVercel,
  Expo: SiExpo,
  'Google Sheets API': SiGooglesheets,
  'Chart.js': SiChartdotjs,
  'ElevenLabs AI': SiElevenlabs,
  ESP32: SiEspressif,
  // Lucide fallback for hardware-class tags
  IoT: Cpu as unknown as IconType,
  RFID: Cpu as unknown as IconType,
  // AI / chatbot tags
  RAG: Database as unknown as IconType,
  LLM: Brain as unknown as IconType,
  Chatbot: MessageSquare as unknown as IconType,
  OpenClaw: Cog as unknown as IconType,
  // AI & vector search
  'Vector Embeddings': Database as unknown as IconType,
  pgvector: SiPostgresql,
  // Marketing & tracking
  'Meta Ads': SiMeta,
  'Google Analytics': SiGoogleanalytics,
  GA4: SiGoogleanalytics,
  'UTM Parameters': Link2 as unknown as IconType,
  'Campaign Tracking': BarChart2 as unknown as IconType,
  'Campaign Performance Tracking': BarChart2 as unknown as IconType,
  HubSpot: SiHubspot,
  GoHighLevel: Target as unknown as IconType,
  'UTM Parameter Implementation': Link2 as unknown as IconType,
  'Google Analytics (GA4) Tagging': SiGoogleanalytics,
  // Data analytics
  'Power BI': BarChart2 as unknown as IconType,
  'Data Visualization': PieChart as unknown as IconType,
  SQL: Database as unknown as IconType,
  Excel: Table as unknown as IconType,
};

export const TechIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-3 h-3',
}) => {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden="true" />;
};

export default TechIcon;
