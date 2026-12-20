import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type Dispatch,
    type PointerEvent,
    type SetStateAction,
} from 'react';
import { OBJECT_TYPE_LABELS, pickLocale, type Locale } from '../../lib/i18n';
import {
    computeEclipticPoints,
    computeGalacticPlanePoints,
    computeMarkerRadius,
    CONSTELLATION_ASTERISMS,
    formatDecDms,
    formatRaHms,
    OBJECT_TYPE_COLORS,
} from '../../lib/skyMap';
import { HEMISPHERE_PRESETS, type SkyVisibilityResult } from '../../lib/skyVisibility';
import type { CelestialObject, CelestialObjectType, SpectralLayer } from '../../types/domain';

export type SkyMapLayer = Pick<
    SpectralLayer,
    'id' | 'band' | 'mission' | 'image_path' | 'is_default' | 'sort_order'
>;

export type SkyMapObject = Omit<CelestialObject, 'spectral_layers'> & {
    spectral_layers?: SkyMapLayer[];
};

export interface PlottedObject {
    object: SkyMapObject;
    raDeg: number;
    decDeg: number;
    magnitude: number | null;
    visibility: SkyVisibilityResult;
    imagePath: string | null;
}

export interface SkyViewport {
    raMinDeg: number;
    raMaxDeg: number;
    decMinDeg: number;
    decMaxDeg: number;
}

export function clampViewport(vp: SkyViewport): SkyViewport {
    const raSpan = Math.max(6, Math.min(360, vp.raMaxDeg - vp.raMinDeg));
    const decSpan = Math.max(4, Math.min(180, vp.decMaxDeg - vp.decMinDeg));

    let raMin = vp.raMinDeg;
    let raMax = raMin + raSpan;
    if (raMin < 0) {
        raMin = 0;
        raMax = raSpan;
    }
    if (raMax > 360) {
        raMax = 360;
        raMin = 360 - raSpan;
    }

    let decMin = vp.decMinDeg;
    let decMax = decMin + decSpan;
    if (decMin < -90) {
        decMin = -90;
        decMax = -90 + decSpan;
    }
    if (decMax > 90) {
        decMax = 90;
        decMin = 90 - decSpan;
    }

    return {
        raMinDeg: raMin,
        raMaxDeg: raMax,
        decMinDeg: decMin,
        decMaxDeg: decMax,
    };
}

interface SkyMapCanvasProps {
    locale: Locale;
    viewport: SkyViewport;
    onViewportChange: Dispatch<SetStateAction<SkyViewport>>;
    onCustomViewport: () => void;
    onResetRegion: () => void;
    onFocusCoords: (raDeg: number, decDeg: number) => void;
    activePreset: (typeof HEMISPHERE_PRESETS)[number];
    filteredPlotted: PlottedObject[];
    selectedItem: PlottedObject | null;
    onSelectSlug: (slug: string) => void;
    typeFilter: CelestialObjectType | 'all';
    onTypeFilterChange: (next: CelestialObjectType | 'all') => void;
    typeCounts: Map<CelestialObjectType, number>;
    showLabels: boolean;
    onToggleLabels: () => void;
}

const SVG_W = 960;
const SVG_H = 520;
const PAD_L = 52;
const PAD_R = 24;
const PAD_T = 26;
const PAD_B = 34;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

const TYPE_ORDER: CelestialObjectType[] = [
    'star',
    'star_system',
    'white_dwarf',
    'brown_dwarf',
    'pulsar',
    'exoplanet',
    'nebula',
    'supernova_remnant',
    'star_cluster',
    'galaxy',
    'galaxy_cluster',
    'black_hole',
    'quasar',
    'solar_body',
];

function formatRaTick(hours: number): string {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    if (m === 0) return `${String(h).padStart(2, '0')}h`;
    return `${String(h).padStart(2, '0')}h${String(m).padStart(2, '0')}`;
}

export default function SkyMapCanvas({
    locale,
    viewport,
    onViewportChange,
    onCustomViewport,
    onResetRegion,
    onFocusCoords,
    activePreset,
    filteredPlotted,
    selectedItem,
    onSelectSlug,
    typeFilter,
    onTypeFilterChange,
    typeCounts,
    showLabels,
    onToggleLabels,
}: SkyMapCanvasProps) {
    const [showMilkyWay, setShowMilkyWay] = useState(true);
    const [showEcliptic, setShowEcliptic] = useState(true);
    const [showConstellations, setShowConstellations] = useState(true);
    const [showHorizonLimit, setShowHorizonLimit] = useState(true);
    const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
    const [isPanning, setIsPanning] = useState(false);

    const svgRef = useRef<SVGSVGElement | null>(null);
    const dragRef = useRef<{
        pointerId: number;
        startX: number;
        startY: number;
        startVp: SkyViewport;
        moved: boolean;
    } | null>(null);

    const raSpan = viewport.raMaxDeg - viewport.raMinDeg;
    const decSpan = viewport.decMaxDeg - viewport.decMinDeg;
    const zoomLevel = 360 / raSpan;
    const isZoomedIn = zoomLevel > 1.8;

    const zoomAround = (factor: number, u = 0.5, v = 0.5) => {
        onCustomViewport();
        onViewportChange((vp) => {
            const curRaSpan = vp.raMaxDeg - vp.raMinDeg;
            const curDecSpan = vp.decMaxDeg - vp.decMinDeg;
            const anchorRa = vp.raMaxDeg - u * curRaSpan;
            const anchorDec = vp.decMaxDeg - v * curDecSpan;

            const nextRaSpan = Math.max(6, Math.min(360, curRaSpan * factor));
            const nextDecSpan = Math.max(4, Math.min(180, curDecSpan * factor));

            const nextRaMax = anchorRa + u * nextRaSpan;
            const nextDecMax = anchorDec + v * nextDecSpan;

            return clampViewport({
                raMinDeg: nextRaMax - nextRaSpan,
                raMaxDeg: nextRaMax,
                decMinDeg: nextDecMax - nextDecSpan,
                decMaxDeg: nextDecMax,
            });
        });
    };

    const zoomAroundRef = useRef(zoomAround);
    zoomAroundRef.current = zoomAround;

    // Zoom suave via scroll do mouse direcionado ao cursor
    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const rect = svg.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;

            const svgX = ((e.clientX - rect.left) / rect.width) * SVG_W;
            const svgY = ((e.clientY - rect.top) / rect.height) * SVG_H;
            const u = Math.max(0, Math.min(1, (svgX - PAD_L) / PLOT_W));
            const v = Math.max(0, Math.min(1, (svgY - PAD_T) / PLOT_H));

            zoomAroundRef.current(e.deltaY < 0 ? 0.78 : 1.28, u, v);
        };

        svg.addEventListener('wheel', onWheel, { passive: false });
        return () => svg.removeEventListener('wheel', onWheel);
    }, []);

    const handleSvgPointerDown = (e: PointerEvent<SVGSVGElement>) => {
        if (e.button !== 0) return;
        dragRef.current = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startVp: viewport,
            moved: false,
        };
    };

    const handleSvgPointerMove = (e: PointerEvent<SVGSVGElement>) => {
        const drag = dragRef.current;
        const svg = svgRef.current;
        if (!drag || !svg) return;

        const dx = e.clientX - drag.startX;
        const dy = e.clientY - drag.startY;

        if (!drag.moved && Math.hypot(dx, dy) < 5) return;

        if (!drag.moved) {
            drag.moved = true;
            setIsPanning(true);
            onCustomViewport();
            svg.setPointerCapture(drag.pointerId);
        }

        const rect = svg.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const plotWidthPx = rect.width * (PLOT_W / SVG_W);
        const plotHeightPx = rect.height * (PLOT_H / SVG_H);

        const startRaSpan = drag.startVp.raMaxDeg - drag.startVp.raMinDeg;
        const startDecSpan = drag.startVp.decMaxDeg - drag.startVp.decMinDeg;

        const deltaRa = (dx / plotWidthPx) * startRaSpan;
        const deltaDec = (dy / plotHeightPx) * startDecSpan;

        onViewportChange(
            clampViewport({
                raMinDeg: drag.startVp.raMinDeg + deltaRa,
                raMaxDeg: drag.startVp.raMaxDeg + deltaRa,
                decMinDeg: drag.startVp.decMinDeg + deltaDec,
                decMaxDeg: drag.startVp.decMaxDeg + deltaDec,
            }),
        );
    };

    const handleSvgPointerUp = (e: PointerEvent<SVGSVGElement>) => {
        const svg = svgRef.current;
        if (svg && svg.hasPointerCapture(e.pointerId)) {
            svg.releasePointerCapture(e.pointerId);
        }
        dragRef.current = null;
        setIsPanning(false);
    };

    const mapX = (raDeg: number) => PAD_L + ((viewport.raMaxDeg - raDeg) / raSpan) * PLOT_W;
    const mapY = (decDeg: number) => PAD_T + ((viewport.decMaxDeg - decDeg) / decSpan) * PLOT_H;

    const galacticPoints = useMemo(() => computeGalacticPlanePoints(1.5), []);
    const eclipticPoints = useMemo(() => computeEclipticPoints(2), []);

    const galacticPath = useMemo(
        () =>
            galacticPoints
                .map(
                    ([ra, dec], idx) =>
                        `${idx === 0 ? 'M' : 'L'} ${mapX(ra).toFixed(1)} ${mapY(dec).toFixed(1)}`,
                )
                .join(' '),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [galacticPoints, viewport],
    );

    const eclipticPath = useMemo(
        () =>
            eclipticPoints
                .map(
                    ([ra, dec], idx) =>
                        `${idx === 0 ? 'M' : 'L'} ${mapX(ra).toFixed(1)} ${mapY(dec).toFixed(1)}`,
                )
                .join(' '),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [eclipticPoints, viewport],
    );

    const raTicks = useMemo(() => {
        const stepHours =
            raSpan > 180 ? 3 : raSpan > 90 ? 2 : raSpan > 35 ? 1 : raSpan > 15 ? 0.5 : 0.25;
        const ticks: number[] = [];
        const startH = Math.ceil(viewport.raMinDeg / 15 / stepHours) * stepHours;
        const endH = Math.floor(viewport.raMaxDeg / 15 / stepHours) * stepHours;
        for (let h = startH; h <= endH + 1e-6; h += stepHours) {
            ticks.push(Number(h.toFixed(4)));
        }
        return ticks;
    }, [viewport, raSpan]);

    const decTicks = useMemo(() => {
        const stepDeg =
            decSpan > 100 ? 30 : decSpan > 50 ? 15 : decSpan > 25 ? 10 : decSpan > 12 ? 5 : 2;
        const ticks: number[] = [];
        const startD = Math.ceil(viewport.decMinDeg / stepDeg) * stepDeg;
        const endD = Math.floor(viewport.decMaxDeg / stepDeg) * stepDeg;
        for (let d = startD; d <= endD; d += stepDeg) {
            ticks.push(d);
        }
        return ticks;
    }, [viewport, decSpan]);

    const horizonOverlay = useMemo(() => {
        const lat = activePreset.latitudeDeg;
        const zenithInView = lat >= viewport.decMinDeg && lat <= viewport.decMaxDeg;
        const zenithY = mapY(lat);
        const zenithLabel =
            locale === 'pt'
                ? `Zênite (${activePreset.shortLabel.pt})`
                : `Zenith (${activePreset.shortLabel.en})`;

        let neverRises: {
            y: number;
            height: number;
            limitY: number;
            label: string;
            isTop: boolean;
        } | null = null;

        let circumpolar: {
            y: number;
            height: number;
            limitY: number;
            label: string;
            isTop: boolean;
        } | null = null;

        let limitOutOfViewHint: string | null = null;

        if (lat < 0) {
            const hiddenLimit = 90 + lat;
            const circLimit = -(90 + lat);

            if (hiddenLimit < viewport.decMaxDeg) {
                const yTop = mapY(viewport.decMaxDeg);
                const yBottom = mapY(Math.max(viewport.decMinDeg, hiddenLimit));
                neverRises = {
                    y: yTop,
                    height: Math.max(0, yBottom - yTop),
                    limitY: mapY(hiddenLimit),
                    label:
                        locale === 'pt'
                            ? `Abaixo do horizonte em ${activePreset.shortLabel.pt} (Dec > +${Math.round(hiddenLimit)}°)`
                            : `Below horizon at ${activePreset.shortLabel.en} (Dec > +${Math.round(hiddenLimit)}°)`,
                    isTop: true,
                };
            } else {
                limitOutOfViewHint =
                    locale === 'pt'
                        ? `Calota invisível (> +${Math.round(hiddenLimit)}°) fora deste zoom`
                        : `Hidden cap (> +${Math.round(hiddenLimit)}°) outside current zoom`;
            }

            if (circLimit > viewport.decMinDeg) {
                const yTop = mapY(Math.min(viewport.decMaxDeg, circLimit));
                const yBottom = mapY(viewport.decMinDeg);
                circumpolar = {
                    y: yTop,
                    height: Math.max(0, yBottom - yTop),
                    limitY: mapY(circLimit),
                    label:
                        locale === 'pt'
                            ? `Circumpolar Sul (Dec < ${Math.round(circLimit)}°)`
                            : `Southern circumpolar (Dec < ${Math.round(circLimit)}°)`,
                    isTop: false,
                };
            }
        } else if (lat > 0) {
            const hiddenLimit = -(90 - lat);
            const circLimit = 90 - lat;

            if (hiddenLimit > viewport.decMinDeg) {
                const yTop = mapY(Math.min(viewport.decMaxDeg, hiddenLimit));
                const yBottom = mapY(viewport.decMinDeg);
                neverRises = {
                    y: yTop,
                    height: Math.max(0, yBottom - yTop),
                    limitY: mapY(hiddenLimit),
                    label:
                        locale === 'pt'
                            ? `Abaixo do horizonte em ${activePreset.shortLabel.pt} (Dec < ${Math.round(hiddenLimit)}°)`
                            : `Below horizon at ${activePreset.shortLabel.en} (Dec < ${Math.round(hiddenLimit)}°)`,
                    isTop: false,
                };
            } else {
                limitOutOfViewHint =
                    locale === 'pt'
                        ? `Calota invisível (< ${Math.round(hiddenLimit)}°) fora deste zoom`
                        : `Hidden cap (< ${Math.round(hiddenLimit)}°) outside current zoom`;
            }

            if (circLimit < viewport.decMaxDeg) {
                const yTop = mapY(viewport.decMaxDeg);
                const yBottom = mapY(Math.max(viewport.decMinDeg, circLimit));
                circumpolar = {
                    y: yTop,
                    height: Math.max(0, yBottom - yTop),
                    limitY: mapY(circLimit),
                    label:
                        locale === 'pt'
                            ? `Circumpolar Norte (Dec > +${Math.round(circLimit)}°)`
                            : `Northern circumpolar (Dec > +${Math.round(circLimit)}°)`,
                    isTop: true,
                };
            }
        }

        return { zenithInView, zenithY, zenithLabel, neverRises, circumpolar, limitOutOfViewHint };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activePreset, viewport, locale]);

    const hoveredItem = useMemo(
        () =>
            hoveredSlug
                ? (filteredPlotted.find((p) => p.object.slug === hoveredSlug) ?? null)
                : null,
        [filteredPlotted, hoveredSlug],
    );

    const visibleInRegionCount = useMemo(
        () =>
            filteredPlotted.filter(
                (item) =>
                    item.raDeg >= viewport.raMinDeg &&
                    item.raDeg <= viewport.raMaxDeg &&
                    item.decDeg >= viewport.decMinDeg &&
                    item.decDeg <= viewport.decMaxDeg,
            ).length,
        [filteredPlotted, viewport],
    );

    return (
        <section
            data-surface="darkroom"
            className="mt-8 border-2 border-ink bg-chamber p-5 text-starlight shadow-brutal-sm sm:p-6"
        >
            {/* Barra de camadas + controles de zoom */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gridline pb-4 font-mono text-[11px]">
                <div className="flex flex-wrap items-center gap-2">
                    {[
                        {
                            checked: showMilkyWay,
                            toggle: () => setShowMilkyWay((v) => !v),
                            label: locale === 'pt' ? 'Via Láctea' : 'Milky Way',
                        },
                        {
                            checked: showEcliptic,
                            toggle: () => setShowEcliptic((v) => !v),
                            label: locale === 'pt' ? 'Eclíptica' : 'Ecliptic',
                        },
                        {
                            checked: showConstellations,
                            toggle: () => setShowConstellations((v) => !v),
                            label: locale === 'pt' ? 'Constelações' : 'Constellations',
                        },
                        {
                            checked: showHorizonLimit,
                            toggle: () => setShowHorizonLimit((v) => !v),
                            label: locale === 'pt' ? 'Horizonte' : 'Horizon',
                        },
                        {
                            checked: showLabels,
                            toggle: onToggleLabels,
                            label: locale === 'pt' ? 'Rótulos' : 'Labels',
                        },
                    ].map((layer) => (
                        <button
                            key={layer.label}
                            type="button"
                            onClick={layer.toggle}
                            className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                                layer.checked
                                    ? 'border-emerald/70 bg-emerald/15 font-semibold text-emerald'
                                    : 'border-gridline bg-[#06080D] text-starlight/65 hover:border-starlight/60'
                            }`}
                        >
                            {layer.checked ? '● ' : '○ '}
                            {layer.label}
                        </button>
                    ))}
                </div>

                {/* Controles de zoom + foco */}
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-starlight/60">{zoomLevel.toFixed(1)}×</span>
                    <button
                        type="button"
                        onClick={() => zoomAround(0.68)}
                        title={locale === 'pt' ? 'Aproximar' : 'Zoom in'}
                        className="cursor-pointer border border-gridline bg-[#06080D] px-2.5 py-1 font-bold text-starlight hover:border-emerald hover:text-emerald"
                    >
                        +
                    </button>
                    <button
                        type="button"
                        onClick={() => zoomAround(1.45)}
                        title={locale === 'pt' ? 'Afastar' : 'Zoom out'}
                        className="cursor-pointer border border-gridline bg-[#06080D] px-2.5 py-1 font-bold text-starlight hover:border-emerald hover:text-emerald"
                    >
                        −
                    </button>
                    {selectedItem && (
                        <button
                            type="button"
                            onClick={() => onFocusCoords(selectedItem.raDeg, selectedItem.decDeg)}
                            className="cursor-pointer border border-emerald/60 bg-emerald/10 px-2.5 py-1 font-semibold text-emerald hover:bg-emerald hover:text-chamber"
                        >
                            ⊕ {locale === 'pt' ? 'Focar alvo' : 'Focus target'}
                        </button>
                    )}
                    {zoomLevel > 1.05 && (
                        <button
                            type="button"
                            onClick={onResetRegion}
                            className="cursor-pointer border border-gridline bg-[#06080D] px-2.5 py-1 text-starlight/80 hover:border-starlight hover:text-starlight"
                        >
                            1×
                        </button>
                    )}
                </div>
            </div>

            {/* Faixa de telemetria + dica de horizonte fora do zoom */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-starlight/70">
                <span>
                    {hoveredItem
                        ? `${pickLocale(hoveredItem.object.name, locale)} · ${formatRaHms(hoveredItem.raDeg)} · ${formatDecDms(hoveredItem.decDeg)}`
                        : locale === 'pt'
                          ? `${visibleInRegionCount} astros neste enquadramento · use a roda do mouse para zoom e arraste para mover`
                          : `${visibleInRegionCount} objects in view · scroll to zoom and drag to pan`}
                </span>

                {showHorizonLimit && horizonOverlay.limitOutOfViewHint && (
                    <button
                        type="button"
                        onClick={onResetRegion}
                        className="cursor-pointer text-raspberry underline decoration-raspberry/60 underline-offset-4 hover:text-starlight"
                    >
                        {horizonOverlay.limitOutOfViewHint} ·{' '}
                        {locale === 'pt' ? 'ver céu inteiro' : 'view all-sky'}
                    </button>
                )}
            </div>

            {/* SVG da Carta Celeste */}
            <div className="mt-3 overflow-x-auto border border-gridline bg-[#050810] p-2">
                <svg
                    ref={svgRef}
                    viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                    role="img"
                    onPointerDown={handleSvgPointerDown}
                    onPointerMove={handleSvgPointerMove}
                    onPointerUp={handleSvgPointerUp}
                    onPointerCancel={handleSvgPointerUp}
                    aria-label={
                        locale === 'pt'
                            ? 'Carta celeste interativa em Ascensão Reta e Declinação'
                            : 'Interactive celestial chart in Right Ascension and Declination'
                    }
                    className={`h-auto min-w-170 w-full touch-none select-none ${
                        isPanning ? 'cursor-grabbing' : 'cursor-grab'
                    }`}
                >
                    <defs>
                        <clipPath id="sky-plot-clip">
                            <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} />
                        </clipPath>
                        <pattern
                            id="horizon-hatch"
                            width="8"
                            height="8"
                            patternUnits="userSpaceOnUse"
                            patternTransform="rotate(45)"
                        >
                            <line
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="8"
                                stroke="#E84A7F"
                                strokeWidth="1.5"
                                opacity="0.35"
                            />
                        </pattern>
                    </defs>

                    <rect
                        x={PAD_L}
                        y={PAD_T}
                        width={PLOT_W}
                        height={PLOT_H}
                        fill="#060913"
                        stroke="#1E293B"
                        strokeWidth="1.2"
                    />

                    {/* Grade de Declinação */}
                    {decTicks.map((dec) => {
                        const y = mapY(dec);
                        const isEquator = dec === 0;
                        return (
                            <g key={`dec-${dec}`}>
                                <line
                                    x1={PAD_L}
                                    y1={y}
                                    x2={PAD_L + PLOT_W}
                                    y2={y}
                                    stroke={isEquator ? '#3CE8B5' : '#1E293B'}
                                    strokeWidth={isEquator ? 1.2 : 0.8}
                                    strokeDasharray={isEquator ? '5 4' : undefined}
                                    opacity={isEquator ? 0.5 : 0.85}
                                />
                                <text
                                    x={PAD_L - 8}
                                    y={y + 3.5}
                                    textAnchor="end"
                                    fill={isEquator ? '#3CE8B5' : '#64748B'}
                                    fontSize="10"
                                    fontFamily="monospace"
                                >
                                    {dec > 0 ? `+${dec}°` : `${dec}°`}
                                </text>
                            </g>
                        );
                    })}

                    {/* Grade de Ascensão Reta (24h esquerda -> 0h direita) */}
                    {raTicks.map((h) => {
                        const x = mapX(h * 15);
                        return (
                            <g key={`ra-${h}`}>
                                <line
                                    x1={x}
                                    y1={PAD_T}
                                    x2={x}
                                    y2={PAD_T + PLOT_H}
                                    stroke="#1E293B"
                                    strokeWidth="0.8"
                                    opacity="0.75"
                                />
                                <text
                                    x={x}
                                    y={PAD_T + PLOT_H + 18}
                                    textAnchor="middle"
                                    fill="#94A3B8"
                                    fontSize="10"
                                    fontFamily="monospace"
                                >
                                    {formatRaTick(h)}
                                </text>
                            </g>
                        );
                    })}

                    <text x={PAD_L + 4} y={16} fill="#64748B" fontSize="9.5" fontFamily="monospace">
                        ← {locale === 'pt' ? 'LESTE (RA maior)' : 'EAST (higher RA)'}
                    </text>
                    <text
                        x={PAD_L + PLOT_W - 4}
                        y={16}
                        textAnchor="end"
                        fill="#64748B"
                        fontSize="9.5"
                        fontFamily="monospace"
                    >
                        {locale === 'pt' ? 'OESTE (RA menor)' : 'WEST (lower RA)'} →
                    </text>

                    {/* Camadas recortadas à área do gráfico */}
                    <g clipPath="url(#sky-plot-clip)">
                        {/* Calota circumpolar */}
                        {showHorizonLimit && horizonOverlay.circumpolar && (
                            <g>
                                <rect
                                    x={PAD_L}
                                    y={horizonOverlay.circumpolar.y}
                                    width={PLOT_W}
                                    height={horizonOverlay.circumpolar.height}
                                    fill="#3CE8B5"
                                    opacity="0.06"
                                />
                                <line
                                    x1={PAD_L}
                                    y1={horizonOverlay.circumpolar.limitY}
                                    x2={PAD_L + PLOT_W}
                                    y2={horizonOverlay.circumpolar.limitY}
                                    stroke="#3CE8B5"
                                    strokeWidth="1"
                                    strokeDasharray="3 4"
                                    opacity="0.55"
                                />
                                <text
                                    x={PAD_L + PLOT_W - 10}
                                    y={
                                        horizonOverlay.circumpolar.isTop
                                            ? horizonOverlay.circumpolar.limitY - 6
                                            : horizonOverlay.circumpolar.limitY + 14
                                    }
                                    textAnchor="end"
                                    fill="#3CE8B5"
                                    fontSize="9.5"
                                    fontFamily="monospace"
                                    opacity="0.85"
                                >
                                    {horizonOverlay.circumpolar.label}
                                </text>
                            </g>
                        )}

                        {/* Calota permanentemente abaixo do horizonte (hachurada) */}
                        {showHorizonLimit && horizonOverlay.neverRises && (
                            <g>
                                <rect
                                    x={PAD_L}
                                    y={horizonOverlay.neverRises.y}
                                    width={PLOT_W}
                                    height={horizonOverlay.neverRises.height}
                                    fill="#E84A7F"
                                    opacity="0.11"
                                />
                                <rect
                                    x={PAD_L}
                                    y={horizonOverlay.neverRises.y}
                                    width={PLOT_W}
                                    height={horizonOverlay.neverRises.height}
                                    fill="url(#horizon-hatch)"
                                />
                                <line
                                    x1={PAD_L}
                                    y1={horizonOverlay.neverRises.limitY}
                                    x2={PAD_L + PLOT_W}
                                    y2={horizonOverlay.neverRises.limitY}
                                    stroke="#E84A7F"
                                    strokeWidth="1.5"
                                    strokeDasharray="5 4"
                                    opacity="0.85"
                                />
                                <text
                                    x={PAD_L + 10}
                                    y={
                                        horizonOverlay.neverRises.isTop
                                            ? horizonOverlay.neverRises.limitY - 7
                                            : horizonOverlay.neverRises.limitY + 14
                                    }
                                    fill="#FB7185"
                                    fontSize="10"
                                    fontWeight="600"
                                    fontFamily="monospace"
                                >
                                    {horizonOverlay.neverRises.label}
                                </text>
                            </g>
                        )}

                        {/* Linha do Zênite da latitude selecionada */}
                        {showHorizonLimit && horizonOverlay.zenithInView && (
                            <g>
                                <line
                                    x1={PAD_L}
                                    y1={horizonOverlay.zenithY}
                                    x2={PAD_L + PLOT_W}
                                    y2={horizonOverlay.zenithY}
                                    stroke="#C084FC"
                                    strokeWidth="1.2"
                                    strokeDasharray="2 4"
                                    opacity="0.75"
                                />
                                <text
                                    x={PAD_L + PLOT_W - 10}
                                    y={horizonOverlay.zenithY - 5}
                                    textAnchor="end"
                                    fill="#C084FC"
                                    fontSize="9.5"
                                    fontFamily="monospace"
                                    opacity="0.9"
                                >
                                    {horizonOverlay.zenithLabel}
                                </text>
                            </g>
                        )}

                        {/* Via Láctea */}
                        {showMilkyWay && (
                            <g opacity="0.9">
                                <path
                                    d={galacticPath}
                                    fill="none"
                                    stroke="#60A5FA"
                                    strokeWidth={isZoomedIn ? 46 : 26}
                                    strokeLinecap="round"
                                    opacity="0.09"
                                />
                                <path
                                    d={galacticPath}
                                    fill="none"
                                    stroke="#60A5FA"
                                    strokeWidth="1.2"
                                    strokeDasharray="3 5"
                                    opacity="0.45"
                                />
                            </g>
                        )}

                        {/* Eclíptica */}
                        {showEcliptic && (
                            <path
                                d={eclipticPath}
                                fill="none"
                                stroke="#F59E0B"
                                strokeWidth="1.1"
                                strokeDasharray="6 4"
                                opacity="0.5"
                            />
                        )}

                        {/* Asterismos de constelações */}
                        {showConstellations &&
                            CONSTELLATION_ASTERISMS.map((c) => (
                                <g key={c.id}>
                                    {c.segments.map(([[ra1, dec1], [ra2, dec2]], i) => (
                                        <line
                                            key={i}
                                            x1={mapX(ra1)}
                                            y1={mapY(dec1)}
                                            x2={mapX(ra2)}
                                            y2={mapY(dec2)}
                                            stroke={c.highlight ? '#E84A7F' : '#475569'}
                                            strokeWidth={c.highlight ? 1.4 : 0.9}
                                            opacity={c.highlight ? 0.65 : 0.55}
                                        />
                                    ))}
                                    <text
                                        x={mapX(c.labelRaDeg)}
                                        y={mapY(c.labelDecDeg)}
                                        textAnchor="middle"
                                        fill={c.highlight ? '#E84A7F' : '#64748B'}
                                        fontSize={isZoomedIn ? '11' : '9'}
                                        fontFamily="monospace"
                                        letterSpacing="1.4"
                                        opacity={c.highlight ? 0.9 : 0.75}
                                    >
                                        {c.name[locale]}
                                    </text>
                                </g>
                            ))}

                        {/* Marcadores dos astros */}
                        {filteredPlotted.map((item) => {
                            const x = mapX(item.raDeg);
                            const y = mapY(item.decDeg);
                            const color = OBJECT_TYPE_COLORS[item.object.object_type];
                            const radius = computeMarkerRadius(item.magnitude, isZoomedIn);
                            const isSelected = selectedItem?.object.slug === item.object.slug;
                            const isHovered = hoveredSlug === item.object.slug;
                            const isNeverRises = item.visibility.status === 'never_rises';
                            const shouldLabel = showLabels || isSelected || isHovered;

                            return (
                                <g
                                    key={item.object.id}
                                    className="cursor-pointer"
                                    opacity={isNeverRises && showHorizonLimit ? 0.42 : 1}
                                    onMouseEnter={() => setHoveredSlug(item.object.slug)}
                                    onMouseLeave={() => setHoveredSlug(null)}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onSelectSlug(item.object.slug);
                                    }}
                                    onDoubleClick={(e) => {
                                        e.stopPropagation();
                                        onSelectSlug(item.object.slug);
                                        onFocusCoords(item.raDeg, item.decDeg);
                                    }}
                                >
                                    {isSelected && (
                                        <g>
                                            <circle
                                                cx={x}
                                                cy={y}
                                                r={radius + 7}
                                                fill="none"
                                                stroke="#3CE8B5"
                                                strokeWidth="1.5"
                                                strokeDasharray="3 2"
                                            />
                                            <line
                                                x1={x - radius - 12}
                                                y1={y}
                                                x2={x - radius - 4}
                                                y2={y}
                                                stroke="#3CE8B5"
                                                strokeWidth="1.2"
                                            />
                                            <line
                                                x1={x + radius + 4}
                                                y1={y}
                                                x2={x + radius + 12}
                                                y2={y}
                                                stroke="#3CE8B5"
                                                strokeWidth="1.2"
                                            />
                                        </g>
                                    )}

                                    <circle
                                        cx={x}
                                        cy={y}
                                        r={radius + (isHovered ? 4 : 2)}
                                        fill={color}
                                        opacity={isSelected || isHovered ? 0.32 : 0.16}
                                    />

                                    <circle
                                        cx={x}
                                        cy={y}
                                        r={isSelected ? radius + 1.2 : radius}
                                        fill={
                                            item.object.object_type === 'black_hole'
                                                ? '#050810'
                                                : color
                                        }
                                        stroke={
                                            isSelected
                                                ? '#FFFFFF'
                                                : item.object.object_type === 'black_hole'
                                                  ? color
                                                  : '#050810'
                                        }
                                        strokeWidth={
                                            item.object.object_type === 'black_hole' ? 1.8 : 1
                                        }
                                    />

                                    {shouldLabel && (
                                        <text
                                            x={x + radius + 5}
                                            y={y + 3}
                                            fill={isSelected ? '#3CE8B5' : '#E2E8F0'}
                                            fontSize={isSelected ? '11' : '9.5'}
                                            fontWeight={isSelected ? '700' : '400'}
                                            fontFamily="monospace"
                                        >
                                            {isZoomedIn || isSelected || isHovered
                                                ? pickLocale(item.object.name, locale)
                                                : item.object.catalog_id}
                                        </text>
                                    )}
                                </g>
                            );
                        })}
                    </g>
                </svg>
            </div>

            {/* Legenda das linhas e tipos */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-starlight/70">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {TYPE_ORDER.filter((t) => (typeCounts.get(t) ?? 0) > 0).map((type) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => onTypeFilterChange(typeFilter === type ? 'all' : type)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 transition-opacity ${
                                typeFilter !== 'all' && typeFilter !== type
                                    ? 'opacity-35 hover:opacity-80'
                                    : 'opacity-100'
                            }`}
                        >
                            <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{
                                    backgroundColor:
                                        type === 'black_hole'
                                            ? '#050810'
                                            : OBJECT_TYPE_COLORS[type],
                                    border:
                                        type === 'black_hole'
                                            ? `1.5px solid ${OBJECT_TYPE_COLORS[type]}`
                                            : undefined,
                                }}
                            />
                            <span>{pickLocale(OBJECT_TYPE_LABELS[type], locale)}</span>
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-starlight/55">
                    <span className="text-emerald">
                        --- {locale === 'pt' ? 'Equador' : 'Equator'}
                    </span>
                    <span className="text-amber">
                        --- {locale === 'pt' ? 'Eclíptica' : 'Ecliptic'}
                    </span>
                    <span className="text-cobalt">
                        ··· {locale === 'pt' ? 'Via Láctea' : 'Milky Way'}
                    </span>
                    <span style={{ color: '#C084FC' }}>
                        ··· {locale === 'pt' ? 'Zênite' : 'Zenith'}
                    </span>
                </div>
            </div>
        </section>
    );
}