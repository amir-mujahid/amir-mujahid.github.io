'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { MediaItem } from '@/types';

interface MediaGalleryProps {
  items: MediaItem[];
  heading?: string;
  eagerFirst?: boolean;
}

export const MediaGallery: React.FC<MediaGalleryProps> = ({
  items,
  heading = 'Visual evidence',
  eagerFirst = false,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute('closedby', 'any');
    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  if (items.length === 0) return null;

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const indexed = items.map((item, index) => ({ item, index }));
  const wideItems = indexed.filter((entry) => entry.item.aspect !== 'portrait');
  const portraitItems = indexed.filter((entry) => entry.item.aspect === 'portrait');

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) setActiveIndex(null);
  };

  const renderFigure = (
    item: MediaItem,
    index: number,
    spanFull: boolean,
    isPortrait: boolean
  ) => {
    const isEager = eagerFirst && index === 0;
    return (
      <figure
        key={item.src}
        className={`bg-surface border border-line rounded overflow-hidden flex flex-col justify-between${
          spanFull ? ' md:col-span-2' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveIndex(index)}
          className="relative w-full text-left bg-subtle/50 overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`Enlarge ${item.alt}`}
        >
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading={isEager ? 'eager' : 'lazy'}
            fetchPriority={isEager ? 'high' : undefined}
            decoding="async"
            className={
              isPortrait
                ? 'w-full h-80 object-contain p-3'
                : spanFull
                  ? 'w-full max-h-[420px] object-contain p-3'
                  : 'w-full h-56 sm:h-64 object-contain p-2'
            }
          />
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-ink-950/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
            <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.65} aria-hidden="true" />
            <span>Enlarge</span>
          </span>
        </button>
        <figcaption className="px-4 py-3 text-[0.8125rem] text-ink-600 border-t border-line leading-relaxed">
          {item.caption}
        </figcaption>
      </figure>
    );
  };

  const leadWideSpansFull = wideItems.length === 1 || wideItems.length % 2 === 1;

  return (
    <section aria-label={heading} className="space-y-4">
      <h2 className="text-[1.375rem] font-semibold text-ink-950">{heading}</h2>

      <div className="space-y-4">
        {wideItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wideItems.map(({ item, index }, pos) =>
              renderFigure(item, index, leadWideSpansFull && pos === 0, false)
            )}
          </div>
        )}

        {portraitItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {portraitItems.map(({ item, index }) => renderFigure(item, index, false, true))}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActiveIndex(null)}
        onClick={handleBackdropClick}
        aria-label={activeItem?.alt || 'Image preview'}
        className="m-auto p-0 max-w-5xl w-[94vw] max-h-[92vh] rounded bg-surface border border-line shadow-2xl backdrop:bg-ink-950/75 overflow-hidden"
      >
        {activeItem && (
          <div className="flex flex-col max-h-[92vh]">
            <div className="px-4 py-3 border-b border-line flex items-center justify-between gap-4 bg-subtle">
              <p className="text-[0.8125rem] font-medium text-ink-950 truncate">
                {activeItem.caption}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
                className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-sm text-ink-600 hover:text-ink-950 hover:bg-surface shrink-0"
              >
                <X className="w-4 h-4" strokeWidth={1.65} aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-canvas overflow-auto flex items-center justify-center">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                decoding="async"
                className="max-w-full max-h-[76vh] w-auto h-auto object-contain rounded-sm"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
