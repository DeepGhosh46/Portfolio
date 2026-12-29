export type ProjectStatus = 'In Development' | 'Completed' | 'Planned' | 'Prototype';

export interface Project {
  id: number;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technology: string[];
  github: string | null;
  liveDemo: string | null;
  status: ProjectStatus;
  accent: string;
  visualType: 'resume' | 'research' | 'tutor' | 'schedule';
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'hirecraft',
    index: '01',
    title: 'HireCraft',
    subtitle: 'AI Resume Intelligence Platform',
    overview: 'An AI-powered resume analysis application designed to help users evaluate their resumes, identify missing skills, and improve their job readiness.',
    problem: 'Job seekers often struggle to understand how their resumes align with specific roles, which skills are missing, and how to structure impactful descriptions.',
    solution: 'HireCraft ingests resumes, extracts skills and key sections using LLM APIs, and generates structured feedback, gap analysis, and interview preparation guidance.',
    features: [
      'Resume upload',
      'AI-powered resume analysis',
      'Skill extraction',
      'Missing-skill identification',
      'Resume improvement suggestions',
      'Interview preparation',
      'Personalized recommendations'
    ],
    technology: ['Python', 'Flask', 'SQLAlchemy', 'HTML', 'CSS', 'LLM APIs'],
    github: 'https://github.com/DeepGhosh46/HireCraft',
    liveDemo: null,
    status: 'Prototype',
    accent: '#6C9EFF',
    visualType: 'resume',
  },
  {
    id: 2,
    slug: 'researchmind',
    index: '02',
    title: 'ResearchMind',
    subtitle: 'AI Research Intelligence System',
    overview: 'An AI-powered research assistant for exploring research papers, technical documents, books, and reports.',
    problem: 'Reading and cross-referencing dozens of dense academic papers and technical reports takes significant time, and generic AI tools can hallucinate sources.',
    solution: 'A Retrieval-Augmented Generation (RAG) pipeline combining vector search with grounded LLM prompts to deliver cited, document-backed answers and comparisons.',
    features: [
      'Document ingestion',
      'Vector search',
      'RAG pipeline',
      'AI-powered question answering',
      'Source citations',
      'Multi-document comparison'
    ],
    technology: ['Python', 'LLM APIs', 'Vector Databases'],
    github: null,
    liveDemo: null,
    status: 'In Development',
    accent: '#A78BFA',
    visualType: 'research',
  },
  {
    id: 3,
    slug: 'ai-learning-tutor',
    index: '03',
    title: 'AI Learning Tutor',
    subtitle: 'Personalized Learning Platform',
    overview: 'A personalized AI learning and career development platform designed to guide students through structured learning journeys.',
    problem: 'Self-learners frequently feel overwhelmed by the volume of available material and lack a structured path tailored to their background and goals.',
    solution: 'An intelligent tutoring concept focused on diagnosing current knowledge, generating adaptive roadmaps, and explaining concepts interactively.',
    features: [
      'Structured learning roadmaps',
      'Concept explanation and Q&A',
      'Progress-aware guidance',
      'Career-oriented skill mapping'
    ],
    technology: ['AI Agents', 'LLM APIs', 'Full-Stack Web'],
    github: null,
    liveDemo: null,
    status: 'Planned',
    accent: '#67E8F9',
    visualType: 'tutor',
  },
  {
    id: 4,
    slug: 'smart-classroom-scheduler',
    index: '04',
    title: 'Smart Classroom & Timetable Scheduler',
    subtitle: 'Intelligent Scheduling Platform',
    overview: 'An intelligent scheduling platform that optimizes classroom, faculty, laboratory, and student timetable allocation.',
    problem: 'Allocating classrooms, labs, faculty availability, and student groups manually is complex and leads to scheduling conflicts.',
    solution: 'A constraint-based scheduling approach that systematically allocates resources while respecting faculty, room, and laboratory availability.',
    features: [
      'Constraint-based allocation',
      'Faculty & room scheduling',
      'Laboratory time management',
      'Conflict detection and resolution'
    ],
    technology: ['Python', 'Algorithms', 'Databases'],
    github: null,
    liveDemo: null,
    status: 'In Development',
    accent: '#7EE787',
    visualType: 'schedule',
  }
];
