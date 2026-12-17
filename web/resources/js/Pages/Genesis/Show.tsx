import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    EVOLUTION_PHASE_LABELS,
    formatLifespan,
    formatNumber,
    pickLocale,
    STELLAR_REMNANT_LABELS,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { EvolutionStage, StellarModel } from '../../types/domain';

interface GenesisShowProps {
    model: StellarModel;
}

const HR_WIDTH = 520;
const HR_HEIGHT = 300;
const HR_PAD = { top: 24, right: 28, bottom: 42, left: 56 };

function projectHrPoint(tempK: number, lumSolar: number) {
    // Eixo X clássico do diagrama HR: temperatura decrescente da esquerda pra direita (log)
    const minLogT = Math.log10(2500);
    const maxLogT = Math.log10(800000);
    const clampedT = Math.min(Math.max(tempK, 2500), 800000);
    const tNorm = (maxLogT - Math.log10(clampedT)) / (maxLogT - minLogT);

    // Eixo Y logarítmico de luminosidade solar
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

function starVisualDiameter(radiusSolar: number): number {
    // Escala logarítmica suave para o orb caber no palco da câmara escura
    const logR = Math.log10(Math.max(radiusSolar, 0.00001));
    // Mapeia de -5 (estrela de nêutrons) até +3.2 (supergigante) -> 18px a 118px
    const norm = Math.min(Math.max((logR + 5) / 8.2, 0), 1);
    return Math.round(18 + norm * 100);
}

export default function GenesisShow({ model }: GenesisShowProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const stages: EvolutionStage[] = model.evolution_stages ?? [];
    const [activeStageIndex, setActiveStageIndex] = useState(0);

    const activeStage = stages[activeStageIndex] ?? null;

    const hrPoints = useMemo(
        () =>
            stages.map((stage) => ({
                stage,
                ...projectHrPoint(stage.surface_temp_k, stage.luminosity_solar),
            })),
        [stages],
    );

    const trackPath = useMemo(() => {
        if (hrPoints.length < 2) return '';
        return hrPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
    }, [hrPoints]);

    const modelName = pickLocale(model.name, locale);

    return (
        <AppLayout>
            <Head title={`${modelName} · ${locale === 'pt' ? 'Gênese' : 'Genesis'}`} />

            <main className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
                <Link
                    href="/genesis"
                    className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-amber-ink"
                >
                    <span>←</span>
                    <span>{locale === 'pt' ? 'Voltar para Gênese' : 'Back to Genesis'}</span>
                </Link>

                <header className="mt-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="border-2 border-ink bg-paper px-2.5 py-0.5 font-medium text-amber-ink shadow-brutal-sm">
                            {formatNumber(model.initial_mass_solar, locale)} M☉
                        </span>
                        <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-ink">
                            {pickLocale(STELLAR_REMNANT_LABELS[model.final_remnant], locale)}
                        </span>
                        <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-muted">
                            Z = {model.metallicity_z}
                        </span>
                        {model.reference_object && (
                            <Link
                                href={`/atlas/${model.reference_object.slug}`}
                                className="border border-raspberry/50 bg-paper px-2.5 py-0.5 text-raspberry transition-colors hover:bg-raspberry hover:text-paper"
                            >
                                {locale === 'pt' ? 'Referência no Atlas' : 'Atlas reference'}:{' '}
                                {pickLocale(model.reference_object.name, locale)} →
                            </Link>
                        )}
                    </div>

                    <h1 className="mt-4 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {modelName}
                    </h1>

                    {model.summary && (
                        <p className="mt-3 max-w-3xl font-display text-lg font-semibold text-ink/85 sm:text-xl">
                            {pickLocale(model.summary, locale)}
                        </p>
                    )}
                </header>

                {/* Câmara escura — Diagrama HR + estágio selecionado */}
                <section
                    data-surface="darkroom"
                    className="mt-10 border-2 border-ink p-6 shadow-brutal sm:p-8"
                >
                    <div className="flex flex-col justify-between gap-4 border-b border-gridline pb-5 sm:flex-row sm:items-center">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.14em] text-amber">
                                {locale === 'pt' ? 'Diagrama Hertzsprung-Russell' : 'Hertzsprung-Russell diagram'}
                            </p>
                            <h2 className="mt-1 font-display text-xl font-bold text-starlight">
                                {activeStage
                                    ? `${String(activeStage.stage_order).padStart(2, '0')} · ${pickLocale(activeStage.title, locale)}`
                                    : locale === 'pt'
                                      ? 'Trilha evolutiva'
                                      : 'Evolutionary track'}
                            </h2>
                        </div>

                        {stages.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {stages.map((stage, idx) => {
                                    const selected = idx === activeStageIndex;
                                    return (
                                        <button
                                            key={stage.id}
                                            type="button"
                                            onClick={() => setActiveStageIndex(idx)}
                                            className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                                selected
                                                    ? 'border-amber bg-amber text-ink font-medium'
                                                    : 'border-gridline bg-chamber text-starlight/80 hover:border-starlight/50'
                                            }`}
                                        >
                                            {String(stage.stage_order).padStart(2, '0')} ·{' '}
                                            {pickLocale(stage.title, locale)}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="mt-6 grid gap-6 lg:grid-cols-12">
                        {/* SVG do diagrama HR */}
                        <div className="border border-gridline bg-chamber p-4 lg:col-span-7">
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
                                {/* Linhas de grade sutis */}
                                {[0.2, 0.5, 0.8].map((ratio) => {
                                    const y = HR_PAD.top + ratio * (HR_HEIGHT - HR_PAD.top - HR_PAD.bottom);
                                    const x = HR_PAD.left + ratio * (HR_WIDTH - HR_PAD.left - HR_PAD.right);
                                    return (
                                        <g key={ratio} stroke="rgba(232,236,244,0.08)" strokeDasharray="3 4">
                                            <line x1={HR_PAD.left} y1={y} x2={HR_WIDTH - HR_PAD.right} y2={y} />
                                            <line x1={x} y1={HR_PAD.top} x2={x} y2={HR_HEIGHT - HR_PAD.bottom} />
                                        </g>
                                    );
                                })}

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

                                {/* Trilha conectando os estágios */}
                                {trackPath && (
                                    <path
                                        d={trackPath}
                                        fill="none"
                                        stroke="rgba(232,236,244,0.35)"
                                        strokeWidth="1.75"
                                        strokeDasharray="5 4"
                                    />
                                )}

                                {/* Pontos clicáveis de cada estágio */}
                                {hrPoints.map((pt, idx) => {
                                    const isSelected = idx === activeStageIndex;
                                    return (
                                        <g
                                            key={pt.stage.id}
                                            onClick={() => setActiveStageIndex(idx)}
                                            className="cursor-pointer"
                                        >
                                            {isSelected && (
                                                <circle
                                                    cx={pt.x}
                                                    cy={pt.y}
                                                    r={15}
                                                    fill="none"
                                                    stroke={pt.stage.color_hex}
                                                    strokeWidth="1.5"
                                                    strokeOpacity="0.65"
                                                />
                                            )}
                                            <circle
                                                cx={pt.x}
                                                cy={pt.y}
                                                r={isSelected ? 8 : 6}
                                                fill={pt.stage.color_hex}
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
                        </div>

                        {/* Painel do estágio selecionado */}
                        <aside className="flex flex-col justify-between border border-gridline bg-chamber p-5 lg:col-span-5">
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
                                                    className="rounded-full transition-all duration-300"
                                                    style={{
                                                        width: `${Math.min(starVisualDiameter(activeStage.radius_solar), 76)}px`,
                                                        height: `${Math.min(starVisualDiameter(activeStage.radius_solar), 76)}px`,
                                                        backgroundColor: activeStage.color_hex,
                                                        boxShadow: `0 0 28px ${activeStage.color_hex}80`,
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {activeStage.narrative && (
                                            <p className="mt-4 text-sm leading-relaxed text-starlight/80">
                                                {pickLocale(activeStage.narrative, locale)}
                                            </p>
                                        )}
                                    </div>

                                    <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-gridline pt-4 font-mono text-xs">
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
                                </>
                            )}
                        </aside>
                    </div>
                </section>

                {/* Linha do tempo completa dos estágios */}
                <section className="mt-10 border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                    <h2 className="font-display text-lg font-bold text-ink">
                        {locale === 'pt' ? 'Linha do tempo evolutiva' : 'Evolutionary timeline'}
                    </h2>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {stages.map((stage, idx) => {
                            const selected = idx === activeStageIndex;
                            return (
                                <button
                                    key={stage.id}
                                    type="button"
                                    onClick={() => setActiveStageIndex(idx)}
                                    className={`cursor-pointer border-2 p-4 text-left transition-all ${
                                        selected
                                            ? 'border-ink bg-cream shadow-brutal-sm'
                                            : 'border-ink/20 bg-paper hover:border-ink'
                                    }`}
                                >
                                    <div className="flex items-center justify-between font-mono text-xs">
                                        <span className="text-muted">
                                            {String(stage.stage_order).padStart(2, '0')}
                                        </span>
                                        <span
                                            className="h-3.5 w-3.5 rounded-full border border-ink/40"
                                            style={{ backgroundColor: stage.color_hex }}
                                        />
                                    </div>
                                    <p className="mt-2 font-display text-base font-bold text-ink">
                                        {pickLocale(stage.title, locale)}
                                    </p>
                                    <p className="mt-1 font-mono text-[11px] text-muted">
                                        {formatNumber(stage.surface_temp_k, locale)} K ·{' '}
                                        {formatNumber(stage.radius_solar, locale)} R☉
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}