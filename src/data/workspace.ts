export interface WorkspaceNode {
  id: string;
  label: string;
  terminalCmd: string;
  color: string;
  position: [number, number, number];
  summary: string;
  approach: string;
  tools: string[];
  snippet: string;
  relatedProject: string;
}

export const workspaceNodes: WorkspaceNode[] = [
  {
    id: 'editor',
    label: 'Code Editor',
    terminalCmd: 'code ./src',
    color: '#6C9EFF',
    position: [-2.2, 1.4, 0.5],
    summary: 'How I write code: modular structure, readability first, and iterative commits.',
    approach: 'I break problems into small, testable modules and keep interfaces explicit. Whether writing C++ solutions for DSA or Flask routes, clean naming and predictable behavior come first.',
    tools: ['VS Code', 'Python', 'C++', 'TypeScript'],
    snippet: 'def extract_skills(resume_text: str) -> list[str]:\n    """Extract structured skills via LLM."""\n    prompt = build_skill_prompt(resume_text)\n    return parse_response(complete(prompt))',
    relatedProject: 'HireCraft',
  },
  {
    id: 'ai',
    label: 'AI Workflow',
    terminalCmd: 'python run_agent.py',
    color: '#A78BFA',
    position: [2.2, 1.4, 0.5],
    summary: 'How I build AI applications: prompt design, grounded retrieval, and agent loops.',
    approach: 'I start by defining the expected output structure, engineering clear prompts, and grounding responses in real data through RAG so models produce verifiable, useful results.',
    tools: ['LLM APIs', 'Prompt Engineering', 'RAG', 'LangChain'],
    snippet: 'chain = (\n    retriever | prompt_template | llm\n)\nresponse = chain.invoke(query)',
    relatedProject: 'ResearchMind',
  },
  {
    id: 'database',
    label: 'Database',
    terminalCmd: 'SELECT * FROM resumes;',
    color: '#7EE787',
    position: [-2.6, -0.5, -0.5],
    summary: 'How I work with databases: relational integrity for apps, vector stores for AI.',
    approach: 'For application state I use SQLAlchemy with MySQL/PostgreSQL. For semantic search in RAG systems, I store embeddings in vector databases like ChromaDB or Qdrant.',
    tools: ['SQLAlchemy', 'MySQL', 'PostgreSQL', 'ChromaDB'],
    snippet: 'session.query(Resume).filter_by(\n    user_id=current_user.id\n).order_by(Resume.created_at.desc()).all()',
    relatedProject: 'HireCraft',
  },
  {
    id: 'api',
    label: 'API Layer',
    terminalCmd: 'POST /api/analyze',
    color: '#67E8F9',
    position: [2.6, -0.5, -0.5],
    summary: 'How I integrate APIs: clean contracts, validation, and error handling.',
    approach: 'Backends are exposed through REST endpoints using Flask or FastAPI. External LLM calls are wrapped with timeouts, structured parsing, and graceful fallbacks.',
    tools: ['Flask', 'FastAPI', 'REST APIs', 'Postman'],
    snippet: '@app.route("/api/analyze", methods=["POST"])\ndef analyze_resume():\n    data = request.get_json()\n    return jsonify(analyze(data["resume"]))',
    relatedProject: 'HireCraft',
  },
  {
    id: 'git',
    label: 'Git Workflow',
    terminalCmd: 'git commit -m "feat: ..."',
    color: '#9299A8',
    position: [0, -1.5, -1.2],
    summary: 'How I manage versions: small commits, feature branches, and clear history.',
    approach: 'I track progress on GitHub, commit focused changes with descriptive messages, and keep the main branch stable while experimenting with new AI features on branches.',
    tools: ['Git', 'GitHub', 'Docker'],
    snippet: 'git checkout -b feature/rag-pipeline\ngit add .\ngit commit -m "feat: add vector search"',
    relatedProject: 'All Projects',
  },
];

export const notebookEntries = [
  {
    id: 'learning',
    label: 'currently_learning.md',
    date: 'ONGOING',
    title: 'Currently Learning',
    tags: ['Agentic AI', 'RAG', 'System Design'],
    content: 'Deepening my understanding of multi-step agent architectures, tool-use orchestration, and evaluation methods for LLM-powered applications. I am also strengthening my foundation in Data Structures & Algorithms through consistent C++ practice.',
    bullets: [
      'Designing reliable tool-calling agents',
      'Evaluating RAG retrieval accuracy and groundedness',
      'Advanced Data Structures & Algorithms in C++',
      'Containerizing AI apps with Docker'
    ],
  },
  {
    id: 'exploring',
    label: 'exploring.log',
    date: 'EXPLORING',
    title: 'Technologies I Am Exploring',
    tags: ['Vector DBs', 'LangChain', 'LLMOps'],
    content: 'Experimenting with vector databases and orchestration frameworks to see how retrieval quality affects end-user experience in research and resume tools.',
    bullets: [
      'Vector search trade-offs with ChromaDB and Qdrant',
      'Structured output parsing for LLMs',
      'Multi-document synthesis and citations',
      'FastAPI for high-performance model serving'
    ],
  },
  {
    id: 'ideas',
    label: 'ideas_to_build.txt',
    date: 'BACKLOG',
    title: 'Ideas I Want to Build',
    tags: ['Education', 'Research', 'Healthcare'],
    content: 'I want to build software that solves real problems in education, research, and automation — moving beyond demos into tools people actually rely on.',
    bullets: [
      'Autonomous research assistants with verified citations',
      'Adaptive AI tutors for personalized learning paths',
      'Intelligent scheduling and resource optimization tools',
      'Thoughtful healthcare technology applications'
    ],
  },
  {
    id: 'goals',
    label: 'engineering_goals.cfg',
    date: 'FUTURE',
    title: 'Future Engineering Goals',
    tags: ['Engineering', 'Impact'],
    content: 'Grow into an AI Engineer who combines strong software engineering fundamentals with practical AI systems design — shipping reliable, useful agentic products.',
    bullets: [
      'Build end-to-end Agentic AI systems that solve real problems',
      'Contribute to open-source AI and developer tools',
      'Master scalable backend architectures for AI workloads',
      'Keep learning, debugging, and shipping'
    ],
  },
];
