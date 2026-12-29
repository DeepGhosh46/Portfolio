export interface SkillItem {
  name: string;
  short: string;
  description: string;
  context: string; // How Deep uses or explores it
  category: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  terminalLabel: string;
  accent: string;
  summary: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    terminalLabel: './languages.sh',
    accent: '#6C9EFF',
    summary: 'Core languages used for software engineering, problem solving, and AI development.',
    items: [
      { name: 'Python', short: 'PY', description: 'High-level language used extensively for AI, scripting, and backend services.', context: 'Used in HireCraft and AI experiments.', category: 'Languages' },
      { name: 'C++', short: 'C++', description: 'Compiled language used for Data Structures & Algorithms practice.', context: 'Primary language for LeetCode problem solving.', category: 'Languages' },
      { name: 'SQL', short: 'SQL', description: 'Query language for managing and querying relational databases.', context: 'Practiced through SQL problems and application backends.', category: 'Languages' },
      { name: 'JavaScript', short: 'JS', description: 'Core scripting language of the web for interactive interfaces.', context: 'Used alongside modern frontend frameworks.', category: 'Languages' },
      { name: 'TypeScript', short: 'TS', description: 'Typed superset of JavaScript enabling safer, scalable codebases.', context: 'Used for building structured web applications.', category: 'Languages' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    terminalLabel: './ai_models.py',
    accent: '#A78BFA',
    summary: 'Core focus area — building intelligent applications with LLMs, RAG, and agents.',
    items: [
      { name: 'Machine Learning', short: 'ML', description: 'Algorithms that learn patterns from data to make predictions.', context: 'Studied through academic coursework and projects.', category: 'AI & ML' },
      { name: 'Deep Learning', short: 'DL', description: 'Multi-layer neural networks for complex representation learning.', context: 'Explored for advanced AI modeling tasks.', category: 'AI & ML' },
      { name: 'Artificial Neural Networks', short: 'ANN', description: 'Foundational architectures inspired by biological neurons.', context: 'Core academic and practical learning area.', category: 'AI & ML' },
      { name: 'NLP', short: 'NLP', description: 'Techniques enabling machines to process and understand human language.', context: 'Foundation for LLM-based applications.', category: 'AI & ML' },
      { name: 'LLMs', short: 'LLM', description: 'Large Language Models applied to generation and reasoning tasks.', context: 'Integrated into HireCraft via LLM APIs.', category: 'AI & ML' },
      { name: 'RAG', short: 'RAG', description: 'Retrieval-Augmented Generation grounding LLMs in external knowledge.', context: 'Core architecture for ResearchMind.', category: 'AI & ML' },
      { name: 'Prompt Engineering', short: 'PROMPT', description: 'Designing structured inputs to guide reliable LLM behavior.', context: 'Used when building AI resume analysis prompts.', category: 'AI & ML' },
      { name: 'Agentic AI', short: 'AGENT', description: 'Autonomous systems that plan, use tools, and execute multi-step tasks.', context: 'Primary research and development interest.', category: 'AI & ML' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    terminalLabel: './frameworks.json',
    accent: '#67E8F9',
    summary: 'Libraries and frameworks used to build backends, data pipelines, and user interfaces.',
    items: [
      { name: 'LangChain', short: 'LC', description: 'Framework for developing applications powered by language models.', context: 'Explored for LLM orchestration and RAG pipelines.', category: 'Frameworks' },
      { name: 'Scikit-learn', short: 'SKL', description: 'Python library for classical machine learning algorithms.', context: 'Used for ML model training and evaluation.', category: 'Frameworks' },
      { name: 'Pandas', short: 'PD', description: 'Data manipulation and analysis library for tabular data.', context: 'Used for dataset preparation and cleaning.', category: 'Frameworks' },
      { name: 'NumPy', short: 'NP', description: 'Fundamental package for numerical computing with arrays.', context: 'Used for mathematical operations in ML workflows.', category: 'Frameworks' },
      { name: 'FastAPI', short: 'API', description: 'Modern, high-performance Python framework for building APIs.', context: 'Used for serving Python AI services.', category: 'Frameworks' },
      { name: 'Flask', short: 'FLK', description: 'Lightweight WSGI web application framework in Python.', context: 'Backend framework used in HireCraft.', category: 'Frameworks' },
      { name: 'Streamlit', short: 'ST', description: 'Framework for quickly turning Python scripts into web apps.', context: 'Used for prototyping AI interfaces.', category: 'Frameworks' },
      { name: 'React', short: 'RE', description: 'JavaScript library for building component-based user interfaces.', context: 'Used for building interactive frontends.', category: 'Frameworks' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    terminalLabel: './databases.sql',
    accent: '#7EE787',
    summary: 'Relational, NoSQL, and vector databases for structured and semantic data.',
    items: [
      { name: 'MySQL', short: 'MY', description: 'Open-source relational database management system.', context: 'Used in web applications and SQL practice.', category: 'Databases' },
      { name: 'PostgreSQL', short: 'PG', description: 'Advanced open-source relational database system.', context: 'Explored for robust application storage.', category: 'Databases' },
      { name: 'MongoDB', short: 'MG', description: 'Document-oriented NoSQL database.', context: 'Used for flexible schema storage.', category: 'Databases' },
      { name: 'ChromaDB', short: 'CHR', description: 'Vector database designed for AI applications and embeddings.', context: 'Target vector store for RAG applications.', category: 'Databases' },
      { name: 'Qdrant', short: 'QD', description: 'High-performance vector similarity search engine.', context: 'Explored for vector search capabilities.', category: 'Databases' },
      { name: 'SQLAlchemy', short: 'ORM', description: 'SQL toolkit and Object-Relational Mapper for Python.', context: 'Used as the ORM in HireCraft.', category: 'Databases' },
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    terminalLabel: './tools.sh',
    accent: '#6C9EFF',
    summary: 'Essential tooling for version control, containerization, and API integration.',
    items: [
      { name: 'Git', short: 'GIT', description: 'Distributed version control system for tracking changes.', context: 'Used daily to version-control code.', category: 'Tools' },
      { name: 'GitHub', short: 'GH', description: 'Platform for hosting repositories and collaborating on code.', context: 'Hosts project repositories.', category: 'Tools' },
      { name: 'Docker', short: 'DK', description: 'Platform for developing, shipping, and running containerized apps.', context: 'Explored for packaging applications consistently.', category: 'Tools' },
      { name: 'VS Code', short: 'VSC', description: 'Primary code editor with rich extensions and debugging tools.', context: 'Main development environment.', category: 'Tools' },
      { name: 'REST APIs', short: 'REST', description: 'Architectural style for designing networked applications.', context: 'Used to connect LLM APIs and frontend backends.', category: 'Tools' },
    ],
  },
];

// Flat helper for central data updates
export const skills = skillCategories;
