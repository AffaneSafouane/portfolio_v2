import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import FrLayout from './(fr)/layout';
import EnLayout from './(en)/layout';

vi.mock('next/font/google', () => ({ Inter: () => ({ className: 'inter' }) }));
vi.mock('./globals.css', () => ({}));
vi.mock('../components/Header', () => ({ default: () => <div>Header</div> }));
vi.mock('../components/Footer', () => ({ default: () => <div>Footer</div> }));

it('sets the document language on the first HTML response', () => {
  expect(renderToStaticMarkup(<FrLayout><p>Bonjour</p></FrLayout>)).toContain('<html lang="fr"');
  expect(renderToStaticMarkup(<EnLayout><p>Hello</p></EnLayout>)).toContain('<html lang="en"');
});
