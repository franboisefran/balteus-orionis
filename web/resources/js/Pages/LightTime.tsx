import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import AppLayout from '../Layouts/AppLayout';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import {
    analyzeLightTime,
    computeTimelinePercent,
    EARTH_AGE_YEARS,
    formatDepartureShort,
    getEraForDistance,
    LIGHT_ERAS,
    LIGHT_TIME_PRESETS,
    type LightEraId,
} from '../lib/lightTime';
import { formatDistanceLy } from '../lib/scaleCompare';
import { normalizeSearchText } from '../lib/search';
import type { CelestialObject, SpectralLayer } from '../types/domain';

type LightTimeLayer = Pick<
    SpectralLayer,
    'id' | 'band' | 'mission' | 'image_path' | 'is_default' | 'sort_order'
>;

type LightTimeObject = Omit<CelestialObject, 'spectral_layers'> & {
    spectral_layers?: LightTimeLayer[];
};

interface LightTimeProps {
    objects: LightTimeObject[];
    initialTarget: string | null;
}

const TIMELINE_TICKS: Array<{ ly: number; label: Record<Locale, string> }> = [
    { ly: 0.0001, label: { pt: 'Sol', en: 'Sun' } },
    { ly: 10, label: { pt: '10 al', en: '10 ly' } },
    { ly: 100, label: { pt: '100 al', en: '100 ly' } },
    { ly: 1_000, label: { pt: '1 mil', en: '1k' } },
    { ly: 10_000, label: { pt: '10 mil', en: '10k' } },
    { ly: 1_000_000, label: { pt: '1 mi', en: '1M' } },
    { ly: 100_000_000, label: { pt: '100 mi', en: '100M' } },
    { ly: 10_000_000_000, label: { pt: '10 bi', en: '10B' } },
];

function resolveObjectImage(object: LightTimeObject): string | null {
    if (object.hero_image_path) return object.hero_image_path;
    const defaultLayer = object.spectral_layers?.find((layer) => layer.is_default);
    return defaultLayer?.image_path ?? object.spectral_layers?.[0]?.image_path ?? null;
}

export default function LightTime({ objects, initialTarget }: LightTimeProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const currentYear = useMemo(() => new Date().getFullYear(), []);
    const stageRef = useRef<HTMLElement | null>(null);

    const sortedObjects = useMemo(
        () =>
            objects
                .filter(
                    (obj) =>
                        obj.distance_ly !== null &&
                        Number.isFinite(Number(obj.distance_ly)) &&
                        Number(obj.distance_ly) > 0,
                )
                .sort((a, b) => Number(a.distance_ly) - Number(b.distance_ly)),
        [objects],
    );

    const defaultSlug = useMemo(() => {
        if (initialTarget && sortedObjects.some((o) => o.slug === initialTarget)) {
            return initialTarget;
        }
        if (sortedObjects.some((o) => o.slug === 'm42-orion-nebula')) {
            return 'm42-orion-nebula';
        }
        return sortedObjects[0]?.slug ?? '';
    }, [sortedObjects, initialTarget]);

    const [selectedSlug, setSelectedSlug] = useState<string>(defaultSlug);
    const [eraFilter, setEraFilter] = useState<LightEraId | 'all'>('all');
    const [query, setQuery] = useState('');

    useEffect(() => {
        if (!selectedSlug) return;
        const url = new URL(window.location.href);
        url.searchParams.set('target', selectedSlug);
        window.history.replaceState({}, '', url.toString());
    }, [selectedSlug]);

    const selectedIndex = useMemo(() => {
        const idx = sortedObjects.findIndex((o) => o.slug === selectedSlug);
        return idx >= 0 ? idx : 0;
    }, [sortedObjects, selectedSlug]);

    const selectedObject = sortedObjects[selectedIndex] ?? null;

    const analysis = useMemo(() => {
        if (!selectedObject) return null;
        return analyzeLightTime(Number(selectedObject.distance_ly), currentYear, locale);
    }, [selectedObject, currentYear, locale]);

    const eraCounts = useMemo(() => {
        const map = new Map<LightEraId, number>();
        for (const obj of sortedObjects) {
            const era = getEraForDistance(Number(obj.distance_ly));
            map.set(era.id, (map.get(era.id) ?? 0) + 1);
        }
        return map;
    }, [sortedObjects]);

    const availablePresets = useMemo(
        () =>
            LIGHT_TIME_PRESETS.filter((preset) =>
                sortedObjects.some((o) => o.slug === preset.slug),
            ),
        [sortedObjects],
    );

    const filteredObjects = useMemo(() => {
        const q = normalizeSearchText(query.trim());

        return sortedObjects.filter((obj) => {
            const distance = Number(obj.distance_ly);
            const era = getEraForDistance(distance);

            if (eraFilter !== 'all' && era.id !== eraFilter) {
                return false;
            }

            if (q !== '') {
                const typeLabels = OBJECT_TYPE_LABELS[obj.object_type];
                const constellationName = obj.constellation
                    ? formatConstellation(obj.constellation, locale)
                    : '';
                const departure = formatDepartureShort(distance, currentYear, locale);
                const haystack = normalizeSearchText(
                    [
                        obj.catalog_id,
                        obj.slug,
                        obj.name.pt,
                        obj.name.en,
                        obj.constellation ?? '',
                        constellationName,
                        typeLabels?.pt ?? '',
                        typeLabels?.en ?? '',
                        era.label.pt,
                        era.label.en,
                        departure,
                    ].join(' '),
                );
                if (!haystack.includes(q)) return false;
            }

            return true;
        });
    }, [sortedObjects, eraFilter, query, currentYear, locale]);

    const selectAndScroll = (slug: string) => {
        setSelectedSlug(slug);
        stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const earthMarkerPercent = computeTimelinePercent(EARTH_AGE_YEARS);

    if (!selectedObject || !analysis) {
        return null;
    }

    const selectedImage = resolveObjectImage(selectedObject);
    const selectedDistance = Number(selectedObject.distance_ly);
    const hasPrev = selectedIndex > 0;
    const hasNext = selectedIndex < sortedObjects.length - 1;

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Máquina do tempo da luz · Balteus Orionis'
                        : 'Light-Time Machine · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                {/* Cabeçalho */}
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-amber-ink shadow-brutal-sm">
                        <span>
                            {locale === 'pt'
                                ? 'INSTRUMENTO · MÁQUINA DO TEMPO DA LUZ'
                                : 'INSTRUMENT · LIGHT-TIME MACHINE'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Máquina do tempo da luz' : 'Light-Time Machine'}
                    </h1>

                    <p className="mt-3 text-pretty font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Olhar para o céu é olhar para o passado — veja o que acontecia na Terra quando a luz de cada astro partiu'
                            : 'Looking into space is looking back in time — see what was happening on Earth when each object’s light left'}
                    </p>
                </header>

                {/* Saltos rápidos */}
                <section
                    aria-label={locale === 'pt' ? 'Saltos no tempo' : 'Time jumps'}
                    className="mt-8 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            {locale === 'pt'
                                ? 'Saltos rápidos pela história'
                                : 'Quick jumps across time'}
                        </p>
                        <span className="font-mono text-[11px] text-muted">
                            {selectedIndex + 1} / {sortedObjects.length}{' '}
                            {locale === 'pt' ? '(do mais próximo ao mais antigo)' : '(nearest to oldest)'}
                        </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {availablePresets.map((preset) => {
                            const active = selectedSlug === preset.slug;
                            return (
                                <button
                                    key={preset.slug}
                                    type="button"
                                    onClick={() => setSelectedSlug(preset.slug)}
                                    className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                                        active
                                            ? 'border-ink bg-ink font-semibold text-cream'
                                            : 'border-ink/35 bg-cream text-ink hover:border-ink'
                                    }`}
                                >
                                    {preset.label[locale]}
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Palco darkroom da Máquina do Tempo */}
                <section
                    ref={stageRef}
                    data-surface="darkroom"
                    className="mt-8 scroll-mt-20 border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal-sm"
                >
                    {/* Barra superior: navegação passo a passo + régua logarítmica */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gridline pb-4">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                            <span
                                className="inline-block h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: analysis.era.colorHex }}
                            />
                            <span className="font-bold uppercase tracking-[0.14em] text-starlight">
                                {analysis.era.label[locale]}
                            </span>
                            <span className="text-starlight/40">·</span>
                            <span className="text-starlight/70">
                                {formatDistanceLy(selectedDistance, locale)}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-xs">
                            <button
                                type="button"
                                disabled={!hasPrev}
                                onClick={() =>
                                    hasPrev &&
                                    setSelectedSlug(sortedObjects[selectedIndex - 1].slug)
                                }
                                className="cursor-pointer border border-gridline bg-[#06080D] px-3 py-1.5 text-starlight transition-colors hover:border-emerald hover:text-emerald disabled:cursor-not-allowed disabled:opacity-35"
                            >
                                ← {locale === 'pt' ? 'Mais perto' : 'Closer'}
                            </button>
                            <button
                                type="button"
                                disabled={!hasNext}
                                onClick={() =>
                                    hasNext &&
                                    setSelectedSlug(sortedObjects[selectedIndex + 1].slug)
                                }
                                className="cursor-pointer border border-gridline bg-[#06080D] px-3 py-1.5 text-starlight transition-colors hover:border-emerald hover:text-emerald disabled:cursor-not-allowed disabled:opacity-35"
                            >
                                {locale === 'pt' ? 'Mais antigo' : 'Older'} →
                            </button>
                        </div>
                    </div>

                    {/* Régua logarítmica interativa com os 43 astros */}
                    <div className="mt-5 border border-gridline bg-[#06080D] px-4 pt-5 pb-4">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-starlight/55">
                            <span>{locale === 'pt' ? 'Hoje (Sol)' : 'Today (Sun)'}</span>
                            <span>
                                {locale === 'pt'
                                    ? 'Escala logarítmica · clique em qualquer ponto'
                                    : 'Logarithmic scale · click any point'}
                            </span>
                            <span>{locale === 'pt' ? 'Universo jovem' : 'Early Universe'}</span>
                        </div>

                        <div className="relative mt-5 h-12">
                            {/* Linha base */}
                            <div
                                aria-hidden="true"
                                className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-gridline"
                            />

                            {/* Marcação: Nascimento da Terra (4,54 bi anos) */}
                            <div
                                aria-hidden="true"
                                style={{ left: `${earthMarkerPercent}%` }}
                                className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 border-l border-dashed border-raspberry/70"
                            >
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] font-bold text-raspberry">
                                    {locale === 'pt' ? 'Terra (4,54 bi)' : 'Earth (4.54B)'}
                                </span>
                            </div>

                            {/* Pontos de todos os objetos */}
                            {sortedObjects.map((obj) => {
                                const dist = Number(obj.distance_ly);
                                const leftPct = computeTimelinePercent(dist);
                                const era = getEraForDistance(dist);
                                const isSelected = obj.slug === selectedSlug;

                                return (
                                    <button
                                        key={obj.id}
                                        type="button"
                                        onClick={() => setSelectedSlug(obj.slug)}
                                        title={`${pickLocale(obj.name, locale)} · ${formatDepartureShort(dist, currentYear, locale)}`}
                                        aria-label={pickLocale(obj.name, locale)}
                                        style={{
                                            left: `${leftPct}%`,
                                            backgroundColor: era.colorHex,
                                        }}
                                        className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-all ${
                                            isSelected
                                                ? 'z-20 h-4.5 w-4.5 ring-2 ring-starlight ring-offset-2 ring-offset-[#06080D]'
                                                : 'z-10 h-2.5 w-2.5 opacity-75 hover:z-20 hover:scale-150 hover:opacity-100'
                                        }`}
                                    />
                                );
                            })}
                        </div>

                        {/* Legendas de escala */}
                        <div className="relative mt-1 h-4">
                            {TIMELINE_TICKS.map((tick) => (
                                <span
                                    key={tick.ly}
                                    style={{ left: `${computeTimelinePercent(tick.ly)}%` }}
                                    className="absolute -translate-x-1/2 whitespace-nowrap font-mono text-[9px] text-starlight/50"
                                >
                                    {tick.label[locale]}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Conteúdo principal do astro selecionado */}
                    <div className="mt-6 grid gap-6 lg:grid-cols-12">
                        {/* Coluna esquerda: imagem + ficha resumida */}
                        <div className="flex flex-col justify-between border border-gridline bg-[#06080D] p-4 lg:col-span-5">
                            <div>
                                <div className="relative h-48 overflow-hidden border border-gridline bg-chamber">
                                    {selectedImage && (
                                        <img
                                            src={selectedImage}
                                            alt={pickLocale(selectedObject.name, locale)}
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0 bg-linear-to-t from-[#06080D] via-transparent to-transparent"
                                    />
                                    <span className="absolute bottom-2.5 left-2.5 border border-starlight/30 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[11px] font-bold text-starlight">
                                        {selectedObject.catalog_id}
                                    </span>
                                </div>

                                <h2 className="mt-4 font-editorial text-3xl font-bold text-starlight">
                                    {pickLocale(selectedObject.name, locale)}
                                </h2>

                                <p className="mt-1 font-mono text-xs text-starlight/65">
                                    {pickLocale(
                                        OBJECT_TYPE_LABELS[selectedObject.object_type],
                                        locale,
                                    )}
                                    {selectedObject.constellation
                                        ? ` · ${formatConstellation(selectedObject.constellation, locale)}`
                                        : ''}
                                </p>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-2 border-t border-gridline pt-4 font-mono text-xs">
                                <Link
                                    href={`/atlas/${selectedObject.slug}`}
                                    className="border border-emerald bg-emerald px-3 py-1.5 font-bold text-chamber transition-opacity hover:opacity-90"
                                >
                                    {locale === 'pt' ? 'Abrir ficha →' : 'Open profile →'}
                                </Link>
                                <Link
                                    href={`/compare?a=${selectedObject.slug}`}
                                    className="border border-gridline px-3 py-1.5 text-starlight/85 transition-colors hover:border-raspberry hover:text-raspberry"
                                >
                                    {locale === 'pt' ? 'Comparar escala' : 'Compare scale'}
                                </Link>
                            </div>
                        </div>

                        {/* Coluna direita: época na Terra + telescópio reverso */}
                        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
                            <div className="border border-gridline bg-[#06080D] p-5">
                                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald">
                                    {locale === 'pt'
                                        ? 'A luz que você vê hoje partiu em'
                                        : 'The light reaching you today departed'}
                                </p>

                                <p className="mt-2 font-editorial text-4xl font-bold text-starlight sm:text-5xl">
                                    {analysis.departureHeadline}
                                </p>

                                <p className="mt-1.5 font-mono text-xs text-starlight/65">
                                    {analysis.departureSublabel}
                                </p>

                                {analysis.beforeEarth && (
                                    <div className="mt-3 inline-flex items-center gap-2 border border-raspberry/70 bg-raspberry/15 px-3 py-1 font-mono text-[11px] font-bold text-raspberry">
                                        <span>
                                            {locale === 'pt'
                                                ? 'Anterior ao nascimento da Terra (4,54 bi de anos)'
                                                : 'Predates the birth of Earth (4.54 billion years)'}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="border border-gridline bg-[#06080D] p-5">
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
                                    {locale === 'pt'
                                        ? 'Enquanto esses fótons saíam, na Terra'
                                        : 'Meanwhile, back on Earth'}
                                </p>
                                <h3 className="mt-1.5 font-editorial text-xl font-bold text-starlight">
                                    {analysis.earthTitle}
                                </h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-starlight/85">
                                    {analysis.earthNarrative}
                                </p>
                            </div>

                            <div className="border-l-2 border-emerald bg-[#06080D] px-4 py-3.5">
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">
                                    {locale === 'pt'
                                        ? 'Telescópio reverso · olhando de lá para cá'
                                        : 'Reverse telescope · looking back from there'}
                                </p>
                                <p className="mt-1.5 font-mono text-xs leading-relaxed text-starlight/80">
                                    {analysis.reverseView}
                                </p>
                            </div>
                        </div>
                    </div>

                    {analysis.isCosmological && (
                        <p className="mt-4 font-mono text-[11px] text-starlight/50">
                            {locale === 'pt'
                                ? '* Em escalas de centenas de milhões a bilhões de anos-luz, a distância listada reflete o tempo de viagem da luz (lookback time); devido à expansão do espaço, a distância própria atual do objeto é ainda maior.'
                                : '* Across hundreds of millions to billions of light-years, the listed figure reflects light-travel (lookback) time; due to cosmic expansion, the object’s present proper distance is even larger.'}
                        </p>
                    )}
                </section>

                {/* Filtros da linha do tempo completa */}
                <section
                    aria-label={locale === 'pt' ? 'Filtrar eras' : 'Filter eras'}
                    className="mt-8 space-y-4 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 sm:max-w-md">
                            <label htmlFor="light-time-search" className="sr-only">
                                {locale === 'pt' ? 'Filtrar astro' : 'Filter object'}
                            </label>
                            <input
                                id="light-time-search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={
                                    locale === 'pt'
                                        ? 'Filtrar astro, era ou catálogo (ex.: M42, Glacial)...'
                                        : 'Filter object, era, or catalog (e.g. M42, Ice Age)...'
                                }
                                className="w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-amber-ink focus:outline-none"
                            />
                        </div>

                        <span className="font-mono text-xs text-muted">
                            {locale === 'pt'
                                ? `${filteredObjects.length} de ${sortedObjects.length} astros em ordem cronológica`
                                : `${filteredObjects.length} of ${sortedObjects.length} objects in chronological order`}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-ink/15 pt-3">
                        <button
                            type="button"
                            onClick={() => setEraFilter('all')}
                            className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                eraFilter === 'all'
                                    ? 'border-ink bg-ink font-semibold text-cream'
                                    : 'border-ink/30 bg-cream text-ink hover:border-ink'
                            }`}
                        >
                            {locale === 'pt' ? 'Todas as eras' : 'All eras'} ({sortedObjects.length})
                        </button>
                        {LIGHT_ERAS.map((era) => {
                            const count = eraCounts.get(era.id) ?? 0;
                            if (count === 0) return null;

                            return (
                                <button
                                    key={era.id}
                                    type="button"
                                    onClick={() => setEraFilter(era.id)}
                                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                        eraFilter === era.id
                                            ? 'border-ink bg-ink font-semibold text-cream'
                                            : 'border-ink/30 bg-cream text-ink hover:border-ink'
                                    }`}
                                >
                                    {era.label[locale]} ({count})
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Grade cronológica (do Sol até TON 618) */}
                {filteredObjects.length === 0 ? (
                    <div className="mt-8 border-2 border-ink bg-paper p-8 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        <p>
                            {locale === 'pt'
                                ? 'Nenhum astro encontrado para esse filtro'
                                : 'No objects matched that filter'}
                        </p>
                    </div>
                ) : (
                    <section className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredObjects.map((obj) => {
                            const dist = Number(obj.distance_ly);
                            const era = getEraForDistance(dist);
                            const departure = formatDepartureShort(dist, currentYear, locale);
                            const isSelected = obj.slug === selectedSlug;

                            return (
                                <article
                                    key={obj.id}
                                    className={`flex flex-col justify-between border-2 bg-paper p-4 transition-all ${
                                        isSelected
                                            ? 'border-raspberry shadow-brutal'
                                            : 'border-ink shadow-brutal-sm hover:-translate-y-0.5'
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span
                                                className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${era.badgeClass}`}
                                            >
                                                {departure}
                                            </span>
                                            <span className="font-mono text-[11px] text-muted">
                                                {obj.catalog_id}
                                            </span>
                                        </div>

                                        <h3 className="mt-2.5 font-editorial text-xl font-bold text-ink">
                                            {pickLocale(obj.name, locale)}
                                        </h3>

                                        <p className="mt-1 font-mono text-[11px] text-muted">
                                            {formatDistanceLy(dist, locale)} · {era.label[locale]}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-ink/15 pt-3 font-mono text-[11px]">
                                        <button
                                            type="button"
                                            onClick={() => selectAndScroll(obj.slug)}
                                            className="cursor-pointer font-bold text-ink underline decoration-amber decoration-2 underline-offset-4 hover:text-raspberry"
                                        >
                                            {isSelected
                                                ? locale === 'pt'
                                                    ? 'Selecionado acima'
                                                    : 'Selected above'
                                                : locale === 'pt'
                                                  ? 'Viajar até aqui ↑'
                                                  : 'Jump here ↑'}
                                        </button>

                                        <Link
                                            href={`/atlas/${obj.slug}`}
                                            className="text-muted transition-colors hover:text-ink"
                                        >
                                            {locale === 'pt' ? 'Ficha →' : 'Profile →'}
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </section>
                )}
            </main>
        </AppLayout>
    );
}