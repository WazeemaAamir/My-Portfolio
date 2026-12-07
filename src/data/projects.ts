export interface Project {
  id: string;
  title: string;
  category: "web" | "design";
  description: string;
  techStack: string[];
  image?: string; // File in public/projects/, e.g. "/projects/stickers.png"
  imageFit?: "cover" | "contain"; // "contain" for sheets that contain several designs
  demoUrl?: string;
  githubUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "apexbuild",
    title: "ApexBuild",
    category: "web",
    description:
      "Construction company website built with Next.js, TypeScript, and Tailwind CSS, deployed on Vercel.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/ApexBuild.png",
    imageFit: "contain",
    demoUrl: "https://apexbuild-website.vercel.app/",
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    category: "web",
    description:
      "Clean, modern portfolio website showcasing web development and creative design work.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/Portfolio website.png",
    imageFit: "contain",
    demoUrl: "https://warda-portfolio-three.vercel.app/",
  },
  {
    id: "maison-lumiere",
    title: "MAISON LUMIÈRE",
    category: "web",
    description: "Luxury brand website built with Next.js, TypeScript, and Tailwind CSS.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/Mission Lumiere.png",
    imageFit: "contain",
    demoUrl: "https://next-js-website-deve-pzb6.bolt.host/",
  },
  {
    id: "noor-ul-lamsa",
    title: "NOOR UL LAMSA",
    category: "web",
    description: "Luxury fashion boutique website built with Next.js, TypeScript, and Tailwind CSS.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/Noor ul Lamsa.png",
    imageFit: "contain",
    demoUrl: "https://noor-ul-lamsa.vercel.app/",
  },
  {
    id: "sticker-collection",
    title: "Sticker Design Collection",
    category: "design",
    description:
      "A set of die-cut sticker designs for packaging and brand touchpoints, including thank-you notes, shipping badges, and boutique seals in black, gold, and blush palettes.",
    techStack: ["Sticker Design", "Packaging", "Print Design"],
    image: "/stickers.png",
    imageFit: "contain",
  },
  {
    id: "business-card-designs",
    title: "Business Card Designs",
    category: "design",
    description:
      "Double-sided business card designs for a luxury fashion brand and a freelance designer, with brand logos, contact details, QR codes, and clear visual hierarchy.",
    techStack: ["Business Cards", "Brand Identity", "Print Design"],
    image: "/business-cards.png",
    imageFit: "contain",
  },
    {
    id: "nikkah-cards",
    title: "Nikkah Card Design",
    category: "design",
    description:
      "Elegant nikkah invitation card design with refined typography and a classic, traditional colour palette.",
    techStack: ["Invitation Design", "Print Design", "Graphic Design"],
    image: "/Nikkah cards.png",
    imageFit: "contain",
  },
    {
    id: "mayoon",
    title: "Mayoon Design",
    category: "design",
    description:
      "Mayoon invitation design with a warm, celebratory palette and refined typography.",
    techStack: ["Invitation Design", "Print Design", "Graphic Design"],
    image: "/mayoon.png",
    imageFit: "contain",
  },
    {
    id: "menu-card",
    title: "Menu Card Design",
    category: "design",
    description:
      "Restaurant menu card design with clear hierarchy, refined typography, and a cohesive colour palette.",
    techStack: ["Menu Design", "Print Design", "Graphic Design"],
    image: "/Menu card.png",
    imageFit: "contain",
  },
];