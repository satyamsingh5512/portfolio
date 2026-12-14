export interface Project {
  title: string;
  description: string;
  image: string;
  video?: string;
  link: string;
  technologies: { name: string; icon: React.ReactNode }[];
  github?: string;
  live?: string;
  details: boolean;
  projectDetailsPageSlug?: string;
  isWorking: boolean;
  order?: number;
  /** Pinned to the top of the Projects page and the landing page. */
  featured?: boolean;
  /**
   * Tall screenshot of the live site, shown scrolling inside a browser frame.
   * `url` is the address shown in the frame's address bar.
   */
  preview?: { src: string; url: string; width: number; height: number };
}

export interface ProjectCaseStudyFrontmatter {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  timeline: string;
  role: string;
  team?: string;
  status: "completed" | "in-progress" | "archived";
  featured: boolean;
  challenges?: string[];
  learnings?: string[];
  isPublished: boolean;
  /** Screenshot of the live site, shown scrolling in a browser frame. */
  preview?: { src: string; url: string; width: number; height: number };
}

export interface ProjectCaseStudy {
  slug: string;
  frontmatter: ProjectCaseStudyFrontmatter;
  content: string;
}

export interface ProjectCaseStudyPreview {
  slug: string;
  frontmatter: ProjectCaseStudyFrontmatter;
}
