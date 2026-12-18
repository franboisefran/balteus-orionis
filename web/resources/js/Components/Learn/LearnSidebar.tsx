import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { Locale, SharedPageProps } from '../../lib/i18n';

interface LearnNavItem {
    href: string;
    code: string;
    label: Record<Locale, string>;
    accent: string;
}

const LEARN_ITEMS: LearnNavItem[] = [
    {
        href: '/learn/bodies',
        code: '01',
        label: { pt: 'Corpos celestes', en: 'Celestial bodies' },
        accent: 'text-raspberry',
    },
    {
        href: '/learn/spectrum',
        code: '02',
        label: { pt: 'Leitura do espectro', en: 'Reading the spectrum' },
        accent: 'text-emerald',
    },
    {
        href: '/learn/sources',
        code: '03',
        label: { pt: 'Fontes & enciclopédia', en: 'Official sources' },
        accent: 'text-cobalt',
    },
    {
        href: '/learn/gallery',
        code: '04',
        label: { pt: 'Banco de imagens', en: 'Image bank' },
        accent: 'text-amber-ink',
    },
    {
        href: '/learn/glossary',
        code: '05',
        label: { pt: 'Glossário', en: 'Glossary' },
        accent: 'text-raspberry',
    },
];

export default function LearnSidebar() {
    const { url, props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const isLearnRoute = url.startsWith('/learn');
    const isStudioRoute = url.startsWith('/studio');

    const [desktopOpen, setDesktopOpen] = useState(isLearnRoute || isStudioRoute);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Desktop: barra lateral recolhível à esquerda */}
            <aside
                aria-label={locale === 'pt' ? 'Studio e guia do observatório' : 'Studio and observatory guide'}
                className={`hidden shrink-0 border-r-2 border-ink bg-paper transition-all duration-200 lg:block ${
                    desktopOpen ? 'w-60' : 'w-12'
                }`}
            >
                <div className="sticky top-16.5 flex flex-col">
                    <button
                        type="button"
                        onClick={() => setDesktopOpen((open) => !open)}
                        title={
                            desktopOpen
                                ? locale === 'pt'
                                    ? 'Recolher painel lateral'
                                    : 'Collapse sidebar'
                                : locale === 'pt'
                                  ? 'Abrir Studio e biblioteca'
                                  : 'Open Studio and library'
                        }
                        className="flex cursor-pointer items-center justify-between border-b-2 border-ink bg-cream px-3 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-cream"
                    >
                        {desktopOpen ? (
                            <>
                                <span>{locale === 'pt' ? 'Observatório' : 'Observatory'}</span>
                                <span aria-hidden="true">«</span>
                            </>
                        ) : (
                            <span className="mx-auto" aria-hidden="true">
                                »
                            </span>
                        )}
                    </button>

                    {desktopOpen ? (
                        <div className="flex flex-col p-3">
                            {/* Seção destacada: Studio */}
                            <div className="border-b border-ink/15 pb-3">
                                <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">
                                    {locale === 'pt' ? 'Curadoria & Pipeline' : 'Curation & Pipeline'}
                                </p>

                                <Link
                                    href="/studio"
                                    className={`group block border-2 border-ink p-2.5 transition-all ${
                                        isStudioRoute
                                            ? 'bg-raspberry text-paper shadow-brutal-sm'
                                            : 'bg-chamber text-starlight shadow-brutal-sm hover:-translate-y-0.5'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-display text-xs font-bold">
                                            Balteus Studio
                                        </span>
                                        <span
                                            className={`font-mono text-[10px] font-bold transition-transform group-hover:translate-x-0.5 ${
                                                isStudioRoute ? 'text-paper' : 'text-emerald'
                                            }`}
                                        >
                                            →
                                        </span>
                                    </div>
                                    <p
                                        className={`mt-1 font-mono text-[10px] leading-snug ${
                                            isStudioRoute ? 'text-paper/85' : 'text-starlight/70'
                                        }`}
                                    >
                                        {locale === 'pt'
                                            ? 'Catálogo, SIMBAD & FITS'
                                            : 'Catalog, SIMBAD & FITS'}
                                    </p>
                                </Link>
                            </div>

                            {/* Guia do observatório */}
                            <nav className="mt-3 flex flex-col">
                                <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                    {locale === 'pt' ? 'Guia do observatório' : 'Observatory guide'}
                                </p>

                                <ul className="space-y-1">
                                    {LEARN_ITEMS.map((item) => {
                                        const active = url.startsWith(item.href);

                                        return (
                                            <li key={item.href}>
                                                <Link
                                                    href={item.href}
                                                    className={`flex items-center gap-2.5 border-2 px-2.5 py-2 font-mono text-xs transition-all ${
                                                        active
                                                            ? 'border-ink bg-cream font-bold text-ink shadow-brutal-sm'
                                                            : 'border-transparent text-ink/80 hover:border-ink hover:bg-cream'
                                                    }`}
                                                >
                                                    <span className={`text-[10px] font-bold ${item.accent}`}>
                                                        {item.code}
                                                    </span>
                                                    <span className="truncate">{item.label[locale]}</span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>
                        </div>
                    ) : (
                        <nav className="flex flex-col items-center gap-1 py-3">
                            <Link
                                href="/studio"
                                title="Balteus Studio"
                                className={`mb-1.5 flex h-8 w-8 items-center justify-center border-2 border-ink font-mono text-[10px] font-bold transition-colors ${
                                    isStudioRoute
                                        ? 'bg-raspberry text-paper shadow-brutal-sm'
                                        : 'bg-chamber text-emerald hover:bg-ink'
                                }`}
                            >
                                ST
                            </Link>

                            <div className="mb-1.5 h-px w-6 bg-ink/20" aria-hidden="true" />

                            {LEARN_ITEMS.map((item) => {
                                const active = url.startsWith(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        title={item.label[locale]}
                                        className={`flex h-8 w-8 items-center justify-center border-2 font-mono text-[11px] font-bold transition-colors ${
                                            active
                                                ? 'border-ink bg-cream text-ink shadow-brutal-sm'
                                                : `border-transparent ${item.accent} hover:border-ink hover:bg-cream`
                                        }`}
                                    >
                                        {item.code}
                                    </Link>
                                );
                            })}
                        </nav>
                    )}
                </div>
            </aside>

            {/* Mobile: botão flutuante + gaveta */}
            <div className="lg:hidden">
                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    className="fixed bottom-4 left-4 z-40 cursor-pointer border-2 border-ink bg-ink px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-cream shadow-brutal-sm"
                >
                    ☰ {locale === 'pt' ? 'Guia & Studio' : 'Guide & Studio'}
                </button>

                {mobileOpen && (
                    <div className="fixed inset-0 z-50 flex">
                        <div
                            className="fixed inset-0 bg-ink/50"
                            onClick={() => setMobileOpen(false)}
                        />
                        <div className="relative z-10 flex w-72 max-w-[85vw] flex-col overflow-y-auto border-r-2 border-ink bg-paper p-4 shadow-brutal">
                            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink">
                                    {locale === 'pt' ? 'Observatório' : 'Observatory'}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setMobileOpen(false)}
                                    className="cursor-pointer border border-ink px-2 py-0.5 font-mono text-xs text-ink"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="mt-4 border-b border-ink/15 pb-4">
                                <p className="pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">
                                    {locale === 'pt' ? 'Curadoria & Pipeline' : 'Curation & Pipeline'}
                                </p>
                                <Link
                                    href="/studio"
                                    onClick={() => setMobileOpen(false)}
                                    className={`block border-2 border-ink p-3 ${
                                        isStudioRoute
                                            ? 'bg-raspberry text-paper shadow-brutal-sm'
                                            : 'bg-chamber text-starlight shadow-brutal-sm'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-display text-sm font-bold">
                                            Balteus Studio
                                        </span>
                                        <span className="font-mono text-[11px] font-bold text-emerald">
                                            →
                                        </span>
                                    </div>
                                    <p
                                        className={`mt-1 font-mono text-[10px] ${
                                            isStudioRoute ? 'text-paper/85' : 'text-starlight/70'
                                        }`}
                                    >
                                        {locale === 'pt'
                                            ? 'Catálogo, SIMBAD & pipeline FITS'
                                            : 'Catalog, SIMBAD & FITS pipeline'}
                                    </p>
                                </Link>
                            </div>

                            <p className="mt-4 px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                {locale === 'pt' ? 'Guia do observatório' : 'Observatory guide'}
                            </p>

                            <ul className="space-y-1.5">
                                {LEARN_ITEMS.map((item) => {
                                    const active = url.startsWith(item.href);

                                    return (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                onClick={() => setMobileOpen(false)}
                                                className={`flex items-center gap-2.5 border-2 px-3 py-2 font-mono text-xs ${
                                                    active
                                                        ? 'border-ink bg-cream font-bold text-ink shadow-brutal-sm'
                                                        : 'border-transparent text-ink/85 hover:border-ink hover:bg-cream'
                                                }`}
                                            >
                                                <span className={`text-[10px] font-bold ${item.accent}`}>
                                                    {item.code}
                                                </span>
                                                <span>{item.label[locale]}</span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}