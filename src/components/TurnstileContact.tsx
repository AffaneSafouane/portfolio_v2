'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import ContactFormComponent from './ContactFormComponent';
import type { Dictionary, Locale } from '../lib/i18n/types';

type TurnstileApi = {
  render: (element: HTMLElement, options: {
    sitekey: string;
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};
declare global {
  interface Window { turnstile?: TurnstileApi }
}

export default function TurnstileContact({ siteKey, copy, locale }: { siteKey: string; copy: Dictionary['contact']; locale: Locale }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [challengeError, setChallengeError] = useState<string | null>(null);

  useEffect(() => {
    if (!siteKey || scriptReady) return;
    const timeout = window.setTimeout(() => setChallengeError(copy.captchaUnavailable), 10000);
    return () => window.clearTimeout(timeout);
  }, [siteKey, scriptReady, copy.captchaUnavailable]);

  useEffect(() => {
    if (!scriptReady || !siteKey || !containerRef.current || widgetId.current) return;
    if (!window.turnstile) return;
    let cancelled = false;
    try {
      widgetId.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        callback: value => { setToken(value); setChallengeError(null); },
        'expired-callback': () => { setToken(null); setChallengeError(copy.captchaExpired); },
        'error-callback': () => { setToken(null); setChallengeError(copy.captchaUnavailable); },
      });
    } catch {
      queueMicrotask(() => {
        if (!cancelled) setChallengeError(copy.captchaUnavailable);
      });
    }
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [scriptReady, siteKey, copy.captchaUnavailable, copy.captchaExpired]);

  const resetChallenge = useCallback(() => {
    setToken(null);
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
  }, []);

  const unavailable = !siteKey ? copy.formUnavailable : challengeError;
  return (
    <>
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => {
        if (!window.turnstile) setChallengeError(copy.captchaUnavailable);
        setScriptReady(true);
      }} onError={() => setChallengeError(copy.captchaUnavailable)} />}
      <ContactFormComponent copy={copy} locale={locale} captchaToken={token} captchaError={unavailable} onResetCaptcha={resetChallenge}>
        <div ref={containerRef} aria-label={copy.antiSpam} />
        {unavailable && <p role="alert" className="text-accent-red">{unavailable}</p>}
      </ContactFormComponent>
    </>
  );
}
