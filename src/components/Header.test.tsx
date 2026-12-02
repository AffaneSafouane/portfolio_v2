// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import Header from './Header';
import { getDictionary } from '../lib/i18n';

vi.mock('next/navigation', () => ({ usePathname: () => '/en/projects/gestimmo' }));
vi.mock('next/image', () => ({ default: ({ alt }: { alt: string }) => <span role="img" aria-label={alt} /> }));
afterEach(cleanup);

it('uses English navigation and preserves the project slug in language links', () => {
  render(<Header locale="en" labels={getDictionary('en').nav} />);
  expect(screen.getByRole('link', { name: 'Projects' }).getAttribute('href')).toBe('/en/projects');
  expect(screen.getAllByRole('link', { name: 'Français' })[0].getAttribute('href')).toBe('/projects/gestimmo');
  expect(screen.getByRole('link', { name: 'Back to homepage' }).getAttribute('href')).toBe('/en');
});

it('exposes localized navigation in the mobile menu', () => {
  render(<Header locale="en" labels={getDictionary('en').nav} />);
  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeTruthy();
  expect(screen.getAllByRole('link', { name: 'Experience' }).length).toBeGreaterThan(0);
});

it('keeps a compact language switcher in the mobile header before the menu opens', () => {
  render(<Header locale="en" labels={getDictionary('en').nav} />);
  const mobileSwitcher = screen.getAllByRole('navigation', { name: 'Site language' }).find((nav) => nav.className.includes('lg:hidden'));
  expect(mobileSwitcher).toBeTruthy();
  expect(mobileSwitcher?.querySelector('a[aria-label="Français"]')?.getAttribute('href')).toBe('/projects/gestimmo');
});

it('uses a named monogram link without requesting the temporary logo', () => {
  const { container } = render(<Header locale="en" labels={getDictionary('en').nav} />);
  expect(screen.getByRole('link', { name: 'Back to homepage' })).toBeTruthy();
  expect(container.innerHTML).not.toContain('logo.png');
  expect(container.innerHTML).not.toContain('logo-pixel.png');
});
