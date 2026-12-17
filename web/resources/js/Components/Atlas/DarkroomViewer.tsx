import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { pickLocale, SPECTRAL_BAND_LABELS, type Locale } from '../../lib/i18n';
import type { CelestialObject, SpectralLayer } from '../../types/domain';
import DarkroomTelemetry, { type PipelineTelemetry } from './DarkroomTelemetry';

export type { PipelineTelemetry };

type ViewerMode = 'single' | 'split' | 'blend';
type BlendComposition = 'screen' | 'normal';

interface DarkroomViewerProps {
    object: CelestialObject;
    telemetry: PipelineTelemetry | null;
    locale: Locale;
}

const VIEWER_MODE_LABELS: Record<ViewerMode, Record<Locale, string>> = {
    single: { pt: 'Camada única', en: 'Single layer' },
    split: { pt: 'Cortina A/B', en: 'Split A/B' },
    blend: { pt: 'Mistura', en: 'Blend' },
};

export default function DarkroomViewer({ object, telemetry, locale }: DarkroomViewerProps) {
    const layers = useMemo<SpectralLayer[]>(() => object.spectral_layers ?? [], [object.spectral_layers]);
    const defaultLayer = layers.find((layer) => layer.is_default) ?? layers[0] ?? null;
    const defaultCompareLayer =
        layers.find((layer) => layer.id !== defaultLayer?.id && layer.mission === 'AllWISE') ??
        layers.find((layer) => layer.id !== defaultLayer?.id && layer.band === 'radio') ??
        layers.find((layer) => layer.id !== defaultLayer?.id) ??
        null;

    const [activeLayerId, setActiveLayerId] = useState<number | null>(defaultLayer?.id ?? null);
    const [compareLayerId, setCompareLayerId] = useState<number | null>(defaultCompareLayer?.id ?? null);
    const [viewerMode, setViewerMode] = useState<ViewerMode>('single');
    const [splitPos, setSplitPos] = useState<number>(50);
    const [blendOpacity, setBlendOpacity] = useState<number>(65);
    const [blendComposition, setBlendComposition] = useState<BlendComposition>('screen');
    const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
    const [isDraggingSplit, setIsDraggingSplit] = useState(false);

    const viewportRef = useRef<HTMLDivElement | null>(null);

    const activeLayer = useMemo(
        () => layers.find((layer) => layer.id === activeLayerId) ?? defaultLayer,
        [layers, activeLayerId, defaultLayer],
    );

    const compareLayer = useMemo(() => {
        if (layers.length < 2) return null;
        const found = layers.find((layer) => layer.id === compareLayerId && layer.id !== activeLayer?.id);
        return found ?? layers.find((layer) => layer.id !== activeLayer?.id) ?? null;
    }, [layers, compareLayerId, activeLayer?.id]);

    const canCompare = layers.length >= 2 && activeLayer !== null && compareLayer !== null;
    const effectiveMode: ViewerMode = canCompare ? viewerMode : 'single';

    const markImageFailed = (layerId: number) => {
        setFailedImages((prev) => (prev[layerId] ? prev : { ...prev, [layerId]: true }));
    };

    const handleSelectPrimary = (layerId: number) => {
        if (layerId === compareLayer?.id && activeLayer) {
            setCompareLayerId(activeLayer.id);
        }
        setActiveLayerId(layerId);
    };

    const handleSelectCompare = (layerId: number) => {
        if (layerId === activeLayer?.id && compareLayer) {
            setActiveLayerId(compareLayer.id);
        }
        setCompareLayerId(layerId);
    };

    const updateSplitFromClientX = (clientX: number) => {
        const rect = viewportRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSplitPos(Math.min(98, Math.max(2, pct)));
    };

    const handleSplitPointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (effectiveMode !== 'split') return;
        event.currentTarget.setPointerCapture(event.pointerId);
        setIsDraggingSplit(true);
        updateSplitFromClientX(event.clientX);
    };

    const handleSplitPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (!isDraggingSplit || effectiveMode !== 'split') return;
        updateSplitFromClientX(event.clientX);
    };

    const handleSplitPointerUp = (event: PointerEvent<HTMLDivElement>) => {
        if (!isDraggingSplit) return;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        setIsDraggingSplit(false);
    };

    const layerLabel = (layer: SpectralLayer) =>
        `${pickLocale(SPECTRAL_BAND_LABELS[layer.band], locale)} · ${layer.mission}`;

    return (
        <section
            data-surface="darkroom"
            className="mt-10 border-2 border-ink bg-paper p-6 shadow-brutal sm:p-8"
        >
            <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 lg:flex-row lg:items-end">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-raspberry">
                        {locale === 'pt' ? 'Câmara escura' : 'Darkroom'}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                        {effectiveMode === 'single'
                            ? activeLayer
                                ? pickLocale(activeLayer.title, locale)
                                : locale === 'pt'
                                  ? 'Placa de coordenadas'
                                  : 'Coordinate plate'
                            : activeLayer && compareLayer
                              ? `${activeLayer.mission} × ${compareLayer.mission}`
                              : ''}
                    </h2>
                </div>

                {canCompare && (
                    <div
                        role="tablist"
                        aria-label={locale === 'pt' ? 'Modo de inspeção' : 'Inspection mode'}
                        className="inline-flex border-2 border-ink bg-cream p-0.5 font-mono text-xs shadow-brutal-sm"
                    >
                        {(['single', 'split', 'blend'] as ViewerMode[]).map((mode) => (
                            <button
                                key={mode}
                                type="button"
                                role="tab"
                                aria-selected={effectiveMode === mode}
                                onClick={() => setViewerMode(mode)}
                                className={`cursor-pointer px-3 py-1.5 transition-colors ${
                                    effectiveMode === mode
                                        ? 'bg-ink text-cream'
                                        : 'text-ink/75 hover:text-ink'
                                }`}
                            >
                                {VIEWER_MODE_LABELS[mode][locale]}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {layers.length > 0 && (
                <div className="mt-4 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        {effectiveMode !== 'single' && (
                            <span className="border border-ink bg-ink px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-cream">
                                Base A
                            </span>
                        )}
                        {layers.map((layer) => {
                            const selected = layer.id === activeLayer?.id;
                            return (
                                <button
                                    key={layer.id}
                                    type="button"
                                    onClick={() => handleSelectPrimary(layer.id)}
                                    className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                        selected
                                            ? 'border-raspberry bg-raspberry text-paper'
                                            : 'border-gridline bg-chamber text-starlight/80 hover:border-starlight/50'
                                    }`}
                                >
                                    {layerLabel(layer)}
                                </button>
                            );
                        })}
                    </div>

                    {effectiveMode !== 'single' && compareLayer && (
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="border border-emerald bg-chamber px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald">
                                {effectiveMode === 'split'
                                    ? locale === 'pt'
                                        ? 'Camada B'
                                        : 'Layer B'
                                    : locale === 'pt'
                                      ? 'Sobrepor B'
                                      : 'Overlay B'}
                            </span>
                            {layers.map((layer) => {
                                const selected = layer.id === compareLayer.id;
                                return (
                                    <button
                                        key={layer.id}
                                        type="button"
                                        onClick={() => handleSelectCompare(layer.id)}
                                        className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                            selected
                                                ? 'border-emerald bg-emerald font-semibold text-chamber'
                                                : 'border-gridline bg-chamber text-starlight/70 hover:border-starlight/50'
                                        }`}
                                    >
                                        {layerLabel(layer)}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-3 lg:col-span-8">
                    <div
                        ref={viewportRef}
                        onPointerDown={handleSplitPointerDown}
                        onPointerMove={handleSplitPointerMove}
                        onPointerUp={handleSplitPointerUp}
                        onPointerCancel={handleSplitPointerUp}
                        className={`relative flex aspect-[4/3] w-full select-none items-center justify-center overflow-hidden border border-gridline bg-chamber ${
                            effectiveMode === 'split' ? 'cursor-ew-resize touch-none' : ''
                        }`}
                    >
                        {activeLayer && !failedImages[activeLayer.id] ? (
                            <>
                                <img
                                    src={activeLayer.image_path}
                                    alt={pickLocale(activeLayer.title, locale)}
                                    draggable={false}
                                    onError={() => markImageFailed(activeLayer.id)}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />

                                {effectiveMode === 'split' &&
                                    compareLayer &&
                                    !failedImages[compareLayer.id] && (
                                        <>
                                            <img
                                                src={compareLayer.image_path}
                                                alt={pickLocale(compareLayer.title, locale)}
                                                draggable={false}
                                                onError={() => markImageFailed(compareLayer.id)}
                                                style={{ clipPath: `inset(0 0 0 ${splitPos}%)` }}
                                                className="absolute inset-0 h-full w-full object-cover"
                                            />

                                            <div
                                                style={{ left: `${splitPos}%` }}
                                                className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
                                            >
                                                <div className="h-full w-0.5 bg-raspberry shadow-[0_0_12px_rgba(244,63,114,0.8)]" />
                                                <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-ink bg-raspberry font-mono text-xs font-bold text-paper shadow-brutal-sm">
                                                    ↔
                                                </div>
                                            </div>

                                            <span className="pointer-events-none absolute top-3 left-3 z-10 border border-raspberry/70 bg-chamber/85 px-2.5 py-1 font-mono text-[11px] text-starlight">
                                                A · {activeLayer.mission}
                                            </span>
                                            <span className="pointer-events-none absolute top-3 right-3 z-10 border border-emerald/70 bg-chamber/85 px-2.5 py-1 font-mono text-[11px] text-emerald">
                                                B · {compareLayer.mission}
                                            </span>
                                        </>
                                    )}

                                {effectiveMode === 'blend' &&
                                    compareLayer &&
                                    !failedImages[compareLayer.id] && (
                                        <>
                                            <img
                                                src={compareLayer.image_path}
                                                alt={pickLocale(compareLayer.title, locale)}
                                                draggable={false}
                                                onError={() => markImageFailed(compareLayer.id)}
                                                style={{ opacity: blendOpacity / 100 }}
                                                className={`absolute inset-0 h-full w-full object-cover ${
                                                    blendComposition === 'screen'
                                                        ? 'mix-blend-screen'
                                                        : 'mix-blend-normal'
                                                }`}
                                            />

                                            <span className="pointer-events-none absolute top-3 left-3 z-10 border border-gridline bg-chamber/85 px-2.5 py-1 font-mono text-[11px] text-starlight">
                                                {activeLayer.mission} + {compareLayer.mission} ({blendOpacity}%)
                                            </span>
                                        </>
                                    )}

                                <span className="pointer-events-none absolute right-3 bottom-3 z-10 border border-gridline bg-chamber/80 px-2 py-0.5 font-mono text-[10px] text-starlight/65">
                                    N ↑ · E ←
                                    {telemetry?.fov_deg
                                        ? ` · FOV ${telemetry.fov_deg.toLocaleString(locale === 'pt' ? 'pt-BR' : 'en-US')}°`
                                        : ''}
                                </span>
                            </>
                        ) : (
                            <div className="flex flex-col items-center px-6 py-12 text-center">
                                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-raspberry/40">
                                    <div className="h-20 w-20 rounded-full border border-dashed border-starlight/25" />
                                    <div className="absolute h-2.5 w-2.5 rounded-full bg-raspberry" />
                                </div>
                                <p className="mt-6 font-mono text-xs text-starlight/85">
                                    {object.ra_deg !== null && object.dec_deg !== null
                                        ? `RA ${object.ra_deg.toFixed(4)}° · DEC ${object.dec_deg.toFixed(4)}°`
                                        : object.catalog_id}
                                </p>
                                <p className="mt-2 max-w-sm text-xs text-starlight/60">
                                    {activeLayer
                                        ? locale === 'pt'
                                            ? 'Camada cadastrada aguardando geração pelo astro-pipeline'
                                            : 'Registered layer awaiting rendering from astro-pipeline'
                                        : locale === 'pt'
                                          ? 'Nenhuma camada espectral processada para este objeto ainda'
                                          : 'No spectral layers processed for this object yet'}
                                </p>
                            </div>
                        )}
                    </div>

                    {effectiveMode === 'split' && compareLayer && (
                        <div className="border border-gridline bg-chamber pt-3 pb-2.5 font-mono text-xs text-starlight/80">
                            <div className="px-1">
                                <input
                                    type="range"
                                    min={2}
                                    max={98}
                                    value={Math.round(splitPos)}
                                    aria-label={
                                        locale === 'pt'
                                            ? 'Posição da cortina de comparação'
                                            : 'Comparison split position'
                                    }
                                    onChange={(e) => setSplitPos(Number(e.target.value))}
                                    className="block h-1.5 w-full cursor-pointer accent-raspberry"
                                />
                            </div>

                            <div className="mt-2.5 grid grid-cols-3 items-center px-4 text-[11px]">
                                <span className="truncate text-raspberry">
                                    A · {activeLayer?.mission}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setSplitPos(50)}
                                    title={locale === 'pt' ? 'Centralizar em 50%' : 'Center at 50%'}
                                    className="mx-auto cursor-pointer border border-gridline px-2 py-0.5 text-[10px] text-starlight/70 transition-colors hover:border-raspberry hover:text-starlight"
                                >
                                    {Math.round(splitPos)}%
                                </button>

                                <span className="truncate text-right text-emerald">
                                    B · {compareLayer.mission}
                                </span>
                            </div>
                        </div>
                    )}

                    {effectiveMode === 'blend' && compareLayer && (
                        <div className="flex flex-wrap items-center justify-between gap-3 border border-gridline bg-chamber px-4 py-2.5 font-mono text-xs text-starlight/80">
                            <div className="flex min-w-[200px] flex-1 items-center gap-3">
                                <span className="text-emerald">
                                    {locale === 'pt' ? 'Opacidade B' : 'Overlay B'}
                                </span>
                                <input
                                    type="range"
                                    min={0}
                                    max={100}
                                    value={blendOpacity}
                                    aria-label={
                                        locale === 'pt'
                                            ? 'Opacidade da camada sobreposta'
                                            : 'Overlay layer opacity'
                                    }
                                    onChange={(e) => setBlendOpacity(Number(e.target.value))}
                                    className="h-1.5 flex-1 cursor-pointer accent-emerald"
                                />
                                <span className="w-10 text-right text-[11px] text-starlight/60">
                                    {blendOpacity}%
                                </span>
                            </div>

                            <div className="inline-flex border border-gridline text-[11px]">
                                <button
                                    type="button"
                                    onClick={() => setBlendComposition('screen')}
                                    className={`cursor-pointer px-2.5 py-1 transition-colors ${
                                        blendComposition === 'screen'
                                            ? 'bg-emerald font-semibold text-chamber'
                                            : 'text-starlight/70 hover:text-starlight'
                                    }`}
                                >
                                    Screen
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setBlendComposition('normal')}
                                    className={`cursor-pointer px-2.5 py-1 transition-colors ${
                                        blendComposition === 'normal'
                                            ? 'bg-emerald font-semibold text-chamber'
                                            : 'text-starlight/70 hover:text-starlight'
                                    }`}
                                >
                                    Normal
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <DarkroomTelemetry activeLayer={activeLayer} telemetry={telemetry} locale={locale} />
            </div>
        </section>
    );
}
