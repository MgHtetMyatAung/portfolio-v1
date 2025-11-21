
import { Project, Service, Testimonial } from './types';
import { Code, Layout, Smartphone, Terminal, Cpu, Globe } from 'lucide-react';

export const SITE_NAME = "Cyan";
export const TAGLINE = "Architecting Digital Silence.";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Ecliptic Finance",
    description: "A decentralized trading platform with real-time data visualization using D3.js and WebSockets.",
    tags: ["React", "TypeScript", "D3.js", "Solidity"],
    link: "#",
    image: "https://picsum.photos/800/600?grayscale&random=1",
    year: "2024",
    caseStudy: {
      challenge: "The client required visualization of high-frequency order book updates (100+ msgs/sec) without blocking the main UI thread or causing frame drops.",
      solution: "I implemented a dedicated Web Worker to parse and aggregate incoming WebSocket data off the main thread. The visualization was rendered using D3.js on a canvas layer rather than SVG to minimize DOM overhead, achieving a stable 60fps during peak volatility."
    }
  },
  {
    id: 2,
    title: "Nebula AI Interface",
    description: "Generative AI dashboard for managing LLM workflows and prompt engineering at scale.",
    tags: ["Next.js", "Gemini API", "Tailwind", "Python"],
    link: "#",
    image: "https://picsum.photos/800/600?grayscale&random=2",
    year: "2023",
    caseStudy: {
      challenge: "Users needed to manage complex, multi-turn conversations with various models while maintaining context history, leading to potential latency issues and token limit errors.",
      solution: "Developed a custom optimistic UI pattern that predicts response states to reduce perceived latency. Implemented an intelligent context-window sliding strategy that automatically summarizes older conversation turns to stay within token limits without losing critical context."
    }
  },
  {
    id: 3,
    title: "Obsidian CMS",
    description: "A headless CMS built for high-performance editorial teams with a focus on minimalism.",
    tags: ["Vue", "GraphQL", "PostgreSQL", "Docker"],
    link: "#",
    image: "https://picsum.photos/800/600?grayscale&random=3",
    year: "2023",
    caseStudy: {
      challenge: "The editorial team needed extremely flexible content modeling capabilities that often resulted in slow, deeply nested SQL queries.",
      solution: "Designed a normalized PostgreSQL schema with a generated GraphQL layer. For read-heavy operations, I implemented a materialized view strategy that flattened complex relationships into JSONB documents, reducing query time from ~400ms to <20ms."
    }
  },
  {
    id: 4,
    title: "Vortex Analytics",
    description: "Real-time privacy-first analytics engine for enterprise clients.",
    tags: ["Rust", "WASM", "React", "ClickHouse"],
    link: "#",
    image: "https://picsum.photos/800/600?grayscale&random=4",
    year: "2022"
  },
  {
    id: 5,
    title: "Mono UI Kit",
    description: "An open-source React component library focusing on accessibility and dark mode.",
    tags: ["React", "Storybook", "A11y", "NPM"],
    link: "#",
    image: "https://picsum.photos/800/600?grayscale&random=5",
    year: "2022"
  },
  {
    id: 6,
    title: "Cipher Wallet",
    description: "Non-custodial crypto wallet extension with hardware support.",
    tags: ["TypeScript", "Web3.js", "Extension", "Security"],
    link: "#",
    image: "https://picsum.photos/800/600?grayscale&random=6",
    year: "2021"
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Frontend Architecture",
    description: "Building scalable, maintainable, and performant frontend systems using modern React ecosystems.",
    icon: "Layout"
  },
  {
    id: 2,
    title: "AI Integration",
    description: "Seamlessly integrating LLMs like Gemini into web applications for intelligent user experiences.",
    icon: "Cpu"
  },
  {
    id: 3,
    title: "Mobile Engineering",
    description: "Cross-platform mobile application development focusing on native-like performance.",
    icon: "Smartphone"
  },
  {
    id: 4,
    title: "Performance Tuning",
    description: "Optimizing web vitals, reducing bundle sizes, and ensuring 60fps interactions.",
    icon: "Terminal"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "CTO",
    company: "Vertex Innovations",
    content: "The attention to detail and the clean code architecture saved us months of technical debt. Truly a senior engineer's mindset.",
    image: "https://picsum.photos/100/100?grayscale&random=10"
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Product Lead",
    company: "Onyx Systems",
    content: "Delivered a complex AI dashboard that felt incredibly smooth. The integration with Gemini was flawless.",
    image: "https://picsum.photos/100/100?grayscale&random=11"
  },
  {
    id: 3,
    name: "Elena Vostrova",
    role: "Founder",
    company: "Echo Labs",
    content: "Minimalist design but maximalist functionality. Exactly what we needed for our rebrand.",
    image: "https://picsum.photos/100/100?grayscale&random=12"
  }
];