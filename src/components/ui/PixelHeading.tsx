import type { ReactNode } from 'react';

export function PixelHeading({ as: Tag, children, className = '', long = false, lead, id }: { as: 'h1' | 'h2'; children: ReactNode; className?: string; long?: boolean; lead?: string; id?: string }) {
  if (lead) {
    if (typeof children !== 'string' || !children.startsWith(lead)) {
      throw new Error('PixelHeading lead must match the beginning of its text');
    }
    const rest = children.slice(lead.length).trimStart();
    return <Tag id={id} className={`pixel-heading pixel-heading-long ${className}`}><span className="pixel-heading-lead">{lead}</span>{rest && <> <span>{rest}</span></>}</Tag>;
  }
  return <Tag id={id} className={`pixel-heading ${long ? 'pixel-heading-long' : ''} ${className}`}>{children}</Tag>;
}
