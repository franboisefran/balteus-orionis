import { Head, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    GLOSSARY_CATEGORY_LABELS,
    GLOSSARY_ENTRIES,
    type GlossaryCategory,
} from '../../lib/glossaryTerms';
import type { Locale, SharedPageProps } from '../../lib/i18n';
import { normalizeSearchText } from '../../lib/search';

const CATEGORY_ORDER: GlossaryCategory[] = ['coordinates', 'photometry', 'physics', 'worlds'];

export default function LearnGlossary() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const [filter, setFilter] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | 'all'>('all');
    const [selectedLetter, setSelectedLetter] = useState<string>('all');

    const sortedTerms = useMemo(
        () =>
            [...GLOSSARY_ENTRIES].sort((a, b) =>
                a.term[locale].localeCompare(
                    b.term[locale],
                    locale === 'pt' ? 'pt-BR' : 'en-US',
                ),
            ),
        [locale],
    );

    const categoryCounts = useMemo(() => {
        const counts = new Map<GlossaryCategory, number>();
        for (const entry of GLOSSARY_ENTRIES) {
            counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
        }
        return counts;
    }, []);

    const categoryFiltered = useMemo(
        () =>
            selectedCategory === 'all'
                ? sortedTerms
                : sortedTerms.filter((entry) => entry.category === selectedCategory),
        [sortedTerms, selectedCategory],
    );

    const availableLetters = useMemo(() => {
        const set = new Set<string>();
        for (const entry of categoryFiltered) {
            const first = normalizeSearchText(entry.term[locale]).charAt(0).toUpperCase();
            if (first) set.add(first);
        }
        return Array.from(set).sort();
    }, [categoryFiltered, locale]);

    const visible = useMemo(() => {
        const q = normalizeSearchText(filter.trim());

        return categoryFiltered.filter((entry) => {
            if (selectedLetter !== 'all') {
                const first = normalizeSearchText(entry.term[locale]).charAt(0).toUpperCase();
                if (first !== selectedLetter) return false;
            }

            if (q !== '') {
                const categoryLabels = GLOSSARY_CATEGORY_LABELS[entry.category];
                const haystack = normalizeSearchText(
                    [
                        entry.term.pt,
                        entry.term.en,
                        entry.definition.pt,
                        entry.definition.en,
                        entry.symbol ?? '',
                        categoryLabels.pt,
                        categoryLabels.en,
                    ].join(' '),
                );
                if (!haystack.includes(q)) return false;
            }

            return true;
        });
    }, [categoryFiltered, filter, selectedLetter, locale]);

    const hasActiveFilters =
        filter.trim() !== '' || selectedLetter !== 'all' || selectedCategory !== 'all';

    const clearFilters = () => {
        setFilter('');
        setSelectedCategory('all');
        setSelectedLetter('all');
    };

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Glossário · Caderno' : 'Glossary · Field Guide'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                        <span>
                            05 ·{' '}
                            {locale === 'pt'
                                ? 'Vocabulário do observatório'
                                : 'Observatory vocabulary'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt' ? 'Glossário astronômico' : 'Astronomical glossary'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? 'Os termos, siglas e unidades que aparecem nos 150 astros do Atlas, em Gênese e nas Expedições — explicados direto ao ponto'
                            : 'The terms, acronyms, and units appearing across all 150 Atlas objects, Genesis, and Expeditions — explained without fluff'}
                    </p>
                </header>

                <section
                    aria-label={locale === 'pt' ? 'Filtros do glossário' : 'Glossary filters'}
                    className="mt-8 space-y-4 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 sm:max-w-md">
                            <label htmlFor="glossary-filter" className="sr-only">
                                {locale === 'pt' ? 'Filtrar glossário' : 'Filter glossary'}
                            </label>
                            <input
                                id="glossary-filter"
                                type="search"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                placeholder={
                                    locale === 'pt'
                                        ? 'Filtrar termo, símbolo ou definição (ex.: redshift, Roche, VLBI)...'
                                        : 'Filter term, symbol, or definition (e.g. redshift, Roche, VLBI)...'
                                }
                                className="w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                            <span>
                                {locale === 'pt'
                                    ? `${visible.length} de ${GLOSSARY_ENTRIES.length} termos`
                                    : `${visible.length} of ${GLOSSARY_ENTRIES.length} terms`}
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

                    {/* Filtro por tema */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-ink/15 pt-3 font-mono text-[11px]">
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedCategory('all');
                                setSelectedLetter('all');
                            }}
                            className={`cursor-pointer border-2 px-2.5 py-1 transition-colors ${
                                selectedCategory === 'all'
                                    ? 'border-ink bg-ink font-semibold text-cream'
                                    : 'border-ink/35 bg-cream text-ink hover:border-ink'
                            }`}
                        >
                            {locale === 'pt' ? 'Todos' : 'All'} ({GLOSSARY_ENTRIES.length})
                        </button>
                        {CATEGORY_ORDER.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => {
                                    setSelectedCategory(cat);
                                    setSelectedLetter('all');
                                }}
                                className={`cursor-pointer border-2 px-2.5 py-1 transition-colors ${
                                    selectedCategory === cat
                                        ? 'border-ink bg-emerald font-semibold text-ink shadow-brutal-sm'
                                        : 'border-ink/35 bg-cream text-ink hover:border-ink'
                                }`}
                            >
                                {GLOSSARY_CATEGORY_LABELS[cat][locale]} (
                                {categoryCounts.get(cat) ?? 0})
                            </button>
                        ))}
                    </div>

                    {/* Índice A–Z */}
                    <div className="flex flex-wrap items-center gap-1.5 border-t border-ink/15 pt-3">
                        <button
                            type="button"
                            onClick={() => setSelectedLetter('all')}
                            className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                selectedLetter === 'all'
                                    ? 'border-ink bg-ink font-semibold text-cream'
                                    : 'border-ink/30 bg-cream text-ink hover:border-ink'
                            }`}
                        >
                            A–Z
                        </button>
                        {availableLetters.map((letter) => (
                            <button
                                key={letter}
                                type="button"
                                onClick={() => setSelectedLetter(letter)}
                                className={`min-w-7 cursor-pointer border px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                                    selectedLetter === letter
                                        ? 'border-raspberry bg-raspberry text-cream'
                                        : 'border-ink/30 bg-cream text-ink hover:border-ink'
                                }`}
                            >
                                {letter}
                            </button>
                        ))}
                    </div>
                </section>

                {visible.length === 0 ? (
                    <div className="mt-8 border-2 border-ink bg-paper p-8 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        <p>
                            {locale === 'pt'
                                ? 'Nenhum termo encontrado para essa busca'
                                : 'No glossary terms matched your filter'}
                        </p>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-3 cursor-pointer border-2 border-ink bg-cream px-3 py-1.5 font-semibold text-ink hover:bg-ink hover:text-cream"
                        >
                            {locale === 'pt' ? 'Limpar filtros' : 'Clear filters'}
                        </button>
                    </div>
                ) : (
                    <dl className="mt-8 grid gap-4 md:grid-cols-2">
                        {visible.map((entry) => (
                            <div
                                key={entry.term.en}
                                className="flex flex-col justify-between border-2 border-ink bg-paper p-5 shadow-brutal-sm"
                            >
                                <div>
                                    <div className="flex items-baseline justify-between gap-3">
                                        <dt className="font-editorial text-xl font-bold text-ink">
                                            {entry.term[locale]}
                                        </dt>
                                        {entry.symbol && (
                                            <span className="shrink-0 border border-ink/25 bg-cream px-2 py-0.5 font-mono text-xs text-raspberry">
                                                {entry.symbol}
                                            </span>
                                        )}
                                    </div>
                                    <dd className="mt-2.5 text-sm leading-relaxed text-muted">
                                        {entry.definition[locale]}
                                    </dd>
                                </div>

                                <p className="mt-4 border-t border-ink/10 pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/80">
                                    {GLOSSARY_CATEGORY_LABELS[entry.category][locale]}
                                </p>
                            </div>
                        ))}
                    </dl>
                )}
            </main>
        </AppLayout>
    );
}