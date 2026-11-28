'use client';

import Link from 'next/link';
import React, { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createContactFormSchema, type ContactRequest } from '../lib/validation';
import { pathFor } from '../lib/i18n/routing';
import type { ContactErrorCode, Dictionary, Locale } from '../lib/i18n/types';

interface Props {
  copy: Dictionary['contact'];
  locale: Locale;
  captchaToken: string | null;
  onResetCaptcha: () => void;
  captchaError?: string | null;
  children?: ReactNode;
}

export default function ContactFormComponent({ copy, locale, captchaToken, onResetCaptcha, captchaError, children }: Props) {
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pendingRef.current) return;
    setError('');
    setSuccess('');
    const form = event.currentTarget;
    const fields = new FormData(form);
    const parsed = createContactFormSchema(copy.validation).safeParse({
      fullName: fields.get('fullName'),
      email: fields.get('email'),
      subject: fields.get('subject'),
      message: fields.get('message'),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? copy.errors.invalid_request);
      return;
    }
    if (!captchaToken || captchaError) {
      setError(captchaError || copy.completeCaptcha);
      return;
    }

    pendingRef.current = true;
    setPending(true);
    try {
      const request: ContactRequest = { ...parsed.data, captchaToken };
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(request),
      });
      const result: { ok?: boolean; code?: unknown } = await response.json();
      if (!response.ok || result.ok !== true) {
        setError(typeof result.code === 'string' && Object.prototype.hasOwnProperty.call(copy.errors, result.code)
          ? copy.errors[result.code as ContactErrorCode]
          : copy.unknownError);
        return;
      }
      form.reset();
      setSuccess(copy.success);
    } catch {
      setError(copy.networkError);
    } finally {
      onResetCaptcha();
      pendingRef.current = false;
      setPending(false);
    }
  };

  const fieldClass = 'w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary transition';
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="space-y-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{copy.title}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {copy.intro}
        </p>
        <form aria-label={copy.form} onSubmit={handleSubmit} className="space-y-6 max-w-lg">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{copy.name} *</label>
            <input id="fullName" name="fullName" type="text" minLength={2} maxLength={70} required autoComplete="name" className={fieldClass} />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{copy.email} *</label>
            <input id="email" name="email" type="email" minLength={5} maxLength={254} required autoComplete="email" className={fieldClass} />
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{copy.subject} *</label>
            <input id="subject" name="subject" type="text" minLength={3} maxLength={150} required className={fieldClass} />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{copy.message} *</label>
            <textarea id="message" name="message" rows={4} minLength={10} maxLength={500} required className={fieldClass} />
          </div>
          {children}
          {error && <p role="alert" className="text-red-400">{error}</p>}
          {success && <p role="status" className="text-green-400">{success}</p>}
          {pending && <p role="status">{copy.pending}</p>}
          <button type="submit" disabled={pending} className="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-lg text-base font-bold shadow-lg hover:bg-primary/90 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-60 disabled:cursor-not-allowed">{pending ? copy.submitting : copy.submit}</button>
          <p className="text-sm text-gray-600 dark:text-gray-400">{copy.noticeBefore} <Link href={pathFor(locale, 'privacy')} className="text-primary hover:underline focus-visible:underline">{copy.noticeLink}</Link> {copy.noticeAfter}</p>
        </form>
      </div>
    </section>
  );
}
