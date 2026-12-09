import type { Language } from '../context/LanguageContext';

export interface ExperienceItem {
  id: string;
  company: string;
  logo: string;
  logoFullBleed?: boolean;
  badge?: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  category: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    experience: string;
    skills: string;
    projects: string;
    credentials: string;
    contact: string;
  };
  hero: {
    availability: string;
    headlineLine1: string;
    headlineAmp: string;
    headlineItalic: string;
    subheadline: string;
    stackPills: string[];
    primaryCta: string;
    secondaryCta: string;
    portraitCaption: string;
    portraitPlaceholderHint: string;
    portraitHighlights: Array<{
      id: 'ai' | 'copilot' | 'stack';
      label: string;
      value: string;
    }>;
    quickStats: Array<{ label: string; value: string }>;
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    groups: SkillGroup[];
    softSkillsLabel: string;
    softSkills: string[];
    languagesLabel: string;
    languages: Array<{ name: string; level: string }>;
  };
  credentials: {
    eyebrow: string;
    title: string;
    description: string;
    certificationsLabel: string;
    educationLabel: string;
    certifications: CertificationItem[];
    education: {
      degree: string;
      institution: string;
      period: string;
      location: string;
      note: string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    statusTag: string;
    comingSoonHeadline: string;
    comingSoonNote: string;
    githubCta: string;
    liveCta: string;
    codeCta: string;
  };
  contact: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    titleSuffix: string;
    description: string;
    offerings: ServiceOffering[];
    whatsappCta: string;
    whatsappMessage: string;
    whatsappFloatingLabel: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
    copyAction: string;
    copiedAction: string;
    downloadCv: string;
  };
  footer: {
    madePrefix: string;
    madeSuffix: string;
    author: string;
    builtWith: string;
    backToTop: string;
  };
}

export const PERSONAL_INFO = {
  name: 'Alexis Mendoza',
  initials: 'AM',
  email: 'alexismendozaoxi@hotmail.com',
  phone: '+593 96 320 5561',
  phoneHref: 'tel:+593963205561',
  whatsappNumber: '593963205561',
  location: 'Quito, Ecuador',
  linkedin: 'https://linkedin.com/in/alexismendozaa',
  github: 'https://github.com/alexismendozaa',
  cvPath: {
    es: './CV_Alexis_Mendoza.pdf',
    en: './Resume_Alexis_Mendoza.pdf',
  },
  cvFilename: {
    es: 'CV_Alexis_Mendoza.pdf',
    en: 'Resume_Alexis_Mendoza.pdf',
  },
  portraitPath: './profile-portrait.jpg',
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  es: {
    meta: {
      title: 'Alexis Mendoza — Full Stack, Cloud & AI Engineer',
      description:
        'Ingeniero en Sistemas de Información con experiencia en desarrollo Full Stack, arquitectura de sistemas, Cloud (Azure, AWS) y Agentes de IA.',
    },
    nav: {
      experience: 'Experiencia',
      skills: 'Habilidades',
      projects: 'Proyectos',
      credentials: 'Formación',
      contact: 'Contacto',
    },
    hero: {
      availability: 'Disponible para empleo o proyectos · Quito, Ecuador (UTC-5)',
      headlineLine1: 'Desarrollador Full Stack',
      headlineAmp: '&',
      headlineItalic: 'Cloud · AI Engineer',
      subheadline:
        'Ingeniero en Sistemas de Información especializado en construir aplicaciones escalables, APIs robustas, despliegues en la nube y automatización con agentes de IA. Combino arquitectura limpia con entregas listas para producción.',
      stackPills: [
        'Java · Spring Boot',
        'C# · .NET',
        'Python · AI Agents',
        'React · Node.js',
        'Azure · AWS · Docker',
      ],
      primaryCta: 'Hablemos',
      secondaryCta: 'Descargar CV',
      portraitCaption: 'Alexis Mendoza',
      portraitPlaceholderHint: 'Coloca tu foto en public/profile.jpg',
      portraitHighlights: [
        {
          id: 'ai',
          label: 'Microsoft Certified',
          value: 'AI Agent Builder Associate',
        },
        {
          id: 'copilot',
          label: 'Microsoft 365 Certified',
          value: 'Copilot & Agent Administration',
        },
        {
          id: 'stack',
          label: 'Full Stack · Cloud & AI',
          value: 'Java · .NET · React · Azure',
        },
      ],
      quickStats: [
        { label: 'Enfoque principal', value: 'Full Stack · Cloud & AI' },
        { label: 'Certificaciones', value: 'Microsoft AI & Cisco' },
        { label: 'Modalidad', value: 'Presencial · Híbrido · Remoto' },
      ],
    },
    experience: {
      eyebrow: '01 / Trayectoria',
      title: 'Experiencia Profesional',
      description:
        'Experiencia práctica construyendo software en producción, integrando servicios en la nube y automatizando procesos con agentes de inteligencia artificial.',
      items: [
        {
          id: 'inova-solutions',
          company: 'Inova Solutions',
          logo: './logos/inova.png',
          logoFullBleed: true,
          badge: 'Microsoft Partner',
          role: 'Desarrollador de Software Junior · Cloud & AI',
          period: 'Jun 2026 — Nov 2026',
          location: 'Quito, Ecuador',
          summary:
            'Desarrollo y evolución de soluciones empresariales en el ecosistema cloud de Microsoft y automatización inteligente.',
          highlights: [
            'Desarrollo y mantenimiento de aplicaciones empresariales sobre Microsoft Azure, Microsoft 365 y automatización con agentes de inteligencia artificial.',
            'Implementación de lógica backend, integración de APIs REST y gestión de bases de datos relacionales bajo estándares de calidad y control de versiones con Git.',
            'Colaboración directa con el equipo técnico en levantamiento de requerimientos, pruebas de software y despliegue en entornos productivos.',
          ],
          stack: ['Microsoft Azure', 'Microsoft 365', 'AI Agents', 'APIs REST', 'SQL', 'Git'],
        },
        {
          id: 'siiu-uce',
          company: 'Universidad Central del Ecuador',
          logo: './logos/uce.png',
          badge: 'Proyecto SIIU UCE · Tesis',
          role: 'Desarrollador de Software',
          period: '2025 — 2026',
          location: 'Quito, Ecuador',
          summary:
            'Sistema institucional orientado a producción diseñado con arquitectura modular y despliegue automatizado.',
          highlights: [
            'Diseño y desarrollo de un sistema institucional mediante arquitectura de software modular y escalable.',
            'Implementación de servicios backend, APIs REST y modelado de bases de datos relacionales.',
            'Automatización de despliegues en entornos productivos utilizando contenedores Docker e integración continua (CI/CD).',
          ],
          stack: ['Arquitectura Modular', 'Backend', 'APIs REST', 'SQL', 'Docker', 'CI/CD'],
        },
        {
          id: 'club-castillo',
          company: 'Club Castillo de Amaguaña',
          logo: './logos/castillo.png',
          badge: 'Prácticas Preprofesionales',
          role: 'Practicante de Sistemas de Información',
          period: 'May 2024 — Nov 2024',
          location: 'Quito, Ecuador',
          summary:
            'Administración de infraestructura tecnológica y optimización de flujos digitales internos.',
          highlights: [
            'Soporte técnico, administración y mantenimiento de sistemas informáticos, bases de datos e infraestructura operativa.',
            'Levantamiento de requerimientos y optimización de procesos digitales internos bajo supervisión académica de la Facultad de Ingeniería y Ciencias Aplicadas (UCE).',
          ],
          stack: ['Sistemas de Información', 'Bases de Datos', 'Infraestructura', 'Optimización de Procesos'],
        },
      ],
    },
    skills: {
      eyebrow: '02 / Capacidades Técnicas',
      title: 'Stack & Arquitectura',
      description:
        'Herramientas que utilizo para llevar una idea desde el modelado de datos y la arquitectura backend hasta su despliegue continuo en la nube.',
      groups: [
        {
          id: 'languages',
          index: '01',
          title: 'Lenguajes de Programación',
          subtitle: 'Base sólida orientada a objetos y scripting',
          items: ['Java', 'C#', 'Python', 'JavaScript', 'TypeScript'],
        },
        {
          id: 'frameworks',
          index: '02',
          title: 'Frameworks & Web',
          subtitle: 'Desarrollo Full Stack y servicios REST',
          items: ['Spring Boot', '.NET', 'Node.js', 'React', 'APIs REST'],
        },
        {
          id: 'databases',
          index: '03',
          title: 'Bases de Datos',
          subtitle: 'Modelado relacional y documental',
          items: ['MySQL', 'SQL Server', 'MongoDB'],
        },
        {
          id: 'cloud-ai',
          index: '04',
          title: 'Cloud, DevOps & IA',
          subtitle: 'Infraestructura moderna y agentes de IA',
          items: [
            'Microsoft Azure',
            'AWS',
            'Docker',
            'CI/CD (GitHub Actions)',
            'Git',
            'Microsoft 365',
            'Copilot Studio / AI Agents',
          ],
        },
      ],
      softSkillsLabel: 'Competencias de Ingeniería',
      softSkills: [
        'Arquitectura de software',
        'Código limpio',
        'Metodologías ágiles',
        'Resolución de problemas',
        'Trabajo en equipo',
      ],
      languagesLabel: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'Nivel B1 — Lectura técnica e interacción profesional' },
      ],
    },
    credentials: {
      eyebrow: '04 / Credenciales',
      title: 'Certificaciones & Educación',
      description:
        'Formación universitaria en Ingeniería en Sistemas complementada con certificaciones oficiales en agentes de IA y programación.',
      certificationsLabel: 'Certificaciones Oficiales',
      educationLabel: 'Formación Académica',
      certifications: [
        {
          id: 'ms-ai-agent',
          name: 'Microsoft Certified: AI Agent Builder Associate',
          issuer: 'Microsoft',
          category: 'Inteligencia Artificial',
        },
        {
          id: 'ms-copilot',
          name: 'Microsoft 365 Certified: Copilot and Agent Administration Fundamentals',
          issuer: 'Microsoft',
          category: 'Cloud & Agentes',
        },
        {
          id: 'cisco-python',
          name: 'Python Essentials 1',
          issuer: 'Cisco Networking Academy / Python Institute',
          category: 'Programación',
        },
      ],
      education: {
        degree: 'Ingeniero en Sistemas de Información',
        institution: 'Universidad Central del Ecuador (UCE)',
        period: 'Noviembre 2019 — Marzo 2026',
        location: 'Quito, Ecuador',
        note: 'Facultad de Ingeniería y Ciencias Aplicadas · Enfoque en arquitectura de software, bases de datos y sistemas distribuidos.',
      },
    },
    projects: {
      eyebrow: '03 / Portafolio',
      title: 'Proyectos',
      description:
        'Esta sección se irá completando con mis próximos proyectos públicos, código fuente y demos en vivo.',
      statusTag: 'En construcción',
      comingSoonHeadline: 'Próximamente',
      comingSoonNote:
        'Estoy preparando y documentando mis próximos proyectos para publicarlos aquí y en mi perfil de GitHub.',
      githubCta: 'Ver perfil en GitHub',
      liveCta: 'Ver demo',
      codeCta: 'Ver código',
    },
    contact: {
      eyebrow: '05 / Contacto & Colaboración',
      titlePrefix: '¿Tienes un proyecto en mente o buscas un ',
      titleItalic: 'ingeniero Full Stack',
      titleSuffix: ' para tu equipo?',
      description:
        'Estoy disponible de inmediato tanto para integrarme a equipos de ingeniería (presencial, híbrido o remoto) como para ayudarte a construir soluciones a medida desde la arquitectura hasta producción.',
      offerings: [
        {
          id: 'fullstack',
          title: 'Desarrollo Full Stack',
          description: 'Aplicaciones web y APIs REST limpias con Java, .NET, Node.js y React.',
        },
        {
          id: 'ai-agents',
          title: 'Agentes de IA & Automatización',
          description: 'Flujos inteligentes sobre Microsoft 365, Copilot Studio y servicios cloud.',
        },
        {
          id: 'cloud-devops',
          title: 'Cloud & Despliegue CI/CD',
          description: 'Contenedores Docker, pipelines en GitHub Actions y entornos en Azure / AWS.',
        },
      ],
      whatsappCta: 'Escribir por WhatsApp',
      whatsappMessage:
        'Hola Alexis, vi tu portafolio y me gustaría conversar contigo sobre una oportunidad / proyecto.',
      whatsappFloatingLabel: 'Escríbeme por WhatsApp',
      emailLabel: 'Correo electrónico',
      phoneLabel: 'Teléfono / WhatsApp',
      locationLabel: 'Ubicación & Modalidad',
      locationValue: 'Quito, Ecuador · Presencial, Híbrido o Remoto',
      copyAction: 'Copiar',
      copiedAction: 'Copiado',
      downloadCv: 'Descargar CV',
    },
    footer: {
      madePrefix: 'Hecho con',
      madeSuffix: 'por',
      author: 'Alexis',
      builtWith: 'Quito · Ecuador',
      backToTop: 'Volver arriba',
    },
  },
  en: {
    meta: {
      title: 'Alexis Mendoza — Full Stack, Cloud & AI Engineer',
      description:
        'Information Systems Engineer experienced in Full Stack development, software architecture, Cloud (Azure, AWS), and AI Agents.',
    },
    nav: {
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      credentials: 'Education',
      contact: 'Contact',
    },
    hero: {
      availability: 'Available for full-time roles or projects · Quito, Ecuador (UTC-5)',
      headlineLine1: 'Full Stack Developer',
      headlineAmp: '&',
      headlineItalic: 'Cloud · AI Engineer',
      subheadline:
        'Information Systems Engineer focused on building scalable applications, reliable APIs, cloud deployments, and AI agent automation. I combine clean software architecture with production-ready delivery.',
      stackPills: [
        'Java · Spring Boot',
        'C# · .NET',
        'Python · AI Agents',
        'React · Node.js',
        'Azure · AWS · Docker',
      ],
      primaryCta: "Let's talk",
      secondaryCta: 'Download Resume',
      portraitCaption: 'Alexis Mendoza',
      portraitPlaceholderHint: 'Place your photo at public/profile.jpg',
      portraitHighlights: [
        {
          id: 'ai',
          label: 'Microsoft Certified',
          value: 'AI Agent Builder Associate',
        },
        {
          id: 'copilot',
          label: 'Microsoft 365 Certified',
          value: 'Copilot & Agent Administration',
        },
        {
          id: 'stack',
          label: 'Full Stack · Cloud & AI',
          value: 'Java · .NET · React · Azure',
        },
      ],
      quickStats: [
        { label: 'Core Focus', value: 'Full Stack · Cloud & AI' },
        { label: 'Certifications', value: 'Microsoft AI & Cisco' },
        { label: 'Work Modality', value: 'On-site · Hybrid · Remote' },
      ],
    },
    experience: {
      eyebrow: '01 / Career',
      title: 'Professional Experience',
      description:
        'Hands-on experience shipping production software, integrating cloud services, and automating enterprise workflows with AI agents.',
      items: [
        {
          id: 'inova-solutions',
          company: 'Inova Solutions',
          logo: './logos/inova.png',
          logoFullBleed: true,
          badge: 'Microsoft Partner',
          role: 'Junior Software Developer · Cloud & AI',
          period: 'Jun 2026 — Nov 2026',
          location: 'Quito, Ecuador',
          summary:
            'Development and maintenance of enterprise cloud solutions within the Microsoft ecosystem and AI-driven automation.',
          highlights: [
            'Built and maintained enterprise applications on Microsoft Azure, Microsoft 365, and AI agent automation workflows.',
            'Implemented backend features, REST API integrations, and relational database management following quality standards and Git version control.',
            'Collaborated with the engineering team on requirements analysis, software testing, and production deployments.',
          ],
          stack: ['Microsoft Azure', 'Microsoft 365', 'AI Agents', 'REST APIs', 'SQL', 'Git'],
        },
        {
          id: 'siiu-uce',
          company: 'Universidad Central del Ecuador',
          logo: './logos/uce.png',
          badge: 'SIIU UCE Project · Thesis',
          role: 'Software Developer',
          period: '2025 — 2026',
          location: 'Quito, Ecuador',
          summary:
            'Production-oriented institutional platform built with modular architecture and automated delivery pipelines.',
          highlights: [
            'Designed and developed an institutional system using a modular, scalable software architecture.',
            'Built backend services, REST APIs, and relational database schemas tailored for production workloads.',
            'Automated production deployments with Docker containers and Continuous Integration / Continuous Delivery (CI/CD).',
          ],
          stack: ['Modular Architecture', 'Backend', 'REST APIs', 'SQL', 'Docker', 'CI/CD'],
        },
        {
          id: 'club-castillo',
          company: 'Club Castillo de Amaguaña',
          logo: './logos/castillo.png',
          badge: 'Pre-professional Internship',
          role: 'Information Systems Intern',
          period: 'May 2024 — Nov 2024',
          location: 'Quito, Ecuador',
          summary:
            'IT infrastructure administration and optimization of internal digital workflows.',
          highlights: [
            'Provided technical support, administration, and maintenance for information systems, databases, and operational IT infrastructure.',
            'Gathered requirements and optimized internal digital processes under academic supervision from the Faculty of Engineering and Applied Sciences (UCE).',
          ],
          stack: ['Information Systems', 'Databases', 'IT Infrastructure', 'Process Optimization'],
        },
      ],
    },
    skills: {
      eyebrow: '02 / Technical Capabilities',
      title: 'Stack & Architecture',
      description:
        'Technologies I rely on to take software from data modeling and backend architecture all the way to automated cloud deployments.',
      groups: [
        {
          id: 'languages',
          index: '01',
          title: 'Programming Languages',
          subtitle: 'Strong object-oriented & scripting foundation',
          items: ['Java', 'C#', 'Python', 'JavaScript', 'TypeScript'],
        },
        {
          id: 'frameworks',
          index: '02',
          title: 'Frameworks & Web',
          subtitle: 'Full Stack engineering & RESTful services',
          items: ['Spring Boot', '.NET', 'Node.js', 'React', 'REST APIs'],
        },
        {
          id: 'databases',
          index: '03',
          title: 'Databases',
          subtitle: 'Relational & document data modeling',
          items: ['MySQL', 'SQL Server', 'MongoDB'],
        },
        {
          id: 'cloud-ai',
          index: '04',
          title: 'Cloud, DevOps & AI',
          subtitle: 'Modern infrastructure & AI agent ecosystems',
          items: [
            'Microsoft Azure',
            'AWS',
            'Docker',
            'CI/CD (GitHub Actions)',
            'Git',
            'Microsoft 365',
            'Copilot Studio / AI Agents',
          ],
        },
      ],
      softSkillsLabel: 'Engineering Practices',
      softSkills: [
        'Software Architecture',
        'Clean Code',
        'Agile Methodologies',
        'Problem Solving',
        'Team Collaboration',
      ],
      languagesLabel: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'B1 Level — Technical reading & professional communication' },
      ],
    },
    credentials: {
      eyebrow: '04 / Credentials',
      title: 'Certifications & Education',
      description:
        'Formal engineering degree in Information Systems backed by official Microsoft AI and Cisco certifications.',
      certificationsLabel: 'Official Certifications',
      educationLabel: 'Academic Background',
      certifications: [
        {
          id: 'ms-ai-agent',
          name: 'Microsoft Certified: AI Agent Builder Associate',
          issuer: 'Microsoft',
          category: 'Artificial Intelligence',
        },
        {
          id: 'ms-copilot',
          name: 'Microsoft 365 Certified: Copilot and Agent Administration Fundamentals',
          issuer: 'Microsoft',
          category: 'Cloud & Agents',
        },
        {
          id: 'cisco-python',
          name: 'Python Essentials 1',
          issuer: 'Cisco Networking Academy / Python Institute',
          category: 'Programming',
        },
      ],
      education: {
        degree: 'B.S. in Information Systems Engineering',
        institution: 'Universidad Central del Ecuador (UCE)',
        period: 'November 2019 — March 2026',
        location: 'Quito, Ecuador',
        note: 'Faculty of Engineering and Applied Sciences · Focus on software architecture, databases, and distributed systems.',
      },
    },
    projects: {
      eyebrow: '03 / Portfolio',
      title: 'Projects',
      description:
        'This section will be updated soon with my upcoming public repositories, architecture notes, and live demos.',
      statusTag: 'In progress',
      comingSoonHeadline: 'Coming Soon',
      comingSoonNote:
        'I am currently building and documenting upcoming projects to share here and on my GitHub profile.',
      githubCta: 'Visit GitHub profile',
      liveCta: 'Live demo',
      codeCta: 'Source code',
    },
    contact: {
      eyebrow: '05 / Contact & Collaboration',
      titlePrefix: 'Have a project in mind or looking for a ',
      titleItalic: 'Full Stack Engineer',
      titleSuffix: ' for your team?',
      description:
        'I am available immediately to join engineering teams (on-site, hybrid, or remote) or collaborate on custom software from architecture to cloud deployment.',
      offerings: [
        {
          id: 'fullstack',
          title: 'Full Stack Development',
          description: 'Clean web apps and REST APIs built with Java, .NET, Node.js, and React.',
        },
        {
          id: 'ai-agents',
          title: 'AI Agents & Automation',
          description: 'Intelligent workflows across Microsoft 365, Copilot Studio, and cloud APIs.',
        },
        {
          id: 'cloud-devops',
          title: 'Cloud & CI/CD Delivery',
          description: 'Docker containers, GitHub Actions pipelines, and Azure / AWS deployments.',
        },
      ],
      whatsappCta: 'Message on WhatsApp',
      whatsappMessage:
        'Hi Alexis, I saw your portfolio and would love to talk about an opportunity / project.',
      whatsappFloatingLabel: 'Chat on WhatsApp',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Location & Availability',
      locationValue: 'Quito, Ecuador · On-site, Hybrid or Remote',
      copyAction: 'Copy',
      copiedAction: 'Copied',
      downloadCv: 'Download Resume',
    },
    footer: {
      madePrefix: 'Made with',
      madeSuffix: 'by',
      author: 'Alexis',
      builtWith: 'Quito · Ecuador',
      backToTop: 'Back to top',
    },
  },
};