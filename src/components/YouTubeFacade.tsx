'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

export interface VideoChapter {
  time: string;
  name: string;
  mine?: boolean;
}

interface YouTubeFacadeProps {
  videoId: string;
  title: string;
  posterSrc: string;
  posterWidth: number;
  posterHeight: number;
  chapters: VideoChapter[];
}

const toSeconds = (time: string) => {
  const [minutes, seconds] = time.split(':').map(Number);
  return minutes * 60 + seconds;
};

export const YouTubeFacade: React.FC<YouTubeFacadeProps> = ({
  videoId,
  title,
  posterSrc,
  posterWidth,
  posterHeight,
  chapters,
}) => {
  const [startAt, setStartAt] = useState<string | null>(null);
  const player = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    player.current?.focus();
  }, [startAt]);

  return (
    <div className="grid xl:grid-cols-12 gap-x-10 gap-y-6">
      <div className="xl:col-span-8 aspect-video self-start bg-ink-950">
        {startAt ? (
          <iframe
            key={startAt}
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&start=${toSeconds(startAt)}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="block w-full h-full border-0 scroll-mt-20"
          />
        ) : (
          <button
            type="button"
            onClick={() => setStartAt(chapters[0].time)}
            aria-label={`Play video: ${title}`}
            className="group relative block w-full h-full"
          >
            <img
              src={posterSrc}
              alt=""
              width={posterWidth}
              height={posterHeight}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <span className="absolute right-[4%] bottom-[7%] flex items-center justify-center w-11 h-11 md:w-24 md:h-24 bg-white text-ink-950 group-hover:bg-accent group-hover:text-white border border-white transition-colors duration-150">
              <Play className="w-5 h-5 md:w-10 md:h-10 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <div className="xl:col-span-4">
        <h2 id="chapters-heading" className="text-lg font-semibold tracking-[-0.02em]">
          Start from any part
        </h2>
        <ol aria-labelledby="chapters-heading" className="mt-3 border-t-2 border-ink-950 sm:max-xl:columns-2 gap-x-10">
          {chapters.map((chapter) => (
            <li key={chapter.time} className="border-b border-line-strong break-inside-avoid">
              <button
                type="button"
                onClick={() => setStartAt(chapter.time)}
                className="group grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-baseline w-full min-h-[44px] py-2.5 text-left"
              >
                <span className="font-mono text-sm text-ink-600">{chapter.time}</span>
                <span
                  className={`group-hover:text-accent ${chapter.mine ? 'font-semibold text-ink-950' : 'text-ink-800'}`}
                >
                  {chapter.name}
                </span>
                {chapter.mine && <span className="text-sm font-semibold text-accent">My part</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
