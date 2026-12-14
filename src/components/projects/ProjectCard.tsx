"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { type Project } from "@/types/project";
import { Link } from "next-view-transitions";
import React, { useCallback, useState } from "react";

import ArrowRight from "../svgs/ArrowRight";
import Github from "../svgs/Github";
import PlayCircle from "../svgs/PlayCircle";
import Website from "../svgs/Website";
import { Badge } from "../ui/badge";
import { Hint } from "../ui/hint";
import { ProjectMedia } from "./ProjectMedia";

interface ProjectCardProps {
  project: Project;
  /** Above-the-fold cards load their media eagerly. */
  priority?: boolean;
}

function ProjectCardComponent({ project, priority = false }: ProjectCardProps) {
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);

  // Repo-only projects set `link` to their GitHub URL (or "#"); a "website"
  // icon pointing at the same repo is just a duplicate of the GitHub icon.
  const hasWebsite = Boolean(
    project.live ||
      (project.link &&
        project.link !== "#" &&
        project.link !== project.github),
  );

  const handleDialogChange = useCallback((open: boolean) => {
    setDialogOpen(open);
  }, []);

  return (
    <Card className="group relative h-full w-full overflow-hidden border-gray-100 p-0 shadow-none transition-all dark:border-gray-800">
      <CardHeader className="p-0">
        <div className="group relative aspect-video overflow-hidden">
          <ProjectMedia
            title={project.title}
            image={project.image}
            preview={project.preview}
            priority={priority}
          />
          {project.featured && (
            <Badge className="bg-primary text-primary-foreground absolute top-2 right-2 z-10">
              Featured
            </Badge>
          )}
          {project.video && (
            <Dialog open={dialogOpen} onOpenChange={handleDialogChange}>
              <DialogTrigger
                aria-label={`Play the ${project.title} demo video`}
                className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:backdrop-blur-xs"
              >
                <span
                  aria-hidden="true"
                  className="flex size-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors duration-200 hover:bg-white/30"
                >
                  <PlayCircle />
                </span>
              </DialogTrigger>
              <DialogContent className="w-full max-w-4xl border-0 p-0">
                <div className="aspect-video w-full">
                  <video
                    className="h-full w-full rounded-lg object-cover"
                    src={project.video}
                    autoPlay
                    loop
                    controls
                  />
                </div>
                <DialogTitle className="sr-only">{project.title}</DialogTitle>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardHeader>

      <CardContent className="px-4 sm:px-6">
        <div className="space-y-3 sm:space-y-4">
          {/* Project Header - Title and Icons */}
          <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-4">
            {project.projectDetailsPageSlug ? (
              <Link
                href={project.projectDetailsPageSlug}
                className="relative z-20"
              >
                <h3 className="group-hover:text-primary text-base leading-tight font-semibold hover:cursor-pointer sm:text-xl">
                  {project.title}
                </h3>
              </Link>
            ) : (
              <h3 className="text-base leading-tight font-semibold sm:text-xl">
                {project.title}
              </h3>
            )}
            <div className="flex flex-shrink-0 items-center gap-1">
              {hasWebsite && (
              <Hint label="View Website">
                <Link
                  className="text-secondary hover:text-primary relative z-20 inline-flex size-11 items-center justify-center transition-colors"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the ${project.title} website in a new tab`}
                >
                  <span aria-hidden="true" className="size-5 sm:size-6">
                    <Website />
                  </span>
                </Link>
              </Hint>
              )}
              {project.github && (
                <Hint label="View GitHub">
                  <Link
                    className="text-secondary hover:text-primary relative z-20 inline-flex size-11 items-center justify-center transition-colors"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View the ${project.title} source code on GitHub`}
                  >
                    <span aria-hidden="true" className="size-5 sm:size-6">
                      <Github />
                    </span>
                  </Link>
                </Hint>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-secondary line-clamp-3 text-sm sm:text-base">
            {project.description}
          </p>

          {/* Technologies */}
          <div>
            <h4 className="text-secondary mb-2 text-xs font-medium sm:text-sm">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.technologies.map((technology, index) => (
                <Hint key={index} label={technology.name} srOnlyLabel>
                  <span
                    aria-hidden="true"
                    className="block size-5 transition-transform duration-300 hover:scale-120 sm:size-6"
                  >
                    {technology.icon}
                  </span>
                </Hint>
              ))}
            </div>
          </div>
        </div>
      </CardContent>

      {project.details && (
        <CardFooter className="flex flex-col items-start justify-between gap-2 p-4 pt-0 sm:flex-row sm:items-center sm:gap-0 sm:p-6">
          <div
            className={`flex items-center gap-1 rounded-md px-2 py-1 text-[10px] sm:text-xs ${
              project.isWorking
                ? "border-green-300 bg-green-500/10"
                : "border-red-300 bg-red-500/10"
            }`}
          >
            {project.isWorking ? (
              <>
                <div className="size-1.5 animate-pulse rounded-full bg-green-500 sm:size-2" />
                All Systems Operational
              </>
            ) : (
              <>
                <div className="size-1.5 animate-pulse rounded-full bg-red-500 sm:size-2" />
                Building
              </>
            )}
          </div>
          {project.projectDetailsPageSlug && (
            <Link
              href={project.projectDetailsPageSlug}
              aria-label={`View details of ${project.title}`}
              className="text-secondary hover:text-primary relative z-20 flex min-h-11 items-center gap-1 text-xs whitespace-nowrap underline-offset-4 transition-colors hover:underline sm:gap-2 sm:text-sm"
            >
              View Details{" "}
              <ArrowRight aria-hidden="true" className="size-3 sm:size-4" />
            </Link>
          )}
        </CardFooter>
      )}

      {project.projectDetailsPageSlug && (
        <Link
          href={project.projectDetailsPageSlug}
          className="absolute inset-0 z-10"
          tabIndex={-1}
          aria-hidden="true"
        >
          <span className="sr-only">View {project.title} details</span>
        </Link>
      )}
    </Card>
  );
}

export const ProjectCard = React.memo(ProjectCardComponent);
