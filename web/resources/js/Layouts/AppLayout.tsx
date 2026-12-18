import { Link, router, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import type { Locale, SharedPageProps } from '../lib/i18n';
import LearnSidebar from '../Components/Learn/LearnSidebar';

interface NavItem {
    label: Record<Locale, string>;
    href: string;
    matchPrefix: string;
    star: string;
    starColor: string;
}

const NAV_ITEMS: NavItem[] = [
    {
        label: { pt: 'Atlas', en: 'Atlas' },
        href: '/atlas',
        matchPrefix: '/atlas',
        star: 'ζ',
        starColor: 'text-raspberry',
    },
    {
        label: { pt: 'Gênese', en: 'Genesis' },
        href: '/genesis',
        matchPrefix: '/genesis',
        star: 'ε',
        starColor: 'text-amber-ink',
    },
    {
        label: { pt: 'Expedições', en: 'Expeditions' },
        href: '/expeditions',
        matchPrefix: '/expeditions',
        star: 'δ',
        starColor: 'text-cobalt',
    },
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
            <header className="sticky top-0 z-30 border-b-2 border-ink bg-cream">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
                    <Link href="/" className="group leading-none">
                        <span className="block font-editorial text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-raspberry">
                            Balteus Orionis
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] tracking-[0.18em] text-raspberry">
                            δ · ε · ζ ORI
                        </span>
                    </Link>

                    <nav aria-label="Principal" className="flex items-center gap-1 sm:gap-2">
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
                                    <span className={`font-mono text-lg font-bold leading-none ${item.starColor}`}>
                                        {item.star}
                                    </span>
                                    <span>{item.label[locale]}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-3">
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
                    </div>
                </div>
            </header>

            <div className="flex flex-1">
                <LearnSidebar />
                <div className="min-w-0 flex-1">{children}</div>
            </div>

            <footer className="mt-20 border-t-2 border-ink bg-paper">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <span>Balteus Orionis · δ · ε · ζ ORI</span>
                        <span aria-hidden="true">·</span>
                        <Link href="/studio" className="transition-colors hover:text-raspberry">
                            Studio
                        </Link>
                    </div>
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