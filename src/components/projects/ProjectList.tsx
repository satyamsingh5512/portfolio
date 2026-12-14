import { type Project } from '@/types/project';
import React from 'react';

import { ProjectCard } from './ProjectCard';

interface ProjectListProps {
  projects: Project[];
  className?: string;
  /** How many leading cards load their media eagerly (above the fold). */
  priorityCount?: number;
}

export function ProjectList({
  projects,
  className,
  priorityCount = 2,
}: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No projects found.</p>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 ${className ?? ''}`}
    >
      {projects.map((project: Project, index) => (
        <ProjectCard
          key={project.title}
          project={project}
          priority={index < priorityCount}
        />
      ))}
    </div>
  );
}
