import { z } from 'zod';
import type { Dictionary } from './i18n/types';

type ValidationCopy = Dictionary['contact']['validation'];

const defaultValidationCopy: ValidationCopy = {
  nameMin: 'Le nom doit contenir au moins 2 caractères',
  nameMax: 'Le nom ne peut pas dépasser 70 caractères',
  emailMin: 'L’email doit contenir au moins 5 caractères',
  emailMax: 'L’email ne peut pas dépasser 254 caractères',
  emailInvalid: 'Format d’email invalide',
  subjectMin: 'L’objet doit contenir au moins 3 caractères',
  subjectMax: 'L’objet ne peut pas dépasser 150 caractères',
  subjectOneLine: 'L’objet doit tenir sur une seule ligne',
  messageMin: 'Le message doit contenir au moins 10 caractères',
  messageMax: 'Le message ne peut pas dépasser 500 caractères',
  captchaRequired: 'Le contrôle anti-spam est requis',
};

export function createContactFormSchema(copy: ValidationCopy) {
  return z.object({
    fullName: z.string().trim().min(2, copy.nameMin).max(70, copy.nameMax),
    email: z.string().trim().min(5, copy.emailMin).max(254, copy.emailMax).pipe(z.email(copy.emailInvalid)),
    subject: z.string().trim().min(3, copy.subjectMin).max(150, copy.subjectMax).refine(value => !/[\r\n]/.test(value), copy.subjectOneLine),
    message: z.string().trim().min(10, copy.messageMin).max(500, copy.messageMax),
  });
}

export const contactFormSchema = createContactFormSchema(defaultValidationCopy);

export const contactRequestSchema = contactFormSchema.extend({
  captchaToken: z.string().trim().min(1, defaultValidationCopy.captchaRequired),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ContactRequest = z.infer<typeof contactRequestSchema>;

const phishingDomain = /\b(?:je-?|go|un)partage\.online\b/i;
const portfolioIntro = 'robust, high-performance web applications with careful attention to design';
const httpUrl = /https?:\/\/[^\s<>"']+/gi;

export function isSpamSubmission({ email, message }: Pick<ContactFormData, 'email' | 'message'>): boolean {
  const emailDomain = email.split('@').at(-1)?.toLowerCase();
  if (emailDomain === 'probox.my.id' || emailDomain?.endsWith('.probox.my.id')) return true;
  if (phishingDomain.test(message) || message.toLowerCase().includes(portfolioIntro)) return true;

  for (const [link] of message.matchAll(httpUrl)) {
    if (!link.toLowerCase().includes('safouane-affane')) continue;
    try {
      const hostname = new URL(link).hostname.toLowerCase();
      if (hostname !== 'safouane-affane.fr' && !hostname.endsWith('.safouane-affane.fr')) return true;
    } catch {
      // An incomplete link is not enough to identify an external domain.
    }
  }
  return false;
}
