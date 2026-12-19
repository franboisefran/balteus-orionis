import { Link } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import {
    EVOLUTION_PHASE_LABELS,
    formatLifespan,
    formatNumber,
    pickLocale,
    type Locale,
} from '../../lib/i18n';
import type { EvolutionStage, StellarModel } from '../../types/domain';
import {
    BLACK_HOLE_CORE_HEX,
    BLACK_HOLE_RING_HEX,
    getStageDotStyle,
    isBlackHoleStage,
} from '../../lib/stellarVisuals';

interface HrDiagramProps {
    model: StellarModel;
    comparisonModels: StellarModel[];
    activeStageIndex: number;
    onSelectStage: (index: number) => void;
    locale: Locale;
}

const HR_WIDTH = 560;
const HR_HEIGHT = 330;
const HR_PAD = { top: 34, right: 26, bottom: 42, left: 56 };

function projectHrPoint(tempK: number, lumSolar: number) {
    const minLogT = Math.log10(2500);
    const maxLogT = Math.log10(800000);
    const clampedT = Math.min(Math.max(tempK, 2500), 800000);
    const tNorm = (maxLogT - Math.log10(clampedT)) / (maxLogT - minLogT);

    const minLogL = Math.log10(0.004);
    const maxLogL = Math.log10(2_500_000_000);
    const clampedL = Math.min(Math.max(lumSolar, 0.004), 2_500_000_000);
    const lNorm = (maxLogL - Math.log10(clampedL)) / (maxLogL - minLogL);

    const innerW = HR_WIDTH - HR_PAD.left - HR_PAD.right;
    const innerH = HR_HEIGHT - HR_PAD.top - HR_PAD.bottom;

    return {
        x: HR_PAD.left + tNorm * innerW,
        y: HR_PAD.top + lNorm * innerH,
    };
}

function buildPath(stages: EvolutionStage[]): string {
    if (stages.length < 2) return '';
    return stages
        .map((stage, i) => {
            const pt = projectHrPoint(stage.surface_temp_k, stage.luminosity_solar);
            return `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
        })
        .join(' ');
}

function starVisualDiameter(radiusSolar: number): number {
    const logR = Math.log10(Math.max(radiusSolar, 0.00001));
    const norm = Math.min(Math.max((logR + 5) / 8.2, 0), 1);
    return Math.round(16 + norm * 62);
}

const SPECTRAL_GUIDES = [
    { label: 'O', temp: 40000 },
    { label: 'B', temp: 18000 },
    { label: 'A', temp: 9500 },
    { label: 'F', temp: 6800 },
    { label: 'G', temp: 5778 },
    { label: 'K', temp: 4400 },
    { label: 'M', temp: 3100 },
];

const LUMINOSITY_GUIDES = [
    { label: '10⁶', lum: 1_000_000 },
    { label: '10³', lum: 1_000 },
    { label: '1 L☉', lum: 1 },
    { label: '10⁻²', lum: 0.01 },
];

export default function HrDiagram({
    model,
    comparisonModels,
    activeStageIndex,
    onSelectStage,
    locale,
}: HrDiagramProps) {
    const stages = useMemo<EvolutionStage[]>(() => model.evolution_stages ?? [], [model.evolution_stages]);
    const activeStage = stages[activeStageIndex] ?? null;

    const [isPlaying, setIsPlaying] = useState(false);
    const [showComparison, setShowComparison] = useState(comparisonModels.length > 0);
    const [showPhysics, setShowPhysics] = useState(false);

    useEffect(() => {
        if (!isPlaying || stages.length < 2) return;
        const timer = window.setInterval(() => {
            onSelectStage((activeStageIndex + 1) % stages.length);
        }, 2200);
        return () => window.clearInterval(timer);
    }, [isPlaying, activeStageIndex, stages.length, onSelectStage]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
                return;
            }
            if (event.key === 'ArrowRight' && activeStageIndex < stages.length - 1) {
                setIsPlaying(false);
                onSelectStage(activeStageIndex + 1);
            } else if (event.key === 'ArrowLeft' && activeStageIndex > 0) {
                setIsPlaying(false);
                onSelectStage(activeStageIndex - 1);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeStageIndex, stages.length, onSelectStage]);

    const hrPoints = useMemo(
        () =>
            stages.map((stage) => ({
                stage,
                ...projectHrPoint(stage.surface_temp_k, stage.luminosity_solar),
            })),
        [stages],
    );

    const trackPath = useMemo(() => buildPath(stages), [stages]);

    const mainSequencePath = useMemo(() => {
        const anchors = [
            projectHrPoint(38000, 120_000),
            projectHrPoint(12000, 120),
            projectHrPoint(5778, 1),
            projectHrPoint(3000, 0.015),
        ];
        return anchors.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
    }, []);

    const selectStage = (idx: number) => {
        setIsPlaying(false);
        setShowPhysics(false);
        onSelectStage(idx);
    };

    return (
        <section
            data-surface="darkroom"
            className="mt-10 border-2 border-ink bg-paper p-6 shadow-brutal sm:p-8"
        >
            <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 lg:flex-row lg:items-end">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-amber-ink">
                        {locale === 'pt' ? 'Diagrama Hertzsprung-Russell' : 'Hertzsprung-Russell diagram'}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                        {activeStage
                            ? `${String(activeStage.stage_order).padStart(2, '0')} · ${pickLocale(activeStage.title, locale)}`
                            : locale === 'pt'
                              ? 'Trilha evolutiva'
                              : 'Evolutionary track'}
                    </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {stages.length >= 2 && (
                        <button
                            type="button"
                            onClick={() => setIsPlaying((playing) => !playing)}
                            className={`cursor-pointer border-2 border-ink px-3 py-1.5 font-mono text-xs shadow-brutal-sm transition-colors ${
                                isPlaying
                                    ? 'bg-amber text-ink font-semibold'
                                    : 'bg-ink text-cream hover:bg-amber hover:text-ink'
                            }`}
                        >
                            {isPlaying
                                ? locale === 'pt'
                                    ? '⏸ Pausar trilha'
                                    : '⏸ Pause track'
                                : locale === 'pt'
                                  ? '▶ Simular evolução'
                                  : '▶ Simulate evolution'}
                        </button>
                    )}

                    {comparisonModels.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setShowComparison((visible) => !visible)}
                            className={`cursor-pointer border-2 border-ink px-3 py-1.5 font-mono text-xs transition-colors ${
                                showComparison
                                    ? 'bg-cream text-ink shadow-brutal-sm'
                                    : 'bg-paper text-muted hover:text-ink'
                            }`}
                        >
                            {showComparison
                                ? locale === 'pt'
                                    ? '✓ Comparando massas'
                                    : '✓ Comparing masses'
                                : locale === 'pt'
                                  ? '+ Comparar outras massas'
                                  : '+ Compare other masses'}
                        </button>
                    )}
                </div>
            </div>

            {stages.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {stages.map((stage, idx) => {
                        const selected = idx === activeStageIndex;
                        return (
                            <button
                                key={stage.id}
                                type="button"
                                onClick={() => selectStage(idx)}
                                className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                    selected
                                        ? 'border-amber bg-amber font-medium text-ink'
                                        : 'border-gridline bg-chamber text-starlight/80 hover:border-starlight/50'
                                }`}
                            >
                                {String(stage.stage_order).padStart(2, '0')} · {pickLocale(stage.title, locale)}
                            </button>
                        );
                    })}
                </div>
            )}

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col justify-between gap-3 border border-gridline bg-chamber p-4 lg:col-span-7">
                    <svg
                        viewBox={`0 0 ${HR_WIDTH} ${HR_HEIGHT}`}
                        role="img"
                        aria-label={
                            locale === 'pt'
                                ? 'Trilha evolutiva no diagrama Hertzsprung-Russell'
                                : 'Evolutionary track on the Hertzsprung-Russell diagram'
                        }
                        className="h-auto w-full"
                    >
                        {/* Guias verticais de classe espectral */}
                        {SPECTRAL_GUIDES.map((guide) => {
                            const { x } = projectHrPoint(guide.temp, 1);
                            return (
                                <g key={guide.label}>
                                    <line
                                        x1={x}
                                        y1={HR_PAD.top}
                                        x2={x}
                                        y2={HR_HEIGHT - HR_PAD.bottom}
                                        stroke="rgba(232,236,244,0.07)"
                                        strokeDasharray="2 4"
                                    />
                                    <text
                                        x={x}
                                        y={HR_PAD.top - 10}
                                        textAnchor="middle"
                                        fill="rgba(232,236,244,0.48)"
                                        fontSize="10"
                                        fontFamily="monospace"
                                    >
                                        {guide.label}
                                    </text>
                                </g>
                            );
                        })}

                        {/* Guias horizontais de luminosidade */}
                        {LUMINOSITY_GUIDES.map((guide) => {
                            const { y } = projectHrPoint(5778, guide.lum);
                            return (
                                <g key={guide.label}>
                                    <line
                                        x1={HR_PAD.left}
                                        y1={y}
                                        x2={HR_WIDTH - HR_PAD.right}
                                        y2={y}
                                        stroke="rgba(232,236,244,0.08)"
                                        strokeDasharray="3 4"
                                    />
                                    <text
                                        x={HR_PAD.left - 8}
                                        y={y + 3}
                                        textAnchor="end"
                                        fill="rgba(232,236,244,0.48)"
                                        fontSize="9"
                                        fontFamily="monospace"
                                    >
                                        {guide.label}
                                    </text>
                                </g>
                            );
                        })}

                        {/* Faixa diagonal da Sequência Principal */}
                        <path
                            d={mainSequencePath}
                            fill="none"
                            stroke="rgba(245,158,11,0.09)"
                            strokeWidth="20"
                            strokeLinecap="round"
                        />
                        <text
                            x={projectHrPoint(9000, 35).x + 8}
                            y={projectHrPoint(9000, 35).y + 18}
                            fill="rgba(245,158,11,0.45)"
                            fontSize="8.5"
                            fontFamily="monospace"
                        >
                            {locale === 'pt' ? 'Sequência Principal' : 'Main Sequence'}
                        </text>

                        {/* Eixos */}
                        <line
                            x1={HR_PAD.left}
                            y1={HR_PAD.top}
                            x2={HR_PAD.left}
                            y2={HR_HEIGHT - HR_PAD.bottom}
                            stroke="rgba(232,236,244,0.28)"
                        />
                        <line
                            x1={HR_PAD.left}
                            y1={HR_HEIGHT - HR_PAD.bottom}
                            x2={HR_WIDTH - HR_PAD.right}
                            y2={HR_HEIGHT - HR_PAD.bottom}
                            stroke="rgba(232,236,244,0.28)"
                        />

                        {/* Trilhas fantasmas de comparação */}
                        {showComparison &&
                            comparisonModels.map((other) => {
                                const otherStages = other.evolution_stages ?? [];
                                const path = buildPath(otherStages);
                                const firstStage = otherStages[0];
                                if (!path || !firstStage) return null;
                                const anchor = projectHrPoint(
                                    firstStage.surface_temp_k,
                                    firstStage.luminosity_solar,
                                );
                                return (
                                    <g key={other.id} opacity="0.45">
                                        <path
                                            d={path}
                                            fill="none"
                                            stroke="rgba(232,236,244,0.5)"
                                            strokeWidth="1.25"
                                            strokeDasharray="2 4"
                                        />
                                        <circle
                                            cx={anchor.x}
                                            cy={anchor.y}
                                            r="3"
                                            fill="rgba(232,236,244,0.6)"
                                        />
                                        <text
                                            x={anchor.x - 6}
                                            y={anchor.y + 13}
                                            textAnchor="middle"
                                            fill="rgba(232,236,244,0.6)"
                                            fontSize="8.5"
                                            fontFamily="monospace"
                                        >
                                            {formatNumber(other.initial_mass_solar, locale)} M☉
                                        </text>
                                    </g>
                                );
                            })}

                        {/* Rótulos dos eixos */}
                        <text
                            x={HR_PAD.left}
                            y={HR_HEIGHT - 12}
                            fill="rgba(232,236,244,0.55)"
                            fontSize="10"
                            fontFamily="monospace"
                        >
                            {locale === 'pt' ? '← Mais quente (K)' : '← Hotter (K)'}
                        </text>
                        <text
                            x={HR_WIDTH - HR_PAD.right}
                            y={HR_HEIGHT - 12}
                            textAnchor="end"
                            fill="rgba(232,236,244,0.55)"
                            fontSize="10"
                            fontFamily="monospace"
                        >
                            {locale === 'pt' ? 'Mais fria →' : 'Cooler →'}
                        </text>
                        <text
                            x={14}
                            y={HR_HEIGHT / 2}
                            fill="rgba(232,236,244,0.55)"
                            fontSize="10"
                            fontFamily="monospace"
                            transform={`rotate(-90 14 ${HR_HEIGHT / 2})`}
                            textAnchor="middle"
                        >
                            {locale === 'pt' ? 'Luminosidade (L☉)' : 'Luminosity (L☉)'}
                        </text>

                        {/* Trilha ativa */}
                        {trackPath && (
                            <path
                                d={trackPath}
                                fill="none"
                                stroke="rgba(245,158,11,0.75)"
                                strokeWidth="2"
                                strokeDasharray="5 4"
                            />
                        )}

                        {/* Pontos clicáveis de cada estágio */}
                        {hrPoints.map((pt, idx) => {
                            const isSelected = idx === activeStageIndex;
                            return (
                                <g
                                    key={pt.stage.id}
                                    onClick={() => selectStage(idx)}
                                    className="cursor-pointer"
                                >
                                    {isSelected && (
                                        <circle
                                            cx={pt.x}
                                            cy={pt.y}
                                            r={16}
                                            fill="none"
                                            stroke={isBlackHoleStage(pt.stage) ? BLACK_HOLE_RING_HEX : pt.stage.color_hex}
                                            strokeWidth="1.5"
                                            strokeOpacity="0.7"
                                        />
                                    )}
                                    <circle
                                        cx={pt.x}
                                        cy={pt.y}
                                        r={isSelected ? 8 : 6}
                                        fill={isBlackHoleStage(pt.stage) ? BLACK_HOLE_CORE_HEX : pt.stage.color_hex}
                                        stroke="#0B0E14"
                                        strokeWidth="1.5"
                                    />
                                    <text
                                        x={pt.x + 11}
                                        y={pt.y + 4}
                                        fill={isSelected ? '#E8ECF4' : 'rgba(232,236,244,0.65)'}
                                        fontSize="10"
                                        fontFamily="monospace"
                                    >
                                        {String(pt.stage.stage_order).padStart(2, '0')}
                                    </text>
                                </g>
                            );
                        })}
                    </svg>

                    {showComparison && comparisonModels.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 border-t border-starlight/15 pt-3 font-mono text-[11px] text-starlight/65">
                            <span>{locale === 'pt' ? 'Outras trilhas:' : 'Other tracks:'}</span>
                            {comparisonModels.map((other) => (
                                <Link
                                    key={other.id}
                                    href={`/genesis/${other.slug}`}
                                    className="border border-gridline px-2 py-0.5 text-starlight/80 transition-colors hover:border-amber hover:text-amber"
                                >
                                    {formatNumber(other.initial_mass_solar, locale)} M☉ ·{' '}
                                    {pickLocale(other.name, locale)} ↗
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                {/* Painel do estágio selecionado */}
                <aside className="flex flex-col justify-between gap-5 border border-gridline bg-chamber p-5 lg:col-span-5">
                    {activeStage && (
                        <>
                            <div>
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-mono text-xs text-amber">
                                            {pickLocale(EVOLUTION_PHASE_LABELS[activeStage.phase], locale)}
                                        </p>
                                        <h3 className="mt-1 font-display text-lg font-bold text-starlight">
                                            {pickLocale(activeStage.title, locale)}
                                        </h3>
                                    </div>

                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center">
                                        <div
                                            className="rounded-full transition-all duration-500"
                                            style={{
                                                width: `${starVisualDiameter(activeStage.radius_solar)}px`,
                                                height: `${starVisualDiameter(activeStage.radius_solar)}px`,
                                                ...getStageDotStyle(activeStage, { glowPx: 28, ringWidthPx: 2.5 }),
                                            }}
                                        />
                                    </div>
                                </div>

                                {activeStage.narrative && (
                                    <p className="mt-4 text-sm leading-relaxed text-starlight/85">
                                        {pickLocale(activeStage.narrative, locale)}
                                    </p>
                                )}

                                {activeStage.physics_notes && (
                                    <div className="mt-4">
                                        <button
                                            type="button"
                                            onClick={() => setShowPhysics((open) => !open)}
                                            className="cursor-pointer border border-gridline px-3 py-1.5 font-mono text-xs text-amber transition-colors hover:border-amber"
                                        >
                                            {showPhysics
                                                ? locale === 'pt'
                                                    ? 'Ocultar nota astrofísica'
                                                    : 'Hide astrophysics note'
                                                : locale === 'pt'
                                                  ? 'Nota astrofísica +'
                                                  : 'Astrophysics note +'}
                                        </button>

                                        {showPhysics && (
                                            <p className="mt-3 border-l-2 border-amber pl-3 text-xs leading-relaxed text-starlight/75">
                                                {pickLocale(activeStage.physics_notes, locale)}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div>
                                <dl className="grid grid-cols-2 gap-3 border-t border-gridline pt-4 font-mono text-xs">
                                    <div>
                                        <dt className="text-starlight/50">
                                            {locale === 'pt' ? 'Idade' : 'Age'}
                                        </dt>
                                        <dd className="mt-0.5 text-starlight">
                                            {formatLifespan(activeStage.age_myr, locale)}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-starlight/50">
                                            {locale === 'pt' ? 'Temperatura' : 'Temperature'}
                                        </dt>
                                        <dd className="mt-0.5 text-starlight">
                                            {formatNumber(activeStage.surface_temp_k, locale)} K
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-starlight/50">
                                            {locale === 'pt' ? 'Luminosidade' : 'Luminosity'}
                                        </dt>
                                        <dd className="mt-0.5 text-starlight">
                                            {formatNumber(activeStage.luminosity_solar, locale)} L☉
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-starlight/50">
                                            {locale === 'pt' ? 'Raio' : 'Radius'}
                                        </dt>
                                        <dd className="mt-0.5 text-starlight">
                                            {formatNumber(activeStage.radius_solar, locale)} R☉
                                        </dd>
                                    </div>
                                </dl>

                                <div className="mt-4 flex items-center justify-between border-t border-starlight/15 pt-4 font-mono text-xs">
                                    <button
                                        type="button"
                                        disabled={activeStageIndex === 0}
                                        onClick={() => selectStage(Math.max(0, activeStageIndex - 1))}
                                        className="cursor-pointer border border-gridline px-3 py-1.5 text-starlight transition-colors hover:border-starlight/60 disabled:cursor-not-allowed disabled:opacity-35"
                                    >
                                        ← {locale === 'pt' ? 'Anterior' : 'Previous'}
                                    </button>

                                    <button
                                        type="button"
                                        disabled={activeStageIndex === stages.length - 1}
                                        onClick={() =>
                                            selectStage(Math.min(stages.length - 1, activeStageIndex + 1))
                                        }
                                        className="cursor-pointer border border-amber bg-amber px-3 py-1.5 font-medium text-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
                                    >
                                        {locale === 'pt' ? 'Próximo estágio' : 'Next stage'} →
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </aside>
            </div>
        </section>
    );
}
