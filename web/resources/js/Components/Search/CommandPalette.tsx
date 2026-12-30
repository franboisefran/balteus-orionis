import { router } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
    EXPEDITION_CATEGORY_LABELS,
    OBJECT_TYPE_LABELS,
    pickLocale,
    STELLAR_REMNANT_LABELS,
    type Locale,
} from '../../lib/i18n';
import type {
    CelestialObjectType,
    ExpeditionCategory,
    LocalizedText,
    StellarRemnant,
} from '../../types/domain';

interface SearchObjectResult {
    id: number;
    slug: string;
    catalog_id: string;
    name: LocalizedText;
    object_type: CelestialObjectType;
    constellation: string | null;
    distance_label: LocalizedText | null;
}

interface SearchModelResult {
    id: number;
    slug: string;
    name: LocalizedText;
    initial_mass_solar: number;
    final_remnant: StellarRemnant;
}

interface SearchExpeditionResult {
    id: number;
    slug: string;
    title: LocalizedText;
    category: ExpeditionCategory;
    estimated_minutes: number;
}

interface SearchPayload {
    objects: SearchObjectResult[];
    models: SearchModelResult[];
    expeditions: SearchExpeditionResult[];
}

interface PaletteItem {
    id: string;
    group: 'pages' | 'atlas' | 'genesis' | 'expeditions';
    title: string;
    meta: string;
    badge: string;
    badgeClass: string;
    href: string;
}

interface StaticPageEntry {
    id: string;
    href: string;
    title: Record<Locale, string>;
    meta: Record<Locale, string>;
    keywords: string;
    badge: Record<Locale, string>;
    badgeClass: string;
}

const STATIC_PAGES: StaticPageEntry[] = [
    {
        id: 'page-atlas',
        href: '/atlas',
        title: { pt: 'Atlas Celeste', en: 'Celestial Atlas' },
        meta: { pt: 'Catálogo interativo de objetos', en: 'Interactive object catalog' },
        keywords: 'atlas catalogo estrelas nebulosas galaxias buracos negros quasares',
        badge: { pt: 'ζ ORI', en: 'ζ ORI' },
        badgeClass: 'border-raspberry/70 text-raspberry',
    },
    {
        id: 'page-genesis',
        href: '/genesis',
        title: { pt: 'Gênese · Evolução Estelar', en: 'Genesis · Stellar Evolution' },
        meta: { pt: 'Diagrama H-R e 12 trilhas de massa', en: 'H-R diagram and 12 mass tracks' },
        keywords: 'genese genesis evolucao estelar diagrama hr estrelas massa supernova',
        badge: { pt: 'ε ORI', en: 'ε ORI' },
        badgeClass: 'border-amber/70 text-amber',
    },
    {
        id: 'page-expeditions',
        href: '/expeditions',
        title: { pt: 'Expedições Guiadas', en: 'Guided Expeditions' },
        meta: { pt: '12 jornadas por gravidade, tempo e escala', en: '12 journeys through gravity, time, and scale' },
        keywords: 'expedicoes expeditions jornadas viagens buraco negro redshift orion',
        badge: { pt: 'δ ORI', en: 'δ ORI' },
        badgeClass: 'border-cobalt/70 text-cobalt',
    },
    {
        id: 'page-tonight',
        href: '/tonight',
        title: { pt: 'No Céu Esta Noite', en: 'In the Sky Tonight' },
        meta: {
            pt: 'Visibilidade ao vivo por hemisfério (Sul · Norte)',
            en: 'Live visibility by hemisphere (South · North)',
        },
        keywords: 'noite tonight ceu sky visibilidade hemisferio sul norte altitude hoje',
        badge: { pt: 'HOJE', en: 'LIVE' },
        badgeClass: 'border-emerald/70 text-emerald',
    },
    {
        id: 'page-compare',
        href: '/compare',
        title: { pt: 'Comparador de Escala', en: 'Scale Comparator' },
        meta: {
            pt: 'Compare 2 astros em diâmetro, massa e tempo de luz',
            en: 'Compare 2 objects by diameter, mass & light-travel time',
        },
        keywords: 'comparar compare escala tamanho diametro massa raio sol stephenson m87',
        badge: { pt: 'VS', en: 'VS' },
        badgeClass: 'border-raspberry/70 text-raspberry',
    },
    {
        id: 'page-light-time',
        href: '/light-time',
        title: { pt: 'Máquina do tempo da luz', en: 'Light-Time Machine' },
        meta: {
            pt: 'O que acontecia na Terra quando a luz de cada astro partiu',
            en: 'What was happening on Earth when each object’s light departed',
        },
        keywords: 'tempo luz light time historia passado distancia anos-luz terra dinossauros',
        badge: { pt: 'LUZ', en: 'TIME' },
        badgeClass: 'border-amber-ink/70 text-amber-ink',
    },
    {
        id: 'page-lightbox',
        href: '/lightbox',
        title: { pt: 'Mesa de luz multiespectral', en: 'Multispectral Lightbox' },
        meta: {
            pt: 'Cortina, grade com mira sincronizada e fusão de bandas',
            en: 'Curtain, synced-crosshair grid, and multi-band blend',
        },
        keywords: 'mesa luz lightbox espectro bandas dss2 2mass wise nvss cortina fusao infravermelho radio',
        badge: { pt: 'FITS', en: 'FITS' },
        badgeClass: 'border-cobalt/70 text-cobalt',
    },
    {
        id: 'page-notebook',
        href: '/notebook',
        title: { pt: 'Caderno', en: 'My Notebook' },
        meta: {
            pt: 'Astros favoritos, notas de campo e carimbos de Expedições',
            en: 'Bookmarked objects, field notes, and Expedition stamps',
        },
        keywords: 'caderno notebook favoritos salvos notas passaporte carimbos backup',
        badge: { pt: 'LOG', en: 'LOG' },
        badgeClass: 'border-emerald/70 text-emerald',
    },
    {
        id: 'page-sky-map',
        href: '/sky-map',
        title: { pt: 'Carta celeste interativa', en: 'Interactive Sky Map' },
        meta: {
            pt: 'Mapa J2000 com Via Láctea, eclíptica, constelações e horizonte',
            en: 'J2000 chart with Milky Way, ecliptic, constellations, and horizon',
        },
        keywords: 'carta celeste sky map mapa ceu constelacoes via lactea ecliptica orion ra dec',
        badge: { pt: 'MAP', en: 'MAP' },
        badgeClass: 'border-raspberry/70 text-raspberry',
    },
    {
        id: 'page-orbits',
        href: '/orbits',
        title: { pt: 'Laboratório de órbitas', en: 'Orbit Lab' },
        meta: {
            pt: 'Gravidade N-body em tempo real (RK4) · 3 corpos, Sgr A* e Kepler-16b',
            en: 'Real-time N-body gravity (RK4) · 3-body, Sgr A*, and Kepler-16b',
        },
        keywords: 'orbitas orbits laboratorio nbody gravidade rk4 buracos negros sgr a kepler-16b tres corpos',
        badge: { pt: 'RK4', en: 'RK4' },
        badgeClass: 'border-amber/70 text-amber',
    },
    {
        id: 'page-bodies',
        href: '/learn/bodies',
        title: { pt: 'Guia de Corpos Celestes', en: 'Celestial Bodies Guide' },
        meta: { pt: 'Caderno · Tipos de astros e formação', en: 'Field guide · Object classes & formation' },
        keywords: 'corpos celestes bodies guia tipos nebulosa estrela galaxia quasar',
        badge: { pt: '01', en: '01' },
        badgeClass: 'border-emerald/70 text-emerald',
    },
    {
        id: 'page-spectrum',
        href: '/learn/spectrum',
        title: { pt: 'Guia do Espectro Eletromagnético', en: 'Electromagnetic Spectrum Guide' },
        meta: { pt: 'Caderno · Rádio, infravermelho, óptico e raios X', en: 'Field guide · Radio, IR, optical & X-ray' },
        keywords: 'espectro spectrum luz radio infravermelho raios x ultravioleta',
        badge: { pt: '02', en: '02' },
        badgeClass: 'border-emerald/70 text-emerald',
    },
    {
        id: 'page-sources',
        href: '/learn/sources',
        title: { pt: 'Fontes, Observatórios & Licenças', en: 'Sources, Observatories & Licenses' },
        meta: { pt: 'Caderno · Polos globais e dados abertos', en: 'Field guide · Global hubs & open data' },
        keywords: 'fontes sources observatorios nasa eso esa meerkat fast alma licencas',
        badge: { pt: '03', en: '03' },
        badgeClass: 'border-emerald/70 text-emerald',
    },
    {
        id: 'page-gallery',
        href: '/learn/gallery',
        title: { pt: 'Banco Global de Imagens', en: 'Global Image Bank' },
        meta: { pt: 'Caderno · 5 polos regionais do Wikimedia Commons', en: 'Field guide · 5 regional Wikimedia Commons hubs' },
        keywords: 'galeria gallery banco imagens fotos wikimedia hub global',
        badge: { pt: '04', en: '04' },
        badgeClass: 'border-emerald/70 text-emerald',
    },
    {
        id: 'page-glossary',
        href: '/learn/glossary',
        title: { pt: 'Glossário Astronômico', en: 'Astronomy Glossary' },
        meta: { pt: 'Caderno · Termos, símbolos e unidades', en: 'Field guide · Terms, symbols & units' },
        keywords: 'glossario glossary termos definicoes paralaxe redshift magnitude parsec',
        badge: { pt: '05', en: '05' },
        badgeClass: 'border-emerald/70 text-emerald',
    },
    {
        id: 'page-about',
        href: '/about',
        title: { pt: 'Sobre o Balteus Orionis', en: 'About Balteus Orionis' },
        meta: { pt: 'A história do nome, Três Marias e identidade', en: 'The naming story, Orion’s Belt & identity' },
        keywords: 'sobre about historia nome balteus orionis tres marias identidade marca',
        badge: { pt: 'BO', en: 'BO' },
        badgeClass: 'border-raspberry/70 text-raspberry',
    },
];

const EMPTY_PAYLOAD: SearchPayload = {
    objects: [],
    models: [],
    expeditions: [],
};

function normalizeText(value: string): string {
    return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

interface CommandPaletteProps {
    open: boolean;
    onClose: () => void;
    locale: Locale;
}

export default function CommandPalette({ open, onClose, locale }: CommandPaletteProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchPayload>(EMPTY_PAYLOAD);
    const [loading, setLoading] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!open) {
            setQuery('');
            setResults(EMPTY_PAYLOAD);
            setActiveIndex(0);
            return;
        }

        const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
        return () => window.clearTimeout(timer);
    }, [open]);

    useEffect(() => {
        if (!open) return;

        const trimmed = query.trim();
        if (trimmed.length < 2) {
            setResults(EMPTY_PAYLOAD);
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        setLoading(true);

        const debounce = window.setTimeout(async () => {
            try {
                const response = await fetch(
                    `/search?q=${encodeURIComponent(trimmed)}`,
                    {
                        signal: controller.signal,
                        headers: { Accept: 'application/json' },
                    },
                );
                if (!response.ok) throw new Error('Search request failed');
                const data = (await response.json()) as SearchPayload;
                setResults(data);
                setActiveIndex(0);
            } catch (error) {
                if ((error as Error).name !== 'AbortError') {
                    setResults(EMPTY_PAYLOAD);
                }
            } finally {
                setLoading(false);
            }
        }, 180);

        return () => {
            window.clearTimeout(debounce);
            controller.abort();
        };
    }, [open, query]);

    const items = useMemo<PaletteItem[]>(() => {
        const trimmed = query.trim();
        const normalizedQuery = normalizeText(trimmed);

        const matchedPages: PaletteItem[] = STATIC_PAGES.filter((page) => {
            if (normalizedQuery === '') return true;
            const haystack = normalizeText(
                `${page.title.pt} ${page.title.en} ${page.meta.pt} ${page.meta.en} ${page.keywords}`,
            );
            return haystack.includes(normalizedQuery);
        })
            .slice(0, normalizedQuery === '' ? 6 : 4)
            .map((page) => ({
                id: page.id,
                group: 'pages',
                title: page.title[locale],
                meta: page.meta[locale],
                badge: page.badge[locale],
                badgeClass: page.badgeClass,
                href: page.href,
            }));

        const objectItems: PaletteItem[] = results.objects.map((obj) => ({
            id: `obj-${obj.id}`,
            group: 'atlas',
            title: pickLocale(obj.name, locale),
            meta: [
                obj.catalog_id,
                OBJECT_TYPE_LABELS[obj.object_type]?.[locale] ?? obj.object_type,
                obj.distance_label ? pickLocale(obj.distance_label, locale) : null,
            ]
                .filter(Boolean)
                .join(' · '),
            badge: 'ATLAS',
            badgeClass: 'border-raspberry/70 text-raspberry',
            href: `/atlas/${obj.slug}`,
        }));

        const modelItems: PaletteItem[] = results.models.map((model) => ({
            id: `model-${model.id}`,
            group: 'genesis',
            title: pickLocale(model.name, locale),
            meta: `${model.initial_mass_solar} M☉ · ${
                STELLAR_REMNANT_LABELS[model.final_remnant]?.[locale] ?? model.final_remnant
            }`,
            badge: locale === 'pt' ? 'GÊNESE' : 'GENESIS',
            badgeClass: 'border-amber/70 text-amber',
            href: `/genesis/${model.slug}`,
        }));

        const expeditionItems: PaletteItem[] = results.expeditions.map((exp) => ({
            id: `exp-${exp.id}`,
            group: 'expeditions',
            title: pickLocale(exp.title, locale),
            meta: `${
                EXPEDITION_CATEGORY_LABELS[exp.category]?.[locale] ?? exp.category
            } · ${exp.estimated_minutes} min`,
            badge: locale === 'pt' ? 'EXPEDIÇÃO' : 'EXPEDITION',
            badgeClass: 'border-cobalt/70 text-cobalt',
            href: `/expeditions/${exp.slug}`,
        }));

        return trimmed.length >= 2
            ? [...objectItems, ...modelItems, ...expeditionItems, ...matchedPages]
            : matchedPages;
    }, [query, results, locale]);

    useEffect(() => {
        if (activeIndex >= items.length) {
            setActiveIndex(0);
        }
    }, [items.length, activeIndex]);

    const navigateTo = (href: string) => {
        onClose();
        router.visit(href);
    };

    useEffect(() => {
        if (!open) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
                return;
            }
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActiveIndex((prev) => (items.length === 0 ? 0 : (prev + 1) % items.length));
                return;
            }
            if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActiveIndex((prev) =>
                    items.length === 0 ? 0 : (prev - 1 + items.length) % items.length,
                );
                return;
            }
            if (event.key === 'Enter' && items[activeIndex]) {
                event.preventDefault();
                navigateTo(items[activeIndex].href);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open, items, activeIndex, onClose]);

    if (!open) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={locale === 'pt' ? 'Busca global' : 'Global search'}
            className="fixed inset-0 z-50 flex items-start justify-center bg-ink/70 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
            onClick={onClose}
        >
            <div
                data-surface="darkroom"
                className="w-full max-w-2xl border-2 border-ink bg-chamber text-starlight shadow-brutal"
                onClick={(event) => event.stopPropagation()}
            >
                {/* Campo de busca */}
                <div className="flex items-center gap-3 border-b border-gridline px-4 py-3.5">
                    <svg
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-emerald"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="9" cy="9" r="6" />
                        <path d="M13.5 13.5 L18 18" strokeLinecap="round" />
                    </svg>

                    <input
                        ref={inputRef}
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={
                            locale === 'pt'
                                ? 'Buscar no Atlas, Gênese, Expedições ou Caderno… (ex: M42, Alnilam, Rigel, pulsar)'
                                : 'Search Atlas, Genesis, Expeditions, or Field Guide… (e.g. M42, Alnilam, Rigel, pulsar)'
                        }
                        className="w-full bg-transparent font-display text-sm text-starlight placeholder:text-starlight/40 focus:outline-none sm:text-base"
                    />

                    <button
                        type="button"
                        onClick={onClose}
                        className="shrink-0 cursor-pointer border border-gridline px-2 py-0.5 font-mono text-[10px] uppercase text-starlight/70 hover:border-starlight/60 hover:text-starlight"
                    >
                        ESC
                    </button>
                </div>

                {/* Lista de resultados */}
                <div className="max-h-[60vh] overflow-y-auto p-2">
                    <div className="flex items-center justify-between px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-starlight/50">
                        <span>
                            {query.trim().length < 2
                                ? locale === 'pt'
                                    ? 'Atalhos do observatório'
                                    : 'Observatory shortcuts'
                                : loading
                                  ? locale === 'pt'
                                      ? 'Vasculhando o céu…'
                                      : 'Scanning the sky…'
                                  : locale === 'pt'
                                    ? `${items.length} resultado(s)`
                                    : `${items.length} result(s)`}
                        </span>
                        <span className="hidden sm:inline">↑↓ · Enter</span>
                    </div>

                    {items.length === 0 && !loading ? (
                        <div className="px-4 py-10 text-center font-mono text-xs text-starlight/60">
                            {locale === 'pt'
                                ? 'Nenhum astro, trilha ou página encontrada para essa busca'
                                : 'No celestial object, track, or page matched your query'}
                        </div>
                    ) : (
                        <ul className="space-y-1">
                            {items.map((item, index) => {
                                const isActive = index === activeIndex;

                                return (
                                    <li key={item.id}>
                                        <button
                                            type="button"
                                            onMouseEnter={() => setActiveIndex(index)}
                                            onClick={() => navigateTo(item.href)}
                                            className={`flex w-full cursor-pointer items-center justify-between gap-3 border px-3 py-2.5 text-left transition-colors ${
                                                isActive
                                                    ? 'border-emerald bg-white/10 text-starlight'
                                                    : 'border-transparent text-starlight/85 hover:bg-white/5'
                                            }`}
                                        >
                                            <div className="min-w-0 flex-1">
                                                <div className="truncate font-display text-sm font-semibold">
                                                    {item.title}
                                                </div>
                                                <div className="mt-0.5 truncate font-mono text-[11px] text-starlight/60">
                                                    {item.meta}
                                                </div>
                                            </div>

                                            <span
                                                className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${item.badgeClass}`}
                                            >
                                                {item.badge}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>

                {/* Rodapé de dica */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gridline bg-[#06080D] px-4 py-2 font-mono text-[10px] text-starlight/50">
                    <span>
                        {locale === 'pt'
                            ? 'Pesquisa ao vivo: 43 astros · 12 modelos · 12 expedições'
                            : 'Live index: 43 objects · 12 models · 12 expeditions'}
                    </span>
                    <span>Ctrl K / ⌘K</span>
                </div>
            </div>
        </div>
    );
}