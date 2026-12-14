import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { ExperienceList } from "@/components/experience/ExperienceList";
import { generateMetadata } from "@/config/Meta";
import { getSiteExperiences } from "@/lib/content";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = generateMetadata("/work-experience");

export const revalidate = 300;

export default async function WorkExperiencePage() {
  const experiences = await getSiteExperiences();

  return (
    <Container as="main" className="min-h-screen py-10 sm:py-16">
      <SectionHeading
        as="h1"
        subHeading="Professional Journey"
        heading="Work Experience"
      />
      <div className="mt-6 sm:mt-8">
        <h2 className="sr-only">Roles</h2>
        <ExperienceList experiences={experiences} />
      </div>
    </Container>
  );
}
