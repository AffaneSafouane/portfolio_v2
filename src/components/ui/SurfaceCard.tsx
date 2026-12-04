import type { HTMLAttributes, ReactNode } from 'react';

export function SurfaceCard({ as: Tag = 'div', children, className = '', ...props }: HTMLAttributes<HTMLElement> & { as?: 'div' | 'article' | 'section'; children: ReactNode }) {
  return <Tag className={`surface-card ${className}`} {...props}>{children}</Tag>;
}
