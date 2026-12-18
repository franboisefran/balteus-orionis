import { Head, usePage } from '@inertiajs/react';
import { useEffect, useState, type SyntheticEvent } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../../lib/i18n';

interface NasaGalleryItem {
    nasa_id: string;
    title: string;
    description: string;
    center: string;
    date_created: string | null;
    thumb_url: string;
    details_url: string;
}

const PRESET_QUERIES = [
    'James Webb Nebula',
    'Orion Nebula',
    'Carina Nebula',
    'Andromeda Galaxy',
    'Black Hole',
    'Supernova Remnant',
    'Solar Dynamics Observatory',
];

const EXTERNAL_ARCHIVES = [
    { name: 'ESA / Webb', url: 'https://esawebb.org/images/' },
    { name: 'ESA / Hubble', url: 'https://esahubble.org/images/' },
    { name: 'ESO Public Images', url: 'https://www.eso.org/public/images/' },
    { name: 'NOIRLab Gallery', url: 'https://noirlab.edu/public/images/' },
];

export default function LearnGallery() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const [query, setQuery] = useState('James Webb Nebula');
    const [items, setItems] = useState<NasaGalleryItem[]>([]);
    const [totalHits, setTotalHits] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const runSearch = async (term: string) => {
        const clean = term.trim();
        if (clean.length < 2) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `/learn/gallery/search?q=${encodeURIComponent(clean)}`,
                { headers: { Accept: 'application/json' } },
            );
            const payload = await response.json().catch(() => null);

            if (!response.ok) {
                setItems([]);
                setError(
                    payload?.message ??
                        (locale === 'pt'
                            ? 'Não foi possível buscar na NASA Image Library.'
                            : 'Could not query NASA Image Library.'),
                );
                return;
            }

            setItems(Array.isArray(payload?.items) ? payload.items : []);
            setTotalHits(typeof payload?.total_hits === 'number' ? payload.total_hits : 0);
        } catch {
            setItems([]);
            setError(
                locale === 'pt'
                    ? 'Erro de rede ao consultar o banco da NASA.'
                    : 'Network error while querying NASA image bank.',
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void runSearch('James Webb Nebula');
    }, []);

    const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        void runSearch(query);
    };

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Banco de imagens oficiais · Caderno' : 'Official image bank · Field Guide'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-amber-ink shadow-brutal-sm">
                        <span>04 · NASA Image & Video Library API</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt' ? 'Banco de imagens oficiais' : 'Official image bank'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? 'Pesquise ao vivo no acervo público da NASA (use termos em inglês para mais resultados) ou abra os arquivos em alta resolução do Webb, Hubble e ESO.'
                            : 'Search NASA’s public archive live or jump straight into full-resolution open galleries from Webb, Hubble, and ESO.'}
                    </p>
                </header>

                <section
                    data-surface="darkroom"
                    className="mt-8 border-2 border-ink bg-chamber p-5 text-starlight shadow-brutal-sm"
                >
                    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
                        <label htmlFor="nasa-search" className="sr-only">
                            {locale === 'pt' ? 'Buscar na NASA' : 'Search NASA'}
                        </label>
                        <input
                            id="nasa-search"
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Carina Nebula, M87, Saturn, Pillars of Creation..."
                            className="min-w-0 flex-1 border border-gridline bg-[#06080D] px-3 py-2 font-mono text-xs text-starlight placeholder:text-starlight/40 focus:border-emerald focus:outline-none"
                        />
                        <button
                            type="submit"
                            disabled={loading || query.trim().length < 2}
                            className="shrink-0 cursor-pointer border border-emerald bg-emerald px-4 py-2 font-mono text-xs font-bold text-chamber transition-opacity hover:opacity-90 disabled:opacity-50"
                        >
                            {loading
                                ? locale === 'pt'
                                    ? 'Buscando...'
                                    : 'Searching...'
                                : locale === 'pt'
                                  ? 'Buscar na NASA'
                                  : 'Search NASA'}
                        </button>
                    </form>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                        {PRESET_QUERIES.map((preset) => (
                            <button
                                key={preset}
                                type="button"
                                onClick={() => {
                                    setQuery(preset);
                                    void runSearch(preset);
                                }}
                                className="cursor-pointer border border-gridline bg-[#06080D] px-2.5 py-1 font-mono text-[11px] text-starlight/80 transition-colors hover:border-emerald hover:text-emerald"
                            >
                                {preset}
                            </button>
                        ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gridline pt-3 font-mono text-[11px] text-starlight/65">
                        <span>
                            {totalHits > 0
                                ? locale === 'pt'
                                    ? `${totalHits.toLocaleString('pt-BR')} registros encontrados no acervo NASA`
                                    : `${totalHits.toLocaleString('en-US')} records found in NASA archive`
                                : 'images-api.nasa.gov'}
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

                {error && (
                    <p className="mt-6 border-2 border-ink bg-paper p-4 font-mono text-xs text-raspberry shadow-brutal-sm">
                        {error}
                    </p>
                )}

                <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                        <a
                            key={item.nasa_id}
                            href={item.details_url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex flex-col overflow-hidden border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink bg-chamber">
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
                                        <span>{item.center}</span>
                                        {item.date_created && <span>{item.date_created}</span>}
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
                                    {locale === 'pt' ? 'Abrir ficha oficial NASA ↗' : 'Open official NASA record ↗'}
                                </p>
                            </div>
                        </a>
                    ))}
                </section>
            </main>
        </AppLayout>
    );
}