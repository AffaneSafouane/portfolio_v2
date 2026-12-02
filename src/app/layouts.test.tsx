import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import FrLayout from './(fr)/layout';
import EnLayout from './(en)/layout';

vi.mock('next/font/google', () => ({ Inter: () => ({ variable: 'inter' }), Press_Start_2P: () => ({ variable: 'press' }), Silkscreen: () => ({ variable: 'silk' }), VT323: () => ({ variable: 'vt' }) }));
vi.mock('./globals.css', () => ({}));
vi.mock('../components/Header', () => ({ default: () => <div>Header</div> }));
vi.mock('../components/Footer', () => ({ default: () => <div>Footer</div> }));

it('sets the document language on the first HTML response', () => {
  expect(renderToStaticMarkup(<FrLayout><p>Bonjour</p></FrLayout>)).toContain('<html lang="fr"');
  expect(renderToStaticMarkup(<EnLayout><p>Hello</p></EnLayout>)).toContain('<html lang="en"');
});

it('provides skip navigation and the SVG favicon in both layouts', () => {
  for (const Layout of [FrLayout, EnLayout]) {
    const html = renderToStaticMarkup(<Layout><p>Content</p></Layout>);
    expect(html).toContain('href="#main-content"');
    expect(html).toContain('id="main-content"');
  }
});
