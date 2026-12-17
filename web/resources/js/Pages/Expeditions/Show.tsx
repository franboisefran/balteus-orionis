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
import type { Expedition, ExpeditionWaypoint, LocalizedText } from '../../types/domain';

interface ExpeditionShowProps {
    expedition: Expedition;
}

function readNumber(telemetry: Record<string, unknown> | null, key: string): number | null {
    if (!telemetry || !(key in telemetry)) return null;
    const val = telemetry[key];
    return typeof val === 'number' ? val : null;
}

function readLocalized(
    telemetry: Record<string, unknown> | null,
    key: string,
    locale: Locale,
): string {
    if (!telemetry || !(key in telemetry)) return '—';
    const val = telemetry[key];
    if (typeof val === 'string') return val;
    if (val && typeof val === 'object' && 'pt' in val && 'en' in val) {
        return pickLocale(val as LocalizedText, locale, '—');
    }
    return '—';
}

function probePositionX(rsMultiplier: number | null): number {
    if (rsMultiplier === null || rsMultiplier <= 1.0) return 124;
    const logVal = Math.log10(Math.min(rsMultiplier, 100));
    return Math.round(124 + (logVal / 2) * 186);
}

function scaleRingRadius(radiusSolar: number | null): number {
    if (radiusSolar === null || radiusSolar <= 1) return 10;
    const norm = Math.log10(Math.min(radiusSolar, 1500)) / Math.log10(1500);
    return Math.round(10 + norm * 66);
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

    const isCosmicScale = expedition.category === 'cosmic_scale';
    const telemetry = activeWaypoint?.telemetry ?? null;

    // Telemetria buraco negro
    const rs = readNumber(telemetry, 'rs_multiplier');
    const timeDilation = readNumber(telemetry, 'time_dilation_factor');
    const tidalG = readNumber(telemetry, 'tidal_g');
    const probeX = probePositionX(rs);

    // Telemetria escala cósmica
    const radiusSolar = readNumber(telemetry, 'radius_solar');
    const lightOrbit = readLocalized(telemetry, 'light_orbit_label', locale);
    const scaleRatio = readLocalized(telemetry, 'scale_ratio', locale);
    const activeRadiusPx = scaleRingRadius(radiusSolar);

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
                        <span
                            className={`border-2 border-ink bg-paper px-2.5 py-0.5 font-medium shadow-brutal-sm ${
                                isCosmicScale ? 'text-emerald' : 'text-cobalt'
                            }`}
                        >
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
                            <p
                                className={`font-mono text-xs uppercase tracking-[0.14em] ${
                                    isCosmicScale ? 'text-emerald' : 'text-cobalt'
                                }`}
                            >
                                {isCosmicScale
                                    ? locale === 'pt'
                                        ? 'Comparador de escala'
                                        : 'Scale comparator'
                                    : locale === 'pt'
                                      ? 'Telemetria da sonda'
                                      : 'Probe telemetry'}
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
                                    const activeBtn = isCosmicScale
                                        ? 'border-emerald bg-emerald text-ink font-medium'
                                        : 'border-cobalt bg-cobalt text-paper font-medium';

                                    return (
                                        <button
                                            key={wp.id}
                                            type="button"
                                            onClick={() => setActiveIndex(idx)}
                                            className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                                selected
                                                    ? activeBtn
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
                        {/* Diagrama + métricas */}
                        <div className="flex flex-col justify-between border border-gridline bg-chamber p-5 lg:col-span-7">
                            {isCosmicScale ? (
                                <svg
                                    viewBox="0 0 360 190"
                                    role="img"
                                    aria-label={
                                        locale === 'pt'
                                            ? 'Comparação logarítmica de raio em relação ao Sol'
                                            : 'Logarithmic radius comparison relative to the Sun'
                                    }
                                    className="h-auto w-full"
                                >
                                    {/* Referência externa da hipergigante */}
                                    <circle
                                        cx="180"
                                        cy="95"
                                        r="76"
                                        fill="none"
                                        stroke="rgba(232,236,244,0.14)"
                                        strokeDasharray="4 4"
                                    />
                                    {/* Órbita da Terra (referência) */}
                                    <circle
                                        cx="180"
                                        cy="95"
                                        r="57"
                                        fill="none"
                                        stroke="rgba(232,236,244,0.12)"
                                        strokeDasharray="2 4"
                                    />
                                    {/* Raio do estágio ativo */}
                                    <circle
                                        cx="180"
                                        cy="95"
                                        r={activeRadiusPx}
                                        fill="#2AD1A3"
                                        fillOpacity="0.12"
                                        stroke="#2AD1A3"
                                        strokeWidth="2"
                                    />
                                    {/* Sol no centro */}
                                    <circle cx="180" cy="95" r="4" fill="#FFF3D6" />
                                    
                                    {/* Chamada esquerda — Órbita da Terra */}
                                    <line x1="130" y1="68" x2="94" y2="68" stroke="rgba(232,236,244,0.28)" />
                                        <text x="88" y="67" textAnchor="end" fill="rgba(232,236,244,0.58)" fontSize="9" fontFamily="monospace">
                                            {locale === 'pt' ? 'Órbita da Terra' : "Earth's orbit"}
                                        </text>
                                        <text x="88" y="78" textAnchor="end" fill="rgba(232,236,244,0.4)" fontSize="8.5" fontFamily="monospace">
                                            215 R☉
                                        </text>

                                        {/* Chamada direita — VY CMa */}
                                        <line x1="256" y1="95" x2="272" y2="95" stroke="rgba(232,236,244,0.28)" />
                                        <text x="278" y="94" fill="rgba(232,236,244,0.58)" fontSize="9" fontFamily="monospace">
                                            VY CMa
                                        </text>
                                        <text x="278" y="105" fill="rgba(232,236,244,0.4)" fontSize="8.5" fontFamily="monospace">
                                            {locale === 'pt' ? '1.420 R☉' : '1,420 R☉'}
                                    </text>

                                    <text
                                        x="180"
                                        y="184"
                                        textAnchor="middle"
                                        fill="rgba(232,236,244,0.65)"
                                        fontSize="9"
                                        fontFamily="monospace"
                                    >
                                        {locale === 'pt'
                                            ? 'Escala logarítmica · centro = Sol (1 R☉)'
                                            : 'Logarithmic scale · center = Sun (1 R☉)'}
                                    </text>
                                </svg>
                            ) : (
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
                                    <circle
                                        cx="80"
                                        cy="95"
                                        r="66"
                                        fill="none"
                                        stroke="#38BDF8"
                                        strokeOpacity="0.45"
                                        strokeDasharray="4 4"
                                    />
                                    <circle
                                        cx="80"
                                        cy="95"
                                        r="44"
                                        fill="#05070B"
                                        stroke="#D93878"
                                        strokeWidth="2"
                                    />
                                    <line
                                        x1="124"
                                        y1="95"
                                        x2="325"
                                        y2="95"
                                        stroke="rgba(232,236,244,0.22)"
                                        strokeDasharray="3 4"
                                    />
                                    <circle cx={probeX} cy="95" r="11" fill="none" stroke="#38BDF8" strokeOpacity="0.5" />
                                    <circle cx={probeX} cy="95" r="4.5" fill="#38BDF8" />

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
                            )}

                            {/* Métricas */}
                            {isCosmicScale ? (
                                <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-gridline pt-4 font-mono text-xs">
                                    <div>
                                        <dt className="text-starlight/50">
                                            {locale === 'pt' ? 'Raio' : 'Radius'}
                                        </dt>
                                        <dd className="mt-1 text-starlight">
                                            {pickLocale(activeWaypoint?.distance_label, locale, '—')}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-starlight/50">
                                            {locale === 'pt' ? 'Volta da luz' : 'Light lap'}
                                        </dt>
                                        <dd className="mt-1 text-emerald">{lightOrbit}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-starlight/50">
                                            {locale === 'pt' ? 'Escala vs Sol' : 'Scale vs Sun'}
                                        </dt>
                                        <dd className="mt-1 text-starlight">{scaleRatio}</dd>
                                    </div>
                                </dl>
                            ) : (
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
                            )}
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
                                                    className={`cursor-pointer border border-gridline px-3 py-1.5 font-mono text-xs transition-colors ${
                                                        isCosmicScale
                                                            ? 'text-emerald hover:border-emerald'
                                                            : 'text-cobalt hover:border-cobalt'
                                                    }`}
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
                                                    <p
                                                        className={`mt-3 border-l-2 pl-3 text-xs leading-relaxed text-starlight/75 ${
                                                            isCosmicScale ? 'border-emerald' : 'border-cobalt'
                                                        }`}
                                                    >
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
                                            className={`cursor-pointer border px-3 py-1.5 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35 ${
                                                isCosmicScale
                                                    ? 'border-emerald bg-emerald text-ink font-medium'
                                                    : 'border-cobalt bg-cobalt text-paper'
                                            }`}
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