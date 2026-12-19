import { Head, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../../lib/i18n';
import { normalizeSearchText } from '../../lib/search';

interface GlossaryEntry {
    term: Record<Locale, string>;
    symbol?: string;
    definition: Record<Locale, string>;
}

const TERMS: GlossaryEntry[] = [
    {
        term: { pt: 'Ascensão Reta e Declinação (RA/DEC)', en: 'Right Ascension & Declination (RA/DEC)' },
        symbol: 'α / δ',
        definition: {
            pt: 'O sistema de coordenadas do céu (ICRS), equivalente à longitude e latitude da Terra projetadas na esfera celeste',
            en: 'The sky’s coordinate grid (ICRS), equivalent to Earth’s longitude and latitude projected onto the celestial sphere',
        },
    },
    {
        term: { pt: 'Ano-luz', en: 'Light-year' },
        symbol: 'ly',
        definition: {
            pt: 'Unidade de distância (não de tempo): o espaço que a luz percorre no vácuo em um ano (~9,46 trilhões de km)',
            en: 'A unit of distance (not time): how far light travels through a vacuum in one year (~9.46 trillion km)',
        },
    },
    {
        term: { pt: 'Unidade Astronômica', en: 'Astronomical Unit' },
        symbol: 'UA / AU',
        definition: {
            pt: 'Distância média entre a Terra e o Sol (~149,6 milhões de km), usada para escalas dentro de sistemas planetários e horizontes de buracos negros gigantes',
            en: 'Average Earth–Sun distance (~149.6 million km), used for planetary-system scales and ultramassive black hole horizons',
        },
    },
    {
        term: { pt: 'Magnitude aparente', en: 'Apparent magnitude' },
        symbol: 'mᵥ',
        definition: {
            pt: 'Escala logarítmica invertida de brilho visto da Terra: quanto menor (ou mais negativo) o número, mais brilhante o objeto. O olho nu alcança até ~6',
            en: 'An inverted logarithmic brightness scale as seen from Earth: lower (or negative) numbers mean brighter objects. The naked eye reaches about ~6',
        },
    },
    {
        term: { pt: 'Paralaxe', en: 'Parallax' },
        symbol: 'mas',
        definition: {
            pt: 'Pequeno deslocamento aparente de uma estrela próxima quando a Terra muda de lado na órbita ao redor do Sol — permite medir distâncias diretamente por trigonometria',
            en: 'Tiny apparent shift of a nearby star as Earth orbits the Sun — letting astronomers measure distances directly by trigonometry',
        },
    },
    {
        term: { pt: 'Desvio para o vermelho (Redshift)', en: 'Redshift' },
        symbol: 'z',
        definition: {
            pt: 'Estiramento do comprimento de onda da luz causado pela expansão do Universo. Quanto maior z, mais distante e mais jovem era o Universo quando a luz partiu',
            en: 'Stretching of light’s wavelength caused by cosmic expansion. Higher z means farther away and further back in cosmic time',
        },
    },
    {
        term: { pt: 'Campo de Visão (FOV)', en: 'Field of View (FOV)' },
        symbol: '°',
        definition: {
            pt: 'Largura angular do recorte do céu exibido na imagem. Para comparação, a Lua cheia ocupa cerca de 0,5° no céu',
            en: 'Angular width of the sky patch shown in an image. For reference, the full Moon spans roughly 0.5° across',
        },
    },
    {
        term: { pt: 'FITS & HiPS', en: 'FITS & HiPS' },
        symbol: 'CDS',
        definition: {
            pt: 'FITS é o formato científico padrão de imagens astronômicas (guarda fluxo real e coordenadas); HiPS é o mosaico hierárquico usado pelo CDS para recortar qualquer ponto do céu',
            en: 'FITS is the scientific standard for astronomical imagery (preserving real flux and coordinates); HiPS is the hierarchical sky tiling used by CDS',
        },
    },
    {
        term: { pt: 'Raio de Schwarzschild', en: 'Schwarzschild radius' },
        symbol: 'rₛ',
        definition: {
            pt: 'O raio do horizonte de eventos de um buraco negro sem rotação — a fronteira a partir da qual a velocidade de escape supera a da luz',
            en: 'The event-horizon radius of a non-rotating black hole — the boundary where escape velocity exceeds the speed of light',
        },
    },
    {
        term: { pt: 'Massa Solar & Raio Solar', en: 'Solar Mass & Solar Radius' },
        symbol: 'M☉/R☉',
        definition: {
            pt: 'Réguas padrão da astrofísica baseadas no nosso Sol (1 M☉ ≈ 1,99 × 10³⁰ kg; 1 R☉ ≈ 696.340 km)',
            en: 'Standard astrophysical yardsticks anchored to our Sun (1 M☉ ≈ 1.99 × 10³⁰ kg; 1 R☉ ≈ 696,340 km)',
        },
    },
];

export default function LearnGlossary() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const [filter, setFilter] = useState('');
    const [selectedLetter, setSelectedLetter] = useState<string>('all');

    const sortedTerms = useMemo(
        () =>
            [...TERMS].sort((a, b) =>
                a.term[locale].localeCompare(
                    b.term[locale],
                    locale === 'pt' ? 'pt-BR' : 'en-US',
                ),
            ),
        [locale],
    );

    const availableLetters = useMemo(() => {
        const set = new Set<string>();
        for (const entry of sortedTerms) {
            const first = normalizeSearchText(entry.term[locale]).charAt(0).toUpperCase();
            if (first) set.add(first);
        }
        return Array.from(set).sort();
    }, [sortedTerms, locale]);

    const visible = useMemo(() => {
        const q = normalizeSearchText(filter.trim());

        return sortedTerms.filter((entry) => {
            if (selectedLetter !== 'all') {
                const first = normalizeSearchText(entry.term[locale]).charAt(0).toUpperCase();
                if (first !== selectedLetter) return false;
            }

            if (q !== '') {
                const haystack = normalizeSearchText(
                    [
                        entry.term.pt,
                        entry.term.en,
                        entry.definition.pt,
                        entry.definition.en,
                        entry.symbol ?? '',
                    ].join(' '),
                );
                if (!haystack.includes(q)) return false;
            }

            return true;
        });
    }, [sortedTerms, filter, selectedLetter, locale]);

    const hasActiveFilters = filter.trim() !== '' || selectedLetter !== 'all';

    const clearFilters = () => {
        setFilter('');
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
                            ? 'Os termos, siglas e unidades que aparecem nas fichas do Atlas, em Gênese e nas Expedições — explicados direto ao ponto'
                            : 'The terms, acronyms, and units appearing across Atlas, Genesis, and Expeditions — explained without fluff'}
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
                                        ? 'Filtrar termo, símbolo ou definição (ex.: redshift, FITS, rₛ)...'
                                        : 'Filter term, symbol, or definition (e.g. redshift, FITS, rₛ)...'
                                }
                                className="w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                            <span>
                                {locale === 'pt'
                                    ? `${visible.length} de ${TERMS.length} termos`
                                    : `${visible.length} of ${TERMS.length} terms`}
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
                            {locale === 'pt' ? 'Todos' : 'All'}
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
                                className="border-2 border-ink bg-paper p-5 shadow-brutal-sm"
                            >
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
                        ))}
                    </dl>
                )}
            </main>
        </AppLayout>
    );
}