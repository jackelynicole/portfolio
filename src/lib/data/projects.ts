import capstone from '../assets/hero-images/capstone.png';
import cravefree from '../assets/hero-images/cravefree.png';
import garambullo from '../assets/hero-images/garambullo.png';
import hiketeria from '../assets/hero-images/hiketeria.png';
import hypnago from '../assets/hero-images/hypnago.png';
import surpriseSurprise from '../assets/hero-images/surprise-surprise.png';
import wayneMetro from '../assets/hero-images/wayne-metro.png';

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
  { slug: 'hiketeria', name: "Hiketeria", title: 'Hiketeria', summary: 'Concept for an upcoming application.', image:hiketeria, featured: false, label: 'UX/UI Design, Brand Identity', year: '2026'},
  { slug: 'boca-del-diablo', name:"Boca del Diablo", title: 'Visions of old Hollywood and the anemoia phenomenon', summary: 'This is a branding materials synopsis for an upcoming pop up event in Los Angeles, CA.', image: surpriseSurprise, featured: true, label: 'Brand Identity', year: '2026' },
  { slug: 'capstone', name:"Capstone", title: 'Designing for Spatial Reality Frameworks', summary: 'A multidisciplinary capstone exploring how Apple visionOS could support real-time situational awareness through the design and validation of a mixed reality framework.', image: capstone, featured: true, label: 'Spatial Computing, Mixed Reality Design', year: '2025'},
  { slug: 'hypnago', name:"Hypnago", title: 'Approaching creative endeavors through the lens of hypnagogia', summary: 'Led a multidisciplinary team of developers, designers, and researchers on the launch of Hypnago, an innovative tool designed to leverage the hypnagogic state to enhance creative problem solving.', image:hypnago, featured: true, label: 'Product Management', year: '2024' },
  { slug: 'garambullo', name:"Garambullo", title: 'Providing seamless access to coffee shop on the go.', summary: 'Providing seamless online access to a coffee shops offerings with a focus on clarity, accessibility, and visual warmth.', image:garambullo, featured: false, label: 'Web Design, Accessibility', year: '2024' },
  { slug: 'cravefree', name:"Cravefree", title: 'Nicotine harm reduction for Gen Z', summary: 'We’re not a regular sobriety tracking app, we’re a cool craving tracking app. A click a day keeps the craves away!', image: cravefree, featured: true, label: 'UX/UI Design, iOS Development', year: '2024' },
  { slug: 'wayne-metro', name:"Wayne Metro", title: 'Wayne Metropolitan Community Action Agency', summary: 'Mobile application redesign to aid in the pursuit of eliminating poverty, empowering people and communities to be strong and healthy.', image:wayneMetro, featured: false, label: 'App Redesign', year: '2023' },
];