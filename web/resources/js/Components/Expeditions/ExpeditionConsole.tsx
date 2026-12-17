import { useEffect, useState } from 'react';
import { formatNumber, pickLocale, type Locale } from '../../lib/i18n';
import type { Expedition, ExpeditionWaypoint, LocalizedText } from '../../types/domain';

interface ExpeditionConsoleProps {
    expedition: Expedition;
    locale: Locale;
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

export default function ExpeditionConsole({ expedition, locale }: ExpeditionConsoleProps) {
    const waypoints: ExpeditionWaypoint[] = expedition.waypoints ?? [];
    const [activeIndex, setActiveIndex] = useState(0);
    const [showDeepDive, setShowDeepDive] = useState(false);
    const [isAutoPilot, setIsAutoPilot] = useState(false);

    const activeWaypoint = waypoints[activeIndex] ?? null;
    const isCosmicScale = expedition.category === 'cosmic_scale';
    const telemetry = activeWaypoint?.telemetry ?? null;

    const selectWaypoint = (index: number) => {
        setIsAutoPilot(false);
        setShowDeepDive(false);
        setActiveIndex(index);
    };

    useEffect(() => {
        if (!isAutoPilot || waypoints.length < 2) return;
        const timer = window.setInterval(() => {
            setShowDeepDive(false);
            setActiveIndex((prev) => (prev + 1) % waypoints.length);
        }, 3200);
        return () => window.clearInterval(timer);
    }, [isAutoPilot, waypoints.length]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
                return;
            }
            if (event.key === 'ArrowRight' && activeIndex < waypoints.length - 1) {
                setIsAutoPilot(false);
                setShowDeepDive(false);
                setActiveIndex(activeIndex + 1);
            } else if (event.key === 'ArrowLeft' && activeIndex > 0) {
                setIsAutoPilot(false);
                setShowDeepDive(false);
                setActiveIndex(activeIndex - 1);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeIndex, waypoints.length]);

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
    const mercuryRadiusPx = scaleRingRadius(83.8);
    const earthRadiusPx = scaleRingRadius(215);
    const jupiterRadiusPx = scaleRingRadius(1118);

    const progressPct = waypoints.length > 1 ? Math.round((activeIndex / (waypoints.length - 1)) * 100) : 100;

    return (
        <section
            data-surface="darkroom"
            className="mt-10 border-2 border-ink bg-paper p-6 shadow-brutal sm:p-8"
        >
            <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 lg:flex-row lg:items-end">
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
                    <h2 className="mt-1 font-display text-xl font-bold text-ink">
                        {activeWaypoint
                            ? `${String(activeWaypoint.step_order).padStart(2, '0')} · ${pickLocale(activeWaypoint.title, locale)}`
                            : pickLocale(expedition.title, locale)}
                    </h2>
                </div>

                {waypoints.length >= 2 && (
                    <button
                        type="button"
                        onClick={() => setIsAutoPilot((on) => !on)}
                        className={`cursor-pointer self-start border-2 border-ink px-3 py-1.5 font-mono text-xs shadow-brutal-sm transition-colors lg:self-auto ${
                            isAutoPilot
                                ? isCosmicScale
                                    ? 'bg-emerald font-semibold text-ink'
                                    : 'bg-cobalt font-semibold text-paper'
                                : 'bg-ink text-cream hover:bg-paper hover:text-ink'
                        }`}
                    >
                        {isAutoPilot
                            ? locale === 'pt'
                                ? '⏸ Pausar piloto automático'
                                : '⏸ Pause autopilot'
                            : locale === 'pt'
                              ? '▶ Piloto automático'
                              : '▶ Autopilot'}
                    </button>
                )}
            </div>

            {waypoints.length > 0 && (
                <div className="mt-4 space-y-3">
                    <div className="flex flex-wrap gap-2">
                        {waypoints.map((wp, idx) => {
                            const selected = idx === activeIndex;
                            const activeBtn = isCosmicScale
                                ? 'border-emerald bg-emerald font-medium text-ink'
                                : 'border-cobalt bg-cobalt font-medium text-paper';

                            return (
                                <button
                                    key={wp.id}
                                    type="button"
                                    onClick={() => selectWaypoint(idx)}
                                    className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                        selected
                                            ? activeBtn
                                            : 'border-gridline bg-chamber text-starlight/80 hover:border-starlight/50'
                                    }`}
                                >
                                    {String(wp.step_order).padStart(2, '0')} · {pickLocale(wp.title, locale)}
                                </button>
                            );
                        })}
                    </div>

                    {/* Barra de progresso da jornada */}
                    <div className="h-1.5 w-full overflow-hidden border border-ink/20 bg-cream">
                        <div
                            className={`h-full transition-all duration-500 ${
                                isCosmicScale ? 'bg-emerald' : 'bg-cobalt'
                            }`}
                            style={{ width: `${Math.max(progressPct, 6)}%` }}
                        />
                    </div>
                </div>
            )}

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col justify-between border border-gridline bg-chamber p-5 lg:col-span-7">
                    {isCosmicScale ? (
                        <svg
                            viewBox="0 0 360 196"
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
                                cy="96"
                                r="76"
                                fill="none"
                                stroke="rgba(232,236,244,0.14)"
                                strokeDasharray="4 4"
                            />
                            {/* Órbita de Júpiter */}
                            <circle
                                cx="180"
                                cy="96"
                                r={jupiterRadiusPx}
                                fill="none"
                                stroke="rgba(245,158,11,0.18)"
                                strokeDasharray="2 5"
                            />
                            {/* Órbita da Terra */}
                            <circle
                                cx="180"
                                cy="96"
                                r={earthRadiusPx}
                                fill="none"
                                stroke="rgba(56,189,248,0.22)"
                                strokeDasharray="2 4"
                            />
                            {/* Órbita de Mercúrio */}
                            <circle
                                cx="180"
                                cy="96"
                                r={mercuryRadiusPx}
                                fill="none"
                                stroke="rgba(232,236,244,0.12)"
                                strokeDasharray="2 4"
                            />
                            {/* Raio do estágio ativo */}
                            <circle
                                cx="180"
                                cy="96"
                                r={activeRadiusPx}
                                fill="#2AD1A3"
                                fillOpacity="0.14"
                                stroke="#2AD1A3"
                                strokeWidth="2"
                                className="transition-all duration-500"
                            />
                            {/* Sol no centro */}
                            <circle cx="180" cy="96" r="4" fill="#FFF3D6" />

                            {/* Chamada esquerda — Órbita da Terra */}
                            <line x1="128" y1="68" x2="94" y2="68" stroke="rgba(56,189,248,0.4)" />
                            <text
                                x="88"
                                y="67"
                                textAnchor="end"
                                fill="rgba(232,236,244,0.65)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                {locale === 'pt' ? 'Órbita da Terra' : "Earth's orbit"}
                            </text>
                            <text
                                x="88"
                                y="78"
                                textAnchor="end"
                                fill="rgba(232,236,244,0.42)"
                                fontSize="8.5"
                                fontFamily="monospace"
                            >
                                215 R☉ (1 UA)
                            </text>

                            {/* Chamada direita — Júpiter / VY CMa */}
                            <line x1="256" y1="96" x2="272" y2="96" stroke="rgba(232,236,244,0.3)" />
                            <text
                                x="278"
                                y="94"
                                fill="rgba(232,236,244,0.65)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                VY CMa
                            </text>
                            <text
                                x="278"
                                y="105"
                                fill="rgba(232,236,244,0.42)"
                                fontSize="8.5"
                                fontFamily="monospace"
                            >
                                {locale === 'pt' ? '1.420 R☉' : '1,420 R☉'}
                            </text>

                            <text
                                x="180"
                                y="188"
                                textAnchor="middle"
                                fill="rgba(232,236,244,0.6)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                {locale === 'pt'
                                    ? 'Escala logarítmica · Sol (1 R☉) · Mercúrio · Terra · Júpiter'
                                    : 'Logarithmic scale · Sun (1 R☉) · Mercury · Earth · Jupiter'}
                            </text>
                        </svg>
                    ) : (
                        <svg
                            viewBox="0 0 360 196"
                            role="img"
                            aria-label={
                                locale === 'pt'
                                    ? 'Posição relativa da sonda em relação ao horizonte de eventos'
                                    : 'Relative probe position toward the event horizon'
                            }
                            className="h-auto w-full"
                        >
                            {/* Halo de acreção */}
                            <circle
                                cx="80"
                                cy="96"
                                r="56"
                                fill="none"
                                stroke="#D93878"
                                strokeOpacity="0.18"
                                strokeWidth="14"
                            />
                            {/* Esfera de fótons */}
                            <circle
                                cx="80"
                                cy="96"
                                r="66"
                                fill="none"
                                stroke="#38BDF8"
                                strokeOpacity="0.45"
                                strokeDasharray="4 4"
                            />
                            {/* Horizonte de eventos */}
                            <circle
                                cx="80"
                                cy="96"
                                r="44"
                                fill="#05070B"
                                stroke="#D93878"
                                strokeWidth="2"
                            />
                            <line
                                x1="124"
                                y1="96"
                                x2="325"
                                y2="96"
                                stroke="rgba(232,236,244,0.22)"
                                strokeDasharray="3 4"
                            />
                            {/* Sonda com transição suave */}
                            <g
                                style={{ transform: `translateX(${probeX}px)` }}
                                className="transition-transform duration-500"
                            >
                                <circle cx="0" cy="96" r="12" fill="none" stroke="#38BDF8" strokeOpacity="0.5" />
                                <circle cx="0" cy="96" r="4.5" fill="#38BDF8" />
                                <text
                                    x="0"
                                    y="126"
                                    textAnchor="middle"
                                    fill="#E8ECF4"
                                    fontSize="9"
                                    fontFamily="monospace"
                                >
                                    {locale === 'pt' ? 'Sonda' : 'Probe'}
                                </text>
                            </g>

                            <text
                                x="80"
                                y="100"
                                textAnchor="middle"
                                fill="#E8ECF4"
                                fontSize="10"
                                fontFamily="monospace"
                            >
                                1,0 rₛ
                            </text>
                            <text
                                x="148"
                                y="32"
                                fill="rgba(56,189,248,0.85)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                {locale === 'pt' ? 'Esfera de fótons (1,5 rₛ)' : 'Photon sphere (1.5 rₛ)'}
                            </text>
                        </svg>
                    )}

                    {/* Relógio relativístico ao vivo para expedições de buraco negro */}
                    {!isCosmicScale && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-cobalt/35 bg-[#070A10] px-3.5 py-2 font-mono text-[11px]">
                            <span className="text-starlight/65">
                                {locale === 'pt' ? 'Relógio da sonda: 1 min' : 'Probe clock: 1 min'}
                            </span>
                            <span className="text-cobalt">
                                {timeDilation !== null
                                    ? locale === 'pt'
                                        ? `Na Terra: ${formatNumber(timeDilation, locale)} min`
                                        : `On Earth: ${formatNumber(timeDilation, locale)} min`
                                    : locale === 'pt'
                                      ? 'Na Terra: ∞ (tempo congelado no horizonte)'
                                      : 'On Earth: ∞ (frozen at the horizon)'}
                            </span>
                        </div>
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
                                    onClick={() => selectWaypoint(Math.max(0, activeIndex - 1))}
                                    className="cursor-pointer border border-gridline px-3 py-1.5 text-starlight transition-colors hover:border-starlight/60 disabled:cursor-not-allowed disabled:opacity-35"
                                >
                                    ← {locale === 'pt' ? 'Anterior' : 'Previous'}
                                </button>

                                <button
                                    type="button"
                                    disabled={activeIndex === waypoints.length - 1}
                                    onClick={() =>
                                        selectWaypoint(Math.min(waypoints.length - 1, activeIndex + 1))
                                    }
                                    className={`cursor-pointer border px-3 py-1.5 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35 ${
                                        isCosmicScale
                                            ? 'border-emerald bg-emerald font-medium text-ink'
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
    );
}
