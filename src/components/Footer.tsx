import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';
import { legalConfig } from '../lib/legal/config';
import { getDictionary } from '../lib/i18n';
import { pathFor } from '../lib/i18n/routing';
import type { Locale } from '../lib/i18n/types';
import ContactEmailReveal from './ContactEmailReveal';
import { socialProfiles } from '../lib/profile';

export default function Footer({ locale = 'fr' }: { locale?: Locale }) {
    const currentYear = new Date().getFullYear();
    const { footer, nav } = getDictionary(locale);

    return (
        <footer className="bg-console border-t border-[#6A6A83] py-8 mt-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-sm text-[#B9B9CB]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                    <div>
                        <h2 className="ui-text font-semibold text-foreground mb-2">Portfolio</h2>
                        <p>{footer.description}</p>
                    </div>

                    <div>
                        <h2 className="ui-text font-semibold text-foreground mb-2">{nav.contact}</h2>
                        <ContactEmailReveal label={footer.revealEmail} />
                    </div>

                    <div>
                        <h2 className="ui-text font-semibold text-foreground mb-2">{footer.social}</h2>
                        <ul className="space-y-1">
                            <li>
                                <a
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    href={socialProfiles.github}
                                    className="flex min-h-11 items-center gap-2 text-accent-cyan hover:text-accent-gold hover:underline"
                                >
                                    <FaGithub className="text-[#B9B9CB]" aria-hidden="true" />
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    href={socialProfiles.linkedin}
                                    className="flex min-h-11 items-center gap-2 text-accent-cyan hover:text-accent-gold hover:underline"
                                >
                                    <FaLinkedin className="text-[#B9B9CB]" aria-hidden="true" />
                                    LinkedIn
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-3 border-t border-[#6A6A83] pt-5 text-center sm:flex-row sm:justify-between">
                    <p>&copy; {currentYear} {legalConfig.editor.name}</p>
                    <nav aria-label={footer.legalNav} className="flex flex-wrap justify-center gap-x-5 gap-y-2">
                        <Link href={pathFor(locale, 'legal')} className="inline-flex min-h-11 items-center text-accent-cyan hover:text-accent-gold hover:underline">{footer.legal}</Link>
                        <Link href={pathFor(locale, 'privacy')} className="inline-flex min-h-11 items-center text-accent-cyan hover:text-accent-gold hover:underline">{footer.privacy}</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
