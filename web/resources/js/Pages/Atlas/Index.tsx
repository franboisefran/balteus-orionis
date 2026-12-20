import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AtlasToolbar, {
    AtlasFilterControls,
    matchesDistanceRange,
    type AtlasDistanceRange,
    type AtlasSortOption,
    type SpectralMissionOption,
} from '../../Components/Atlas/AtlasToolbar';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    pickLocale,
    SPECTRAL_BAND_LABELS,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type {
    CelestialObject,
    CelestialObjectType,
    SpectralLayer,
} from '../../types/domain';
import TonightBanner from '../../Components/Atlas/TonightBanner';

type AtlasCardLayer = Pick<
    SpectralLayer,
    'id' | 'band' | 'mission' | 'image_path' | 'is_default' | 'sort_order'
>;

type AtlasObjectSummary = Omit<CelestialObject, 'spectral_layers'> & {
    spectral_layers?: AtlasCardLayer[];
    spectral_layers_count?: number;
};

interface AtlasIndexProps {
    objects: AtlasObjectSummary[];
}

export default function AtlasIndex({ objects }: AtlasIndexProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const [query, setQuery] = useState('');
    const [selectedType, setSelectedType] = useState<CelestialObjectType | 'all'>('all');
    const [selectedConstellation, setSelectedConstellation] = useState<string>('all');
    const [selectedDistance, setSelectedDistance] = useState<AtlasDistanceRange>('all');
    const [sortBy, setSortBy] = useState<AtlasSortOption>('featured');
    const [activeMission, setActiveMission] = useState<string | 'default'>('default');

    const availableTypes = useMemo(() => {
        const counts = new Map<CelestialObjectType, number>();
        for (const obj of objects) {
            counts.set(obj.object_type, (counts.get(obj.object_type) ?? 0) + 1);
        }
        return Array.from(counts.entries());
    }, [objects]);

    const availableConstellations = useMemo(() => {
        const unique = new Set<string>();
        for (const obj of objects) {
            if (obj.constellation) unique.add(obj.constellation);
        }
        return Array.from(unique).sort((a, b) =>
            formatConstellation(a, locale).localeCompare(
                formatConstellation(b, locale),
                locale === 'pt' ? 'pt-BR' : 'en-US',
            ),
        );
    }, [objects, locale]);

    const distanceCounts = useMemo(() => {
        const counts: Record<Exclude<AtlasDistanceRange, 'all'>, number> = {
            under_1k: 0,
            '1k_to_10k': 0,
            '10k_to_100k': 0,
            over_100k: 0,
        };

        for (const obj of objects) {
            if (matchesDistanceRange(obj.distance_ly, 'under_1k')) counts.under_1k += 1;
            else if (matchesDistanceRange(obj.distance_ly, '1k_to_10k')) counts['1k_to_10k'] += 1;
            else if (matchesDistanceRange(obj.distance_ly, '10k_to_100k')) counts['10k_to_100k'] += 1;
            else if (matchesDistanceRange(obj.distance_ly, 'over_100k')) counts.over_100k += 1;
        }

        return counts;
    }, [objects]);

    const availableMissions = useMemo<SpectralMissionOption[]>(() => {
        const map = new Map<
            string,
            SpectralMissionOption & { minOrder: number }
        >();

        for (const obj of objects) {
            const seenInObject = new Set<string>();
            for (const layer of obj.spectral_layers ?? []) {
                if (seenInObject.has(layer.mission)) continue;
                seenInObject.add(layer.mission);

                const existing = map.get(layer.mission);
                if (existing) {
                    existing.count += 1;
                    existing.minOrder = Math.min(existing.minOrder, layer.sort_order);
                } else {
                    map.set(layer.mission, {
                        mission: layer.mission,
                        band: layer.band,
                        count: 1,
                        minOrder: layer.sort_order,
                    });
                }
            }
        }

       return Array.from(map.values())
            .filter((item) => item.count > 1)
            .sort((a, b) => a.minOrder - b.minOrder || a.mission.localeCompare(b.mission))
            .map(({ mission, band, count }) => ({ mission, band, count }));
    }, [objects]);

    const filteredObjects = useMemo(() => {
        const needle = query.trim().toLowerCase();

        const matches = objects.filter((obj) => {
            if (selectedType !== 'all' && obj.object_type !== selectedType) return false;
            if (selectedConstellation !== 'all' && obj.constellation !== selectedConstellation) {
                return false;
            }
            if (!matchesDistanceRange(obj.distance_ly, selectedDistance)) return false;
            if (!needle) return true;

            const haystack = [
                obj.name.pt,
                obj.name.en,
                obj.catalog_id,
                obj.constellation ?? '',
                formatConstellation(obj.constellation, locale),
                obj.spectral_class ?? '',
                obj.tagline?.pt ?? '',
                obj.tagline?.en ?? '',
            ]
                .join(' ')
                .toLowerCase();

            return haystack.includes(needle);
        });

        if (sortBy === 'featured') return matches;

        return [...matches].sort((a, b) => {
            if (sortBy === 'distance_asc') {
                if (a.distance_ly === null && b.distance_ly === null) return 0;
                if (a.distance_ly === null) return 1;
                if (b.distance_ly === null) return -1;
                return a.distance_ly - b.distance_ly;
            }
            if (sortBy === 'distance_desc') {
                if (a.distance_ly === null && b.distance_ly === null) return 0;
                if (a.distance_ly === null) return 1;
                if (b.distance_ly === null) return -1;
                return b.distance_ly - a.distance_ly;
            }
            if (sortBy === 'magnitude_asc') {
                if (a.apparent_magnitude === null && b.apparent_magnitude === null) return 0;
                if (a.apparent_magnitude === null) return 1;
                if (b.apparent_magnitude === null) return -1;
                return a.apparent_magnitude - b.apparent_magnitude;
            }
            return pickLocale(a.name, locale).localeCompare(
                pickLocale(b.name, locale),
                locale === 'pt' ? 'pt-BR' : 'en-US',
            );
        });
    }, [objects, query, selectedType, selectedConstellation, selectedDistance, sortBy, locale]);

    const hasActiveFilters =
        query.trim() !== '' ||
        selectedType !== 'all' ||
        selectedConstellation !== 'all' ||
        selectedDistance !== 'all' ||
        sortBy !== 'featured' ||
        activeMission !== 'default';

    const resetFilters = () => {
        setQuery('');
        setSelectedType('all');
        setSelectedConstellation('all');
        setSelectedDistance('all');
        setSortBy('featured');
        setActiveMission('default');
    };

    return (
        <AppLayout>
            <Head title="Atlas" />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="min-w-0 flex-1">
                        <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                            <span>ζ ORI · Alnitak</span>
                        </div>

                        <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                            Atlas
                        </h1>

                        <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                            {locale === 'pt'
                                ? 'Nebulosas, estrelas, galáxias, aglomerados e buracos negros observados por faixa do espectro'
                                : 'Nebulae, stars, galaxies, clusters, and black holes observed across the spectrum'}
                        </p>
                    </div>

                    <AtlasFilterControls
                        locale={locale}
                        query={query}
                        onQueryChange={setQuery}
                        selectedConstellation={selectedConstellation}
                        onConstellationChange={setSelectedConstellation}
                        availableConstellations={availableConstellations}
                        selectedDistance={selectedDistance}
                        onDistanceChange={setSelectedDistance}
                        distanceCounts={distanceCounts}
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                    />
                </header>

                <TonightBanner objects={objects} locale={locale} />

                <AtlasToolbar
                    locale={locale}
                    totalCount={objects.length}
                    filteredCount={filteredObjects.length}
                    selectedType={selectedType}
                    onTypeChange={setSelectedType}
                    availableTypes={availableTypes}
                    activeMission={activeMission}
                    onMissionChange={setActiveMission}
                    availableMissions={availableMissions}
                    hasActiveFilters={hasActiveFilters}
                    onResetFilters={resetFilters}
                />

                {filteredObjects.length === 0 ? (
                    <section className="mt-6 border-2 border-ink bg-paper p-10 text-center shadow-brutal-sm">
                        <p className="font-editorial text-2xl font-bold text-ink">
                            {locale === 'pt'
                                ? 'Nenhum objeto encontrado nesta região do catálogo'
                                : 'No objects found in this slice of the catalog'}
                        </p>
                        <p className="mt-2 font-mono text-xs text-muted">
                            {locale === 'pt'
                                ? 'Tente outro termo de busca ou remova um dos filtros ativos'
                                : 'Try a different search term or clear one of the active filters'}
                        </p>
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="mt-5 cursor-pointer border-2 border-ink bg-raspberry px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-paper shadow-brutal-sm transition-transform hover:-translate-y-0.5"
                        >
                            {locale === 'pt' ? 'Mostrar todos os objetos' : 'Show all objects'}
                        </button>
                    </section>
                ) : (
                    <section className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredObjects.map((obj) => {
                            const layersCount = obj.spectral_layers_count ?? 0;
                            const matchedLayer =
                                activeMission === 'default'
                                    ? null
                                    : (obj.spectral_layers ?? []).find(
                                          (layer) => layer.mission === activeMission,
                                      ) ?? null;

                            const previewSrc = matchedLayer?.image_path ?? obj.hero_image_path;
                            const missingSelectedMission =
                                activeMission !== 'default' && matchedLayer === null;

                            return (
                                <Link
                                    key={obj.id}
                                    href={`/atlas/${obj.slug}`}
                                    className="group flex flex-col border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                                >
                                    {/* Faixa de câmara escura no topo do card */}
                                    <div
                                        data-surface="darkroom"
                                        className={`relative flex items-center justify-between overflow-hidden border-b-2 border-ink bg-chamber px-5 transition-all ${
                                            activeMission === 'default' ? 'h-24' : 'h-32'
                                        }`}
                                    >
                                        {previewSrc && (
                                            <>
                                                <img
                                                    src={previewSrc}
                                                    alt=""
                                                    aria-hidden="true"
                                                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${
                                                        missingSelectedMission
                                                            ? 'opacity-25 grayscale'
                                                            : activeMission === 'default'
                                                              ? 'opacity-50'
                                                              : 'opacity-75'
                                                    }`}
                                                />
                                                <div
                                                    className={`pointer-events-none absolute inset-0 bg-linear-to-r ${
                                                        activeMission === 'default'
                                                            ? 'from-[#0B0E14]/90 via-[#0B0E14]/65 to-[#0B0E14]/45'
                                                            : 'from-[#0B0E14]/80 via-[#0B0E14]/40 to-[#0B0E14]/25'
                                                    }`}
                                                />
                                            </>
                                        )}

                                        <div className="relative z-10 flex items-center gap-3.5">
                                            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-raspberry/50 bg-chamber/60">
                                                <div className="h-5 w-5 rounded-full border border-dashed border-starlight/30" />
                                                <div className="absolute h-1.5 w-1.5 rounded-full bg-raspberry" />
                                            </div>
                                            <div className="font-mono text-[11px] leading-tight text-starlight/75">
                                                <span className="block font-medium text-starlight">
                                                    {obj.catalog_id}
                                                </span>
                                                <span className="mt-0.5 block text-starlight/60">
                                                    {obj.ra_deg !== null && obj.dec_deg !== null
                                                        ? `${obj.ra_deg.toFixed(1)}° · ${obj.dec_deg.toFixed(1)}°`
                                                        : (obj.spectral_class ?? '—')}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="relative z-10">
                                            {matchedLayer ? (
                                                <span className="border border-emerald/75 bg-chamber/90 px-2 py-0.5 font-mono text-[10px] text-emerald">
                                                    {matchedLayer.mission} ·{' '}
                                                    {pickLocale(
                                                        SPECTRAL_BAND_LABELS[matchedLayer.band],
                                                        locale,
                                                    )}
                                                </span>
                                            ) : missingSelectedMission ? (
                                                <span className="border border-starlight/25 bg-chamber/90 px-2 py-0.5 font-mono text-[10px] text-starlight/55">
                                                    {locale === 'pt'
                                                        ? `sem ${activeMission}`
                                                        : `no ${activeMission}`}
                                                </span>
                                            ) : layersCount > 0 ? (
                                                <span className="border border-emerald/60 bg-chamber/85 px-2 py-0.5 font-mono text-[10px] text-emerald">
                                                    {layersCount}{' '}
                                                    {locale === 'pt'
                                                        ? layersCount === 1
                                                            ? 'camada'
                                                            : 'camadas'
                                                        : layersCount === 1
                                                          ? 'layer'
                                                          : 'layers'}
                                                </span>
                                            ) : (
                                                <span className="font-mono text-[10px] text-starlight/40">
                                                    {obj.spectral_class ?? '—'}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-6">
                                        <div>
                                            <p className="font-mono text-xs text-muted">
                                                {pickLocale(
                                                    OBJECT_TYPE_LABELS[obj.object_type],
                                                    locale,
                                                )}
                                            </p>

                                            <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-ink group-hover:text-raspberry">
                                                {pickLocale(obj.name, locale)}
                                            </h2>

                                            {obj.tagline && (
                                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                                    {pickLocale(obj.tagline, locale)}
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                            <span>{formatConstellation(obj.constellation, locale)}</span>
                                            <span>{pickLocale(obj.distance_label, locale, '—')}</span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </section>
                )}
            </main>
        </AppLayout>
    );
}