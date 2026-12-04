// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { PixelHeading } from './PixelHeading';

it('keeps the complete long title in one heading while isolating its pixel lead', () => {
  const html = renderToStaticMarkup(
    <PixelHeading as="h2" long lead="Interventions">Interventions clients et maintenance</PixelHeading>,
  );
  const element = document.createElement('div');
  element.innerHTML = html;
  const heading = element.querySelector('h2');

  expect(heading?.textContent).toBe('Interventions clients et maintenance');
  expect(heading?.querySelector('span')?.textContent).toBe('Interventions');
  expect(heading?.querySelector('span')?.className).toContain('pixel-heading-lead');
});
