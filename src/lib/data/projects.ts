import capstone from '../assets/hero-images/capstone.svg';
import cravefree from '../assets/hero-images/cravefree.svg';
import garambullo from '../assets/hero-images/garambullo.svg';
import hiketeria from '../assets/hero-images/hiketeria.svg';
import hypnago from '../assets/hero-images/hypnago.svg';
import surpriseSurprise from '../assets/hero-images/surprise-surprise.svg';
import wayneMetro from '../assets/hero-images/wayne-metro.svg';

export type Project = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  image?: string;
  featured: boolean;
  label: string;
  year: string;
};

export const projects: Project[] = [
  { slug: 'hiketeria', name: "Hiketeria", title: 'Enhancing self discovery through making a personal grimoire', summary: 'Hiketeria is a self development for young adults that implements growth through having a robust understanding of self.', image:hiketeria, featured: false, label: 'UX/UI Design, Brand Identity', year: '2026'},
  { slug: 'boca-del-diablo', name:"Boca del Diablo", title: 'Visions of Hollywood', summary: 'Visual identity for Boca del Diablo, a pop-up experience in Los Angeles, CA. Boca del Diablo is tongue-in-cheek for how it reaches its audience, through word-of-mouth marketing. The visual brand direction plays on the archetype of jester, a rather aloof and elusive dexterity as it moves through different environments.', image: surpriseSurprise, featured: false, label: 'Brand Identity', year: '2026' },
  { slug: 'capstone', name:"Capstone", title: 'Designing for Spatial Reality Frameworks', summary: 'A multidisciplinary capstone exploring how Apple visionOS could support real-time situational awareness through the design and validation of a mixed reality framework.', image: capstone, featured: true, label: 'Spatial Computing, Mixed Reality Design', year: '2025'},
  { slug: 'hypnago', name:"Hypnago", title: 'Approaching creative endeavors through the lens of hypnagogia', summary: 'Led a multidisciplinary team of developers, designers, and researchers on the launch of Hypnago, an innovative tool designed to leverage the hypnagogic state to enhance creative problem solving.', image:hypnago, featured: true, label: 'Project Management', year: '2024' },
  { slug: 'garambullo', name:"Garambullo", title: 'Enhancing digital presence of Garambullo through the building of a bilingual website that caters to users on the go.', summary: 'Nestled in the heart of a UNESCO Heritage Site, Garambullo Fonda Gourmet is a coffee shop that captures the essence of Mexican cuisine. This case study explores the conceptual development of a website for Garambullo.', image:garambullo, featured: false, label: 'Web Design, Accessibility', year: '2024' },
  { slug: 'cravefree', name:"Cravefree", title: 'Nicotine harm reduction for Gen Z', summary: 'Cravefree is a harm reduction tool for nicotine users to curb their cravings; features haptic feedback, mantras, and interactive widget. Developed as a solution for Challenge 4 at the Apple Developer Academy, which tasked learner with helping a member of community.', image: cravefree, featured: true, label: 'UX/UI Design, iOS Development', year: '2024' },
  { slug: 'wayne-metro', name:"Wayne Metropolitan", title: 'Rethinking mobile navigation for nonprofits grant offerings: conceptual redesign for Wayne Metropolitan. ', summary: 'Recognizing the critical role of digital tools in proving aid to underserved communities, our design team at the Apple Developer Academy embarked on a conceptual redesign project to transform Wayne Metropolitian mobile application and information architecture.', image:wayneMetro, featured: true, label: 'App Redesign', year: '2023' },
];