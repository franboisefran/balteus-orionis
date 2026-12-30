import { Head, Link, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import EvidenceSchematic from '../Components/Orbits/EvidenceSchematic';
import HubbleZoomViewer from '../Components/Orbits/HubbleZoomViewer';
import ObservationGallery from '../Components/Orbits/ObservationGallery';
import OrbitsCanvas from '../Components/Orbits/OrbitsCanvas';
import TheoryNotePanel from '../Components/Orbits/TheoryNotePanel';
import AppLayout from '../Layouts/AppLayout';
import KeplerEvidenceSection from '../Components/Orbits/KeplerEvidenceSection';
import {
    formatNumber,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import {
    advanceSimulation,
    createSimulationState,
    getPresetById,
    NBODY_PRESETS,
    type NBodyPreset,
    type NBodySimulationState,
    type NBodyTelemetry,
} from '../lib/nbody';
import type { CelestialObject } from '../types/domain';

type RelatedAtlasObject = Pick<
    CelestialObject,
    'id' | 'slug' | 'catalog_id' | 'name' | 'object_type' | 'distance_label' | 'hero_image_path'
>;

interface OrbitsPageProps {
    initialPreset: NBodyPreset['id'] | null;
    relatedObjects: RelatedAtlasObject[];
}

const SPEED_OPTIONS = [0.5, 1, 2, 3] as const;

export default function Orbits({ initialPreset, relatedObjects }: OrbitsPageProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const defaultPresetId: NBodyPreset['id'] = initialPreset ?? 'three-black-holes';

    const [presetId, setPresetId] = useState<NBodyPreset['id']>(defaultPresetId);
    const [activeView, setActiveView] = useState<'simulation' | 'evidence'>('simulation');
    const [playing, setPlaying] = useState(true);
    const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
    const [zoom, setZoom] = useState<number>(1);
    const [showTrails, setShowTrails] = useState(true);
    const [showLabels, setShowLabels] = useState(true);
    const [showGrid, setShowGrid] = useState(true);
    const [autoRestart, setAutoRestart] = useState(true);
    const [restartIn, setRestartIn] = useState<number | null>(null);
    const restartTimerRef = useRef<number | null>(null);
    const ejectionTimestampRef = useRef<number | null>(null);
    const [massMultipliers, setMassMultipliers] = useState<Record<string, number>>({});

    const stageRef = useRef<HTMLDivElement | null>(null);
    const canvasWrapperRef = useRef<HTMLDivElement | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const preset = useMemo(() => getPresetById(presetId), [presetId]);

    const simRef = useRef<NBodySimulationState>(createSimulationState(defaultPresetId));
    const lastHudSyncRef = useRef<number>(0);

    const [telemetry, setTelemetry] = useState<NBodyTelemetry>(
        () => simRef.current.telemetry,
    );

    const resetSimulation = useCallback(
        (targetPresetId: NBodyPreset['id'], nextMassMultipliers: Record<string, number>) => {
            const targetPreset = getPresetById(targetPresetId);
            const overrides: Partial<Record<string, number>> = {};

            for (const body of targetPreset.bodies) {
                const factor = nextMassMultipliers[body.id] ?? 1;
                overrides[body.id] = body.mass * factor;
            }

            const fresh = createSimulationState(targetPresetId, overrides);
            simRef.current = fresh;
            setTelemetry(fresh.telemetry);
        },
        [],
    );

    const scrollToStage = useCallback(() => {
        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
                const prefersReducedMotion = window.matchMedia(
                    '(prefers-reduced-motion: reduce)',
                ).matches;
                stageRef.current?.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start',
                });
            });
        });
    }, []);

    const handleSelectPreset = (nextId: NBodyPreset['id']) => {
        setPresetId(nextId);
        setMassMultipliers({});
        setActiveView('simulation');
        setZoom(1);
        setPlaying(true);
        resetSimulation(nextId, {});
    };

    const handleMassChange = (bodyId: string, factor: number) => {
        const next = { ...massMultipliers, [bodyId]: factor };
        setMassMultipliers(next);
        resetSimulation(presetId, next);
    };

    const handleBackToSimulation = () => {
        setActiveView('simulation');
        scrollToStage();
    };

    const handleBreakSymmetry = (bodyId: string, factor: number) => {
        const next = { [bodyId]: factor };
        setMassMultipliers(next);
        setActiveView('simulation');
        setPlaying(true);
        resetSimulation(presetId, next);
        scrollToStage();
    };

    const handleAdvance = useCallback((speed: number) => {
        const nextState = advanceSimulation(simRef.current, undefined, speed);
        simRef.current = nextState;

        const now = performance.now();
        if (now - lastHudSyncRef.current >= 90) {
            lastHudSyncRef.current = now;
            setTelemetry(nextState.telemetry);
        }
    }, []);

    const toggleFullscreen = async () => {
        const target = canvasWrapperRef.current;
        if (!target) return;

        if (!document.fullscreenElement) {
            await target.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(Boolean(document.fullscreenElement));
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    useEffect(() => {
        const url = new URL(window.location.href);
        url.searchParams.set('preset', presetId);
        window.history.replaceState({}, '', url.toString());
    }, [presetId]);

    useEffect(() => {
        if (!autoRestart || !playing || activeView !== 'simulation' || !telemetry.ejection) {
            if (restartTimerRef.current !== null) {
                window.clearInterval(restartTimerRef.current);
                restartTimerRef.current = null;
            }
            ejectionTimestampRef.current = null;
            setRestartIn(null);
            return;
        }

        if (ejectionTimestampRef.current !== null) {
            return;
        }

        const delayMs = 10000;
        ejectionTimestampRef.current = performance.now();
        setRestartIn(10);

        restartTimerRef.current = window.setInterval(() => {
            const elapsed = performance.now() - (ejectionTimestampRef.current ?? performance.now());
            const remainingMs = delayMs - elapsed;

            if (remainingMs <= 0) {
                if (restartTimerRef.current !== null) {
                    window.clearInterval(restartTimerRef.current);
                    restartTimerRef.current = null;
                }
                ejectionTimestampRef.current = null;
                setRestartIn(null);
                resetSimulation(presetId, massMultipliers);
                return;
            }

            setRestartIn(Math.ceil(remainingMs / 1000));
        }, 200);

        return () => {
            if (restartTimerRef.current !== null) {
                window.clearInterval(restartTimerRef.current);
                restartTimerRef.current = null;
            }
        };
    }, [autoRestart, playing, activeView, telemetry.ejection, presetId, massMultipliers, resetSimulation]);

    const elapsedFormatted =
        telemetry.elapsedYears >= 10
            ? formatNumber(Math.round(telemetry.elapsedYears), locale)
            : formatNumber(Number(telemetry.elapsedYears.toFixed(2)), locale);

    const showingSimulation = activeView === 'simulation' || !preset.evidence;
    const isTheoryEvidence = preset.evidence?.kind === 'theory';

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Laboratório de órbitas · Balteus Orionis'
                        : 'Orbit Lab · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                {/* Cabeçalho editorial */}
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                        <span>
                            {locale === 'pt'
                                ? 'INSTRUMENTO · LABORATÓRIO DE ÓRBITAS (N-BODY)'
                                : 'INSTRUMENT · ORBIT LAB (N-BODY)'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Laboratório de órbitas' : 'Orbit Lab'}
                    </h1>

                    <p className="mt-3 max-w-3xl text-pretty font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Gravidade newtoniana integrada em tempo real no seu navegador — altere massas, observe o caos dos três corpos e compare com a prova real dos telescópios'
                            : 'Newtonian gravity integrated in real time in your browser — tweak masses, watch three-body chaos unfold, and compare with real telescope evidence'}
                    </p>
                </header>

                {/* Seletor de cenários */}
                <section
                    aria-label={locale === 'pt' ? 'Cenários gravitacionais' : 'Gravitational presets'}
                    className="mt-8 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            {locale === 'pt'
                                ? 'Escolha um experimento gravitacional'
                                : 'Choose a gravitational experiment'}
                        </p>
                        <span className="font-mono text-[11px] text-muted">
                            {locale === 'pt'
                                ? 'Integrador Runge-Kutta 4ª ordem · 60 fps'
                                : '4th-order Runge-Kutta integrator · 60 fps'}
                        </span>
                    </div>

                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                        {NBODY_PRESETS.map((item) => {
                            const active = item.id === presetId;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleSelectPreset(item.id)}
                                    className={`cursor-pointer border-2 p-3 text-left transition-all ${
                                        active
                                            ? 'border-ink bg-ink text-cream shadow-brutal-sm'
                                            : 'border-ink/35 bg-cream text-ink hover:border-ink'
                                    }`}
                                >
                                    <span className="block font-display text-sm font-bold">
                                        {item.title[locale]}
                                    </span>
                                    <span
                                        className={`mt-1 block font-mono text-[10px] leading-snug ${
                                            active ? 'text-cream/75' : 'text-muted'
                                        }`}
                                    >
                                        {item.evidence
                                            ? item.evidence.kind === 'theory'
                                                ? locale === 'pt'
                                                    ? 'Raridade matemática · sem registro no céu'
                                                    : 'Mathematical rarity · not observed in the sky'
                                                : locale === 'pt'
                                                  ? 'Com prova real observada'
                                                  : 'Includes real observation'
                                            : locale === 'pt'
                                              ? 'Simulação orbital estável'
                                              : 'Stable orbital dynamics'}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Palco Darkroom */}
                <section
                    data-surface="darkroom"
                    className="mt-8 border-2 border-ink bg-chamber p-5 text-starlight shadow-brutal-sm sm:p-6"
                >
                    {/* Barra superior: badge de autenticidade + gancho + alternador Prova Real / Nota matemática */}
                    <div className="flex flex-col gap-4 border-b border-gridline pb-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 border border-emerald/45 bg-emerald/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-emerald">
                                <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-emerald"
                                />
                                <span>{preset.badge[locale]}</span>
                            </div>

                            <h2 className="mt-3 font-editorial text-2xl font-bold tracking-tight text-starlight sm:text-3xl">
                                {preset.hook[locale]}
                            </h2>
                            <p className="mt-1 font-mono text-xs text-starlight/70">
                                {preset.subtitle[locale]}
                            </p>
                        </div>

                        {preset.evidence && (
                            <div
                                role="tablist"
                                aria-label={locale === 'pt' ? 'Modo de visualização' : 'View mode'}
                                className="inline-flex shrink-0 border border-gridline bg-[#06080D] p-1 font-mono text-xs"
                            >
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeView === 'simulation'}
                                    onClick={() => setActiveView('simulation')}
                                    className={`cursor-pointer px-3 py-1.5 transition-colors ${
                                        activeView === 'simulation'
                                            ? 'bg-emerald font-bold text-chamber'
                                            : 'text-starlight/75 hover:text-starlight'
                                    }`}
                                >
                                    {locale === 'pt' ? 'Simulação RK4' : 'RK4 Simulation'}
                                </button>
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeView === 'evidence'}
                                    onClick={() => setActiveView('evidence')}
                                    className={`cursor-pointer px-3 py-1.5 transition-colors ${
                                        activeView === 'evidence'
                                            ? isTheoryEvidence
                                                ? 'bg-amber font-bold text-chamber'
                                                : 'bg-raspberry font-bold text-paper'
                                            : 'text-starlight/75 hover:text-starlight'
                                    }`}
                                >
                                    {isTheoryEvidence
                                        ? locale === 'pt'
                                            ? 'Nota matemática'
                                            : 'Math note'
                                        : locale === 'pt'
                                          ? 'A prova real'
                                          : 'Real evidence'}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Alerta de ejeção em tempo real */}
                    {telemetry.ejection && activeView === 'simulation' && (
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-raspberry/70 bg-raspberry/15 px-4 py-2.5 font-mono text-xs">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold uppercase tracking-[0.12em] text-raspberry">
                                    {locale === 'pt' ? 'Ejeção confirmada' : 'Ejection confirmed'}
                                </span>
                                <span className="text-starlight/50">·</span>
                                <span className="text-starlight">
                                    {telemetry.ejection.bodyLabel[locale]}{' '}
                                    {locale === 'pt' ? 'escapou em' : 'escaped at'}{' '}
                                    <strong>
                                        {formatNumber(Math.round(telemetry.ejection.timeYears), locale)}{' '}
                                        {locale === 'pt' ? 'anos' : 'years'}
                                    </strong>{' '}
                                    ({formatNumber(Math.round(telemetry.ejection.speedKmS), locale)}{' '}
                                    km/s)
                                </span>

                                {restartIn !== null && (
                                    <span className="border border-amber/60 bg-amber/15 px-2 py-0.5 text-[10px] font-bold text-amber">
                                        {locale === 'pt'
                                            ? `Reiniciando em ${restartIn}s…`
                                            : `Restarting in ${restartIn}s…`}
                                    </span>
                                )}
                            </div>

                            {preset.evidence && !isTheoryEvidence && (
                                <button
                                    type="button"
                                    onClick={() => setActiveView('evidence')}
                                    className="cursor-pointer border border-raspberry bg-raspberry px-2.5 py-1 text-[11px] font-bold text-paper transition-opacity hover:opacity-90"
                                >
                                    {locale === 'pt' ? 'Ver como o telescópio viu →' : 'See telescope evidence →'}
                                </button>
                            )}
                        </div>
                    )}

                    {/* Grade principal: Palco (8 cols na simulação / 12 cols na segunda aba) */}
                    <div
                        ref={stageRef}
                        className="mt-5 scroll-mt-4 grid gap-5 lg:grid-cols-12"
                    >
                        <div className={`space-y-3 ${showingSimulation ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
                            {showingSimulation ? (
                                <div
                                    ref={canvasWrapperRef}
                                    className={
                                        isFullscreen
                                            ? 'flex h-screen w-screen flex-col bg-[#04060A]'
                                            : 'space-y-3'
                                    }
                                >
                                    <div
                                        className={`relative w-full overflow-hidden bg-[#04060A] ${
                                            isFullscreen ? 'flex min-h-0 flex-1' : ''
                                        }`}
                                    >
                                        <OrbitsCanvas
                                            simRef={simRef}
                                            playing={playing}
                                            speedMultiplier={speedMultiplier}
                                            zoom={zoom}
                                            showTrails={showTrails}
                                            showLabels={showLabels}
                                            showGrid={showGrid}
                                            locale={locale}
                                            fullscreen={isFullscreen}
                                            onAdvance={handleAdvance}
                                        />

                                        {isFullscreen && (
                                            <button
                                                type="button"
                                                onClick={toggleFullscreen}
                                                className="absolute right-4 top-4 z-20 cursor-pointer border border-gridline bg-[#06080D]/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-starlight backdrop-blur transition-colors hover:border-emerald hover:text-emerald"
                                            >
                                                {locale === 'pt' ? 'Sair (Esc)' : 'Exit (Esc)'}
                                            </button>
                                        )}
                                    </div>

                                    {/* Barra de transporte — acompanha a tela cheia */}
                                    <div
                                        className={`flex flex-wrap items-center justify-between gap-3 border border-gridline bg-[#06080D] px-3.5 py-2.5 font-mono text-xs ${
                                            isFullscreen ? 'shrink-0 border-x-0 border-b-0' : ''
                                        }`}
                                    >
                                        <div className="flex flex-wrap items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setPlaying((prev) => !prev)}
                                                className="cursor-pointer border border-emerald bg-emerald px-3 py-1 font-bold text-chamber transition-opacity hover:opacity-90"
                                            >
                                                {playing
                                                    ? locale === 'pt'
                                                        ? 'Pausar'
                                                        : 'Pause'
                                                    : locale === 'pt'
                                                      ? 'Retomar'
                                                      : 'Play'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    resetSimulation(presetId, massMultipliers);
                                                    setPlaying(true);
                                                }}
                                                className="cursor-pointer border border-gridline px-3 py-1 text-starlight/85 transition-colors hover:border-starlight hover:text-starlight"
                                            >
                                                {locale === 'pt' ? 'Reiniciar' : 'Reset'}
                                            </button>

                                            <div
                                                role="group"
                                                aria-label={locale === 'pt' ? 'Velocidade' : 'Speed'}
                                                className="inline-flex border border-gridline"
                                            >
                                                {SPEED_OPTIONS.map((opt) => (
                                                    <button
                                                        key={opt}
                                                        type="button"
                                                        onClick={() => setSpeedMultiplier(opt)}
                                                        className={`cursor-pointer px-2 py-1 text-[11px] transition-colors ${
                                                            speedMultiplier === opt
                                                                ? 'bg-starlight font-bold text-chamber'
                                                                : 'text-starlight/70 hover:text-starlight'
                                                        }`}
                                                    >
                                                        {opt}×
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-3 text-[11px]">
                                            <label className="flex items-center gap-1.5 text-starlight/75">
                                                <span>Zoom</span>
                                                <input
                                                    type="range"
                                                    min="0.5"
                                                    max="1.8"
                                                    step="0.1"
                                                    value={zoom}
                                                    onChange={(e) => setZoom(Number(e.target.value))}
                                                    className="w-20 accent-emerald"
                                                />
                                            </label>

                                            <button
                                                type="button"
                                                onClick={() => setShowTrails((prev) => !prev)}
                                                className={`cursor-pointer border px-2 py-1 transition-colors ${
                                                    showTrails
                                                        ? 'border-emerald/70 text-emerald'
                                                        : 'border-gridline text-starlight/50'
                                                }`}
                                            >
                                                {locale === 'pt' ? 'Rastros' : 'Trails'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setShowLabels((prev) => !prev)}
                                                className={`cursor-pointer border px-2 py-1 transition-colors ${
                                                    showLabels
                                                        ? 'border-emerald/70 text-emerald'
                                                        : 'border-gridline text-starlight/50'
                                                }`}
                                            >
                                                {locale === 'pt' ? 'Rótulos' : 'Labels'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setShowGrid((prev) => !prev)}
                                                className={`cursor-pointer border px-2 py-1 transition-colors ${
                                                    showGrid
                                                        ? 'border-emerald/70 text-emerald'
                                                        : 'border-gridline text-starlight/50'
                                                }`}
                                            >
                                                {locale === 'pt' ? 'Malha' : 'Grid'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setAutoRestart((prev) => !prev)}
                                                className={`cursor-pointer border px-2 py-1 transition-colors ${
                                                    autoRestart
                                                        ? 'border-emerald/70 text-emerald'
                                                        : 'border-gridline text-starlight/50'
                                                }`}
                                            >
                                                Loop
                                            </button>

                                            {!isFullscreen && (
                                                <button
                                                    type="button"
                                                    onClick={toggleFullscreen}
                                                    className="cursor-pointer border border-gridline px-2 py-1 text-starlight/50 transition-colors hover:text-starlight"
                                                >
                                                    {locale === 'pt' ? 'Tela cheia' : 'Fullscreen'}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : isTheoryEvidence && preset.evidence ? (
                                /* Painel "Nota Matemática" (12 colunas) */
                                <TheoryNotePanel
                                    evidence={preset.evidence}
                                    locale={locale}
                                    onBackToSimulation={handleBackToSimulation}
                                    onBreakSymmetry={handleBreakSymmetry}
                                />
                            ) : preset.evidence ? (
                                /* Painel "A Prova Real" (12 colunas) */
                                <div className="flex min-h-110 flex-col justify-between border border-gridline bg-[#06080D] p-6 sm:min-h-130">
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-raspberry">
                                            {locale === 'pt'
                                                ? `EVIDÊNCIA OBSERVACIONAL · ${preset.evidence.year}`
                                                : `OBSERVATIONAL EVIDENCE · ${preset.evidence.year}`}
                                        </p>

                                        <h3 className="mt-2 font-editorial text-3xl font-bold text-starlight">
                                            {preset.evidence.title[locale]}
                                        </h3>

                                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-starlight/85">
                                            {preset.evidence.summary[locale]}
                                        </p>

                                        {preset.id === 'circumbinary' ? (
                                            <KeplerEvidenceSection
                                                key={preset.id}
                                                imageUrl={preset.evidence.imageUrl}
                                                title={preset.evidence.title[locale]}
                                                locale={locale}
                                            />
                                        ) : (
                                            <>
                                                {preset.evidence.gallery && preset.evidence.gallery.length > 0 ? (
                                                    <ObservationGallery
                                                        key={preset.id}
                                                        photos={preset.evidence.gallery}
                                                        locale={locale}
                                                    />
                                                ) : preset.evidence.imageUrl ? (
                                                    <div className="mt-6">
                                                        <HubbleZoomViewer
                                                            key={preset.evidence.imageUrl}
                                                            imageUrl={preset.evidence.imageUrl}
                                                            alt={preset.evidence.title[locale]}
                                                            locale={locale}
                                                        />
                                                    </div>
                                                ) : null}

                                                <EvidenceSchematic
                                                    presetId={preset.id}
                                                    title={preset.evidence.title[locale]}
                                                    hasPhoto={Boolean(
                                                        preset.evidence.imageUrl ||
                                                            preset.evidence.gallery?.length,
                                                    )}
                                                    locale={locale}
                                                />
                                            </>
                                        )}
                                    </div>

                                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gridline pt-4 font-mono text-xs">
                                        <span className="text-starlight/60">
                                            {locale === 'pt' ? 'Referência:' : 'Source:'}{' '}
                                            {preset.evidence.credit}
                                        </span>
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            {preset.evidence.atlasSlug && (
                                                <Link
                                                    href={`/atlas/${preset.evidence.atlasSlug}`}
                                                    className="border border-amber px-3 py-1.5 font-bold text-amber transition-colors hover:bg-amber hover:text-chamber"
                                                >
                                                    {locale === 'pt'
                                                        ? 'Ver no Atlas →'
                                                        : 'View in Atlas →'}
                                                </Link>
                                            )}
                                            <button
                                                type="button"
                                                onClick={handleBackToSimulation}
                                                className="cursor-pointer border border-emerald px-3 py-1.5 font-bold text-emerald transition-colors hover:bg-emerald hover:text-chamber"
                                            >
                                                ← {locale === 'pt' ? 'Voltar à simulação' : 'Back to simulation'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </div>

                        {/* Coluna direita: Telemetria ao vivo + Perturbação de massas (só na simulação) */}
                        {showingSimulation && (
                            <aside className="flex flex-col justify-between gap-4 lg:col-span-4">
                                {/* Bloco 1: Telemetria */}
                                <div className="border border-gridline bg-[#06080D] p-4">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">
                                        {locale === 'pt' ? 'Telemetria do integrador' : 'Integrator telemetry'}
                                    </p>

                                    <dl className="mt-3 grid grid-cols-2 gap-3 font-mono">
                                        <div className="border border-gridline/80 bg-chamber/70 p-2.5">
                                            <dt className="text-[10px] uppercase text-starlight/55">
                                                {locale === 'pt' ? 'Tempo decorrido' : 'Elapsed time'}
                                            </dt>
                                            <dd className="mt-1 text-base font-bold text-starlight">
                                                {elapsedFormatted}{' '}
                                                <span className="text-[11px] font-normal text-starlight/60">
                                                    {locale === 'pt' ? 'anos' : 'yr'}
                                                </span>
                                            </dd>
                                        </div>

                                        <div className="border border-gridline/80 bg-chamber/70 p-2.5">
                                            <dt className="text-[10px] uppercase text-starlight/55">
                                                {locale === 'pt' ? 'Pico de velocidade' : 'Peak speed'}
                                            </dt>
                                            <dd className="mt-1 text-base font-bold text-amber">
                                                {formatNumber(Math.round(telemetry.peakSpeedKmS), locale)}{' '}
                                                <span className="text-[11px] font-normal text-starlight/60">
                                                    km/s
                                                </span>
                                            </dd>
                                        </div>

                                        <div className="border border-gridline/80 bg-chamber/70 p-2.5">
                                            <dt className="text-[10px] uppercase text-starlight/55">
                                                {locale === 'pt' ? 'Velocidade atual' : 'Current max'}
                                            </dt>
                                            <dd className="mt-1 text-sm font-bold text-starlight">
                                                {formatNumber(Math.round(telemetry.maxSpeedKmS), locale)} km/s
                                            </dd>
                                        </div>

                                        <div className="border border-gridline/80 bg-chamber/70 p-2.5">
                                            <dt className="text-[10px] uppercase text-starlight/55">
                                                {locale === 'pt' ? 'Desvio ΔE' : 'Energy drift'}
                                            </dt>
                                            <dd className="mt-1 text-sm font-bold text-emerald">
                                                {telemetry.energyDriftPct.toFixed(4)}%
                                            </dd>
                                        </div>
                                    </dl>
                                </div>

                                {/* Bloco 2: Controle de massas (sensibilidade ao caos) */}
                                <div className="flex-1 border border-gridline bg-[#06080D] p-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
                                            {locale === 'pt'
                                                ? 'Perturbar massas (efeito borboleta)'
                                                : 'Perturb masses (butterfly effect)'}
                                        </p>
                                        {Object.keys(massMultipliers).length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setMassMultipliers({});
                                                    resetSimulation(presetId, {});
                                                }}
                                                className="cursor-pointer font-mono text-[10px] text-raspberry underline"
                                            >
                                                {locale === 'pt' ? 'Padrão' : 'Default'}
                                            </button>
                                        )}
                                    </div>

                                    <div className="mt-3 space-y-3.5">
                                        {preset.bodies.map((body) => {
                                            const factor = massMultipliers[body.id] ?? 1;

                                            return (
                                                <div key={body.id} className="space-y-1">
                                                    <div className="flex items-center justify-between font-mono text-[11px]">
                                                        <span className="flex items-center gap-2 text-starlight">
                                                            <span
                                                                className="inline-block h-2.5 w-2.5 rounded-full"
                                                                style={{ backgroundColor: body.color }}
                                                            />
                                                            <span>{body.label[locale]}</span>
                                                        </span>
                                                        <span className="text-starlight/65">
                                                            {factor.toFixed(2)}× · {body.massLabel[locale]}
                                                        </span>
                                                    </div>

                                                    <input
                                                        type="range"
                                                        min="0.5"
                                                        max="1.8"
                                                        step="0.05"
                                                        value={factor}
                                                        onChange={(e) =>
                                                            handleMassChange(body.id, Number(e.target.value))
                                                        }
                                                        aria-label={body.label[locale]}
                                                        className="w-full accent-raspberry"
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <p className="mt-4 border-t border-gridline pt-3 font-mono text-[11px] leading-relaxed text-starlight/60">
                                        {locale === 'pt'
                                            ? 'Em sistemas de 3 corpos, alterar 5% da massa de um único astro pode inverter completamente qual deles é expulso'
                                            : 'In three-body systems, shifting a single body’s mass by 5% can completely flip which one gets kicked out'}
                                    </p>
                                </div>
                            </aside>
                        )}
                    </div>
                </section>

                {/* Buracos negros reais no Atlas do Baltonis */}
                {relatedObjects.length > 0 && (
                    <section className="mt-10">
                        <div className="flex flex-wrap items-end justify-between gap-2">
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                    {locale === 'pt'
                                        ? 'Da simulação para o catálogo real'
                                        : 'From simulation to the real catalog'}
                                </p>
                                <h2 className="mt-1 font-editorial text-2xl font-bold text-ink">
                                    {locale === 'pt'
                                        ? 'Buracos negros e quasares no Atlas'
                                        : 'Black holes and quasars in the Atlas'}
                                </h2>
                            </div>
                            <Link
                                href="/atlas"
                                className="font-mono text-xs font-bold text-ink underline decoration-raspberry decoration-2 underline-offset-4 hover:text-raspberry"
                            >
                                {locale === 'pt' ? 'Ver todo o Atlas →' : 'Browse full Atlas →'}
                            </Link>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {relatedObjects.map((obj) => (
                                <Link
                                    key={obj.id}
                                    href={`/atlas/${obj.slug}`}
                                    className="group flex flex-col justify-between border-2 border-ink bg-paper p-3.5 shadow-brutal-sm transition-transform hover:-translate-y-0.5"
                                >
                                    <div>
                                        {obj.hero_image_path && (
                                            <div className="h-32 overflow-hidden border border-ink bg-chamber">
                                                <img
                                                    src={obj.hero_image_path}
                                                    alt={pickLocale(obj.name, locale)}
                                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>
                                        )}
                                        <p className="mt-2.5 font-mono text-[10px] text-muted">
                                            {obj.catalog_id} ·{' '}
                                            {pickLocale(OBJECT_TYPE_LABELS[obj.object_type], locale)}
                                        </p>
                                        <h3 className="mt-1 font-editorial text-lg font-bold text-ink group-hover:text-raspberry">
                                            {pickLocale(obj.name, locale)}
                                        </h3>
                                    </div>

                                    {obj.distance_label && (
                                        <p className="mt-2 font-mono text-[11px] text-muted">
                                            {pickLocale(obj.distance_label, locale)}
                                        </p>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Notas rápidas de física */}
                <section className="mt-10 grid gap-4 md:grid-cols-3">
                    <article className="border-2 border-ink bg-paper p-5 shadow-brutal-sm">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-raspberry">
                            01 · {locale === 'pt' ? 'Problema dos 3 corpos' : 'Three-Body Problem'}
                        </p>
                        <h3 className="mt-2 font-editorial text-xl font-bold text-ink">
                            {locale === 'pt'
                                ? 'Por que um quase sempre sai expulso?'
                                : 'Why does one almost always get kicked out?'}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink/80">
                            {locale === 'pt'
                                ? 'Quando três massas trocam energia gravitacional em aproximações sucessivas, duas tendem a formar uma binária mais apertada e transferem o excesso de energia cinética para a mais leve — arremessando-a para fora do sistema'
                                : 'As three masses trade gravitational energy during close encounters, two tend to tighten into a binary and transfer excess kinetic energy to the lightest member — flinging it out of the system'}
                        </p>
                    </article>

                    <article className="border-2 border-ink bg-paper p-5 shadow-brutal-sm">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-ink">
                            02 · {locale === 'pt' ? 'Integração numérica' : 'Numerical Integration'}
                        </p>
                        <h3 className="mt-2 font-editorial text-xl font-bold text-ink">
                            {locale === 'pt'
                                ? 'Sem animação pré-gravada'
                                : 'No pre-baked animation'}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink/80">
                            {locale === 'pt'
                                ? 'Cada quadro executa subpassos do integrador Runge-Kutta de 4ª ordem (RK4) calculando a atração mútua de todos os pares. O indicador ΔE na tela monitora em tempo real o quão bem a energia mecânica está sendo conservada'
                                : 'Every frame runs substeps of a 4th-order Runge-Kutta (RK4) integrator computing pairwise mutual attraction. The live ΔE indicator tracks how accurately total mechanical energy is conserved'}
                        </p>
                    </article>

                    <article className="border-2 border-ink bg-paper p-5 shadow-brutal-sm">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt">
                            03 · {locale === 'pt' ? 'Do caos à observação' : 'From Chaos to Observation'}
                        </p>
                        <h3 className="mt-2 font-editorial text-xl font-bold text-ink">
                            {locale === 'pt'
                                ? 'Rastros que cruzam galáxias'
                                : 'Trails crossing entire galaxies'}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink/80">
                            {locale === 'pt'
                                ? 'Quando um buraco negro supermassivo atravessa o gás do meio intergaláctico a milhares de km/s, ele não engole tudo — o choque gravitacional comprime nuvens de hidrogênio e acende um rastro retilíneo de estrelas jovens'
                                : 'When a supermassive black hole rockets through circumgalactic gas at thousands of km/s, its gravitational wake compresses hydrogen clouds and ignites a straight trail of newborn stars'}
                        </p>
                    </article>
                </section>
            </main>
        </AppLayout>
    );
}