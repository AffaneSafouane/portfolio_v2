import type { Metadata } from 'next';
import { HomePage } from '../../../components/pages/HomePage';
import { buildPageMetadata } from '../../../lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata('en', 'home');

export default function Home() {
  return <HomePage locale="en" />;
}
