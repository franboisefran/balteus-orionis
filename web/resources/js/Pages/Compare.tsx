import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import AppLayout from '../Layouts/AppLayout';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import {
    COMPARISON_PRESETS,
    computeVisualSizes,
    diameterSourceLabel,
    formatCompactNumber,
    formatDiameter,
    formatDistanceLy,
    formatLightCrossingTime,
    formatRatio,
    readMetric,
    resolveDiameter,
    type PhysicalDiameter,
} from '../lib/scaleCompare';
import type { CelestialObject, CelestialObjectType, SpectralLayer } from '../types/domain';

type CompareLayer = Pick<
    SpectralLayer,
    'id' | 'band' | 'mission' | 'image_path' | 'is_default' | 'sort_order'
>;

type CompareObject = Omit<CelestialObject, 'spectral_layers'> & {
    spectral_layers?: CompareLayer[];
};

interface CompareProps {
    objects: CompareObject[];
    initialA: string | null;
    initialB: string | null;
}

const TYPE_ORDER: CelestialObjectType[] = [
    'solar_body',
    'exoplanet',
    'pulsar',
    'white_dwarf',
    'brown_dwarf',
    'star',
    'star_system',
    'nebula',
    'supernova_remnant',
    'star_cluster',
    'black_hole',
    'quasar',
    'galaxy',
    'galaxy_cluster',
];

function resolveObjectImage(object: CompareObject): string | null {
    if (object.hero_image_path) return object.hero_image_path;
    const defaultLayer = object.spectral_layers?.find((layer) => layer.is_default);
    return defaultLayer?.image_path ?? object.spectral_layers?.[0]?.image_path ?? null;
}

interface CircleVisualProps {
    object: CompareObject;
    diameter: PhysicalDiameter | null;
    px: number;
    accent: 'raspberry' | 'emerald';
    locale: Locale;
    isSubpixel: boolean;
}

function ScaleOrb({
    object,
    diameter,
    px,
    accent,
    locale,
    isSubpixel,
}: CircleVisualProps) {
    const image = resolveObjectImage(object);
    const isBlackHole =
        object.object_type === 'black_hole' || object.object_type === 'quasar';

    const ringColor = accent === 'raspberry' ? '#E84A7F' : '#3CE8B5';

    return (
        <div className="flex flex-col items-center">
            <div className="relative flex h-60 w-60 items-center justify-center sm:h-64 sm:w-64">
                {/* Retícula de referência */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-gridline/70"
                />

                {diameter ? (
                    <div
                        className="relative flex items-center justify-center rounded-full transition-all duration-300"
                        style={{
                            width: `${px}px`,
                            height: `${px}px`,
                            boxShadow: isBlackHole
                                ? `0 0 0 2px ${ringColor}, 0 0 28px ${ringColor}66`
                                : `0 0 0 2px ${ringColor}, 0 0 22px ${ringColor}40`,
                            backgroundColor: isBlackHole ? '#04060A' : '#111827',
                        }}
                    >
                        {!isBlackHole && image && px >= 16 && (
                            <img
                                src={image}
                                alt={pickLocale(object.name, locale)}
                                className="h-full w-full rounded-full object-cover"
                            />
                        )}

                        {isBlackHole && px >= 28 && (
                            <div
                                aria-hidden="true"
                                className="h-3/4 w-3/4 rounded-full bg-black"
                                style={{
                                    boxShadow: `inset 0 0 12px ${ringColor}80`,
                                }}
                            />
                        )}

                        {/* Indicador de alvo quando fica minúsculo em escala linear */}
                        {isSubpixel && (
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-3 rounded-full border border-dashed opacity-85"
                                style={{ borderColor: ringColor }}
                            />
                        )}
                    </div>
                ) : (
                    <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-dashed border-gridline px-3 text-center font-mono text-[10px] text-starlight/60">
                        <span>{locale === 'pt' ? 'Sem diâmetro único' : 'No single diameter'}</span>
                    </div>
                )}
            </div>

            <div className="mt-2 text-center">
                <span
                    className={`font-mono text-[11px] font-bold tracking-wider ${
                        accent === 'raspberry' ? 'text-raspberry' : 'text-emerald'
                    }`}
                >
                    {object.catalog_id}
                </span>
                <h3 className="mt-0.5 font-editorial text-xl font-bold text-starlight">
                    {pickLocale(object.name, locale)}
                </h3>
                <p className="mt-1 font-mono text-xs text-starlight/80">
                    {diameter
                        ? formatDiameter(diameter.km, locale)
                        : locale === 'pt'
                          ? 'Sistema múltiplo'
                          : 'Multiple system'}
                </p>
                {diameter && (
                    <p className="mt-0.5 font-mono text-[10px] text-starlight/50">
                        {diameterSourceLabel(diameter.source, locale)}
                    </p>
                )}
            </div>
        </div>
    );
}

export default function Compare({ objects, initialA, initialB }: CompareProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const defaultA = useMemo(() => {
        if (initialA && objects.some((o) => o.slug === initialA)) return initialA;
        if (objects.some((o) => o.slug === 'sun')) return 'sun';
        return objects[0]?.slug ?? '';
    }, [objects, initialA]);

    const defaultB = useMemo(() => {
        if (initialB && objects.some((o) => o.slug === initialB)) return initialB;
        if (objects.some((o) => o.slug === 'stephenson-2-18')) return 'stephenson-2-18';
        return objects[1]?.slug ?? objects[0]?.slug ?? '';
    }, [objects, initialB]);

    const [slugA, setSlugA] = useState<string>(defaultA);
    const [slugB, setSlugB] = useState<string>(defaultB);
    const [scaleMode, setScaleMode] = useState<'linear' | 'log'>('linear');
    const [copiedLink, setCopiedLink] = useState(false);

    useEffect(() => {
        if (!slugA || !slugB) return;
        const url = new URL(window.location.href);
        url.searchParams.set('a', slugA);
        url.searchParams.set('b', slugB);
        window.history.replaceState({}, '', url.toString());
    }, [slugA, slugB]);

    const objectA = useMemo(
        () => objects.find((o) => o.slug === slugA) ?? objects[0] ?? null,
        [objects, slugA],
    );

    const objectB = useMemo(
        () => objects.find((o) => o.slug === slugB) ?? objects[1] ?? objects[0] ?? null,
        [objects, slugB],
    );

    const groupedObjects = useMemo(() => {
        const groups = new Map<CelestialObjectType, CompareObject[]>();
        for (const obj of objects) {
            const list = groups.get(obj.object_type) ?? [];
            list.push(obj);
            groups.set(obj.object_type, list);
        }
        return TYPE_ORDER.filter((type) => (groups.get(type)?.length ?? 0) > 0).map((type) => ({
            type,
            items: (groups.get(type) ?? []).sort((a, b) =>
                pickLocale(a.name, locale).localeCompare(
                    pickLocale(b.name, locale),
                    locale === 'pt' ? 'pt-BR' : 'en-US',
                ),
            ),
        }));
    }, [objects, locale]);

    const diameterA = useMemo(() => (objectA ? resolveDiameter(objectA) : null), [objectA]);
    const diameterB = useMemo(() => (objectB ? resolveDiameter(objectB) : null), [objectB]);

    const visualSizes = useMemo(() => {
        if (!diameterA || !diameterB) {
            return { pxA: 140, pxB: 140, subpixelSide: null as 'a' | 'b' | null };
        }
        return computeVisualSizes(diameterA.km, diameterB.km, scaleMode, 210);
    }, [diameterA, diameterB, scaleMode]);

    const diameterComparison = useMemo(() => {
        if (!diameterA || !diameterB || !objectA || !objectB) return null;
        if (Math.abs(diameterA.km - diameterB.km) / Math.max(diameterA.km, diameterB.km) < 0.01) {
            return {
                ratio: 1,
                larger: 'equal' as const,
            };
        }
        if (diameterA.km > diameterB.km) {
            return {
                ratio: diameterA.km / diameterB.km,
                larger: 'a' as const,
            };
        }
        return {
            ratio: diameterB.km / diameterA.km,
            larger: 'b' as const,
        };
    }, [diameterA, diameterB, objectA, objectB]);

    const availablePresets = useMemo(
        () =>
            COMPARISON_PRESETS.filter(
                (preset) =>
                    objects.some((o) => o.slug === preset.slugA) &&
                    objects.some((o) => o.slug === preset.slugB),
            ),
        [objects],
    );

    const swapObjects = () => {
        setSlugA(slugB);
        setSlugB(slugA);
    };

    const copyShareUrl = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopiedLink(true);
            window.setTimeout(() => setCopiedLink(false), 2000);
        } catch {
            // Ignora caso o navegador bloqueie clipboard fora de HTTPS
        }
    };

    if (!objectA || !objectB) {
        return null;
    }

    const massA = readMetric(objectA.physical_metrics, 'mass_solar');
    const massB = readMetric(objectB.physical_metrics, 'mass_solar');
    const lumA = readMetric(objectA.physical_metrics, 'luminosity_solar');
    const lumB = readMetric(objectB.physical_metrics, 'luminosity_solar');
    const tempA = readMetric(objectA.physical_metrics, 'surface_temp_k');
    const tempB = readMetric(objectB.physical_metrics, 'surface_temp_k');
    const ageA = readMetric(objectA.physical_metrics, 'age_myr');
    const ageB = readMetric(objectB.physical_metrics, 'age_myr');
    const distA =
        objectA.distance_ly !== null && Number.isFinite(Number(objectA.distance_ly))
            ? Number(objectA.distance_ly)
            : null;
    const distB =
        objectB.distance_ly !== null && Number.isFinite(Number(objectB.distance_ly))
            ? Number(objectB.distance_ly)
            : null;
    const magA =
        objectA.apparent_magnitude !== null && Number.isFinite(Number(objectA.apparent_magnitude))
            ? Number(objectA.apparent_magnitude)
            : null;
    const magB =
        objectB.apparent_magnitude !== null && Number.isFinite(Number(objectB.apparent_magnitude))
            ? Number(objectB.apparent_magnitude)
            : null;

    const rows: Array<{
        id: string;
        label: string;
        valA: string;
        valB: string;
        ratio: string;
        winner: 'a' | 'b' | null;
    }> = [
        {
            id: 'diameter',
            label: locale === 'pt' ? 'Diâmetro físico' : 'Physical diameter',
            valA: diameterA ? formatDiameter(diameterA.km, locale) : '—',
            valB: diameterB ? formatDiameter(diameterB.km, locale) : '—',
            ratio:
                diameterA && diameterB
                    ? formatRatio(
                          Math.max(diameterA.km, diameterB.km) /
                              Math.min(diameterA.km, diameterB.km),
                          locale,
                      )
                    : '—',
            winner:
                diameterA && diameterB && diameterA.km !== diameterB.km
                    ? diameterA.km > diameterB.km
                        ? 'a'
                        : 'b'
                    : null,
        },
        {
            id: 'light-crossing',
            label:
                locale === 'pt' ? 'Luz de ponta a ponta' : 'Light-crossing time',
            valA: diameterA ? formatLightCrossingTime(diameterA.km, locale) : '—',
            valB: diameterB ? formatLightCrossingTime(diameterB.km, locale) : '—',
            ratio:
                diameterA && diameterB
                    ? formatRatio(
                          Math.max(diameterA.km, diameterB.km) /
                              Math.min(diameterA.km, diameterB.km),
                          locale,
                      )
                    : '—',
            winner:
                diameterA && diameterB && diameterA.km !== diameterB.km
                    ? diameterA.km > diameterB.km
                        ? 'a'
                        : 'b'
                    : null,
        },
        {
            id: 'distance',
            label: locale === 'pt' ? 'Distância da Terra' : 'Distance from Earth',
            valA: distA !== null ? formatDistanceLy(distA, locale) : '—',
            valB: distB !== null ? formatDistanceLy(distB, locale) : '—',
            ratio:
                distA && distB
                    ? formatRatio(Math.max(distA, distB) / Math.min(distA, distB), locale)
                    : '—',
            winner:
                distA !== null && distB !== null && distA !== distB
                    ? distA > distB
                        ? 'a'
                        : 'b'
                    : null,
        },
        {
            id: 'mass',
            label: locale === 'pt' ? 'Massa (M☉)' : 'Mass (M☉)',
            valA: massA !== null ? `${formatCompactNumber(massA, locale, 2)} M☉` : '—',
            valB: massB !== null ? `${formatCompactNumber(massB, locale, 2)} M☉` : '—',
            ratio:
                massA && massB
                    ? formatRatio(Math.max(massA, massB) / Math.min(massA, massB), locale)
                    : '—',
            winner:
                massA !== null && massB !== null && massA !== massB
                    ? massA > massB
                        ? 'a'
                        : 'b'
                    : null,
        },
        {
            id: 'luminosity',
            label: locale === 'pt' ? 'Luminosidade (L☉)' : 'Luminosity (L☉)',
            valA: lumA !== null ? `${formatCompactNumber(lumA, locale, 1)} L☉` : '—',
            valB: lumB !== null ? `${formatCompactNumber(lumB, locale, 1)} L☉` : '—',
            ratio:
                lumA && lumB
                    ? formatRatio(Math.max(lumA, lumB) / Math.min(lumA, lumB), locale)
                    : '—',
            winner:
                lumA !== null && lumB !== null && lumA !== lumB
                    ? lumA > lumB
                        ? 'a'
                        : 'b'
                    : null,
        },
        {
            id: 'temp',
            label: locale === 'pt' ? 'Temperatura' : 'Surface temp.',
            valA: tempA !== null ? `${formatCompactNumber(tempA, locale, 0)} K` : '—',
            valB: tempB !== null ? `${formatCompactNumber(tempB, locale, 0)} K` : '—',
            ratio:
                tempA && tempB
                    ? formatRatio(Math.max(tempA, tempB) / Math.min(tempA, tempB), locale)
                    : '—',
            winner:
                tempA !== null && tempB !== null && tempA !== tempB
                    ? tempA > tempB
                        ? 'a'
                        : 'b'
                    : null,
        },
        {
            id: 'magnitude',
            label: locale === 'pt' ? 'Magnitude aparente' : 'Apparent magnitude',
            valA: magA !== null ? `${magA}` : '—',
            valB: magB !== null ? `${magB}` : '—',
            ratio:
                magA !== null && magB !== null
                    ? formatRatio(2.5118864315 ** Math.abs(magA - magB), locale)
                    : '—',
            // Magnitude menor = mais brilhante visto da Terra
            winner:
                magA !== null && magB !== null && magA !== magB
                    ? magA < magB
                        ? 'a'
                        : 'b'
                    : null,
        },
        {
            id: 'age',
            label: locale === 'pt' ? 'Idade estimada' : 'Estimated age',
            valA: ageA !== null ? `${formatCompactNumber(ageA, locale, 0)} Myr` : '—',
            valB: ageB !== null ? `${formatCompactNumber(ageB, locale, 0)} Myr` : '—',
            ratio:
                ageA && ageB
                    ? formatRatio(Math.max(ageA, ageB) / Math.min(ageA, ageB), locale)
                    : '—',
            winner:
                ageA !== null && ageB !== null && ageA !== ageB
                    ? ageA > ageB
                        ? 'a'
                        : 'b'
                    : null,
        },
    ];

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Comparador de Escala · Balteus Orionis'
                        : 'Scale Comparator · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                {/* Cabeçalho */}
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                        <span>
                            {locale === 'pt'
                                ? 'INSTRUMENTO · COMPARADOR CÓSMICO'
                                : 'INSTRUMENT · COSMIC COMPARATOR'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt'
                            ? 'Comparador de escala lado a lado'
                            : 'Side-by-side scale comparator'}
                    </h1>

                    <p className="mt-3 text-pretty font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Coloque quaisquer dois objetos do Atlas frente a frente em diâmetro, massa, brilho e tempo de luz'
                            : 'Put any two Atlas objects head to head across diameter, mass, brightness, and light-travel time'}
                    </p>
                </header>

                {/* Presets de choque de escala */}
                <section
                    aria-label={locale === 'pt' ? 'Duelos sugeridos' : 'Suggested matchups'}
                    className="mt-8 border-2 border-ink bg-paper p-5 shadow-brutal-sm"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            {locale === 'pt'
                                ? 'Choques de escala em 1 clique'
                                : 'One-click scale matchups'}
                        </p>
                        <button
                            type="button"
                            onClick={copyShareUrl}
                            className="cursor-pointer border border-ink/40 bg-cream px-2.5 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                        >
                            {copiedLink
                                ? locale === 'pt'
                                    ? 'Link copiado ✓'
                                    : 'Link copied ✓'
                                : locale === 'pt'
                                  ? 'Copiar link do duelo'
                                  : 'Copy matchup link'}
                        </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {availablePresets.map((preset) => {
                            const active = slugA === preset.slugA && slugB === preset.slugB;
                            return (
                                <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => {
                                        setSlugA(preset.slugA);
                                        setSlugB(preset.slugB);
                                    }}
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

                    {/* Seletores A e B */}
                    <div className="mt-5 grid items-end gap-3 border-t border-ink/15 pt-5 md:grid-cols-[1fr_auto_1fr]">
                        <div>
                            <label
                                htmlFor="compare-select-a"
                                className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-raspberry"
                            >
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-raspberry" />
                                {locale === 'pt' ? 'Objeto A' : 'Object A'}
                            </label>
                            <select
                                id="compare-select-a"
                                value={slugA}
                                onChange={(e) => setSlugA(e.target.value)}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs font-semibold text-ink focus:border-raspberry focus:outline-none"
                            >
                                {groupedObjects.map((group) => (
                                    <optgroup
                                        key={group.type}
                                        label={pickLocale(OBJECT_TYPE_LABELS[group.type], locale)}
                                    >
                                        {group.items.map((item) => (
                                            <option key={item.slug} value={item.slug}>
                                                {pickLocale(item.name, locale)} ({item.catalog_id})
                                            </option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>
                        </div>

                        <button
                            type="button"
                            onClick={swapObjects}
                            title={locale === 'pt' ? 'Inverter lados' : 'Swap sides'}
                            className="cursor-pointer self-end border-2 border-ink bg-cream px-3.5 py-2 font-mono text-xs font-bold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
                        >
                            ⇄
                        </button>

                        <div>
                            <label
                                htmlFor="compare-select-b"
                                className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald"
                            >
                                <span className="inline-block h-2.5 w-2.5 rounded-full border border-ink bg-emerald" />
                                {locale === 'pt' ? 'Objeto B' : 'Object B'}
                            </label>
                            <select
                                id="compare-select-b"
                                value={slugB}
                                onChange={(e) => setSlugB(e.target.value)}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs font-semibold text-ink focus:border-emerald focus:outline-none"
                            >
                                {groupedObjects.map((group) => (
                                    <optgroup
                                        key={group.type}
                                        label={pickLocale(OBJECT_TYPE_LABELS[group.type], locale)}
                                    >
                                        {group.items.map((item) => (
                                            <option key={item.slug} value={item.slug}>
                                                {pickLocale(item.name, locale)} ({item.catalog_id})
                                            </option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>
                        </div>
                    </div>
                </section>

                {/* Palco darkroom de comparação visual */}
                <section
                    data-surface="darkroom"
                    className="mt-8 border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal-sm"
                >
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gridline pb-4">
                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald">
                                {locale === 'pt'
                                    ? 'Proporção de diâmetro físico'
                                    : 'Physical diameter proportion'}
                            </p>
                            <h2 className="mt-1 font-editorial text-2xl font-bold text-starlight">
                                {diameterComparison ? (
                                    diameterComparison.larger === 'equal' ? (
                                        locale === 'pt'
                                            ? 'Praticamente o mesmo diâmetro'
                                            : 'Nearly identical diameter'
                                    ) : (
                                        <>
                                            {pickLocale(
                                                diameterComparison.larger === 'a'
                                                    ? objectA.name
                                                    : objectB.name,
                                                locale,
                                            )}{' '}
                                            {locale === 'pt' ? 'é' : 'is'}{' '}
                                            <span className="text-emerald">
                                                {formatRatio(diameterComparison.ratio, locale)}
                                            </span>{' '}
                                            {locale === 'pt'
                                                ? 'maior em diâmetro'
                                                : 'wider in diameter'}
                                        </>
                                    )
                                ) : locale === 'pt' ? (
                                    'Comparação de telemetria física'
                                ) : (
                                    'Physical telemetry comparison'
                                )}
                            </h2>
                        </div>

                        <div
                            role="group"
                            aria-label={locale === 'pt' ? 'Modo de escala' : 'Scale mode'}
                            className="inline-flex border border-gridline bg-[#06080D] font-mono text-xs"
                        >
                            <button
                                type="button"
                                onClick={() => setScaleMode('linear')}
                                className={`cursor-pointer px-3 py-1.5 transition-colors ${
                                    scaleMode === 'linear'
                                        ? 'bg-emerald font-bold text-chamber'
                                        : 'text-starlight/75 hover:text-starlight'
                                }`}
                            >
                                {locale === 'pt' ? 'Escala real' : 'True linear'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setScaleMode('log')}
                                className={`cursor-pointer px-3 py-1.5 transition-colors ${
                                    scaleMode === 'log'
                                        ? 'bg-emerald font-bold text-chamber'
                                        : 'text-starlight/75 hover:text-starlight'
                                }`}
                            >
                                {locale === 'pt' ? 'Logarítmica (log₁₀)' : 'Logarithmic (log₁₀)'}
                            </button>
                        </div>
                    </div>

                    {/* Dois discos lado a lado */}
                    <div className="mt-6 grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
                        <ScaleOrb
                            object={objectA}
                            diameter={diameterA}
                            px={visualSizes.pxA}
                            accent="raspberry"
                            locale={locale}
                            isSubpixel={visualSizes.subpixelSide === 'a'}
                        />

                        <div className="flex flex-col items-center justify-center gap-2 text-center font-mono">
                            <span className="border border-gridline bg-[#06080D] px-3 py-1 text-xs font-bold text-starlight/80">
                                VS
                            </span>
                            {diameterComparison && diameterComparison.larger !== 'equal' && (
                                <span className="text-[11px] text-starlight/60">
                                    1 : {formatRatio(diameterComparison.ratio, locale).replace('×', '')}
                                </span>
                            )}
                        </div>

                        <ScaleOrb
                            object={objectB}
                            diameter={diameterB}
                            px={visualSizes.pxB}
                            accent="emerald"
                            locale={locale}
                            isSubpixel={visualSizes.subpixelSide === 'b'}
                        />
                    </div>

                    {/* Aviso de sub-pixel quando a diferença é brutal em escala linear */}
                    {scaleMode === 'linear' && visualSizes.subpixelSide && diameterComparison && (
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-amber/50 bg-amber/10 px-4 py-3 font-mono text-xs text-starlight">
                            <span>
                                {locale === 'pt'
                                    ? `Na escala linear real (${formatRatio(diameterComparison.ratio, locale)}), o objeto menor encolhe abaixo de 1 pixel — marcamos sua posição com um alvo tracejado`
                                    : `At true linear scale (${formatRatio(diameterComparison.ratio, locale)}), the smaller object shrinks below 1 pixel — marked with a dashed reticle`}
                            </span>
                            <button
                                type="button"
                                onClick={() => setScaleMode('log')}
                                className="shrink-0 cursor-pointer border border-emerald bg-emerald px-3 py-1 font-bold text-chamber hover:opacity-90"
                            >
                                {locale === 'pt'
                                    ? 'Ver em escala log₁₀'
                                    : 'Switch to log₁₀ scale'}
                            </button>
                        </div>
                    )}

                    {/* Faixa de travessia da luz */}
                    {diameterA && diameterB && (
                        <div className="mt-6 grid gap-3 border-t border-gridline pt-5 font-mono text-xs sm:grid-cols-2">
                            <div className="border border-gridline bg-[#06080D] px-4 py-3">
                                <span className="text-[10px] uppercase tracking-wider text-raspberry">
                                    {locale === 'pt'
                                        ? `Um fóton atravessa ${pickLocale(objectA.name, locale)} em`
                                        : `A photon crosses ${pickLocale(objectA.name, locale)} in`}
                                </span>
                                <p className="mt-1 text-base font-bold text-starlight">
                                    {formatLightCrossingTime(diameterA.km, locale)}
                                </p>
                            </div>
                            <div className="border border-gridline bg-[#06080D] px-4 py-3">
                                <span className="text-[10px] uppercase tracking-wider text-emerald">
                                    {locale === 'pt'
                                        ? `Um fóton atravessa ${pickLocale(objectB.name, locale)} em`
                                        : `A photon crosses ${pickLocale(objectB.name, locale)} in`}
                                </span>
                                <p className="mt-1 text-base font-bold text-starlight">
                                    {formatLightCrossingTime(diameterB.km, locale)}
                                </p>
                            </div>
                        </div>
                    )}
                </section>

                {/* Tabela comparativa completa */}
                <section
                    aria-label={locale === 'pt' ? 'Tabela de telemetria' : 'Telemetry table'}
                    className="mt-8 border-2 border-ink bg-paper shadow-brutal-sm"
                >
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left font-mono text-xs">
                            <thead>
                                <tr className="border-b-2 border-ink bg-cream">
                                    <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted">
                                        {locale === 'pt' ? 'Métrica' : 'Metric'}
                                    </th>
                                    <th className="px-4 py-3 text-raspberry">
                                        <span className="block text-[10px] opacity-75">
                                            {objectA.catalog_id}
                                        </span>
                                        <span className="font-editorial text-base font-bold text-ink">
                                            {pickLocale(objectA.name, locale)}
                                        </span>
                                    </th>
                                    <th className="px-4 py-3 text-emerald">
                                        <span className="block text-[10px] text-ink/60">
                                            {objectB.catalog_id}
                                        </span>
                                        <span className="font-editorial text-base font-bold text-ink">
                                            {pickLocale(objectB.name, locale)}
                                        </span>
                                    </th>
                                    <th className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-muted">
                                        {locale === 'pt' ? 'Razão' : 'Ratio'}
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-ink/15">
                                {rows.map((row) => (
                                    <tr key={row.id} className="hover:bg-cream/60">
                                        <td className="px-4 py-3 font-semibold text-muted">
                                            {row.label}
                                        </td>
                                        <td
                                            className={`px-4 py-3 ${
                                                row.winner === 'a'
                                                    ? 'font-bold text-raspberry'
                                                    : 'text-ink'
                                            }`}
                                        >
                                            {row.valA}
                                        </td>
                                        <td
                                            className={`px-4 py-3 ${
                                                row.winner === 'b'
                                                    ? 'font-bold text-ink underline decoration-emerald decoration-2 underline-offset-4'
                                                    : 'text-ink'
                                            }`}
                                        >
                                            {row.valB}
                                        </td>
                                        <td className="px-4 py-3 text-right font-semibold text-muted">
                                            {row.ratio}
                                        </td>
                                    </tr>
                                ))}

                                {/* Linha de contexto (constelação e tipo) */}
                                <tr className="bg-cream/40">
                                    <td className="px-4 py-3 font-semibold text-muted">
                                        {locale === 'pt' ? 'Tipo · Constelação' : 'Class · Constellation'}
                                    </td>
                                    <td className="px-4 py-3 text-ink">
                                        {pickLocale(OBJECT_TYPE_LABELS[objectA.object_type], locale)}
                                        {objectA.constellation
                                            ? ` · ${formatConstellation(objectA.constellation, locale)}`
                                            : ''}
                                    </td>
                                    <td className="px-4 py-3 text-ink">
                                        {pickLocale(OBJECT_TYPE_LABELS[objectB.object_type], locale)}
                                        {objectB.constellation
                                            ? ` · ${formatConstellation(objectB.constellation, locale)}`
                                            : ''}
                                    </td>
                                    <td className="px-4 py-3 text-right text-muted">—</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Links diretos para as fichas do Atlas */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink bg-cream px-5 py-3.5 font-mono text-xs">
                        <Link
                            href={`/atlas/${objectA.slug}`}
                            className="font-bold text-raspberry hover:underline"
                        >
                            {locale === 'pt'
                                ? `Abrir ficha de ${pickLocale(objectA.name, locale)} →`
                                : `Open ${pickLocale(objectA.name, locale)} profile →`}
                        </Link>
                        <Link
                            href={`/atlas/${objectB.slug}`}
                            className="font-bold text-ink underline decoration-emerald decoration-2 underline-offset-4 hover:text-raspberry"
                        >
                            {locale === 'pt'
                                ? `Abrir ficha de ${pickLocale(objectB.name, locale)} →`
                                : `Open ${pickLocale(objectB.name, locale)} profile →`}
                        </Link>
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}