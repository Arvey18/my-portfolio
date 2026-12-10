import { SkillData } from '@/types/skill';
import HTMLLogo from '@/assets/images/html-logo.webp';
import CSSLogo from '@/assets/images/css-logo.webp';
import JavaScriptLogo from '@/assets/images/javascript-logo.webp';
import TypeScriptLogo from '@/assets/images/typescript-logo.webp';
import GitLogo from '@/assets/images/git-logo.webp';
import FigmaLogo from '@/assets/images/figma-logo.webp';
import TailwindLogo from '@/assets/images/tailwind-logo.webp';
import ReactLogo from '@/assets/images/react-logo.png';
import NextJSlogo from '@/assets/images/nextjs-logo.webp';
import ViteLogo from '@/assets/images/vite-logo.webp';
import NPMLogo from '@/assets/images/npm-logo.webp';

// Skills shown in the Skills section, in display order.
const skillsData: SkillData[] = [
  {
    id: 'html',
    text: 'HTML',
    image: {
      url: HTMLLogo,
      alt: 'html-logo',
    },
  },
  {
    id: 'css',
    text: 'CSS',
    image: {
      url: CSSLogo,
      alt: 'css-logo',
    },
  },
  {
    id: 'javascript',
    text: 'JavaScript',
    image: {
      url: JavaScriptLogo,
      alt: 'javascript-logo',
    },
  },
  {
    id: 'typescript',
    text: 'TypeScript',
    image: {
      url: TypeScriptLogo,
      alt: 'typescript-logo',
    },
  },
  {
    id: 'git',
    text: 'Git',
    image: {
      url: GitLogo,
      alt: 'git-logo',
    },
  },
  {
    id: 'tailwindcss',
    text: 'Tailwind CSS',
    image: {
      url: TailwindLogo,
      alt: 'tailwind-logo',
    },
  },
  {
    id: 'figma',
    text: 'Figma',
    image: {
      url: FigmaLogo,
      alt: 'figma-logo',
    },
  },
  {
    id: 'reactjs',
    text: 'ReactJS',
    image: {
      url: ReactLogo,
      alt: 'reactjs-logo',
    },
  },
  {
    id: 'nextjs',
    text: 'NextJS',
    image: {
      url: NextJSlogo,
      alt: 'nextjs-logo',
    },
  },
  {
    id: 'vite',
    text: 'Vite',
    image: {
      url: ViteLogo,
      alt: 'vite-logo',
    },
  },
  {
    id: 'npm',
    text: 'NPM',
    image: {
      url: NPMLogo,
      alt: 'npm-logo',
    },
  },
];

export { skillsData };
