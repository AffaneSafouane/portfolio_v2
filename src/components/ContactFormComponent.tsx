'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createContactFormSchema, type ContactRequest } from '../lib/validation';
import { pathFor } from '../lib/i18n/routing';
import type { ContactErrorCode, Dictionary, Locale } from '../lib/i18n/types';
import { ActionButton } from './ui/ActionButton';
import { PixelHeading } from './ui/PixelHeading';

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
  const dirtyRef = useRef(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState<{ field: string; message: string } | null>(null);

  useEffect(() => {
    const warnOnExit = (event: BeforeUnloadEvent) => {
      if (!dirtyRef.current) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warnOnExit);
    return () => window.removeEventListener('beforeunload', warnOnExit);
  }, []);

  const handleInput = (event: FormEvent<HTMLFormElement>) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
    if (!['fullName', 'email', 'subject', 'message'].includes(field.name)) return;
    dirtyRef.current = ['fullName', 'email', 'subject', 'message'].some((name) => {
      const input = event.currentTarget.elements.namedItem(name);
      return (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) && input.value.trim().length > 0;
    });
    if (fieldError?.field === field.name) setFieldError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pendingRef.current) return;
    setError('');
    setSuccess('');
    setFieldError(null);
    const form = event.currentTarget;
    const fields = new FormData(form);
    const parsed = createContactFormSchema(copy.validation).safeParse({
      fullName: fields.get('fullName'),
      email: fields.get('email'),
      subject: fields.get('subject'),
      message: fields.get('message'),
    });
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? copy.errors.invalid_request;
      const field = parsed.error.issues[0]?.path[0];
      if (typeof field === 'string') setFieldError({ field, message });
      else setError(message);
      const input = typeof field === 'string' ? form.elements.namedItem(field) : null;
      if (input instanceof HTMLElement) input.focus();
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
      dirtyRef.current = false;
      setSuccess(copy.success);
    } catch {
      setError(copy.networkError);
    } finally {
      onResetCaptcha();
      pendingRef.current = false;
      setPending(false);
    }
  };

  const fieldClass = 'min-h-11 w-full rounded-lg border border-[#6A6A83] bg-surface px-4 py-2 text-foreground focus:border-accent-gold';
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="space-y-8">
        <PixelHeading as="h1">{copy.title}</PixelHeading>
        <p className="text-lg text-[#B9B9CB]">
          {copy.intro}
        </p>
        <form aria-label={copy.form} onSubmit={handleSubmit} onInput={handleInput} className="space-y-6 max-w-lg">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-[#D7D7E3] mb-2">{copy.name} *</label>
            <input id="fullName" name="fullName" type="text" minLength={2} maxLength={70} required autoComplete="name" aria-invalid={fieldError?.field === 'fullName' || undefined} aria-describedby={fieldError?.field === 'fullName' ? 'fullName-error' : undefined} className={fieldClass} />
            {fieldError?.field === 'fullName' && <p id="fullName-error" role="alert" className="mt-2 text-accent-red">{fieldError.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#D7D7E3] mb-2">{copy.email} *</label>
            <input id="email" name="email" type="email" minLength={5} maxLength={254} required autoComplete="email" spellCheck={false} aria-invalid={fieldError?.field === 'email' || undefined} aria-describedby={fieldError?.field === 'email' ? 'email-error' : undefined} className={fieldClass} />
            {fieldError?.field === 'email' && <p id="email-error" role="alert" className="mt-2 text-accent-red">{fieldError.message}</p>}
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-[#D7D7E3] mb-2">{copy.subject} *</label>
            <input id="subject" name="subject" type="text" minLength={3} maxLength={150} required autoComplete="off" aria-invalid={fieldError?.field === 'subject' || undefined} aria-describedby={fieldError?.field === 'subject' ? 'subject-error' : undefined} className={fieldClass} />
            {fieldError?.field === 'subject' && <p id="subject-error" role="alert" className="mt-2 text-accent-red">{fieldError.message}</p>}
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[#D7D7E3] mb-2">{copy.message} *</label>
            <textarea id="message" name="message" rows={4} minLength={10} maxLength={500} required autoComplete="off" aria-invalid={fieldError?.field === 'message' || undefined} aria-describedby={fieldError?.field === 'message' ? 'message-error' : undefined} className={fieldClass} />
            {fieldError?.field === 'message' && <p id="message-error" role="alert" className="mt-2 text-accent-red">{fieldError.message}</p>}
          </div>
          {children}
          {error && <p role="alert" className="text-accent-red">{error}</p>}
          {success && <p role="status" className="text-accent-green">{success}</p>}
          {pending && <p role="status">{copy.pending}</p>}
          <ActionButton type="submit" disabled={pending} className="w-full sm:w-auto">{pending ? copy.submitting : copy.submit}</ActionButton>
          <p className="text-sm text-[#B9B9CB]">{copy.noticeBefore} <Link href={pathFor(locale, 'privacy')} className="inline-link inline-flex min-h-11 max-w-full items-center align-middle">{copy.noticeLink}</Link> {copy.noticeAfter}</p>
        </form>
      </div>
    </section>
  );
}
