export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string[];
  technologies: string[];
  location: string;
  companyUrl?: string;
  logo?: string;
}

export const experiences: Experience[] = [
  {
    id: "infosys-java-backend-intern",
    company: "Infosys",
    position: "Java Backend Developer Intern",
    startDate: "August 2026",
    endDate: "October 2026",
    isCurrent: false,
    location: "Remote",
    companyUrl: "https://www.infosys.com/",
    logo: "/company/infosys.svg",
    technologies: ["Java", "Spring Boot", "Spring Security", "Hibernate", "PostgreSQL", "Redis", "Jira"],
    description: [
      "Built the **vendor, inventory and checkout modules** in Spring Boot for ShopStack, a multi-vendor e-commerce platform.",
      "Catalog pages hit the database on every load, so I moved those reads behind a **Redis cache**.",
      "Used **Spring Security, Hibernate and PostgreSQL** in two-week Jira sprints, with a senior engineer reviewing every change before merge.",
    ],
  },
  {
    id: "iiit-sri-city-research-intern",
    company: "IIIT Sri City",
    position: "Research Intern, Deep Learning for Remote Sensing",
    startDate: "May 2026",
    endDate: "July 2026",
    isCurrent: false,
    location: "Sri City, Andhra Pradesh",
    companyUrl: "https://www.iiits.ac.in/",
    logo: "/company/iiit-sri-city.webp",
    technologies: ["Deep Learning", "Remote Sensing", "Dataset Validation", "Research"],
    description: [
      "Found **overlapping patches leaking across train and validation** in 50,000+ satellite tiles, then rebuilt geographically separate splits and re-ran every experiment.",
      "Co-authored the paper, now **under submission to AAAI 2027 (AISI track)**.",
    ],
  },
  {
    id: "iit-mandi-ml-intern",
    company: "IIT Mandi",
    position: "Machine Learning Research Intern",
    startDate: "May 2025",
    endDate: "August 2025",
    isCurrent: false,
    location: "Mandi, Himachal Pradesh",
    companyUrl: "https://www.iitmandi.ac.in/",
    logo: "/company/iit-mandi.svg",
    technologies: ["PyTorch", "Computer Vision", "Object Detection", "Deep Learning"],
    description: [
      "Cut per-batch latency of an **aerial object detector from 120 ms to 78 ms** in PyTorch, at **92.9% precision**.",
    ],
  },
];
