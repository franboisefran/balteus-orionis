import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useNotebook } from '../../lib/notebook';
import type { Locale, SharedPageProps } from '../../lib/i18n';

interface LearnNavItem {
    href: string;
    code: string;
    label: Record<Locale, string>;
    subtitle: Record<Locale, string>;
    accent: string;
}

interface ToolNavItem {
    id: 'tonight' | 'compare' | 'light-time' | 'lightbox' | 'notebook' | 'sky-map' | 'orbits';
    href: string;
    label: Record<Locale, string>;
    subtitle: Record<Locale, string>;
    accent: string;
    activeRailClass: string;
}

const TOOL_ITEMS: ToolNavItem[] = [
    {
        id: 'tonight',
        href: '/tonight',
        label: { pt: 'No céu esta noite', en: 'In the sky tonight' },
        subtitle: { pt: 'Sul & Norte · RA/Dec', en: 'South & North · RA/Dec' },
        accent: 'text-emerald',
        activeRailClass: 'border-ink bg-emerald text-chamber shadow-brutal-sm',
    },
    {
        id: 'compare',
        href: '/compare',
        label: { pt: 'Comparador de escala', en: 'Scale comparator' },
        subtitle: { pt: 'Diâmetro, massa & luz', en: 'Diameter, mass & light' },
        accent: 'text-raspberry',
        activeRailClass: 'border-ink bg-raspberry text-paper shadow-brutal-sm',
    },
    {
        id: 'light-time',
        href: '/light-time',
        label: { pt: 'Máquina do tempo', en: 'Light-time machine' },
        subtitle: { pt: 'Distância → história', en: 'Distance → history' },
        accent: 'text-amber-ink',
        activeRailClass: 'border-ink bg-amber text-ink shadow-brutal-sm',
    },
    {
        id: 'lightbox',
        href: '/lightbox',
        label: { pt: 'Mesa de luz', en: 'Spectral lightbox' },
        subtitle: { pt: 'Cortina, mira & fusão', en: 'Curtain, crosshair & blend' },
        accent: 'text-cobalt',
        activeRailClass: 'border-ink bg-cobalt text-paper shadow-brutal-sm',
    },
    {
        id: 'notebook',
        href: '/notebook',
        label: { pt: 'Caderno', en: 'My notebook' },
        subtitle: { pt: 'Salvos & passaporte', en: 'Bookmarks & stamps' },
        accent: 'text-emerald',
        activeRailClass: 'border-ink bg-ink text-emerald shadow-brutal-sm',
    },
    {
        id: 'sky-map',
        href: '/sky-map',
        label: { pt: 'Carta celeste', en: 'Sky map' },
        subtitle: { pt: 'Mapa J2000 · constelações', en: 'J2000 chart · constellations' },
        accent: 'text-raspberry',
        activeRailClass: 'border-ink bg-raspberry text-paper shadow-brutal-sm',
    },
    {
        id: 'orbits',
        href: '/orbits',
        label: { pt: 'Laboratório de órbitas', en: 'Orbit lab' },
        subtitle: { pt: 'Gravidade N-body · RK4', en: 'N-body gravity · RK4' },
        accent: 'text-amber-ink',
        activeRailClass: 'border-ink bg-amber text-ink shadow-brutal-sm',
    },
];

const LEARN_ITEMS: LearnNavItem[] = [
    {
        href: '/learn/bodies',
        code: '01',
        label: { pt: 'Corpos celestes', en: 'Celestial bodies' },
        subtitle: { pt: '8 classes · formação', en: '8 classes · formation' },
        accent: 'text-raspberry',
    },
    {
        href: '/learn/spectrum',
        code: '02',
        label: { pt: 'Leitura do espectro', en: 'Reading the spectrum' },
        subtitle: { pt: 'Rádio, IV, óptico & X', en: 'Radio, IR, optical & X' },
        accent: 'text-emerald',
    },
    {
        href: '/learn/sources',
        code: '03',
        label: { pt: 'Fontes & enciclopédia', en: 'Official sources' },
        subtitle: { pt: 'NASA, ESO & SIMBAD', en: 'NASA, ESO & SIMBAD' },
        accent: 'text-cobalt',
    },
    {
        href: '/learn/gallery',
        code: '04',
        label: { pt: 'Banco de imagens', en: 'Image bank' },
        subtitle: { pt: '5 polos Wikimedia', en: '5 Wikimedia hubs' },
        accent: 'text-amber-ink',
    },
    {
        href: '/learn/glossary',
        code: '05',
        label: { pt: 'Glossário', en: 'Glossary' },
        subtitle: { pt: 'Termos & unidades', en: 'Terms & units' },
        accent: 'text-raspberry',
    },
];

function ToolIcon({ id, className }: { id: ToolNavItem['id']; className?: string }) {
    if (id === 'tonight') {
        return (
            <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={className ?? 'h-3.5 w-3.5 shrink-0'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M14.8 12.6A5.8 5.8 0 0 1 7.4 5.2a5.8 5.8 0 1 0 7.4 7.4Z" />
                <path d="M14.5 3.5v2.5M13.25 4.75h2.5" />
            </svg>
        );
    }

    if (id === 'compare') {
        return (
            <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={className ?? 'h-3.5 w-3.5 shrink-0'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
            >
                <circle cx="6.2" cy="12.5" r="3.2" />
                <circle cx="13.5" cy="9" r="5" />
            </svg>
        );
    }
    if (id === 'light-time') {
        return (
            <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={className ?? 'h-3.5 w-3.5 shrink-0'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M5.5 3.5h9M5.5 16.5h9" />
                <path d="M6.5 3.5v2.2a3.5 3.5 0 0 0 3.5 3.5 3.5 3.5 0 0 0 3.5-3.5V3.5" />
                <path d="M6.5 16.5v-2.2a3.5 3.5 0 0 1 3.5-3.5 3.5 3.5 0 0 1 3.5 3.5v2.2" />
            </svg>
        );
    }
    if (id === 'lightbox') {
        return (
            <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={className ?? 'h-3.5 w-3.5 shrink-0'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="3.5" y="4" width="13" height="12" />
                <path d="M10 4v12" />
                <path d="M6.5 8.5h1M12.5 11.5h1" />
            </svg>
        );
    }
    if (id === 'notebook') {
        return (
            <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={className ?? 'h-3.5 w-3.5 shrink-0'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M5.5 3.5h9v13l-4.5-3-4.5 3v-13Z" />
            </svg>
        );
    }
    if (id === 'sky-map') {
        return (
            <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={className ?? 'h-3.5 w-3.5 shrink-0'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="10" cy="10" r="6.5" />
                <path d="M3.5 10h13M10 3.5v13" />
                <circle cx="12.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
            </svg>
        );
    }
    if (id === 'orbits') {
        return (
            <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={className ?? 'h-3.5 w-3.5 shrink-0'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <ellipse cx="10" cy="10" rx="7.2" ry="3.8" transform="rotate(-28 10 10)" />
                <circle cx="10" cy="10" r="2.1" fill="currentColor" stroke="none" />
                <circle cx="15.8" cy="6.9" r="1.4" fill="currentColor" stroke="none" />
            </svg>
        );
    }

    return null;
}

export default function LearnSidebar() {
    const { url, props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const isLearnRoute = url.startsWith('/learn');
    const isStudioRoute = url.startsWith('/studio');
    const isToolRoute = TOOL_ITEMS.some((tool) => url.startsWith(tool.href));
    const { totalCount: notebookCount } = useNotebook();

    const [desktopOpen, setDesktopOpen] = useState(
        isLearnRoute || isStudioRoute || isToolRoute,
    );
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Desktop: barra lateral recolhível à esquerda */}
            <aside
                aria-label={
                    locale === 'pt'
                        ? 'Studio, instrumentos e guia do observatório'
                        : 'Studio, instruments and observatory guide'
                }
                className={`hidden shrink-0 border-r-2 border-ink bg-paper transition-all duration-200 lg:block ${
                    desktopOpen ? 'w-64' : 'w-12'
                }`}
            >
                <div className="sticky top-16.5 flex max-h-[calc(100vh-4.25rem)] flex-col overflow-y-auto">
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
                        className="flex shrink-0 cursor-pointer items-center justify-between border-b-2 border-ink bg-cream px-3 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-cream"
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

                            {/* Instrumentos ao vivo */}
                            <nav className="mt-3 border-b border-ink/15 pb-3">
                                <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                    {locale === 'pt' ? 'Instrumentos' : 'Instruments'}
                                </p>

                                <ul className="space-y-1">
                                    {TOOL_ITEMS.map((tool) => {
                                        const active = url.startsWith(tool.href);

                                        return (
                                            <li key={tool.href}>
                                                <Link
                                                    href={tool.href}
                                                    className={`flex items-start gap-2.5 border-2 px-2.5 py-2 font-mono text-xs transition-all ${
                                                        active
                                                            ? 'border-ink bg-cream font-bold text-ink shadow-brutal-sm'
                                                            : 'border-transparent text-ink/85 hover:border-ink hover:bg-cream'
                                                    }`}
                                                >
                                                    <ToolIcon
                                                        id={tool.id}
                                                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${tool.accent}`}
                                                    />
                                                    <span className="min-w-0">
                                                        <span className="block truncate">
                                                            {tool.label[locale]}
                                                        </span>
                                                        <span className="block truncate text-[10px] font-normal text-muted">
                                                            {tool.subtitle[locale]}
                                                        </span>
                                                    </span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>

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
                                                    className={`group flex items-start gap-2.5 border-2 px-2 py-1.5 font-mono text-xs transition-all ${
                                                        active
                                                            ? 'border-ink bg-cream font-bold text-ink shadow-brutal-sm'
                                                            : 'border-transparent text-ink/85 hover:border-ink hover:bg-cream'
                                                    }`}
                                                >
                                                    <span
                                                        className={`mt-0.5 flex h-5.5 w-6 shrink-0 items-center justify-center border text-[10px] font-bold transition-colors ${
                                                            active
                                                                ? 'border-ink bg-ink text-cream'
                                                                : `border-ink/25 bg-cream ${item.accent} group-hover:border-ink`
                                                        }`}
                                                    >
                                                        {item.code}
                                                    </span>
                                                    <span className="min-w-0">
                                                        <span className="block truncate">
                                                            {item.label[locale]}
                                                        </span>
                                                        <span className="block truncate text-[10px] font-normal text-muted">
                                                            {item.subtitle[locale]}
                                                        </span>
                                                    </span>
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

                            {TOOL_ITEMS.map((tool) => {
                                const active = url.startsWith(tool.href);

                                return (
                                    <Link
                                        key={tool.href}
                                        href={tool.href}
                                        title={tool.label[locale]}
                                        aria-label={tool.label[locale]}
                                        className={`flex h-8 w-8 items-center justify-center border-2 transition-colors ${
                                            active
                                                ? tool.activeRailClass
                                                : `border-transparent ${tool.accent} hover:border-ink hover:bg-cream`
                                        }`}
                                    >
                                        <ToolIcon id={tool.id} className="h-4 w-4" />
                                    </Link>
                                );
                            })}

                            <div className="my-1.5 h-px w-6 bg-ink/20" aria-hidden="true" />

                            {LEARN_ITEMS.map((item) => {
                                const active = url.startsWith(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        title={item.label[locale]}
                                        className={`flex h-8 w-8 items-center justify-center border-2 font-mono text-[11px] font-bold transition-colors ${
                                            active
                                                ? 'border-ink bg-ink text-cream shadow-brutal-sm'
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

                            <div className="mt-4 border-b border-ink/15 pb-4">
                                <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                    {locale === 'pt' ? 'Instrumentos' : 'Instruments'}
                                </p>
                                <ul className="space-y-1.5">
                                    {TOOL_ITEMS.map((tool) => {
                                        const active = url.startsWith(tool.href);

                                        return (
                                            <li key={tool.href}>
                                                <Link
                                                    href={tool.href}
                                                    onClick={() => setMobileOpen(false)}
                                                    className={`flex items-start gap-2.5 border-2 px-3 py-2 font-mono text-xs ${
                                                        active
                                                            ? 'border-ink bg-cream font-bold text-ink shadow-brutal-sm'
                                                            : 'border-transparent text-ink/85 hover:border-ink hover:bg-cream'
                                                    }`}
                                                >
                                                    <ToolIcon
                                                        id={tool.id}
                                                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${tool.accent}`}
                                                    />
                                                    <span className="min-w-0 flex-1">
                                                        <span className="flex items-center justify-between gap-1.5">
                                                            <span className="truncate">
                                                                {tool.label[locale]}
                                                            </span>
                                                            {tool.id === 'notebook' && notebookCount > 0 && (
                                                                <span className="shrink-0 border border-ink/40 bg-emerald/25 px-1.5 py-px text-[10px] font-bold text-ink">
                                                                    {notebookCount}
                                                                </span>
                                                            )}
                                                        </span>
                                                        <span className="block truncate text-[10px] font-normal text-muted">
                                                            {tool.subtitle[locale]}
                                                        </span>
                                                    </span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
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
                                                className={`group flex items-start gap-2.5 border-2 px-2.5 py-2 font-mono text-xs ${
                                                    active
                                                        ? 'border-ink bg-cream font-bold text-ink shadow-brutal-sm'
                                                        : 'border-transparent text-ink/85 hover:border-ink hover:bg-cream'
                                                }`}
                                            >
                                                <span
                                                    className={`mt-0.5 flex h-5.5 w-6 shrink-0 items-center justify-center border text-[10px] font-bold ${
                                                        active
                                                            ? 'border-ink bg-ink text-cream'
                                                            : `border-ink/25 bg-cream ${item.accent}`
                                                    }`}
                                                >
                                                    {item.code}
                                                </span>
                                                <span>
                                                    <span className="block">
                                                        {item.label[locale]}
                                                    </span>
                                                    <span className="block text-[10px] font-normal text-muted">
                                                        {item.subtitle[locale]}
                                                    </span>
                                                </span>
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