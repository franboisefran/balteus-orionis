import CommandPalette from '../Components/Search/CommandPalette';
import LearnSidebar from '../Components/Learn/LearnSidebar';
import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState, type PropsWithChildren } from 'react';
import type { Locale, SharedPageProps } from '../lib/i18n';

type OrionStar = 'zeta' | 'epsilon' | 'delta';

interface NavItem {
    label: Record<Locale, string>;
    href: string;
    matchPrefix: string;
    star: OrionStar;
    starClass: string;
}

const NAV_ITEMS: NavItem[] = [
    {
        label: { pt: 'Atlas', en: 'Atlas' },
        href: '/atlas',
        matchPrefix: '/atlas',
        star: 'zeta',
        starClass: 'text-raspberry',
    },
    {
        label: { pt: 'Gênese', en: 'Genesis' },
        href: '/genesis',
        matchPrefix: '/genesis',
        star: 'epsilon',
        starClass: 'text-amber-ink',
    },
    {
        label: { pt: 'Expedições', en: 'Expeditions' },
        href: '/expeditions',
        matchPrefix: '/expeditions',
        star: 'delta',
        starClass: 'text-cobalt',
    },
];

function StarGlyph({ star, className }: { star: OrionStar; className: string }) {
    const paths: Record<OrionStar, string> = {
        zeta: 'M 5 4 C 7 2.5 10.5 4.8 13.2 3.2 C 9.2 6.8 5 9.8 5 13 C 5 14.8 7.5 15 10.2 15 C 12 15 12.6 16.4 10.8 18',
        epsilon: 'M 13 5.5 C 10.5 4 5.5 4.5 5.5 7.4 C 5.5 9.3 7.8 10 10.8 10 C 7.8 10 5 10.8 5 13.1 C 5 15.8 10.5 16.2 13.2 14.6',
        delta: 'M 12.5 4.2 C 10.5 2.4 6.5 2.6 6.2 4.8 C 6 6.8 13 8.4 13 12.2 C 13 14.6 11 16 8.5 16 C 6 16 4.5 14.4 4.5 12.2 C 4.5 9.8 6.5 8.4 10.2 8.3',
    };

    return (
        <svg
            viewBox="0 0 18 20"
            aria-hidden="true"
            className={`h-4.5 w-4 shrink-0 ${className}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d={paths[star]} />
        </svg>
    );
}

export default function AppLayout({ children }: PropsWithChildren) {
    const { url, props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const isAboutActive = url.startsWith('/about');
    const [searchOpen, setSearchOpen] = useState(false);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                setSearchOpen((prev) => !prev);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    const switchLocale = (next: Locale) => {
        if (next === locale) return;
        router.post('/locale', { locale: next }, { preserveScroll: true });
    };

    return (
        <div className="flex min-h-screen flex-col bg-cream text-ink">
            <header className="sticky top-0 z-30 border-b-2 border-ink bg-cream lg:pl-12">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
                    <Link href="/" className="group shrink-0 leading-none">
                        <span className="block font-editorial text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-raspberry">
                            Balteus Orionis
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] tracking-[0.18em] text-raspberry">
                            δ · ε · ζ ORI
                        </span>
                    </Link>

                    <nav aria-label="Principal" className="flex shrink-0 items-center gap-1 sm:gap-2">
                        {NAV_ITEMS.map((item) => {
                            const isActive = url.startsWith(item.matchPrefix);

                            return (
                                <Link
                                    key={item.star}
                                    href={item.href}
                                    className={`inline-flex items-center gap-2 border-2 px-3 py-1.5 font-display text-sm font-semibold transition-all ${
                                        isActive
                                            ? 'border-ink bg-paper text-ink shadow-brutal-sm'
                                            : 'border-transparent text-ink/80 hover:border-ink hover:bg-paper'
                                    }`}
                                >
                                    <span
                                        className={`inline-block font-mono font-bold leading-none ${item.starClass}`}
                                    >
                                        <StarGlyph star={item.star} className={item.starClass} />
                                    </span>
                                    <span>{item.label[locale]}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <button
                        type="button"
                        onClick={() => setSearchOpen(true)}
                        aria-label={locale === 'pt' ? 'Abrir busca global' : 'Open global search'}
                        className="inline-flex cursor-pointer items-center justify-between gap-2 border-2 border-ink/75 bg-paper px-3 py-1.5 font-mono text-xs text-muted shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:border-ink hover:text-ink lg:max-w-xs lg:flex-1"
                    >
                        <span className="flex min-w-0 items-center gap-2">
                            <svg
                                viewBox="0 0 20 20"
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-ink"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                            >
                                <circle cx="9" cy="9" r="6" />
                                <path d="M13.5 13.5 L18 18" strokeLinecap="round" />
                            </svg>
                            <span className="hidden truncate text-[11px] lg:inline">
                                {locale === 'pt'
                                    ? 'Buscar no observatório…'
                                    : 'Search observatory…'}
                            </span>
                        </span>
                        <kbd className="hidden shrink-0 border border-ink/30 bg-cream px-1.5 py-0.5 text-[10px] font-semibold text-ink sm:inline">
                            Ctrl K
                        </kbd>
                    </button>

                    <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                        <Link
                            href="/about"
                            className={`border-2 px-3 py-1.5 font-display text-sm font-semibold transition-all ${
                                isAboutActive
                                    ? 'border-ink bg-paper text-ink shadow-brutal-sm'
                                    : 'border-transparent text-ink/80 hover:border-ink hover:bg-paper'
                            }`}
                        >
                            {locale === 'pt' ? 'Sobre' : 'About'}
                        </Link>

                        <Link
                            href="/"
                            aria-label="Balteus Orionis"
                            className="group inline-flex shrink-0 items-center"
                        >
                            <img
                                src="/brand/balteus-icon-transparent-light-raspberry.svg"
                                alt="BO"
                                className="h-9 w-9 transition-transform group-hover:scale-105"
                            />
                        </Link>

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
                </div>
            </header>

            <div className="flex flex-1">
                <LearnSidebar />
                <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex-1 pb-20">{children}</div>

                    <footer className="border-t-2 border-ink bg-paper">
                        <div className="mx-auto max-w-6xl px-6 py-5 font-mono text-xs text-muted">
                            {/* Linha 1: identidade e assinatura */}
                            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                                <span className="font-semibold text-ink">
                                    Balteus Orionis · δ · ε · ζ ORI
                                </span>
                                <span>
                                    {locale === 'pt'
                                        ? 'Onde o universo faz sentido — e de vez em quando explode'
                                        : 'Where the universe makes sense — and occasionally explodes'}
                                </span>
                            </div>

                            {/* Linha 2: instrumentos à esquerda + institucional à direita */}
                            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink/15 pt-3.5">
                                <nav
                                    aria-label={locale === 'pt' ? 'Instrumentos' : 'Instruments'}
                                    className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
                                >
                                    <span className="text-[10px] uppercase tracking-[0.14em] text-muted/70">
                                        {locale === 'pt' ? 'Instrumentos:' : 'Instruments:'}
                                    </span>
                                    <Link
                                        href="/tonight"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Esta noite' : 'Tonight'}
                                    </Link>
                                    <span aria-hidden="true" className="text-muted/40">·</span>
                                    <Link
                                        href="/compare"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Comparador' : 'Compare'}
                                    </Link>
                                    <span aria-hidden="true" className="text-muted/40">·</span>
                                    <Link
                                        href="/light-time"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Tempo da luz' : 'Light-time'}
                                    </Link>
                                    <span aria-hidden="true" className="text-muted/40">·</span>
                                    <Link
                                        href="/lightbox"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Mesa de luz' : 'Lightbox'}
                                    </Link>
                                    <span aria-hidden="true" className="text-muted/40">·</span>
                                    <Link
                                        href="/notebook"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Caderno' : 'Notebook'}
                                    </Link>
                                    <span aria-hidden="true" className="text-muted/40">·</span>
                                    <Link
                                        href="/sky-map"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Carta celeste' : 'Sky map'}
                                    </Link>
                                    <span aria-hidden="true" className="text-muted/40">·</span>
                                    <Link
                                        href="/orbits"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Órbitas' : 'Orbits'}
                                    </Link>
                                </nav>

                                <nav
                                    aria-label={locale === 'pt' ? 'Observatório' : 'Observatory'}
                                    className="flex items-center gap-x-4"
                                >
                                    <Link
                                        href="/about"
                                        className="transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Sobre' : 'About'}
                                    </Link>
                                    <Link
                                        href="/studio"
                                        className="font-semibold text-ink transition-colors hover:text-raspberry"
                                    >
                                        Studio
                                    </Link>
                                </nav>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>

            <CommandPalette
                open={searchOpen}
                onClose={() => setSearchOpen(false)}
                locale={locale}
            />
        </div>
    );
}