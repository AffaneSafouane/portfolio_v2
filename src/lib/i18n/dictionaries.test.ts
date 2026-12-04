import { describe, expect, it } from 'vitest';
import { getDictionary } from './index';

const codes = ['invalid_request', 'captcha_invalid', 'captcha_unavailable', 'delivery_failed', 'server_unconfigured', 'rate_limited', 'duplicate_message'];

describe('dictionaries', () => {
  it('covers the same UI keys and all contact response codes', () => {
    const fr = getDictionary('fr');
    const en = getDictionary('en');
    expect(Object.keys(en).sort()).toEqual(Object.keys(fr).sort());
    for (const group of Object.keys(fr) as (keyof typeof fr)[]) {
      expect(Object.keys(en[group]).sort()).toEqual(Object.keys(fr[group]).sort());
    }
    expect(Object.keys(fr.contact.errors).sort()).toEqual(codes.sort());
    expect(Object.keys(en.contact.errors).sort()).toEqual(codes.sort());
    expect(en.home.job).toBe('Full-stack web and mobile developer');
    expect(fr.footer.description).toMatch(/indépendant.*Île-de-France/);
    expect(en.footer.description).toMatch(/independent.*Paris region/i);
  });
});
