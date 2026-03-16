export interface Project {
  number: string;
  name: string;
  slug: string;
  description: string;
  year: string;
  client: string;
  tech: string[];
  externalUrl: string;
  imageUrl: string;
  roles: string[];
}

export const PROJECTS: Project[] = [
  {
    number: "01",
    name: "ARD",
    slug: "ard",
    description: "Film production company website. A minimal, cinematic experience focusing on high-quality motion and refined typography.",
    year: "2026",
    client: "ARD Production",
    tech: ["Next.js", "GSAP", "Three.js"],
    externalUrl: "https://ard.ac",
    imageUrl: "https://picsum.photos/seed/ard/1200/1600",
    roles: ["DESIGNER", "FRONT-END"]
  },
  {
    number: "02",
    name: "PIERRE CATHALA",
    slug: "pierre-cathala",
    description: "Paris-based editorial/commercial photographer and art director. The portfolio emphasizes visual storytelling.",
    year: "2025",
    client: "Pierre Cathala",
    tech: ["Next.js", "GSAP", "Sanity"],
    externalUrl: "https://pierrecathala.com",
    imageUrl: "https://picsum.photos/seed/pierre/1200/1600",
    roles: ["DESIGNER", "D.A"]
  },
  {
    number: "03",
    name: "JEAN KHAMKWAN",
    slug: "jean-khamkwan",
    description: "Creative portfolio for photographer Jean Khamkwan, featuring immersive galleries.",
    year: "2025",
    client: "Jean Khamkwan",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/jean/1200/1600",
    roles: ["DESIGNER"]
  },
  {
    number: "04",
    name: "YENG",
    slug: "yeng",
    description: "Brand identity and digital presence for Yeng, a contemporary creative studio.",
    year: "2025",
    client: "Yeng Studio",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/yeng/1200/1600",
    roles: ["DESIGNER", "D.A"]
  },
  {
    number: "05",
    name: "PRADA BEAUTY",
    slug: "prada-beauty",
    description: "Luxury beauty brand project focusing on elegance and high-end digital presentation.",
    year: "2024",
    client: "Prada",
    tech: ["Next.js", "GSAP", "Three.js"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/prada/1200/1600",
    roles: ["DESIGNER"]
  },
  {
    number: "06",
    name: "KLSR",
    slug: "klsr",
    description: "Brand/creative project for KLSR, emphasizing minimalist aesthetics.",
    year: "2024",
    client: "KLSR",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/klsr/1200/1600",
    roles: ["DESIGNER", "D.A"]
  },
  {
    number: "07",
    name: "MICHAEL BARDOU",
    slug: "michael-bardou",
    description: "Photographer and creative portfolio showcasing commercial and editorial work.",
    year: "2024",
    client: "Michael Bardou",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/michael/1200/1600",
    roles: ["FRONT-END"]
  },
  {
    number: "08",
    name: "ZHONG LIN",
    slug: "zhong-lin",
    description: "Digital experience for world-renowned photographer Zhong Lin.",
    year: "2024",
    client: "Zhong Lin",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/zhong/1200/1600",
    roles: ["DESIGNER", "FRONT-END"]
  },
  {
    number: "09",
    name: "AISHY",
    slug: "aishy",
    description: "Creative brand identity and website for Aishy.",
    year: "2023",
    client: "Aishy",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/aishy/1200/1600",
    roles: ["DESIGNER"]
  },
  {
    number: "10",
    name: "FOLIO TEMPLATE",
    slug: "folio-template",
    description: "A curated portfolio template designed for modern creatives.",
    year: "2023",
    client: "Internal",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/folio/1200/1600",
    roles: ["DESIGNER", "DEVELOPER"]
  },
  {
    number: "11",
    name: "ELIE LEBER",
    slug: "elie-leber",
    description: "Digital showcase for creative Elie Leber.",
    year: "2023",
    client: "Elie Leber",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/elie/1200/1600",
    roles: ["DESIGNER"]
  },
  {
    number: "12",
    name: "RUE SAINT ABEL",
    slug: "rue-saint-abel",
    description: "Rue Saint Abel is a creative director and 3D Artist. He develops visual universes defined by a radical and contemporary aesthetic.",
    year: "2023",
    client: "Rue Saint Abel",
    tech: ["Next.js", "GSAP"],
    externalUrl: "#",
    imageUrl: "https://picsum.photos/seed/rue/1200/1600",
    roles: ["DESIGNER", "D.A"]
  }
];

