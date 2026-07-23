import aboutImg from '../assets/about.jpg';
import gallery1 from '../assets/gallery-1.jpg';
import gallery2 from '../assets/gallery-2.jpg';
import gallery3 from '../assets/gallery-3.jpg';
import gallery4 from '../assets/gallery-4.jpg';
import gallery5 from '../assets/gallery-5.jpg';
import gallery6 from '../assets/gallery-6.jpg';
import gallery7 from '../assets/gallery-7.jpg';
import gallery8 from '../assets/gallery-8.jpg';
import gallery9 from '../assets/gallery-9.jpg';
import heroImg from '../assets/hero.jpg';
import iconBuild from '../assets/icon-build.png';
import iconDesign from '../assets/icon-design.png';
import iconVisual from '../assets/icon-visual.png';
import type { Service, Slide } from '../types/content';

export const assets = {
  hero: heroImg,
  about: aboutImg,
  iconDesign,
  iconVisual,
  iconBuild,
} as const;

export const gallery: string[] = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,
];

export const services: Service[] = [
  {
    title: 'Projekty',
    text: 'Zaprojektujemy Twój ogród w nowoczesnym stylu i z najlepszym wykorzystaniem istniejącej przestrzeni.',
    icon: assets.iconDesign,
    cta: 'Dowiedz się więcej',
  },
  {
    title: 'Wizualizacje',
    text: 'Przedstawimy Ci projekty koncepcyjne w postaci wirtualnego spaceru animowanego w technologii 3D.',
    icon: assets.iconVisual,
    cta: 'Dowiedz się więcej',
  },
  {
    title: 'Realizacje',
    text: 'Zrealizujemy Twoje marzenie przy użyciu najnowszych rozwiązań i zaawansowanych technologii.',
    icon: assets.iconBuild,
    cta: 'Zobacz nasze realizacje',
  },
];

export const slides: Slide[] = [
  {
    title: 'Nowoczesna aranżacja Twojego ogrodu',
    text: 'Marka GiardDesign to wieloletnie doświadczenie i wysoka estetyka realizacji. Oferujemy kompleksowy zakres usług z indywidualnym podejściem do każdego projektu.',
    image: assets.hero,
    alt: 'Geometryczny ogród z żywopłotem',
  },
  {
    title: 'Ogród dopasowany do Twojego rytmu',
    text: 'Projektujemy przestrzenie, które łączą minimalizm, wygodę i naturalny charakter. Od koncepcji po realizację prowadzimy proces spokojnie i kompleksowo.',
    image: gallery1,
    alt: 'Bujny ogród z tarasem',
  },
  {
    title: 'Zielona przestrzeń gotowa na lata',
    text: 'Dobieramy rozwiązania estetyczne i trwałe, a każdą decyzję projektową opieramy na potrzebach miejsca oraz codzienności jego właścicieli.',
    image: assets.about,
    alt: 'Nowoczesny ogród przy domu',
  },
];
