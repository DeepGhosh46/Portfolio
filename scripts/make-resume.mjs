import fs from 'fs';

function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

const lines = [
  { t: 'Deep Ghosh', size: 24, y: 740 },
  { t: 'Aspiring AI Engineer & Agentic AI Developer', size: 13, y: 715 },
  { t: 'Kolkata, West Bengal, India', size: 10, y: 698 },
  { t: 'GitHub: github.com/DeepGhosh46  |  LeetCode: leetcode.com/u/Deep_Ghosh', size: 9, y: 684 },
  { t: 'LinkedIn: linkedin.com/in/deep-ghosh-09b412356', size: 9, y: 670 },
  { t: 'PROFILE', size: 12, y: 638 },
  { t: 'Aspiring AI Engineer and Agentic AI Developer passionate about software engineering,', size: 10, y: 620 },
  { t: 'intelligent applications, and solving real-world problems with technology.', size: 10, y: 606 },
  { t: 'Interests: AI Engineering, Agentic AI, LLM Applications, RAG Systems, Machine Learning,', size: 10, y: 592 },
  { t: 'Full-Stack Development, Software Engineering, DSA, and Intelligent Automation.', size: 10, y: 578 },
  { t: 'EDUCATION', size: 12, y: 544 },
  { t: 'The Neotia University - B.Tech Computer Science and Engineering', size: 10, y: 526 },
  { t: 'Specialization: Artificial Intelligence & Machine Learning', size: 10, y: 512 },
  { t: 'PROJECTS', size: 12, y: 478 },
  { t: 'HireCraft - AI Resume Intelligence Platform (Prototype)', size: 10, y: 460 },
  { t: 'AI resume analysis, skill extraction, missing-skill identification, and interview prep.', size: 9, y: 446 },
  { t: 'Tech: Python, Flask, SQLAlchemy, HTML, CSS, LLM APIs.', size: 9, y: 432 },
  { t: 'Repo: https://github.com/DeepGhosh46/HireCraft', size: 9, y: 418 },
  { t: 'ResearchMind - AI Research Intelligence System (In Development)', size: 10, y: 396 },
  { t: 'RAG-based research assistant with vector search and source citations.', size: 9, y: 382 },
  { t: 'AI Learning Tutor (Planned) & Smart Classroom Scheduler (In Development)', size: 10, y: 360 },
  { t: 'SKILLS', size: 12, y: 326 },
  { t: 'Languages: Python, C++, SQL, JavaScript, TypeScript', size: 10, y: 308 },
  { t: 'AI/ML: Machine Learning, Deep Learning, ANNs, NLP, LLMs, RAG, Prompt Eng., Agentic AI', size: 10, y: 294 },
  { t: 'Frameworks: LangChain, Scikit-learn, Pandas, NumPy, FastAPI, Flask, Streamlit, React', size: 10, y: 280 },
  { t: 'Databases: MySQL, PostgreSQL, MongoDB, ChromaDB, Qdrant, SQLAlchemy', size: 10, y: 266 },
  { t: 'Tools: Git, GitHub, Docker, VS Code, REST APIs', size: 10, y: 252 },
];

let content = '';
for (const l of lines) {
  content += `BT /F1 ${l.size} Tf 1 0 0 1 60 ${l.y} Tm (${esc(l.t)}) Tj ET\n`;
}

const objects = [];
objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
objects[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
objects[3] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>';
objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
objects[5] = `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}endstream`;

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (let i = 1; i <= 5; i++) {
  offsets[i] = Buffer.byteLength(pdf);
  pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
}
const xrefPos = Buffer.byteLength(pdf);
pdf += `xref\n0 6\n0000000000 65535 f \n`;
for (let i = 1; i <= 5; i++) {
  pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
}
pdf += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

fs.writeFileSync('public/resume/Deep_Ghosh_Resume.pdf', pdf, 'binary');
console.log('Resume PDF created successfully');
