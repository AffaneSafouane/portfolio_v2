// @vitest-environment jsdom
import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import TurnstileContact from './TurnstileContact';
import { en } from '../lib/i18n/en';
import { fr } from '../lib/i18n/fr';

vi.mock('next/script', () => ({ default: ({ onReady }: { onReady: () => void }) => <button type="button" onClick={onReady}>Load Turnstile script</button> }));
afterEach(() => { cleanup(); vi.useRealTimers(); });

it('shows an error when the Turnstile script never becomes ready', () => {
  vi.useFakeTimers();
  render(<TurnstileContact siteKey="test-site-key" copy={fr.contact} locale="fr" />);
  act(() => vi.advanceTimersByTime(10000));
  expect(screen.getByRole('alert').textContent).toMatch(/anti-spam.*indisponible/i);
});

it('shows the English unavailable state and anti-spam label', () => {
  render(<TurnstileContact siteKey="" copy={en.contact} locale="en" />);
  expect(screen.getByRole('alert').textContent).toBe('The form is temporarily unavailable.');
  expect(screen.getByLabelText('Anti-spam check')).toBeTruthy();
});

it('shows an unavailable error when the script is ready without a Turnstile API', () => {
  render(<TurnstileContact siteKey="test-site-key" copy={en.contact} locale="en" />);
  fireEvent.click(screen.getByRole('button', { name: 'Load Turnstile script' }));
  expect(screen.getByRole('alert').textContent).toBe(en.contact.captchaUnavailable);
});
