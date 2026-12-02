import Link from 'next/link';
import type { ComponentProps } from 'react';

export function ActionLink({ className = '', variant = 'primary', ...props }: ComponentProps<typeof Link> & { variant?: 'primary' | 'secondary' }) {
  return <Link className={`action-link ${variant === 'secondary' ? 'action-link-secondary' : ''} ${className}`} {...props} />;
}
