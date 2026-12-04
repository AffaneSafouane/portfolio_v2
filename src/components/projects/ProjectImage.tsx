'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { AvailableProjectMedia } from '../../lib/projects/media';
import type { ProjectMedia } from '../../lib/projects/types';

export type ProjectMediaLabels = {
  placeholder: string;
  portrait: string;
  landscape: string;
  square: string;
  missingPath: string;
};

const frameClass = {
  landscape: 'aspect-video',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
} as const;

const cardSizes = '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc((100vw - 72px) / 2), 384px';
const detailSizes = '(max-width: 639px) calc(100vw - 32px), (max-width: 943px) calc(100vw - 48px), 896px';
const portraitSizes = '(max-width: 415px) calc(100vw - 32px), 384px';

function figureClass(shape: ProjectMedia['shape'], compact: boolean) {
  return !compact && shape === 'portrait' ? 'mx-auto w-full max-w-sm' : 'min-w-0';
}

function frameSize(shape: ProjectMedia['shape'], compact: boolean) {
  return compact ? 'h-56' : frameClass[shape];
}

export function ProjectMediaPlaceholder({ media, compact = false, labels }: { media: ProjectMedia; compact?: boolean; labels: ProjectMediaLabels }) {
  if (process.env.NODE_ENV !== 'development') return null;

  return (
    <figure className={figureClass(media.shape, compact)}>
      <div className={`flex w-full flex-col justify-center gap-2 rounded-lg border border-dashed border-[#6A6A83] bg-surface p-5 text-sm text-[#D7D7E3] ${frameSize(media.shape, compact)}`}>
        <strong className="text-foreground">{labels.placeholder} - {media.shape === 'portrait' ? labels.portrait : media.shape === 'landscape' ? labels.landscape : labels.square}</strong>
        <span>{media.placement}</span>
        <code className="break-all text-xs text-accent-cyan">{media.src ? `public${media.src}` : labels.missingPath}</code>
      </div>
    </figure>
  );
}

export function ProjectImage({ media, compact = false, labels }: { media: AvailableProjectMedia; compact?: boolean; labels: ProjectMediaLabels }) {
  const [failed, setFailed] = useState(false);
  if (failed) return process.env.NODE_ENV === 'development' ? <ProjectMediaPlaceholder media={media} compact={compact} labels={labels} /> : null;
  const portraitDetail = !compact && media.shape === 'portrait';

  return (
    <figure className={figureClass(media.shape, compact)}>
      <div className={`w-full overflow-hidden rounded-lg bg-console ${compact ? 'h-56' : ''}`}>
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={compact ? cardSizes : portraitDetail ? portraitSizes : detailSizes}
          quality={95}
          className={compact ? 'h-full w-full object-contain' : 'h-auto w-full object-contain'}
          onError={() => setFailed(true)}
        />
      </div>
      {media.caption ? <figcaption className="mt-2 text-sm text-[#B9B9CB]">{media.caption}</figcaption> : null}
    </figure>
  );
}
