import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';
import { legalConfig } from '../lib/legal/config';
import { getDictionary } from '../lib/i18n';
import { pathFor } from '../lib/i18n/routing';
import type { Locale } from '../lib/i18n/types';
import ContactEmailReveal from './ContactEmailReveal';

export default function Footer({ locale = 'fr' }: { locale?: Locale }) {
    const currentYear = new Date().getFullYear();
    const { footer, nav } = getDictionary(locale);

    return (
        <footer className="bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 py-8 mt-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-500 dark:text-gray-400">
                {/* Grid: 1 column on mobile, 3 on medium+ screens */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                    {/* Column 1 */}
                    <div>
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Portfolio</h5>
                        <p>{footer.description}</p>
                    </div>

                    {/* Column 2 */}
                    <div>
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">{nav.contact}</h5>
                        <ContactEmailReveal label={footer.revealEmail} />
                    </div>

                    {/* Column 3 */}
                    <div>
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">{footer.social}</h5>
                        <ul className="space-y-1">
                            <li>
                                <a
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    href="https://github.com/AffaneSafouane"
                                    className="hover:text-primary hover:underline flex items-center gap-1"
                                >
                                    <FaGithub className="text-gray-500 dark:text-gray-400" aria-hidden="true" />
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    href="https://www.linkedin.com/in/safouane-affane-9ab182330/"
                                    className="hover:text-primary hover:underline flex items-center gap-1"
                                >
                                    <FaLinkedin className="text-gray-500 dark:text-gray-400" aria-hidden="true" />
                                    LinkedIn
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-3 border-t border-gray-200 pt-5 text-center dark:border-gray-800 sm:flex-row sm:justify-between">
                    <p>&copy; {currentYear} {legalConfig.editor.name}</p>
                    <nav aria-label={footer.legalNav} className="flex flex-wrap justify-center gap-x-5 gap-y-2">
                        <Link href={pathFor(locale, 'legal')} className="hover:text-primary hover:underline focus-visible:underline">{footer.legal}</Link>
                        <Link href={pathFor(locale, 'privacy')} className="hover:text-primary hover:underline focus-visible:underline">{footer.privacy}</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
