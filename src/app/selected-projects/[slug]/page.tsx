import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { externalProjectsData, getExternalProject } from '@/data/externalProjects';
import { ProjectCaseStudy } from '@/components/ProjectCaseStudy';

export const dynamicParams = false;

export function generateStaticParams() {
  return externalProjectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getExternalProject(slug);
  if (!project) return {};
  return {
    title: project.seoTitle ?? `${project.title} | Amir Mujahid`,
    description: project.seoDescription ?? project.tagline,
  };
}

export default async function SelectedProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = externalProjectsData.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = externalProjectsData[index];
  const prev = index > 0 ? externalProjectsData[index - 1] : null;
  const next = index < externalProjectsData.length - 1 ? externalProjectsData[index + 1] : null;

  return <ProjectCaseStudy project={project} prev={prev} next={next} />;
}
