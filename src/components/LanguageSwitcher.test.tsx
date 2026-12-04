// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { LanguageSwitcher } from './LanguageSwitcher';

let pathname = '/projects/gestimmo';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));
afterEach(() => { cleanup(); window.history.replaceState(null, '', '/'); });

it('links a public project to the same slug in the other language', () => {
  pathname = '/projects/gestimmo';
  render(<LanguageSwitcher locale="fr" label="Site language" french="Français" english="English" />);
  expect(screen.getByRole('link', { name: 'English' }).getAttribute('href')).toBe('/en/projects/gestimmo');
  expect(screen.getByRole('link', { name: 'Français' }).getAttribute('aria-current')).toBe('page');
});

it('preserves an experience fragment when activated', () => {
  pathname = '/experiences';
  window.history.replaceState(null, '', '/experiences#sci-dine-stage');
  render(<LanguageSwitcher locale="fr" label="Site language" french="Français" english="English" />);
  const link = screen.getByRole('link', { name: 'English' });
  link.addEventListener('click', (event) => event.preventDefault());
  fireEvent.click(link);
  expect(link.getAttribute('href')).toBe('/en/experiences#sci-dine-stage');
});
