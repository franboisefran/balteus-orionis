import { Head, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import SkyMapCanvas, {
    clampViewport,
    type PlottedObject,
    type SkyMapObject,
    type SkyViewport,
} from '../Components/SkyMap/SkyMapCanvas';
import SkyMapInspector from '../Components/SkyMap/SkyMapInspector';
import AppLayout from '../Layouts/AppLayout';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import { normalizeSearchText } from '../lib/search';
import { SKY_REGIONS, type SkyRegionId } from '../lib/skyMap';
import {
    evaluateSkyVisibility,
    HEMISPHERE_PRESETS,
    type HemispherePresetId,
} from '../lib/skyVisibility';
import type { CelestialObjectType } from '../types/domain';

interface SkyMapProps {
    objects: SkyMapObject[];
    initialTarget: string | null;
}

function isDaytimeSun(object: SkyMapObject): boolean {
    return (
        object.slug === 'sun' ||
        object.slug === 'sol' ||
        object.catalog_id.toLowerCase() === 'sol'
    );
}

function resolveObjectImage(object: SkyMapObject): string | null {
    if (object.hero_image_path) return object.hero_image_path;
    const defaultLayer = object.spectral_layers?.find((layer) => layer.is_default);
    return defaultLayer?.image_path ?? object.spectral_layers?.[0]?.image_path ?? null;
}

export default function SkyMap({ objects, initialTarget }: SkyMapProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const today = useMemo(() => new Date(), []);

    const [regionId, setRegionId] = useState<SkyRegionId | 'custom'>('all');
    const [viewport, setViewport] = useState<SkyViewport>({
        raMinDeg: SKY_REGIONS[0].raMinDeg,
        raMaxDeg: SKY_REGIONS[0].raMaxDeg,
        decMinDeg: SKY_REGIONS[0].decMinDeg,
        decMaxDeg: SKY_REGIONS[0].decMaxDeg,
    });
    const [hemisphereId, setHemisphereId] = useState<HemispherePresetId>('south');
    const [typeFilter, setTypeFilter] = useState<CelestialObjectType | 'all'>('all');
    const [query, setQuery] = useState('');
    const [tonightOnly, setTonightOnly] = useState(false);
    const [showLabels, setShowLabels] = useState(false);

    const activePreset =
        HEMISPHERE_PRESETS.find((p) => p.id === hemisphereId) ?? HEMISPHERE_PRESETS[0];

    const applyRegion = (id: SkyRegionId) => {
        const region = SKY_REGIONS.find((r) => r.id === id) ?? SKY_REGIONS[0];
        setRegionId(id);
        setViewport({
            raMinDeg: region.raMinDeg,
            raMaxDeg: region.raMaxDeg,
            decMinDeg: region.decMinDeg,
            decMaxDeg: region.decMaxDeg,
        });
        setShowLabels(id === 'orion' || id === 'galactic');
    };

    const focusOnCoords = (raDeg: number, decDeg: number, spanRa = 18, spanDec = 12) => {
        setRegionId('custom');
        setShowLabels(true);
        setViewport(
            clampViewport({
                raMinDeg: raDeg - spanRa / 2,
                raMaxDeg: raDeg + spanRa / 2,
                decMinDeg: decDeg - spanDec / 2,
                decMaxDeg: decDeg + spanDec / 2,
            }),
        );
    };

    const { plotted, excludedCount } = useMemo(() => {
        const list: PlottedObject[] = [];
        let skipped = 0;

        for (const obj of objects) {
            if (
                isDaytimeSun(obj) ||
                obj.ra_deg === null ||
                obj.dec_deg === null ||
                !Number.isFinite(Number(obj.ra_deg)) ||
                !Number.isFinite(Number(obj.dec_deg))
            ) {
                skipped += 1;
                continue;
            }

            const raDeg = ((Number(obj.ra_deg) % 360) + 360) % 360;
            const decDeg = Math.max(-90, Math.min(90, Number(obj.dec_deg)));
            const visibility = evaluateSkyVisibility(
                raDeg,
                decDeg,
                today,
                activePreset.latitudeDeg,
                locale,
            );

            list.push({
                object: obj,
                raDeg,
                decDeg,
                magnitude:
                    obj.apparent_magnitude !== null &&
                    Number.isFinite(Number(obj.apparent_magnitude))
                        ? Number(obj.apparent_magnitude)
                        : null,
                visibility,
                imagePath: resolveObjectImage(obj),
            });
        }

        return { plotted: list, excludedCount: skipped };
    }, [objects, today, activePreset.latitudeDeg, locale]);

    const hemisphereStats = useMemo(() => {
        let visibleTonight = 0;
        let neverRises = 0;
        let circumpolar = 0;

        for (const item of plotted) {
            if (item.visibility.status === 'prime' || item.visibility.status === 'visible') {
                visibleTonight += 1;
            }
            if (item.visibility.status === 'never_rises') {
                neverRises += 1;
            }
            if (item.visibility.isCircumpolar) {
                circumpolar += 1;
            }
        }
        return { visibleTonight, neverRises, circumpolar };
    }, [plotted]);

    const defaultSlug = useMemo(() => {
        if (initialTarget && plotted.some((p) => p.object.slug === initialTarget)) {
            return initialTarget;
        }
        if (plotted.some((p) => p.object.slug === 'm42-orion-nebula')) {
            return 'm42-orion-nebula';
        }
        return plotted[0]?.object.slug ?? '';
    }, [plotted, initialTarget]);

    const [selectedSlug, setSelectedSlug] = useState<string>(defaultSlug);

    useEffect(() => {
        if (!selectedSlug) return;
        const url = new URL(window.location.href);
        url.searchParams.set('target', selectedSlug);
        window.history.replaceState({}, '', url.toString());
    }, [selectedSlug]);

    const filteredPlotted = useMemo(() => {
        const q = normalizeSearchText(query.trim());

        return plotted.filter((item) => {
            if (typeFilter !== 'all' && item.object.object_type !== typeFilter) {
                return false;
            }
            if (
                tonightOnly &&
                item.visibility.status !== 'prime' &&
                item.visibility.status !== 'visible'
            ) {
                return false;
            }
            if (q !== '') {
                const typeLabels = OBJECT_TYPE_LABELS[item.object.object_type];
                const constellationName = item.object.constellation
                    ? formatConstellation(item.object.constellation, locale)
                    : '';
                const haystack = normalizeSearchText(
                    [
                        item.object.catalog_id,
                        item.object.slug,
                        item.object.name.pt,
                        item.object.name.en,
                        item.object.constellation ?? '',
                        constellationName,
                        typeLabels?.pt ?? '',
                        typeLabels?.en ?? '',
                    ].join(' '),
                );
                if (!haystack.includes(q)) return false;
            }
            return true;
        });
    }, [plotted, typeFilter, tonightOnly, query, locale]);

    const typeCounts = useMemo(() => {
        const map = new Map<CelestialObjectType, number>();
        for (const item of plotted) {
            map.set(item.object.object_type, (map.get(item.object.object_type) ?? 0) + 1);
        }
        return map;
    }, [plotted]);

    const selectedItem = useMemo(
        () =>
            plotted.find((p) => p.object.slug === selectedSlug) ??
            filteredPlotted[0] ??
            plotted[0] ??
            null,
        [plotted, filteredPlotted, selectedSlug],
    );

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Carta celeste interativa · Balteus Orionis'
                        : 'Interactive Sky Map · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                        <span>
                            {locale === 'pt'
                                ? 'INSTRUMENTO · CARTA CELESTE J2000'
                                : 'INSTRUMENT · J2000 CELESTIAL CHART'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Carta celeste interativa' : 'Interactive Sky Map'}
                    </h1>

                    <p className="mt-3 text-pretty font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Todos os astros do Atlas plotados em coordenadas equatoriais reais, com zoom livre, Via Láctea, eclíptica e constelações'
                            : 'Every Atlas target plotted in true equatorial coordinates, with free zoom, Milky Way, ecliptic, and constellations'}
                    </p>
                </header>

                {/* Barra de controles: Região + Hemisfério */}
                <section
                    aria-label={locale === 'pt' ? 'Região e hemisfério' : 'Region and hemisphere'}
                    className="mt-8 grid gap-4 border-2 border-ink bg-paper p-5 shadow-brutal-sm lg:grid-cols-12"
                >
                    <div className="lg:col-span-7">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            {locale === 'pt' ? 'Enquadramento da carta' : 'Chart framing'}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {SKY_REGIONS.map((region) => (
                                <button
                                    key={region.id}
                                    type="button"
                                    onClick={() => applyRegion(region.id)}
                                    className={`cursor-pointer border-2 px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                                        regionId === region.id
                                            ? 'border-ink bg-ink text-cream shadow-brutal-sm'
                                            : 'border-ink/40 bg-cream text-ink hover:border-ink'
                                    }`}
                                >
                                    {region.label[locale]}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-ink/15 pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            {locale === 'pt' ? 'Horizonte de referência' : 'Reference horizon'}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {HEMISPHERE_PRESETS.map((preset) => (
                                <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => setHemisphereId(preset.id)}
                                    className={`cursor-pointer border-2 px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                                        hemisphereId === preset.id
                                            ? 'border-ink bg-ink text-cream shadow-brutal-sm'
                                            : 'border-ink/35 bg-cream text-ink hover:border-ink'
                                    }`}
                                >
                                    {preset.shortLabel[locale]}
                                </button>
                            ))}
                        </div>
                        <p className="mt-2 font-mono text-[11px] text-muted">
                            {locale === 'pt'
                                ? `${hemisphereStats.visibleTonight} visíveis hoje · ${hemisphereStats.circumpolar} circumpolares · ${hemisphereStats.neverRises} nunca nascem`
                                : `${hemisphereStats.visibleTonight} up tonight · ${hemisphereStats.circumpolar} circumpolar · ${hemisphereStats.neverRises} never rise`}
                        </p>
                    </div>
                </section>

                <SkyMapCanvas
                    locale={locale}
                    viewport={viewport}
                    onViewportChange={setViewport}
                    onCustomViewport={() => setRegionId('custom')}
                    onResetRegion={() => applyRegion('all')}
                    onFocusCoords={focusOnCoords}
                    activePreset={activePreset}
                    filteredPlotted={filteredPlotted}
                    selectedItem={selectedItem}
                    onSelectSlug={setSelectedSlug}
                    typeFilter={typeFilter}
                    onTypeFilterChange={setTypeFilter}
                    typeCounts={typeCounts}
                    showLabels={showLabels}
                    onToggleLabels={() => setShowLabels((v) => !v)}
                />

                <SkyMapInspector
                    locale={locale}
                    today={today}
                    activePreset={activePreset}
                    selectedItem={selectedItem}
                    filteredPlotted={filteredPlotted}
                    totalPlottedCount={plotted.length}
                    query={query}
                    onQueryChange={setQuery}
                    tonightOnly={tonightOnly}
                    onTonightOnlyChange={setTonightOnly}
                    typeFilter={typeFilter}
                    onClearTypeFilter={() => setTypeFilter('all')}
                    onSelectSlug={setSelectedSlug}
                    onFocusCoords={focusOnCoords}
                />

                {excludedCount > 0 && (
                    <p className="mt-8 font-mono text-[11px] text-muted">
                        {locale === 'pt'
                            ? `* ${excludedCount} objeto(s) móveis do Sistema Solar (como o Sol) não têm posição fixa na carta celeste J2000 — o Sol percorre toda a linha tracejada da eclíptica ao longo do ano`
                            : `* ${excludedCount} moving Solar System body/bodies (such as the Sun) have no fixed J2000 position — the Sun travels along the dashed ecliptic over the year`}
                    </p>
                )}
            </main>
        </AppLayout>
    );
}