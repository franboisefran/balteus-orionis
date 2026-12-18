import { Head, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState, type SyntheticEvent } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../../lib/i18n';

type GallerySource = 'nasa' | 'eso' | 'esa' | 'asia' | 'south';
type EraFilter = 'all' | 'recent' | 'jwst_early' | 'classic';
type GallerySort = 'relevance' | 'newest' | 'oldest';

interface GalleryItem {
    id: string;
    title: string;
    description: string;
    source_label: string;
    date_created: string | null;
    thumb_url: string;
    details_url: string;
}

const SOURCE_CONFIG: Record<
    GallerySource,
    {
        label: Record<Locale, string>;
        region: Record<Locale, string>;
        defaultQuery: string;
        presets: string[];
    }
> = {
    nasa: {
        label: { pt: 'NASA · EUA', en: 'NASA · USA' },
        region: { pt: 'Hubble · Webb · Chandra · SDO', en: 'Hubble · Webb · Chandra · SDO' },
        defaultQuery: 'nebula',
        presets: [
            'Hubble Nebula',
            'Chandra X-ray',
            'James Webb',
            'Andromeda Galaxy',
            'Solar Dynamics Observatory',
            'Crab Nebula',
        ],
    },
    eso: {
        label: { pt: 'ESO · Atacama', en: 'ESO · Atacama' },
        region: { pt: 'VLT · ALMA · ELT (Atacama)', en: 'VLT · ALMA · ELT (Atacama)' },
        defaultQuery: 'nebula',
        presets: [
            'Carina Nebula',
            'Milky Way Paranal',
            'ALMA protoplanetary disk',
            'Orion Nebula VLT',
            'Tarantula Nebula',
            'Black hole EHT',
            'Supernova remnant',
        ],
    },
    esa: {
        label: { pt: 'ESA · Europa', en: 'ESA · Europe' },
        region: { pt: 'Euclid · Gaia · Webb · Hubble', en: 'Euclid · Gaia · Webb · Hubble' },
        defaultQuery: 'galaxy',
        presets: [
            'Euclid galaxy',
            'Webb Nebula',
            'Gaia Milky Way',
            'Horsehead Nebula',
            'Sombrero Galaxy',
            'Pillars of Creation',
        ],
    },
    asia: {
        label: { pt: 'Japão · Índia · China', en: 'Japan · India · China' },
        region: { pt: 'Subaru · JAXA · ISRO · FAST', en: 'Subaru · JAXA · ISRO · FAST' },
        defaultQuery: 'Subaru Telescope',
        presets: [
            'Subaru Telescope galaxy',
            'JAXA XRISM',
            'JAXA Hinode',
            'ISRO Aditya-L1',
            'ISRO AstroSat',
            'FAST radio telescope',
            'NAOJ ALMA',
        ],
    },
    south: {
        label: { pt: 'África do Sul · Austrália · Brasil', en: 'South Africa · Australia · Brazil' },
        region: { pt: 'MeerKAT · ASKAP · LNA · SOAR', en: 'MeerKAT · ASKAP · LNA · SOAR' },
        defaultQuery: 'MeerKAT telescope',
        presets: [
            'MeerKAT Milky Way',
            'Southern African Large Telescope',
            'ASKAP radio telescope',
            'Parkes radio telescope',
            'Observatório Pico dos Dias',
            'SOAR telescope',
            'INPE Brasil',
        ],
    },
};

const ERA_OPTIONS: Array<{
    value: EraFilter;
    label: Record<Locale, string>;
    yearStart?: number;
    yearEnd?: number;
}> = [
    { value: 'all', label: { pt: 'Todos os anos', en: 'All years' } },
    { value: 'recent', label: { pt: '2024–2026', en: '2024–2026' }, yearStart: 2024 },
    {
        value: 'jwst_early',
        label: { pt: '2020–2023', en: '2020–2023' },
        yearStart: 2020,
        yearEnd: 2023,
    },
    { value: 'classic', label: { pt: 'Clássicos (< 2020)', en: 'Classics (< 2020)' }, yearEnd: 2019 },
];

const SORT_OPTIONS: Array<{
    value: GallerySort;
    label: Record<Locale, string>;
}> = [
    { value: 'relevance', label: { pt: 'Relevância', en: 'Relevance' } },
    { value: 'newest', label: { pt: 'Mais recentes', en: 'Newest' } },
    { value: 'oldest', label: { pt: 'Mais antigos', en: 'Oldest' } },
];

const EXTERNAL_ARCHIVES = [
    { name: 'ESO (Atacama)', url: 'https://www.eso.org/public/images/' },
    { name: 'ESA / Euclid & Webb', url: 'https://esawebb.org/images/' },
    { name: 'NAOJ / Subaru (JP)', url: 'https://subarutelescope.org/en/gallery/' },
    { name: 'ISRO (IN)', url: 'https://www.isro.gov.in/ImageGallery.html' },
    { name: 'SARAO / MeerKAT (ZA)', url: 'https://www.sarao.ac.za/media-releases/' },
    { name: 'CSIRO / ASKAP (AU)', url: 'https://www.csiro.au/en/about/facilities-collections/atnf' },
    { name: 'LNA (Brasil)', url: 'https://www.gov.br/lna/pt-br' },
];

const SKELETON_SLOTS = [0, 1, 2, 3, 4, 5];

export default function LearnGallery() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const [source, setSource] = useState<GallerySource>('nasa');
    const [inputQuery, setInputQuery] = useState('');
    const [activeTerm, setActiveTerm] = useState(SOURCE_CONFIG.nasa.defaultQuery);
    const [isDefaultFeed, setIsDefaultFeed] = useState(true);
    const [era, setEra] = useState<EraFilter>('all');
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [totalHits, setTotalHits] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [hasLoaded, setHasLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [resultFilter, setResultFilter] = useState('');
    const [sortBy, setSortBy] = useState<GallerySort>('relevance');

    const abortRef = useRef<AbortController | null>(null);

    const runSearch = async (
        nextSource: GallerySource,
        rawTerm: string,
        nextEra: EraFilter,
        nextPage = 1,
        append = false,
    ) => {
        const trimmed = rawTerm.trim();
        const usingDefault = trimmed === '';
        const clean = usingDefault ? SOURCE_CONFIG[nextSource].defaultQuery : trimmed;
        if (clean.length < 2) return;

        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        setLoading(true);
        setError(null);
        setActiveTerm(clean);
        setIsDefaultFeed(usingDefault);

        if (!append) {
            setItems([]);
            setTotalHits(null);
            setHasMore(false);
            setHasLoaded(false);
            setResultFilter('');
        }

        const qs = new URLSearchParams({
            source: nextSource,
            q: clean,
            page: String(nextPage),
        });

        if (nextSource === 'nasa') {
            const eraConfig = ERA_OPTIONS.find((opt) => opt.value === nextEra);
            if (eraConfig?.yearStart) qs.set('year_start', String(eraConfig.yearStart));
            if (eraConfig?.yearEnd) qs.set('year_end', String(eraConfig.yearEnd));
        }

        try {
            const response = await fetch(`/learn/gallery/search?${qs.toString()}`, {
                headers: { Accept: 'application/json' },
                signal: controller.signal,
            });
            const payload = await response.json().catch(() => null);

            if (controller.signal.aborted) return;

            if (!response.ok) {
                if (!append) setItems([]);
                setError(
                    payload?.message ??
                        (locale === 'pt'
                            ? 'Não foi possível consultar o acervo selecionado'
                            : 'Could not query the selected archive'),
                );
                return;
            }

            const fetched: GalleryItem[] = Array.isArray(payload?.items) ? payload.items : [];
            setItems((prev) => (append ? [...prev, ...fetched] : fetched));

            if (typeof payload?.total_hits === 'number') {
                setTotalHits(payload.total_hits);
            } else if (!append) {
                setTotalHits(null);
            }

            setPage(nextPage);
            setHasMore(Boolean(payload?.has_more));
        } catch {
            if (controller.signal.aborted) return;

            if (!append) setItems([]);
            setError(
                locale === 'pt'
                    ? 'Erro de rede ao consultar o banco de imagens'
                    : 'Network error while querying the image archive',
            );
        } finally {
            if (!controller.signal.aborted && abortRef.current === controller) {
                setLoading(false);
                setHasLoaded(true);
            }
        }
    };

    useEffect(() => {
        void runSearch('nasa', '', 'all', 1, false);

        return () => {
            abortRef.current?.abort();
        };
    }, []);

    const handleSourceSwitch = (nextSource: GallerySource) => {
        setSource(nextSource);
        setInputQuery('');
        setEra('all');
        void runSearch(nextSource, '', 'all', 1, false);
    };

    const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        void runSearch(source, inputQuery, era, 1, false);
    };

    const handleEraChange = (nextEra: EraFilter) => {
        setEra(nextEra);
        void runSearch(source, inputQuery, nextEra, 1, false);
    };

    const visibleItems = useMemo(() => {
        const needle = resultFilter.trim().toLowerCase();

        const filtered = needle
            ? items.filter((item) =>
                  [item.title, item.description, item.source_label, item.date_created ?? '']
                      .join(' ')
                      .toLowerCase()
                      .includes(needle),
              )
            : items;

        if (sortBy === 'relevance') return filtered;

        return [...filtered].sort((a, b) => {
            if (!a.date_created && !b.date_created) return 0;
            if (!a.date_created) return 1;
            if (!b.date_created) return -1;

            return sortBy === 'newest'
                ? b.date_created.localeCompare(a.date_created)
                : a.date_created.localeCompare(b.date_created);
        });
    }, [items, resultFilter, sortBy]);

    const activeSourceMeta = SOURCE_CONFIG[source];
    const isInitialLoading = loading && items.length === 0;

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Banco de imagens global · Caderno'
                        : 'Global image bank · Field Guide'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-amber-ink shadow-brutal-sm">
                        <span>04 · NASA · ESO · ESA · NAOJ · ISRO · FAST · MeerKAT · LNA</span>
                    </div>

                    <h1 className="mt-5 text-balance font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt'
                            ? 'Banco global de imagens astronômicas'
                            : 'Global astronomical image bank'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? 'O céu é observado em todos os continentes. Alterne entre acervos abertos dos EUA, Atacama, Europa, Ásia e Hemisfério Sul — ou pesquise qualquer objeto em inglês'
                            : 'The sky is observed from every continent. Switch between open archives from the US, Atacama, Europe, Asia, and the Southern Hemisphere'}
                    </p>
                </header>

                <section
                    data-surface="darkroom"
                    className="mt-8 border-2 border-ink bg-chamber p-5 text-starlight shadow-brutal-sm"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gridline pb-4">
                        <div className="flex flex-wrap gap-1.5">
                            {(Object.keys(SOURCE_CONFIG) as GallerySource[]).map((key) => {
                                const selected = source === key;
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => handleSourceSwitch(key)}
                                        className={`cursor-pointer border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                                            selected
                                                ? 'border-emerald bg-emerald font-bold text-chamber'
                                                : 'border-gridline bg-[#06080D] text-starlight/80 hover:border-emerald/60'
                                        }`}
                                    >
                                        {SOURCE_CONFIG[key].label[locale]}
                                    </button>
                                );
                            })}
                        </div>
                        <span className="ml-auto font-mono text-[11px] text-starlight/65">
                            {activeSourceMeta.region[locale]}
                        </span>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
                        <label htmlFor="gallery-search" className="sr-only">
                            {locale === 'pt' ? 'Buscar no acervo' : 'Search archive'}
                        </label>
                        <input
                            id="gallery-search"
                            type="search"
                            value={inputQuery}
                            onChange={(e) => setInputQuery(e.target.value)}
                            placeholder={
                                locale === 'pt'
                                    ? `Pesquisar em ${activeSourceMeta.label.pt} (ex.: ${activeSourceMeta.presets[0]})...`
                                    : `Search ${activeSourceMeta.label.en} (e.g. ${activeSourceMeta.presets[0]})...`
                            }
                            className="min-w-0 flex-1 border border-gridline bg-[#06080D] px-3 py-2 font-mono text-xs text-starlight placeholder:text-starlight/40 focus:border-emerald focus:outline-none"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="shrink-0 cursor-pointer border border-emerald bg-emerald px-4 py-2 font-mono text-xs font-bold text-chamber transition-opacity hover:opacity-90 disabled:opacity-50"
                        >
                            {loading
                                ? locale === 'pt'
                                    ? 'Buscando...'
                                    : 'Searching...'
                                : locale === 'pt'
                                  ? 'Pesquisar acervo'
                                  : 'Search archive'}
                        </button>
                    </form>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-starlight/50">
                                {locale === 'pt' ? 'Sugestões:' : 'Try:'}
                            </span>
                            {activeSourceMeta.presets.map((preset) => {
                                const isCurrent =
                                    !isDefaultFeed &&
                                    activeTerm.toLowerCase() === preset.toLowerCase();
                                return (
                                    <button
                                        key={preset}
                                        type="button"
                                        onClick={() => {
                                            setInputQuery(preset);
                                            void runSearch(source, preset, era, 1, false);
                                        }}
                                        className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                            isCurrent
                                                ? 'border-emerald text-emerald'
                                                : 'border-gridline bg-[#06080D] text-starlight/80 hover:border-emerald hover:text-emerald'
                                        }`}
                                    >
                                        {preset}
                                    </button>
                                );
                            })}
                        </div>

                        {source === 'nasa' && (
                            <div className="flex flex-wrap gap-1">
                                {ERA_OPTIONS.map((opt) => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => handleEraChange(opt.value)}
                                        className={`cursor-pointer border px-2 py-1 font-mono text-[10px] transition-colors ${
                                            era === opt.value
                                                ? 'border-raspberry bg-raspberry font-semibold text-paper'
                                                : 'border-gridline bg-[#06080D] text-starlight/70 hover:border-starlight/50'
                                        }`}
                                    >
                                        {opt.label[locale]}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gridline pt-3 font-mono text-[11px] text-starlight/65">
                        <span>
                            {isInitialLoading
                                ? locale === 'pt'
                                    ? `Consultando ${activeSourceMeta.label.pt}...`
                                    : `Querying ${activeSourceMeta.label.en}...`
                                : items.length > 0
                                  ? (() => {
                                        const formattedTotal =
                                            totalHits !== null
                                                ? totalHits.toLocaleString(
                                                      locale === 'pt' ? 'pt-BR' : 'en-US',
                                                  )
                                                : null;

                                        if (isDefaultFeed) {
                                            return locale === 'pt'
                                                ? `${activeSourceMeta.label.pt} · exibindo ${items.length} destaques${formattedTotal ? ` de ${formattedTotal} no acervo` : ' do acervo'}`
                                                : `${activeSourceMeta.label.en} · showing ${items.length} highlights${formattedTotal ? ` of ${formattedTotal} in archive` : ''}`;
                                        }

                                        return locale === 'pt'
                                            ? `${activeSourceMeta.label.pt} · exibindo ${items.length}${formattedTotal ? ` de ${formattedTotal}` : ''} registros para “${activeTerm}”`
                                            : `${activeSourceMeta.label.en} · showing ${items.length}${formattedTotal ? ` of ${formattedTotal}` : ''} records for “${activeTerm}”`;
                                    })()
                                  : activeSourceMeta.label[locale]}
                        </span>
                        <div className="flex flex-wrap gap-3">
                            {EXTERNAL_ARCHIVES.map((archive) => (
                                <a
                                    key={archive.name}
                                    href={archive.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-emerald hover:underline"
                                >
                                    {archive.name} ↗
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Barra de filtro local e ordenação nos resultados carregados */}
                {items.length > 0 && (
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 flex-1 items-center gap-2 sm:max-w-sm">
                            <label htmlFor="gallery-local-filter" className="sr-only">
                                {locale === 'pt'
                                    ? 'Filtrar resultados exibidos'
                                    : 'Filter loaded results'}
                            </label>
                            <input
                                id="gallery-local-filter"
                                type="search"
                                value={resultFilter}
                                onChange={(e) => setResultFilter(e.target.value)}
                                placeholder={
                                    locale === 'pt'
                                        ? `Filtrar nos ${items.length} carregados (ex.: 2025, JWST, VLT)...`
                                        : `Filter ${items.length} loaded (e.g. 2025, JWST, VLT)...`
                                }
                                className="w-full border-2 border-ink bg-paper px-3 py-1.5 font-mono text-xs text-ink placeholder:text-muted/75 transition-colors focus:border-raspberry focus:outline-none"
                            />
                            {resultFilter.trim() !== '' && (
                                <button
                                    type="button"
                                    onClick={() => setResultFilter('')}
                                    className="shrink-0 cursor-pointer font-mono text-[11px] text-raspberry hover:underline"
                                >
                                    {locale === 'pt' ? 'Limpar' : 'Clear'}
                                </button>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                            {SORT_OPTIONS.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setSortBy(option.value)}
                                    className={`cursor-pointer border-2 border-ink px-2.5 py-1 font-mono text-[11px] leading-tight transition-all ${
                                        sortBy === option.value
                                            ? 'bg-raspberry font-semibold text-paper shadow-brutal-sm'
                                            : 'bg-paper text-ink hover:-translate-y-0.5 hover:shadow-brutal-sm'
                                    }`}
                                >
                                    {option.label[locale]}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {error && (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-paper p-4 font-mono text-xs text-raspberry shadow-brutal-sm">
                        <span>{error}</span>
                        <button
                            type="button"
                            onClick={() => void runSearch(source, inputQuery, era, 1, false)}
                            className="shrink-0 cursor-pointer border-2 border-ink bg-cream px-3 py-1 font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
                        >
                            {locale === 'pt' ? 'Tentar novamente' : 'Try again'}
                        </button>
                    </div>
                )}

                {/* Estado de carregamento com skeletons enquanto a API responde */}
                {isInitialLoading && (
                    <div role="status" aria-live="polite" className="mt-6">
                        <div className="flex items-center gap-3 border-2 border-ink bg-paper px-4 py-3 font-mono text-xs text-ink shadow-brutal-sm">
                            <span
                                aria-hidden="true"
                                className="inline-block h-2.5 w-2.5 animate-ping rounded-full bg-emerald"
                            />
                            <span>
                                {locale === 'pt'
                                    ? `Carregando registros de ${activeSourceMeta.label.pt}...`
                                    : `Loading records from ${activeSourceMeta.label.en}...`}
                            </span>
                        </div>

                        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {SKELETON_SLOTS.map((slot) => (
                                <div
                                    key={slot}
                                    className="animate-pulse overflow-hidden border-2 border-ink bg-paper shadow-brutal-sm"
                                >
                                    <div className="aspect-4/3 border-b-2 border-ink bg-chamber/85" />
                                    <div className="space-y-2.5 p-4">
                                        <div className="flex justify-between gap-4">
                                            <div className="h-2.5 w-28 bg-ink/15" />
                                            <div className="h-2.5 w-14 bg-ink/10" />
                                        </div>
                                        <div className="h-4 w-4/5 bg-ink/20" />
                                        <div className="h-3 w-full bg-ink/10" />
                                        <div className="h-3 w-2/3 bg-ink/10" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {hasLoaded && !loading && !error && items.length === 0 && (
                    <p className="mt-6 border-2 border-ink bg-paper p-6 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        {locale === 'pt'
                            ? 'Nenhum registro encontrado com esse termo neste acervo. Tente um termo em inglês ou troque de agência acima'
                            : 'No records matched this query in the selected archive. Try another term or switch agencies above'}
                    </p>
                )}

                {hasLoaded && !loading && !error && items.length > 0 && visibleItems.length === 0 && (
                    <p className="mt-6 border-2 border-ink bg-paper p-6 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        {locale === 'pt'
                            ? `Nenhuma das ${items.length} imagens carregadas contém “${resultFilter}”`
                            : `None of the ${items.length} loaded images match “${resultFilter}”`}
                    </p>
                )}

                {visibleItems.length > 0 && (
                    <section className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {visibleItems.map((item) => (
                            <a
                                key={`${item.id}-${item.thumb_url}`}
                                href={item.details_url}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex flex-col overflow-hidden border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                            >
                                <div className="relative aspect-4/3 overflow-hidden border-b-2 border-ink bg-chamber">
                                    <img
                                        src={item.thumb_url}
                                        alt={item.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex flex-1 flex-col justify-between p-4">
                                    <div>
                                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted">
                                            <span className="truncate">{item.source_label}</span>
                                            {item.date_created && (
                                                <span className="shrink-0">
                                                    {item.date_created}
                                                </span>
                                            )}
                                        </div>
                                        <h2 className="mt-1.5 font-display text-sm font-bold text-ink group-hover:text-raspberry">
                                            {item.title}
                                        </h2>
                                        {item.description && (
                                            <p className="mt-1.5 text-xs leading-relaxed text-muted">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>
                                    <p className="mt-3 font-mono text-[11px] font-medium text-cobalt">
                                        {locale === 'pt'
                                            ? 'Abrir ficha & licença oficial ↗'
                                            : 'Open official record & license ↗'}
                                    </p>
                                </div>
                            </a>
                        ))}
                    </section>
                )}

                {hasMore && (
                    <div className="mt-8 flex justify-center">
                        <button
                            type="button"
                            disabled={loading}
                            onClick={() => void runSearch(source, inputQuery, era, page + 1, true)}
                            className="cursor-pointer border-2 border-ink bg-paper px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-cream disabled:opacity-50"
                        >
                            {loading
                                ? locale === 'pt'
                                    ? 'Carregando...'
                                    : 'Loading...'
                                : locale === 'pt'
                                  ? 'Carregar mais imagens +'
                                  : 'Load more images +'}
                        </button>
                    </div>
                )}
            </main>
        </AppLayout>
    );
}