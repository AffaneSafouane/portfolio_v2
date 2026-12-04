import { describe, expect, it } from 'vitest';
import { contactFormSchema, contactRequestSchema, createContactFormSchema, isSpamSubmission } from './validation';
import { en } from './i18n/en';

const valid = {
  fullName: 'Al',
  email: 'a@b.co',
  subject: 'Projet',
  message: 'Bonjour ici',
};
const maxEmail = `a@${'b'.repeat(63)}.${'b'.repeat(63)}.${'b'.repeat(63)}.${'b'.repeat(56)}.com`;

describe('contactFormSchema', () => {
  it('accepts exact lower and upper bounds', () => {
    expect(contactFormSchema.safeParse(valid).success).toBe(true);
    expect(contactFormSchema.safeParse({
      fullName: 'a'.repeat(70),
      email: maxEmail,
      subject: 'a'.repeat(150),
      message: 'a'.repeat(500),
    }).success).toBe(true);
  });

  it.each([
    ['fullName', 'a'],
    ['fullName', 'a'.repeat(71)],
    ['fullName', '   '],
    ['email', 'invalid'],
    ['email', `${maxEmail}x`],
    ['subject', 'ab'],
    ['subject', 'Bonjour\nBcc: test'],
    ['subject', 'Bonjour\rBcc: test'],
    ['message', 'short'],
    ['message', 'a'.repeat(501)],
    ['message', '           '],
  ])('rejects invalid %s', (field, value) => {
    expect(contactFormSchema.safeParse({ ...valid, [field]: value }).success).toBe(false);
  });

  it('trims surrounding spaces', () => {
    const result = contactFormSchema.safeParse({ ...valid, fullName: '  Al  ', email: '  alice@example.com  ' });
    expect(result.success && result.data.fullName).toBe('Al');
    expect(result.success && result.data.email).toBe('alice@example.com');
  });
});

describe('contactRequestSchema', () => {
  it('requires a nonempty captcha token', () => {
    expect(contactRequestSchema.safeParse({ ...valid, captchaToken: 'token' }).success).toBe(true);
    expect(contactRequestSchema.safeParse({ ...valid, captchaToken: '   ' }).success).toBe(false);
  });
});

it('uses English messages without changing the contact validation bounds', () => {
  const schema = createContactFormSchema(en.contact.validation);
  const invalid = schema.safeParse({ ...valid, message: 'short' });
  expect(invalid.success).toBe(false);
  if (!invalid.success) expect(invalid.error.issues[0].message).toBe('Message must contain at least 10 characters');
  expect(schema.safeParse({ ...valid, message: 'a'.repeat(500) }).success).toBe(true);
  expect(schema.safeParse({ ...valid, message: 'a'.repeat(501) }).success).toBe(false);
});

describe('isSpamSubmission', () => {
  it.each([
    { email: 'jeffer.ogera3180@probox.my.id', message: 'Bonjour, consultez https://je-partage.online/mon-fichier pour le projet.' },
    { email: 'alice@PROBOX.MY.ID', message: 'Bonjour, voici une demande de devis pour mon site.' },
    { email: 'alice@sub.probox.my.id', message: 'Bonjour, voici une demande de devis pour mon site.' },
    { email: 'alice@example.com', message: 'Bonjour, regardez gopartage.online pour le devis.' },
    { email: 'alice@example.com', message: 'Bonjour, regardez UNPARTAGE.ONLINE pour le devis.' },
    { email: 'alice@example.com', message: 'Bonjour, regardez jepartage.online pour le devis.' },
    { email: 'alice@example.com', message: 'Robust, high-performance web applications with careful attention to design' },
    { email: 'alice@example.com', message: 'Bonjour, voici https://example.com/safouane-affane pour votre projet.' },
    { email: 'alice@example.com', message: 'Bonjour, voici https://safouane-affane.fr.evil.example/devis pour votre projet.' },
  ])('detects spam from $email and $message', submission => {
    expect(isSpamSubmission(submission)).toBe(true);
  });

  it.each([
    { email: 'alice@example.com', message: 'Bonjour, pourriez-vous établir un devis pour une application web ?' },
    { email: 'alice@notprobox.my.id', message: 'Bonjour, pourriez-vous établir un devis pour une application web ?' },
    { email: 'alice@example.com', message: 'Bonjour, mon devis concerne https://safouane-affane.fr/contact.' },
    { email: 'alice@example.com', message: 'Bonjour, mon devis concerne https://www.safouane-affane.fr/contact.' },
  ])('allows legitimate submissions from $email', submission => {
    expect(isSpamSubmission(submission)).toBe(false);
  });
});
