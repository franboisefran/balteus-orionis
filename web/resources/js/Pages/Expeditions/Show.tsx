import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    EXPEDITION_CATEGORY_LABELS,
    formatNumber,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { Expedition, ExpeditionWaypoint } from '../../types/domain';

interface ExpeditionShowProps {
    expedition: Expedition;
}

function readMetric(telemetry: Record<string, unknown> | null, key: string): number | null {
    if (!telemetry || !(key in telemetry)) return null;
    const val = telemetry[key];
    return typeof val === 'number' ? val : null;
}

function probePositionX(rsMultiplier: number | null): number {
    // Mapeia 100 r_s (direita, 310) -> 1.5 r_s (165) -> 1.0 r_s (borda do horizonte, 124)
    if (rsMultiplier === null) return 124;
    if (rsMultiplier <= 1.0) return 124;
    const logVal = Math.log10(Math.min(rsMultiplier, 100));
    // log10(1) = 0 -> 124, log10(100) = 2 -> 310
    return Math.round(124 + (logVal / 2) * 186);
}

export default function ExpeditionShow({ expedition }: ExpeditionShowProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const waypoints: ExpeditionWaypoint[] = expedition.waypoints ?? [];
    const [activeIndex, setActiveIndex] = useState(0);
    const [showDeepDive, setShowDeepDive] = useState(false);

    const activeWaypoint = waypoints[activeIndex] ?? null;

    useEffect(() => {
        setShowDeepDive(false);
    }, [activeIndex]);

    const rs = readMetric(activeWaypoint?.telemetry ?? null, 'rs_multiplier');
    const timeDilation = readMetric(activeWaypoint?.telemetry ?? null, 'time_dilation_factor');
    const tidalG = readMetric(activeWaypoint?.telemetry ?? null, 'tidal_g');
    const probeX = probePositionX(rs);

    const expeditionTitle = pickLocale(expedition.title, locale);

    return (
        <AppLayout>
            <Head title={`${expeditionTitle} · ${locale === 'pt' ? 'Expedições' : 'Expeditions'}`} />

            <main className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
                <Link
                    href="/expeditions"
                    className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-cobalt"
                >
                    <span>←</span>
                    <span>{locale === 'pt' ? 'Voltar para Expedições' : 'Back to Expeditions'}</span>
                </Link>

                <header className="mt-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="border-2 border-ink bg-paper px-2.5 py-0.5 font-medium text-cobalt shadow-brutal-sm">
                            {pickLocale(EXPEDITION_CATEGORY_LABELS[expedition.category], locale)}
                        </span>
                        <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-muted">
                            ~{expedition.estimated_minutes} min
                        </span>
                        {expedition.target_object && (
                            <Link
                                href={`/atlas/${expedition.target_object.slug}`}
                                className="border border-raspberry/50 bg-paper px-2.5 py-0.5 text-raspberry transition-colors hover:bg-raspberry hover:text-paper"
                            >
                                {locale === 'pt' ? 'Alvo no Atlas' : 'Atlas target'}:{' '}
                                {pickLocale(expedition.target_object.name, locale)} →
                            </Link>
                        )}
                    </div>

                    <h1 className="mt-4 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {expeditionTitle}
                    </h1>

                    {expedition.tagline && (
                        <p className="mt-3 max-w-3xl font-display text-lg font-semibold text-ink/85 sm:text-xl">
                            {pickLocale(expedition.tagline, locale)}
                        </p>
                    )}
                </header>

                {/* Câmara escura — Console da sonda */}
                <section
                    data-surface="darkroom"
                    className="mt-10 border-2 border-ink p-6 shadow-brutal sm:p-8"
                >
                    <div className="flex flex-col justify-between gap-4 border-b border-gridline pb-5 sm:flex-row sm:items-center">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                                {locale === 'pt' ? 'Telemetria da sonda' : 'Probe telemetry'}
                            </p>
                            <h2 className="mt-1 font-display text-xl font-bold text-starlight">
                                {activeWaypoint
                                    ? `${String(activeWaypoint.step_order).padStart(2, '0')} · ${pickLocale(activeWaypoint.title, locale)}`
                                    : expeditionTitle}
                            </h2>
                        </div>

                        {waypoints.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {waypoints.map((wp, idx) => {
                                    const selected = idx === activeIndex;
                                    return (
                                        <button
                                            key={wp.id}
                                            type="button"
                                            onClick={() => setActiveIndex(idx)}
                                            className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                                selected
                                                    ? 'border-cobalt bg-cobalt text-paper font-medium'
                                                    : 'border-gridline bg-chamber text-starlight/80 hover:border-starlight/50'
                                            }`}
                                        >
                                            {String(wp.step_order).padStart(2, '0')} ·{' '}
                                            {pickLocale(wp.title, locale)}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="mt-6 grid gap-6 lg:grid-cols-12">
                        {/* Diagrama radial de aproximação */}
                        <div className="flex flex-col justify-between border border-gridline bg-chamber p-5 lg:col-span-7">
                            <svg
                                viewBox="0 0 360 190"
                                role="img"
                                aria-label={
                                    locale === 'pt'
                                        ? 'Posição relativa da sonda em relação ao horizonte de eventos'
                                        : 'Relative probe position toward the event horizon'
                                }
                                className="h-auto w-full"
                            >
                                {/* Esfera de fótons (1.5 r_s) */}
                                <circle
                                    cx="80"
                                    cy="95"
                                    r="66"
                                    fill="none"
                                    stroke="#38BDF8"
                                    strokeOpacity="0.45"
                                    strokeDasharray="4 4"
                                />
                                {/* Horizonte de eventos (1.0 r_s) */}
                                <circle
                                    cx="80"
                                    cy="95"
                                    r="44"
                                    fill="#05070B"
                                    stroke="#D93878"
                                    strokeWidth="2"
                                />
                                {/* Linha radial da trajetória */}
                                <line
                                    x1="124"
                                    y1="95"
                                    x2="325"
                                    y2="95"
                                    stroke="rgba(232,236,244,0.22)"
                                    strokeDasharray="3 4"
                                />
                                {/* Sonda */}
                                <circle cx={probeX} cy="95" r="11" fill="none" stroke="#38BDF8" strokeOpacity="0.5" />
                                <circle cx={probeX} cy="95" r="4.5" fill="#38BDF8" />

                                {/* Rótulos */}
                                <text
                                    x="80"
                                    y="99"
                                    textAnchor="middle"
                                    fill="#E8ECF4"
                                    fontSize="10"
                                    fontFamily="monospace"
                                >
                                    1,0 rₛ
                                </text>
                                <text
                                    x="146"
                                    y="32"
                                    fill="rgba(56,189,248,0.8)"
                                    fontSize="9"
                                    fontFamily="monospace"
                                >
                                    {locale === 'pt' ? 'Esfera de fótons (1,5 rₛ)' : 'Photon sphere (1.5 rₛ)'}
                                </text>
                                <text
                                    x={probeX}
                                    y="124"
                                    textAnchor="middle"
                                    fill="#E8ECF4"
                                    fontSize="9"
                                    fontFamily="monospace"
                                >
                                    {locale === 'pt' ? 'Sonda' : 'Probe'}
                                </text>
                            </svg>

                            {/* Métricas ao vivo */}
                            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-gridline pt-4 font-mono text-xs">
                                <div>
                                    <dt className="text-starlight/50">
                                        {locale === 'pt' ? 'Distância' : 'Distance'}
                                    </dt>
                                    <dd className="mt-1 text-starlight">
                                        {pickLocale(activeWaypoint?.distance_label, locale, '—')}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-starlight/50">
                                        {locale === 'pt' ? 'Dilatação temporal' : 'Time dilation'}
                                    </dt>
                                    <dd className="mt-1 text-cobalt">
                                        {timeDilation !== null
                                            ? `${formatNumber(timeDilation, locale)}×`
                                            : locale === 'pt'
                                              ? '∞ (horizonte)'
                                              : '∞ (horizon)'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-starlight/50">
                                        {locale === 'pt' ? 'Força de maré' : 'Tidal force'}
                                    </dt>
                                    <dd className="mt-1 text-starlight">
                                        {tidalG !== null ? `${formatNumber(tidalG, locale)} g` : '—'}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        {/* Narrativa + aprofundamento */}
                        <aside className="flex flex-col justify-between border border-gridline bg-chamber p-5 lg:col-span-5">
                            {activeWaypoint && (
                                <>
                                    <div>
                                        <p className="font-mono text-xs text-emerald">
                                            {locale === 'pt'
                                                ? `Parada ${activeWaypoint.step_order} de ${waypoints.length}`
                                                : `Waypoint ${activeWaypoint.step_order} of ${waypoints.length}`}
                                        </p>

                                        <p className="mt-4 text-sm leading-relaxed text-starlight/85">
                                            {pickLocale(activeWaypoint.narrative, locale)}
                                        </p>

                                        {activeWaypoint.deep_dive && (
                                            <div className="mt-5">
                                                <button
                                                    type="button"
                                                    onClick={() => setShowDeepDive((open) => !open)}
                                                    className="cursor-pointer border border-gridline px-3 py-1.5 font-mono text-xs text-cobalt transition-colors hover:border-cobalt"
                                                >
                                                    {showDeepDive
                                                        ? locale === 'pt'
                                                            ? 'Ocultar nota física'
                                                            : 'Hide physics note'
                                                        : locale === 'pt'
                                                          ? 'Aprofundar física +'
                                                          : 'Physics deep dive +'}
                                                </button>

                                                {showDeepDive && (
                                                    <p className="mt-3 border-l-2 border-cobalt pl-3 text-xs leading-relaxed text-starlight/75">
                                                        {pickLocale(activeWaypoint.deep_dive, locale)}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-gridline pt-4 font-mono text-xs">
                                        <button
                                            type="button"
                                            disabled={activeIndex === 0}
                                            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                                            className="cursor-pointer border border-gridline px-3 py-1.5 text-starlight transition-colors hover:border-starlight/60 disabled:cursor-not-allowed disabled:opacity-35"
                                        >
                                            ← {locale === 'pt' ? 'Anterior' : 'Previous'}
                                        </button>

                                        <button
                                            type="button"
                                            disabled={activeIndex === waypoints.length - 1}
                                            onClick={() =>
                                                setActiveIndex((i) => Math.min(waypoints.length - 1, i + 1))
                                            }
                                            className="cursor-pointer border border-cobalt bg-cobalt px-3 py-1.5 text-paper transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
                                        >
                                            {locale === 'pt' ? 'Próxima parada' : 'Next waypoint'} →
                                        </button>
                                    </div>
                                </>
                            )}
                        </aside>
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}