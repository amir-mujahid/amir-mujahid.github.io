import React from 'react';
import Link from 'next/link';
import { pageNames } from '@/data/facts';
import { profileData } from '@/data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-line bg-surface mt-16">
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-ink-600">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-ink-950">{profileData.name}</span>
          <span aria-hidden="true">·</span>
          <span>{profileData.programme}</span>
          <span aria-hidden="true">·</span>
          <span>
            {profileData.faculty}, {profileData.university}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {['/', '/journey/', '/reflection/', '/sources/'].map((href) => (
            <Link
              key={href}
              href={href}
              className="hover:text-accent underline decoration-line-strong underline-offset-4"
            >
              {pageNames[href]}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};
