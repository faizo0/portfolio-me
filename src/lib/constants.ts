import { ProjectItem, SkillItem } from '../types';

export const PORTFOLIO_INFO = {
  name: "FAIZAN",
  title: "BEYOND THE CODE",
  tagline: "Cinematic 3D Developer & Immersive Systems Architect",
  location: "Global / Cybernetic Grid",
  email: "faizan2gb@gmail.com",
  whatsappUrl: "https://wa.me/923196911574",
  whatsappNumber: "+923196911574",
  socials: {
    github: "https://github.com/faizo0",
    linkedin: "https://www.linkedin.com/in/faizan-bhatti-1398a4361/",
    fiverr: "https://www.fiverr.com/s/AGY6Roa",
  }
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "THE MONTAGE SIGNATURE HOTEL",
    category: "Luxury Hotel Website",
    description: "An exclusive digital presence for a luxury signature hotel featuring immersive imagery and booking flows.",
    techStack: ["React", "Tailwind CSS", "Vite"],
    metrics: "99.9% Performance",
    liveUrl: "https://montage-hotel-kappa.vercel.app/"
  },
  {
    id: "proj-2",
    title: "NISHA PHOTOGRAPHY",
    category: "Photography Studio Website",
    description: "A stunning portfolio showcase for a professional photography studio highlighting visual art and galleries.",
    techStack: ["React", "Tailwind CSS", "UI/UX"],
    metrics: "High Engagement",
    liveUrl: "https://nisha-photography.ai.studio/"
  },
  {
    id: "proj-3",
    title: "TOURLY PK",
    category: "Travel & Tourism Website",
    description: "An adventurous travel and tourism platform designed for exploring breathtaking destinations and tour packages.",
    techStack: ["React", "TypeScript", "Tailwind"],
    metrics: "Seamless UX",
    liveUrl: "https://tourly-pk-eight.vercel.app/"
  },
  {
    id: "proj-4",
    title: "FAISAH E-COMMERCE STORE",
    category: "E-Commerce Website",
    description: "A high-conversion e-commerce storefront with intuitive product catalogs and checkout experience.",
    techStack: ["React", "State Management", "Tailwind"],
    metrics: "Optimized Storefront",
    liveUrl: "https://faisah-ecomerce-store.vercel.app/"
  }
];

export const SKILLS: SkillItem[] = [
  { name: "Three.js / R3F", level: 95, category: "graphics" },
  { name: "TypeScript / React", level: 98, category: "core" },
  { name: "GLSL Shaders", level: 88, category: "graphics" },
  { name: "Node.js & Systems", level: 90, category: "backend" },
  { name: "AI Integration", level: 92, category: "ai" },
  { name: "GSAP & Animation", level: 94, category: "core" }
];
