'use client';

import React, { useState } from 'react';

export default function ContactEmailReveal({ label }: { label: string }) {
  const [revealed, setRevealed] = useState(false);
  const address = ['contact', 'safouane-affane.fr'].join('@');
  if (revealed) {
    return <a href={`mailto:${address}`} className="inline-flex min-h-11 items-center text-accent-cyan underline hover:text-accent-gold">{address}</a>;
  }
  return <button type="button" onClick={() => setRevealed(true)} className="inline-flex min-h-11 items-center text-accent-cyan underline hover:text-accent-gold">{label}</button>;
}
