import Container from "@/components/common/Container";
import { DBProjectList } from "@/components/projects/DBProjectList";
import { ProjectList } from "@/components/projects/ProjectList";
import { Separator } from "@/components/ui/separator";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { projects } from "@/config/Projects";
import { getSiteProjects } from "@/lib/content";
import { Metadata } from "next";
import React from "react";

function ProjectSections({
  heading,
  count,
  featured,
  featuredCount,
  rest,
}: {
  heading: string;
  count: number;
  featured: React.ReactNode;
  featuredCount: number;
  rest: React.ReactNode;
}) {
  return (
    <div className="space-y-8 sm:space-y-10">
      {featuredCount > 0 && (
        <section aria-labelledby="featured-projects" className="space-y-4 sm:space-y-6">
          <h2
            id="featured-projects"
            className="text-xl font-semibold sm:text-2xl"
          >
            Featured
          </h2>
          {featured}
        </section>
      )}
      <section aria-labelledby="all-projects" className="space-y-4 sm:space-y-6">
        <h2 id="all-projects" className="text-xl font-semibold sm:text-2xl">
          {featuredCount > 0 ? "More projects" : heading}
          <span className="text-muted-foreground ml-2 text-xs font-normal sm:text-sm">
            ({count} {count === 1 ? "project" : "projects"} in total)
          </span>
        </h2>
        {rest}
      </section>
    </div>
  );
}

export const metadata: Metadata = {
  ...getMetadata("/projects"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Re-read admin-managed content periodically so a page that was built while the
// database was unreachable (and therefore fell back to config) heals itself.
export const revalidate = 300;

export default async function ProjectsPage() {
  // DB (managed from /admin → Projects) wins; `null` means never used → config.
  const siteProjects = await getSiteProjects();
  const hasDBProjects = siteProjects !== null;
  const dbProjects = siteProjects ?? [];

  // Sort config projects by order
  const sortedProjects = [...projects].sort(
    (a, b) => (a.order || 999) - (b.order || 999),
  );

  return (
    <Container as="main" className="py-10 sm:py-16">
      <div className="space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="space-y-3 text-center sm:space-y-4">
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Projects
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-sm sm:text-lg">
            My projects and work across different technologies and domains.
          </p>
        </div>

        <Separator />

        {hasDBProjects ? (
          <ProjectSections
            heading="All Projects"
            count={dbProjects.length}
            featured={
              <DBProjectList
                projects={dbProjects.filter((project) => project.featured)}
              />
            }
            featuredCount={dbProjects.filter((p) => p.featured).length}
            rest={
              <DBProjectList
                projects={dbProjects.filter((project) => !project.featured)}
              />
            }
          />
        ) : (
          <ProjectSections
            heading="All Projects"
            count={sortedProjects.length}
            featured={
              <ProjectList
                projects={sortedProjects.filter((project) => project.featured)}
                priorityCount={2}
              />
            }
            featuredCount={sortedProjects.filter((p) => p.featured).length}
            rest={
              <ProjectList
                projects={sortedProjects.filter((project) => !project.featured)}
                priorityCount={0}
              />
            }
          />
        )}
      </div>
    </Container>
  );
}
