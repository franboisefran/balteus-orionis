import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatLifespan,
    formatNumber,
    lowercaseFirst,
    pickLocale,
    STELLAR_REMNANT_LABELS,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import { normalizeSearchText } from '../../lib/search';
import { getStageDotStyle } from '../../lib/stellarVisuals';
import type { StellarModel, StellarRemnant } from '../../types/domain';

type MassFilter = 'all' | 'low' | 'solar' | 'massive';

interface GenesisIndexProps {
    models: StellarModel[];
}

export default function GenesisIndex({ models }: GenesisIndexProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const [query, setQuery] = useState('');
    const [selectedRemnant, setSelectedRemnant] = useState<StellarRemnant | 'all'>('all');
    const [selectedMass, setSelectedMass] = useState<MassFilter>('all');

    const availableRemnants = useMemo(() => {
        const counts = new Map<StellarRemnant, number>();
        for (const model of models) {
            counts.set(model.final_remnant, (counts.get(model.final_remnant) ?? 0) + 1);
        }
        return Array.from(counts.entries());
    }, [models]);

    const filteredModels = useMemo(() => {
        const q = normalizeSearchText(query.trim());

        return models.filter((model) => {
            if (selectedRemnant !== 'all' && model.final_remnant !== selectedRemnant) {
                return false;
            }

            const mass = Number(model.initial_mass_solar);
            if (selectedMass === 'low' && !(mass < 1)) return false;
            if (selectedMass === 'solar' && !(mass >= 1 && mass <= 8)) return false;
            if (selectedMass === 'massive' && !(mass > 8)) return false;

            if (q !== '') {
                const remnantLabel = STELLAR_REMNANT_LABELS[model.final_remnant];
                const haystack = normalizeSearchText(
                    [
                        model.slug,
                        model.name.pt,
                        model.name.en,
                        model.summary?.pt ?? '',
                        model.summary?.en ?? '',
                        remnantLabel?.pt ?? '',
                        remnantLabel?.en ?? '',
                    ].join(' '),
                );
                if (!haystack.includes(q)) return false;
            }

            return true;
        });
    }, [models, query, selectedRemnant, selectedMass]);

    const hasActiveFilters =
        query.trim() !== '' || selectedRemnant !== 'all' || selectedMass !== 'all';

    const clearFilters = () => {
        setQuery('');
        setSelectedRemnant('all');
        setSelectedMass('all');
    };

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Gênese' : 'Genesis'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-amber-ink shadow-brutal-sm">
                        <span>ε ORI · Alnilam</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Gênese' : 'Genesis'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Nascimento, fusão e destino final de estrelas reais segundo a massa inicial'
                            : 'Birth, fusion, and final fate of real stars shaped by initial mass'}
                    </p>
                </header>

                <section
                    aria-label={locale === 'pt' ? 'Filtros de Gênese' : 'Genesis filters'}
                    className="mt-8 space-y-4 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 sm:max-w-md">
                            <label htmlFor="genesis-search" className="sr-only">
                                {locale === 'pt' ? 'Buscar modelo estelar' : 'Search stellar model'}
                            </label>
                            <input
                                id="genesis-search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={
                                    locale === 'pt'
                                        ? 'Buscar estrela, destino ou massa (ex.: Rigel, pulsar, anã)...'
                                        : 'Search star, fate, or mass (e.g. Rigel, pulsar, dwarf)...'
                                }
                                className="w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-amber-ink focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                            <span>
                                {locale === 'pt'
                                    ? `${filteredModels.length} de ${models.length} modelos`
                                    : `${filteredModels.length} of ${models.length} models`}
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
                            {locale === 'pt' ? 'Destino:' : 'Remnant:'}
                        </span>
                        <button
                            type="button"
                            onClick={() => setSelectedRemnant('all')}
                            className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                selectedRemnant === 'all'
                                    ? 'border-ink bg-ink font-semibold text-cream'
                                    : 'border-ink/30 bg-cream text-ink hover:border-ink'
                            }`}
                        >
                            {locale === 'pt' ? 'Todos' : 'All'} ({models.length})
                        </button>
                        {availableRemnants.map(([remnant, count]) => (
                            <button
                                key={remnant}
                                type="button"
                                onClick={() => setSelectedRemnant(remnant)}
                                className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                    selectedRemnant === remnant
                                        ? 'border-ink bg-ink font-semibold text-cream'
                                        : 'border-ink/30 bg-cream text-ink hover:border-ink'
                                }`}
                            >
                                {STELLAR_REMNANT_LABELS[remnant]?.[locale] ?? remnant} ({count})
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                            {locale === 'pt' ? 'Massa:' : 'Mass:'}
                        </span>
                        {(
                            [
                                { id: 'all', label: { pt: 'Qualquer', en: 'Any' } },
                                { id: 'low', label: { pt: '< 1 M☉', en: '< 1 M☉' } },
                                { id: 'solar', label: { pt: '1 – 8 M☉', en: '1 – 8 M☉' } },
                                { id: 'massive', label: { pt: '> 8 M☉', en: '> 8 M☉' } },
                            ] as const
                        ).map((option) => (
                            <button
                                key={option.id}
                                type="button"
                                onClick={() => setSelectedMass(option.id)}
                                className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                    selectedMass === option.id
                                        ? 'border-amber-ink bg-amber-ink font-semibold text-cream'
                                        : 'border-ink/30 bg-cream text-ink hover:border-ink'
                                }`}
                            >
                                {option.label[locale]}
                            </button>
                        ))}
                    </div>
                </section>

                {filteredModels.length === 0 && (
                    <div className="mt-8 border-2 border-ink bg-paper p-8 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        <p>
                            {locale === 'pt'
                                ? 'Nenhum modelo estelar corresponde aos filtros atuais'
                                : 'No stellar models match the current filters'}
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

                <section className="mt-8 grid gap-6 md:grid-cols-2">
                    {filteredModels.map((model) => {
                        const stages = model.evolution_stages ?? [];
                        const heroImage = model.reference_object?.hero_image_path ?? null;

                        return (
                            <Link
                                key={model.id}
                                href={`/genesis/${model.slug}`}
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

                                    <div className="relative z-10 flex items-center gap-2.5">
                                        {stages.map((stage, idx) => (
                                            <div key={stage.id} className="flex items-center gap-2.5">
                                                <span
                                                    title={pickLocale(stage.title, locale)}
                                                    className="inline-block h-4 w-4 rounded-full"
                                                    style={getStageDotStyle(stage)}
                                                />
                                                {idx < stages.length - 1 && (
                                                    <span className="h-px w-6 bg-starlight/30" />
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    <span className="relative z-10 border border-amber/70 bg-chamber/90 px-2.5 py-0.5 font-mono text-xs text-amber">
                                        {formatNumber(model.initial_mass_solar, locale)} M☉
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col justify-between p-6">
                                    <div>
                                        <p className="font-mono text-xs text-muted">
                                            {locale === 'pt' ? 'Destino' : 'Remnant'}:{' '}
                                            {lowercaseFirst(
                                                pickLocale(STELLAR_REMNANT_LABELS[model.final_remnant], locale),
                                            )}
                                        </p>

                                        <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-ink group-hover:text-amber-ink sm:text-3xl">
                                            {pickLocale(model.name, locale)}
                                        </h2>

                                        {model.summary && (
                                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                                {pickLocale(model.summary, locale)}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                        <span>
                                            {locale === 'pt' ? 'Vida útil' : 'Lifespan'}:{' '}
                                            {formatLifespan(model.lifespan_myr, locale)}
                                        </span>
                                        <span className="font-medium text-amber-ink transition-transform group-hover:translate-x-0.5">
                                            {locale === 'pt' ? 'Abrir trilha →' : 'Open track →'}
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