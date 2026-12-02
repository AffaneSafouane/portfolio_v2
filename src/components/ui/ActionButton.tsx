import type { ButtonHTMLAttributes } from 'react';

export function ActionButton({ className = '', variant = 'primary', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) {
  return <button type={type} className={`action-button ${variant === 'secondary' ? 'action-button-secondary' : ''} ${className}`} {...props} />;
}
