// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import ContactFormComponent from './ContactFormComponent';
import { en } from '../lib/i18n/en';
import { fr } from '../lib/i18n/fr';

const fill = () => {
  fireEvent.change(screen.getByLabelText('Nom complet *'), { target: { value: 'Alice Test' } });
  fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'alice@example.com' } });
  fireEvent.change(screen.getByLabelText('Objet *'), { target: { value: 'Projet web' } });
  fireEvent.change(screen.getByLabelText('Message *'), { target: { value: 'Bonjour, un projet web.' } });
};
const submit = () => fireEvent.submit(screen.getByRole('form', { name: 'Formulaire de contact' }));

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('ContactFormComponent', () => {
  it('shows English fields, validation, privacy link and response codes', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: async () => ({ ok: false, code: 'rate_limited' }) }));
    render(<ContactFormComponent copy={en.contact} locale="en" captchaToken="token" onResetCaptcha={vi.fn()} />);
    expect(screen.getByRole('form', { name: 'Contact form' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'privacy policy' }).getAttribute('href')).toBe('/en/privacy');
    fireEvent.change(screen.getByLabelText('Full name *'), { target: { value: 'Alice Test' } });
    fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'alice@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject *'), { target: { value: 'Web project' } });
    fireEvent.change(screen.getByLabelText('Message *'), { target: { value: 'short' } });
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    expect(screen.getByRole('alert').textContent).toBe('Message must contain at least 10 characters');
    fireEvent.change(screen.getByLabelText('Message *'), { target: { value: 'Please build a website.' } });
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    await waitFor(() => expect(screen.getByRole('alert').textContent).toBe('Too many messages have been sent. Please try again in a few minutes.'));
  });
  it('falls back to the localized generic error for an unknown API code', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: async () => ({ ok: false, code: 'toString' }) }));
    render(<ContactFormComponent copy={en.contact} locale="en" captchaToken="token" onResetCaptcha={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Full name *'), { target: { value: 'Alice Test' } });
    fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'alice@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject *'), { target: { value: 'Web project' } });
    fireEvent.change(screen.getByLabelText('Message *'), { target: { value: 'Please build a website.' } });
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    await waitFor(() => expect(screen.getByRole('alert').textContent).toBe('Something went wrong. Please try again later.'));
  });
  it('informe les visiteurs avant l’envoi et lie la politique de confidentialité', () => {
    render(<ContactFormComponent copy={fr.contact} locale="fr" captchaToken={null} onResetCaptcha={vi.fn()} />);
    expect(screen.getByRole('link', { name: /confidentialité/i }).getAttribute('href')).toBe('/confidentialite');
    expect(screen.getByText(/champs marqués \* sont nécessaires/i)).toBeTruthy();
  });

  it('does not post without a Turnstile token', () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    render(<ContactFormComponent copy={fr.contact} locale="fr" captchaToken={null} onResetCaptcha={vi.fn()} />);
    fill();
    submit();
    expect(fetch).not.toHaveBeenCalled();
    expect(screen.getByRole('alert').textContent).toMatch(/anti-spam/i);
  });
  it('validates before posting', () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    render(<ContactFormComponent copy={fr.contact} locale="fr" captchaToken="token" onResetCaptcha={vi.fn()} />);
    fill();
    fireEvent.change(screen.getByLabelText('Message *'), { target: { value: 'court' } });
    submit();
    expect(fetch).not.toHaveBeenCalled();
    expect(screen.getByRole('alert').textContent).toMatch(/message/i);
  });
  it('places a validation message next to the first invalid field and focuses it', () => {
    render(<ContactFormComponent copy={en.contact} locale="en" captchaToken="token" onResetCaptcha={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Full name *'), { target: { value: 'Alice Test' } });
    fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'alice@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject *'), { target: { value: 'Web project' } });
    fireEvent.change(screen.getByLabelText('Message *'), { target: { value: 'short' } });
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    const message = screen.getByLabelText('Message *');
    expect(message).toBe(document.activeElement);
    expect(message.getAttribute('aria-invalid')).toBe('true');
    expect(message.getAttribute('aria-describedby')).toBe('message-error');
    expect(document.getElementById('message-error')?.textContent).toBe('Message must contain at least 10 characters');
  });
  it('warns before leaving when a message has unsaved changes', () => {
    render(<ContactFormComponent copy={en.contact} locale="en" captchaToken="token" onResetCaptcha={vi.fn()} />);
    fireEvent.input(screen.getByLabelText('Message *'), { target: { value: 'Draft message' } });
    const navigation = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(navigation);
    expect(navigation.defaultPrevented).toBe(true);
    fireEvent.input(screen.getByLabelText('Message *'), { target: { value: '' } });
    const emptyFormNavigation = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(emptyFormNavigation);
    expect(emptyFormNavigation.defaultPrevented).toBe(false);
  });
  it('posts once, reports success and resets the challenge', async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    const reset = vi.fn();
    vi.stubGlobal('fetch', fetch);
    render(<ContactFormComponent copy={fr.contact} locale="fr" captchaToken="token" onResetCaptcha={reset} />);
    fill();
    submit();
    submit();
    await waitFor(() => expect(screen.getByRole('status').textContent).toMatch(/envoyé/i));
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0]).toBe('/api/contact');
    expect(reset).toHaveBeenCalledTimes(1);
    expect((screen.getByLabelText('Message *') as HTMLTextAreaElement).value).toBe('');
  });
  it('retains fields on a delivery error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: async () => ({ ok: false, code: 'delivery_failed' }) }));
    render(<ContactFormComponent copy={fr.contact} locale="fr" captchaToken="token" onResetCaptcha={vi.fn()} />);
    fill();
    submit();
    await waitFor(() => expect(screen.getByRole('alert').textContent).toMatch(/envoyer/i));
    expect((screen.getByLabelText('Message *') as HTMLTextAreaElement).value).toBe('Bonjour, un projet web.');
  });

  it.each([
    ['rate_limited', /trop de messages/i],
    ['duplicate_message', /déjà été envoyé/i],
  ])('shows a clear French message for %s', async (code, expectedMessage) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: async () => ({ ok: false, code }) }));
    render(<ContactFormComponent copy={fr.contact} locale="fr" captchaToken="token" onResetCaptcha={vi.fn()} />);
    fill();
    submit();
    await waitFor(() => expect(screen.getByRole('alert').textContent).toMatch(expectedMessage));
  });
});
