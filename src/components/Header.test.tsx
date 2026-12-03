// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import Header from './Header';
import { getDictionary } from '../lib/i18n';

vi.mock('next/navigation', () => ({ usePathname: () => '/en/projects/gestimmo' }));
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

it('returns focus to the menu button when Escape closes the mobile menu', () => {
  render(<Header locale="en" labels={getDictionary('en').nav} />);
  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  within(screen.getByRole('navigation', { name: 'Mobile navigation' })).getByRole('link', { name: 'Experience' }).focus();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open menu' }));
});

it('keeps a compact language switcher in the mobile header before the menu opens', () => {
  render(<Header locale="en" labels={getDictionary('en').nav} />);
  const mobileSwitcher = screen.getAllByRole('navigation', { name: 'Site language' }).find((nav) => nav.className.includes('lg:hidden'));
  expect(mobileSwitcher).toBeTruthy();
  expect(mobileSwitcher?.querySelector('a[aria-label="Français"]')?.getAttribute('href')).toBe('/projects/gestimmo');
});

it('renders the final pixel logo at its intrinsic size in the named home link', () => {
  render(<Header locale="en" labels={getDictionary('en').nav} />);
  const home = screen.getByRole('link', { name: 'Back to homepage' });
  const logo = home.querySelector('img');
  expect(logo?.getAttribute('src')).toContain('logo-pixel.png');
  expect(logo?.getAttribute('width')).toBe('114');
  expect(logo?.getAttribute('height')).toBe('114');
  expect(logo?.getAttribute('alt')).toBe('');
  expect(home.textContent).not.toContain('SA');
});
