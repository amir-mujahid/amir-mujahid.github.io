import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ArtifactGroup, GroupSlug } from '@/types';
import { artifactGroups, getArtifactGroup } from '@/data/artifacts';
import { CaseStudiesOverview } from '@/components/CaseStudiesOverview';
import { DesignThinkingOverview } from '@/components/DesignThinkingOverview';
import { IndustryTalksOverview } from '@/components/IndustryTalksOverview';
import { LifecycleVideoOverview } from '@/components/LifecycleVideoOverview';

const overviews: Record<GroupSlug, React.FC<{ group: ArtifactGroup }>> = {
  'design-thinking': DesignThinkingOverview,
  'industry-talk': IndustryTalksOverview,
  'lifecycle-video': LifecycleVideoOverview,
  'case-studies': CaseStudiesOverview,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return artifactGroups.map((g) => ({ group: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ group: string }>;
}): Promise<Metadata> {
  const { group: groupSlug } = await params;
  const group = getArtifactGroup(groupSlug);
  if (!group) return {};
  return {
    title: `${group.title} | Amir Mujahid`,
    description: group.description,
  };
}

export default async function GroupPage({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { group: groupSlug } = await params;
  const group = getArtifactGroup(groupSlug);
  if (!group) notFound();

  const Overview = overviews[group.slug];
  return <Overview group={group} />;
}
