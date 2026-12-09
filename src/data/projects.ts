import type { Language } from '../context/LanguageContext';

export interface ProjectItem {
  id: string;
  year: string;
  category: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  stack: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
}

/**
 * Add your completed projects to this array.
 * While this array is empty, the Projects section renders clean architectural
 * "Coming Soon" placeholders automatically.
 *
 * Example:
 * {
 *   id: 'azure-ai-agent',
 *   year: '2026',
 *   category: { es: 'Cloud & AI Agents', en: 'Cloud & AI Agents' },
 *   title: { es: 'Asistente Empresarial', en: 'Enterprise Assistant' },
 *   description: {
 *     es: 'Agente automatizado sobre Microsoft Azure y APIs REST.',
 *     en: 'Automated agent built on Microsoft Azure and REST APIs.',
 *   },
 *   stack: ['Azure', 'Python', 'React', 'Docker'],
 *   image: './projects/azure-agent.png',
 *   githubUrl: 'https://github.com/alexismendozaa/proyecto',
 *   liveUrl: 'https://demo.example.com',
 * }
 */
export const PROJECTS: ProjectItem[] = [];
