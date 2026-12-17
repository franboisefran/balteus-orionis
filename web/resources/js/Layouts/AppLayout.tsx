import { Link, router, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import type { Locale, SharedPageProps } from '../lib/i18n';

interface NavItem {
    label: Record<Locale, string>;
    href: string | null;
    matchPrefix?: string;
    star: string;
}

const NAV_ITEMS: NavItem[] = [
    { label: { pt: 'Atlas', en: 'Atlas' }, href: '/atlas', matchPrefix: '/atlas', star: 'ζ' },
    { label: { pt: 'Gênese', en: 'Genesis' }, href: null, star: 'ε' },
    { label: { pt: 'Expedições', en: 'Expeditions' }, href: null, star: 'δ' },
];

export default function AppLayout({ children }: PropsWithChildren) {
    const { url, props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const switchLocale = (next: Locale) => {
        if (next === locale) return;
        router.post('/locale', { locale: next }, { preserveScroll: true });
    };

    return (
        <div className="flex min-h-screen flex-col bg-cream text-ink">
            <header className="sticky top-0 z-30 border-b-2 border-ink bg-cream/95 backdrop-blur-xs">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
                    <Link href="/" className="group flex items-center gap-3">
                        <img
                            src="/brand/balteus-icon-transparent-light-raspberry.svg"
                            alt="Balteus Orionis"
                            className="h-8 w-8 transition-transform group-hover:scale-105"
                        />
                        <div className="leading-none">
                            <span className="block font-editorial text-lg font-bold tracking-tight text-ink">
                                Balteus Orionis
                            </span>
                            <span className="mt-0.5 block font-mono text-[10px] tracking-[0.18em] text-raspberry">
                                δ · ε · ζ ORI
                            </span>
                        </div>
                    </Link>

                    <nav aria-label="Principal" className="flex items-center gap-1 sm:gap-2">
                        {NAV_ITEMS.map((item) => {
                            const isActive = item.matchPrefix ? url.startsWith(item.matchPrefix) : false;

                            if (!item.href) {
                                return (
                                    <span
                                        key={item.star}
                                        title={locale === 'pt' ? 'Em breve' : 'Coming soon'}
                                        className="inline-flex cursor-not-allowed items-center gap-1.5 border border-transparent px-3 py-1.5 font-display text-sm font-semibold text-muted/60"
                                    >
                                        <span className="font-mono text-xs">{item.star}</span>
                                        <span>{item.label[locale]}</span>
                                    </span>
                                );
                            }

                            return (
                                <Link
                                    key={item.star}
                                    href={item.href}
                                    className={`inline-flex items-center gap-1.5 border-2 px-3 py-1.5 font-display text-sm font-semibold transition-all ${
                                        isActive
                                            ? 'border-ink bg-paper text-ink shadow-brutal-sm'
                                            : 'border-transparent text-ink/80 hover:border-ink hover:bg-paper'
                                    }`}
                                >
                                    <span className="font-mono text-xs text-raspberry">{item.star}</span>
                                    <span>{item.label[locale]}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div
                        role="group"
                        aria-label={locale === 'pt' ? 'Idioma' : 'Language'}
                        className="inline-flex border-2 border-ink bg-paper font-mono text-xs shadow-brutal-sm"
                    >
                        {(['pt', 'en'] as const).map((code) => (
                            <button
                                key={code}
                                type="button"
                                onClick={() => switchLocale(code)}
                                className={`cursor-pointer px-2.5 py-1 uppercase transition-colors ${
                                    locale === code
                                        ? 'bg-ink font-medium text-cream'
                                        : 'text-ink hover:bg-cream'
                                }`}
                            >
                                {code}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <div className="flex-1">{children}</div>

            <footer className="mt-20 border-t-2 border-ink bg-paper">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
                    <span>Balteus Orionis · δ · ε · ζ ORI</span>
                    <span>
                        {locale === 'pt'
                            ? 'Onde o universo faz sentido — e de vez em quando explode'
                            : 'Where the universe makes sense — and occasionally explodes'}
                    </span>
                </div>
            </footer>
        </div>
    );
}