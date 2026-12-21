import capstone from '../assets/hero-images/capstone.svg';
import cravefree from '../assets/hero-images/cravefree.svg';
import garambullo from '../assets/hero-images/garambullo.svg';
import hypnago from '../assets/hero-images/hypnago.svg';
import wayneMetro from '../assets/hero-images/wayne-metro.svg';
import homeLux from '../assets/hero-images/home-lux.svg';
import homeNox from '../assets/hero-images/home-nox.svg';

export type Project = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  image?: string;
  imageDark?: string;
  featured: boolean;
  label: string;
  year: string;
};

export const projects: Project[] = [
  { slug: 'design-system', name:"Portfolio Design System", title: 'Building the design system behind this portfolio', summary: 'Moving off Webflow meant losing the editor that kept every page consistent. This design system is how I rebuilt that consistency in code.', image: homeNox, imageDark: homeLux, featured: false, label: 'Design Systems, Front-End Development', year: '2026' },
  { slug: 'capstone', name:"Capstone", title: 'Designing for Spatial Reality Frameworks', summary: 'A multidisciplinary capstone exploring how Apple visionOS could support real-time situational awareness through the design and validation of a mixed reality framework.', image: capstone, featured: true, label: 'Spatial Computing, Mixed Reality Design', year: '2025'},
  { slug: 'hypnago', name:"Hypnago", title: 'Approaching creative endeavors through the lens of hypnagogia', summary: 'Led a multidisciplinary team of developers, designers, and researchers on the launch of Hypnago, an innovative tool designed to leverage the hypnagogic state to enhance creative problem solving.', image:hypnago, featured: true, label: 'Project Management, UX/UI Design', year: '2024' },
  { slug: 'garambullo', name:"Garambullo", title: 'Enhancing Garambullos digital presence with a bilingual website that caters to users on the go', summary: 'Nestled in the heart of a UNESCO Heritage Site, Garambullo Fonda Gourmet is a coffee shop that captures the essence of Mexican cuisine. This case study explores the conceptual development of a website for Garambullo.', image:garambullo, featured: false, label: 'Web Design, Accessibility', year: '2024' },
  { slug: 'cravefree', name:"Cravefree", title: 'Nicotine harm reduction for Gen Z', summary: 'Cravefree is a harm reduction tool for nicotine users to curb their cravings; features haptic feedback, mantras, and an interactive widget.', image: cravefree, featured: true, label: 'UX/UI Design, iOS Development', year: '2024' },
  { slug: 'wayne-metro', name:"Wayne Metropolitan", title: 'Rethinking mobile navigation for nonprofits grant offerings: conceptual redesign for Wayne Metropolitan', summary: 'Recognizing the critical role of digital tools in providing aid to underserved communities, our design team embarked on a conceptual redesign project to transform Wayne Metropolitan mobile application and information architecture.', image:wayneMetro, featured: true, label: 'App Redesign', year: '2023' },
];