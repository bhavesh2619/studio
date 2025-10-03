import type { Project, Skill, Post } from '@/lib/types';
import { Github, Linkedin, Twitter, Code, Database, Server, Component, Feather, Shield } from 'lucide-react';

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce site with product listings, a shopping cart, and a secure checkout process. Built with a modern MERN stack.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    imageId: 'project-1',
  },
  {
    id: 'project-2',
    title: 'Task Management App',
    description: 'A collaborative task manager that helps teams organize their work. Features include drag-and-drop boards, real-time updates, and user authentication.',
    techStack: ['Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    imageId: 'project-2',
  },
  {
    id: 'project-3',
    title: 'Personal Blog',
    description: 'A performant, SEO-friendly personal blog with a custom CMS. Posts are written in Markdown and rendered as static pages for speed.',
    techStack: ['Astro', 'React', 'Tailwind CSS', 'Markdown'],
    githubUrl: 'https://github.com',
    imageId: 'project-3',
  },
];

export const skills: Skill[] = [
  { name: 'React', icon: Component },
  { name: 'Node.js', icon: Server },
  { name: 'TypeScript', icon: Code },
  { name: 'MongoDB', icon: Database },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Tailwind CSS', icon: Feather },
  { name: 'Next.js', icon: Component },
  { name: 'Firebase', icon: Shield },
];

export const socialLinks = [
    { name: 'GitHub', url: 'https://github.com', icon: Github },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: Linkedin },
    { name: 'Twitter', url: 'https://twitter.com', icon: Twitter },
];

export const posts: Post[] = [
  {
    slug: 'mastering-react-hooks',
    title: 'Mastering React Hooks: A Deep Dive',
    description: 'Explore the full potential of React Hooks, from useState to custom hooks, and learn how to write cleaner, more efficient components.',
    date: '2023-10-26',
    author: 'Your Name',
    imageId: 'blog-1',
    content: `
React Hooks have revolutionized how we write components. In this post, we'll go beyond the basics.

### useState and useEffect
These are the most common hooks, but do you know all their tricks?

### Building Custom Hooks
The real power of hooks comes from creating your own. We'll build a \`useFetch\` hook from scratch.

This is just the beginning. Stay tuned for more!
    `,
  },
  {
    slug: 'the-power-of-serverless',
    title: 'The Power of Serverless: Why I Moved My Backend to the Cloud',
    description: 'Discover the benefits of serverless architecture, including cost savings, scalability, and reduced maintenance overhead.',
    date: '2023-11-15',
    author: 'Your Name',
    imageId: 'blog-2',
    content: `
Serverless doesn't mean no servers; it means you don't have to manage them.

### Key Benefits
*   **Auto-scaling:** Never worry about traffic spikes again.
*   **Pay-per-use:** Only pay for what you use, down to the millisecond.
*   **Developer Velocity:** Focus on code, not infrastructure.

We will explore services like AWS Lambda, Google Cloud Functions, and Vercel Functions.
    `,
  },
];
