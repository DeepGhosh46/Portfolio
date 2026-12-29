export interface PersonalInfo {
  name: string;
  shortName: string;
  role: string;
  roleLine1: string;
  roleLine2: string;
  tagline: string;
  location: string;
  shortLocation: string;
  introduction: string;
  aboutParagraphs: string[];
  interests: string[];
  professionalInterests: string[];
  identityCard: {
    role: string;
    focus: string[];
    location: string;
    mindset: string;
  };
  manifesto: string;
}

export const personalInfo: PersonalInfo = {
  name: "Deep Ghosh",
  shortName: "Deep",
  role: "AI Engineer & Agentic AI Developer",
  roleLine1: "AI ENGINEER",
  roleLine2: "& AGENTIC AI DEVELOPER",
  tagline: "Engineering the Future with AI, LLMs & Agentic Systems.",
  location: "Kolkata, West Bengal, India",
  shortLocation: "Kolkata, India",
  introduction: "I am an aspiring AI Engineer and Agentic AI Developer passionate about software engineering, intelligent applications, and building technology that solves meaningful real-world problems.",
  aboutParagraphs: [
    "I'm an aspiring AI Engineer and Agentic AI Developer who enjoys building applications at the intersection of software engineering and artificial intelligence.",
    "I am particularly interested in how intelligent systems, LLMs, and autonomous agents can solve real-world problems.",
    "Beyond AI, I enjoy programming, exploring new technologies, experimenting with development tools, and continuously improving my engineering skills."
  ],
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Large Language Models",
    "RAG architectures",
    "Agentic AI",
    "Full-Stack Development"
  ],
  professionalInterests: [
    "AI Engineering",
    "Agentic AI",
    "LLM Applications",
    "RAG Systems",
    "Machine Learning",
    "Full-Stack Development",
    "Software Engineering",
    "Data Structures & Algorithms",
    "Intelligent Automation"
  ],
  identityCard: {
    role: "AI Engineer",
    focus: ["AI", "LLMs", "Agentic AI", "Full Stack"],
    location: "Kolkata, India",
    mindset: "Always Building"
  },
  manifesto: "NOT JUST WRITING CODE. BUILDING WHAT'S NEXT."
};
