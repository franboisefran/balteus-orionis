import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    EXPEDITION_CATEGORY_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import { normalizeSearchText } from '../../lib/search';
import type { BrandAccent, Expedition, ExpeditionCategory } from '../../types/domain';

type ExpeditionSort = 'default' | 'shortest' | 'longest';

type ExpeditionSummary = Expedition & {
    waypoints_count?: number;
};

interface ExpeditionsIndexProps {
    expeditions: ExpeditionSummary[];
}

const ACCENT_DARK_BADGE: Record<BrandAccent, string> = {
    raspberry: 'border-raspberry/70 text-raspberry',
    emerald: 'border-emerald/70 text-emerald',
    amber: 'border-amber/70 text-amber',
    cobalt: 'border-cobalt/70 text-cobalt',
};

const ACCENT_LINK: Record<BrandAccent, string> = {
    raspberry: 'text-raspberry',
    emerald: 'text-emerald',
    amber: 'text-amber-ink',
    cobalt: 'text-cobalt',
};

const ACCENT_HOVER_TITLE: Record<BrandAccent, string> = {
    raspberry: 'group-hover:text-raspberry',
    emerald: 'group-hover:text-emerald',
    amber: 'group-hover:text-amber-ink',
    cobalt: 'group-hover:text-cobalt',
};

export default function ExpeditionsIndex({ expeditions }: ExpeditionsIndexProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const [query, setQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<ExpeditionCategory | 'all'>('all');
    const [sortBy, setSortBy] = useState<ExpeditionSort>('default');

    const availableCategories = useMemo(() => {
        const counts = new Map<ExpeditionCategory, number>();
        for (const expedition of expeditions) {
            counts.set(expedition.category, (counts.get(expedition.category) ?? 0) + 1);
        }
        return Array.from(counts.entries());
    }, [expeditions]);

    const filteredExpeditions = useMemo(() => {
        const q = normalizeSearchText(query.trim());

        const matched = expeditions.filter((expedition) => {
            if (selectedCategory !== 'all' && expedition.category !== selectedCategory) {
                return false;
            }

            if (q !== '') {
                const categoryLabel = EXPEDITION_CATEGORY_LABELS[expedition.category];
                const haystack = normalizeSearchText(
                    [
                        expedition.slug,
                        expedition.title.pt,
                        expedition.title.en,
                        expedition.tagline?.pt ?? '',
                        expedition.tagline?.en ?? '',
                        categoryLabel?.pt ?? '',
                        categoryLabel?.en ?? '',
                    ].join(' '),
                );
                if (!haystack.includes(q)) return false;
            }

            return true;
        });

        if (sortBy === 'shortest') {
            return [...matched].sort(
                (a, b) => Number(a.estimated_minutes) - Number(b.estimated_minutes),
            );
        }

        if (sortBy === 'longest') {
            return [...matched].sort(
                (a, b) => Number(b.estimated_minutes) - Number(a.estimated_minutes),
            );
        }

        return matched;
    }, [expeditions, query, selectedCategory, sortBy]);

    const hasActiveFilters =
        query.trim() !== '' || selectedCategory !== 'all' || sortBy !== 'default';

    const clearFilters = () => {
        setQuery('');
        setSelectedCategory('all');
        setSortBy('default');
    };

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Expedições' : 'Expeditions'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-cobalt shadow-brutal-sm">
                        <span>δ ORI · Mintaka</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Expedições' : 'Expeditions'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Jornadas guiadas por regimes extremos de gravidade, tempo e escala cósmica'
                            : 'Guided journeys through extreme gravity, time dilation, and cosmic scale'}
                    </p>
                </header>

                <section
                    aria-label={locale === 'pt' ? 'Filtros de Expedições' : 'Expedition filters'}
                    className="mt-8 space-y-4 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 sm:max-w-md">
                            <label htmlFor="expeditions-search" className="sr-only">
                                {locale === 'pt' ? 'Buscar expedição' : 'Search expedition'}
                            </label>
                            <input
                                id="expeditions-search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={
                                    locale === 'pt'
                                        ? 'Buscar expedição (ex.: Órion, horizonte, redshift)...'
                                        : 'Search expedition (e.g. Orion, horizon, redshift)...'
                                }
                                className="w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-cobalt focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                            <label className="inline-flex items-center gap-2">
                                <span className="text-[11px]">
                                    {locale === 'pt' ? 'Ordem:' : 'Sort:'}
                                </span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as ExpeditionSort)}
                                    className="border-2 border-ink bg-cream px-2 py-1 text-[11px] font-semibold text-ink focus:border-cobalt focus:outline-none"
                                >
                                    <option value="default">
                                        {locale === 'pt' ? 'Editorial' : 'Editorial'}
                                    </option>
                                    <option value="shortest">
                                        {locale === 'pt' ? 'Mais curtas' : 'Shortest first'}
                                    </option>
                                    <option value="longest">
                                        {locale === 'pt' ? 'Mais longas' : 'Longest first'}
                                    </option>
                                </select>
                            </label>

                            <span>
                                {locale === 'pt'
                                    ? `${filteredExpeditions.length} de ${expeditions.length}`
                                    : `${filteredExpeditions.length} of ${expeditions.length}`}
                            </span>

                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="cursor-pointer border border-ink bg-cream px-2 py-1 text-[11px] font-semibold text-ink hover:bg-ink hover:text-cream"
                                >
                                    {locale === 'pt' ? 'Limpar' : 'Clear'}
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-ink/15 pt-3">
                        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                            {locale === 'pt' ? 'Tema:' : 'Theme:'}
                        </span>
                        <button
                            type="button"
                            onClick={() => setSelectedCategory('all')}
                            className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                selectedCategory === 'all'
                                    ? 'border-ink bg-ink font-semibold text-cream'
                                    : 'border-ink/30 bg-cream text-ink hover:border-ink'
                            }`}
                        >
                            {locale === 'pt' ? 'Todas' : 'All'} ({expeditions.length})
                        </button>
                        {availableCategories.map(([category, count]) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setSelectedCategory(category)}
                                className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                    selectedCategory === category
                                        ? 'border-cobalt bg-cobalt font-semibold text-cream'
                                        : 'border-ink/30 bg-cream text-ink hover:border-ink'
                                }`}
                            >
                                {EXPEDITION_CATEGORY_LABELS[category]?.[locale] ?? category} ({count})
                            </button>
                        ))}
                    </div>
                </section>

                {filteredExpeditions.length === 0 && (
                    <div className="mt-8 border-2 border-ink bg-paper p-8 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        <p>
                            {locale === 'pt'
                                ? 'Nenhuma expedição corresponde aos filtros atuais.'
                                : 'No expeditions match the current filters.'}
                        </p>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-3 cursor-pointer border-2 border-ink bg-cream px-3 py-1.5 font-semibold text-ink hover:bg-ink hover:text-cream"
                        >
                            {locale === 'pt' ? 'Limpar filtros' : 'Clear filters'}
                        </button>
                    </div>
                )}

                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    {filteredExpeditions.map((expedition) => {
                        const heroImage = expedition.target_object?.hero_image_path ?? null;

                        return (
                            <Link
                                key={expedition.id}
                                href={`/expeditions/${expedition.slug}`}
                                className="group flex flex-col border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                            >
                                <div
                                    data-surface="darkroom"
                                    className="relative flex h-24 items-center justify-between overflow-hidden border-b-2 border-ink bg-chamber px-6"
                                >
                                    {heroImage && (
                                        <>
                                            <img
                                                src={heroImage}
                                                alt=""
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#0B0E14]/90 via-[#0B0E14]/70 to-[#0B0E14]/55" />
                                        </>
                                    )}

                                    <div className="relative z-10 flex items-center gap-4">
                                        {expedition.category === 'black_hole' ? (
                                            <svg viewBox="0 0 64 40" className="h-10 w-16 shrink-0" aria-hidden="true">
                                                <circle
                                                    cx="20"
                                                    cy="20"
                                                    r="16"
                                                    fill="none"
                                                    stroke="#38BDF8"
                                                    strokeOpacity="0.45"
                                                    strokeDasharray="3 3"
                                                />
                                                <circle
                                                    cx="20"
                                                    cy="20"
                                                    r="10"
                                                    fill="#05070B"
                                                    stroke="#D93878"
                                                    strokeWidth="1.5"
                                                />
                                                <line
                                                    x1="30"
                                                    y1="20"
                                                    x2="58"
                                                    y2="20"
                                                    stroke="rgba(232,236,244,0.25)"
                                                    strokeDasharray="2 3"
                                                />
                                                <circle cx="52" cy="20" r="3" fill="#38BDF8" />
                                            </svg>
                                        ) : expedition.category === 'relativistic_time' ? (
                                            <svg viewBox="0 0 64 40" className="h-10 w-16 shrink-0" aria-hidden="true">
                                                <path
                                                    d="M 8 20 L 56 6 M 8 20 L 56 34"
                                                    stroke="rgba(217,56,120,0.35)"
                                                    strokeWidth="1"
                                                    fill="none"
                                                />
                                                <line
                                                    x1="8"
                                                    y1="20"
                                                    x2="54"
                                                    y2="20"
                                                    stroke="#D93878"
                                                    strokeWidth="1.8"
                                                    strokeDasharray="3 3"
                                                />
                                                <circle cx="10" cy="20" r="3" fill="#E8ECF4" />
                                                <circle cx="34" cy="20" r="2.5" fill="#D93878" />
                                                <circle cx="54" cy="20" r="4" fill="none" stroke="#D93878" strokeWidth="1.5" />
                                            </svg>
                                        ) : expedition.category === 'stellar_death' ? (
                                            <svg viewBox="0 0 64 40" className="h-10 w-16 shrink-0" aria-hidden="true">
                                                <circle
                                                    cx="32"
                                                    cy="20"
                                                    r="16"
                                                    fill="none"
                                                    stroke="#D93878"
                                                    strokeOpacity="0.65"
                                                    strokeDasharray="4 3"
                                                    strokeWidth="1.5"
                                                />
                                                <circle
                                                    cx="32"
                                                    cy="20"
                                                    r="9"
                                                    fill="#FF5C9E"
                                                    fillOpacity="0.2"
                                                    stroke="#F59E0B"
                                                    strokeWidth="1.2"
                                                />
                                                <circle cx="32" cy="20" r="2.8" fill="#FFF3D6" />
                                            </svg>
                                        ) : (
                                            <svg viewBox="0 0 64 40" className="h-10 w-16 shrink-0" aria-hidden="true">
                                                <circle
                                                    cx="32"
                                                    cy="20"
                                                    r="17"
                                                    fill="none"
                                                    stroke="#2AD1A3"
                                                    strokeOpacity="0.55"
                                                    strokeWidth="1.5"
                                                />
                                                <circle
                                                    cx="32"
                                                    cy="20"
                                                    r="9"
                                                    fill="none"
                                                    stroke="rgba(232,236,244,0.3)"
                                                    strokeDasharray="2 3"
                                                />
                                                <circle cx="32" cy="20" r="2.5" fill="#FFF3D6" />
                                            </svg>
                                        )}

                                        <span
                                            className={`border bg-chamber/90 px-2.5 py-0.5 font-mono text-xs ${ACCENT_DARK_BADGE[expedition.accent]}`}
                                        >
                                            {pickLocale(EXPEDITION_CATEGORY_LABELS[expedition.category], locale)}
                                        </span>
                                    </div>

                                    <span className="relative z-10 font-mono text-xs text-starlight/75">
                                        ~{expedition.estimated_minutes} min
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col justify-between p-6">
                                    <div>
                                        <h2
                                            className={`font-editorial text-2xl font-bold tracking-tight text-ink sm:text-3xl ${ACCENT_HOVER_TITLE[expedition.accent]}`}
                                        >
                                            {pickLocale(expedition.title, locale)}
                                        </h2>

                                        {expedition.tagline && (
                                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                                {pickLocale(expedition.tagline, locale)}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                        <span>
                                            {expedition.waypoints_count ?? 0}{' '}
                                            {locale === 'pt' ? 'paradas' : 'waypoints'}
                                            {expedition.target_object
                                                ? ` · ${pickLocale(expedition.target_object.name, locale)}`
                                                : ''}
                                        </span>
                                        <span
                                            className={`font-medium transition-transform group-hover:translate-x-0.5 ${ACCENT_LINK[expedition.accent]}`}
                                        >
                                            {locale === 'pt' ? 'Embarcar →' : 'Launch →'}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </section>
            </main>
        </AppLayout>
    );
}