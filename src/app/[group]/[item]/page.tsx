import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  artifactsData,
  getArtifactGroup,
  getArtifact,
  getArtifactsByGroup,
} from '@/data/artifacts';
import { reflectionsData } from '@/data/reflections';
import { ItemReport } from '@/components/ItemReport';

export const dynamicParams = false;

export function generateStaticParams() {
  return artifactsData
    .filter((a) => !getArtifactGroup(a.group)?.single)
    .map((a) => ({ group: a.group, item: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ group: string; item: string }>;
}): Promise<Metadata> {
  const { group: groupSlug, item: itemSlug } = await params;
  const artifact = getArtifact(groupSlug, itemSlug);
  if (!artifact) return {};
  return {
    title: `${artifact.title} | Amir Mujahid`,
    description: artifact.summary,
  };
}

export default async function ArtifactItemPage({
  params,
}: {
  params: Promise<{ group: string; item: string }>;
}) {
  const { group: groupSlug, item: itemSlug } = await params;
  const group = getArtifactGroup(groupSlug);
  const artifact = getArtifact(groupSlug, itemSlug);
  if (!group || !artifact) notFound();

  const items = getArtifactsByGroup(groupSlug);
  const i = items.findIndex((a) => a.slug === itemSlug);
  const reflection = reflectionsData.find(
    (r) => r.artifactGroup === groupSlug && r.artifactSlug === itemSlug
  );

  return (
    <ItemReport
      artifact={artifact}
      group={group}
      reflection={reflection}
      prev={i > 0 ? items[i - 1] : null}
      next={i < items.length - 1 ? items[i + 1] : null}
    />
  );
}
