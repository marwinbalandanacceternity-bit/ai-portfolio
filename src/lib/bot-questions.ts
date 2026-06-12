import { BotQuestion } from "./types";

export const profileQuestions = [
  {
    id: "name",
    question: "Hey! What's your name?",
    placeholder: "e.g. Marwin Balandan",
    explain: "Just your full name — this will show up as the main heading on your portfolio site. For example: \"Marwin Balandan\".",
  },
  {
    id: "title",
    question: "What's your professional title or role? This is the tagline that shows under your name — like \"Full-Stack Developer\" or \"UI/UX Designer\" or \"Computer Science Student\".",
    placeholder: "e.g. Full-Stack Developer",
    explain: "This is a short label that describes what you do. It shows right under your name on the landing page. Examples: \"Full-Stack Developer\", \"CS Student & Aspiring Dev\", \"Creative Technologist\", \"Freelance Web Developer\".",
  },
  {
    id: "bio",
    question: "Give me a short bio about yourself (2-3 sentences). This is what visitors will read to get a quick sense of who you are.",
    placeholder: "e.g. I'm a developer who loves building cool things with code...",
    explain: "Just write 2-3 casual sentences about yourself. Think of it like an intro on your LinkedIn or Twitter. Example: \"I'm a self-taught developer passionate about building apps that solve real problems. I love working with React, Python, and anything AI-related.\"",
  },
  {
    id: "githubUsername",
    question: "What's your GitHub username? I'll automatically pull all your public repos and add them to your portfolio.",
    placeholder: "e.g. marwin42",
    explain: "This is the username from your GitHub profile — the part after github.com/. For example if your GitHub is github.com/marwin42, just type \"marwin42\". I'll fetch all your public repositories from there.",
  },
];

// Confused/clarifying patterns
const CONFUSED_PATTERNS = [
  /what (do you|does that|does this) mean/i,
  /i don'?t (understand|get it|know what)/i,
  /huh\??/i,
  /what\??$/i,
  /^(\?+|idk|dunno|no idea|help|explain)$/i,
  /what (should|do) i (put|type|write|say)/i,
  /can you explain/i,
  /i'?m confused/i,
  /what is (that|this)/i,
  /like what/i,
  /example/i,
  /wdym/i,
];

export function isConfusedResponse(text: string): boolean {
  return CONFUSED_PATTERNS.some((p) => p.test(text.trim()));
}

export const portfolioQuestions: BotQuestion[] = [
  {
    id: "q-title",
    field: "title",
    question: "What's the project called?",
    placeholder: "e.g. AI Weather Dashboard",
    type: "text",
  },
  {
    id: "q-desc",
    field: "description",
    question: "Describe what this project does in 1-2 sentences.",
    placeholder: "A real-time dashboard that...",
    type: "text",
  },
  {
    id: "q-category",
    field: "category",
    question: "What category does this fall under?",
    placeholder: "Pick one",
    type: "select",
    options: ["Web", "Backend", "Mobile", "AI/ML", "Data", "Game", "Tool", "Design", "Other"],
  },
  {
    id: "q-tech",
    field: "techStack",
    question: "What tech stack did you use? (comma-separated)",
    placeholder: "e.g. React, Node.js, PostgreSQL",
    type: "list",
  },
  {
    id: "q-role",
    field: "role",
    question: "What was your role?",
    placeholder: "e.g. Lead Developer, Designer, Solo Builder",
    type: "text",
  },
  {
    id: "q-highlights",
    field: "highlights",
    question: "Any highlights or achievements? (comma-separated)",
    placeholder: "e.g. 1000+ users, Featured on Product Hunt",
    type: "list",
  },
  {
    id: "q-date",
    field: "date",
    question: "When did you work on this? (YYYY-MM-DD or just YYYY)",
    placeholder: "e.g. 2025-06",
    type: "text",
  },
  {
    id: "q-link",
    field: "link",
    question: "Got a live link? (optional, press Enter to skip)",
    placeholder: "https://myproject.com",
    type: "text",
  },
  {
    id: "q-github",
    field: "github",
    question: "GitHub repo URL? (optional, press Enter to skip)",
    placeholder: "https://github.com/you/repo",
    type: "text",
  },
];
