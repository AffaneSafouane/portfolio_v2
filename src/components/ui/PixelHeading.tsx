import type { ReactNode } from 'react';

export function PixelHeading({ as: Tag, children, className = '', long = false, id }: { as: 'h1' | 'h2'; children: ReactNode; className?: string; long?: boolean; id?: string }) {
  return <Tag id={id} className={`pixel-heading ${long ? 'pixel-heading-long' : ''} ${className}`}>{children}</Tag>;
}
