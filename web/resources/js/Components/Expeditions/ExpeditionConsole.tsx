import { useEffect, useState } from 'react';
import { formatNumber, pickLocale, type Locale } from '../../lib/i18n';
import type {
    BrandAccent,
    Expedition,
    ExpeditionWaypoint,
    LocalizedText,
} from '../../types/domain';

interface ExpeditionConsoleProps {
    expedition: Expedition;
    locale: Locale;
}

const ACCENT_STYLES: Record<
    BrandAccent,
    {
        lightText: string;
        darkText: string;
        activeBtn: string;
        darkActiveBtn: string;
        barBg: string;
        deepDiveBtn: string;
        deepDiveBorder: string;
        hex: string;
    }
> = {
    cobalt: {
        lightText: 'text-cobalt',
        darkText: 'text-cobalt',
        activeBtn: 'bg-cobalt font-semibold text-paper',
        darkActiveBtn: 'border-cobalt bg-cobalt font-medium text-paper',
        barBg: 'bg-cobalt',
        deepDiveBtn: 'text-cobalt hover:border-cobalt',
        deepDiveBorder: 'border-cobalt',
        hex: '#38BDF8',
    },
    emerald: {
        lightText: 'text-emerald',
        darkText: 'text-emerald',
        activeBtn: 'bg-emerald font-semibold text-ink',
        darkActiveBtn: 'border-emerald bg-emerald font-medium text-ink',
        barBg: 'bg-emerald',
        deepDiveBtn: 'text-emerald hover:border-emerald',
        deepDiveBorder: 'border-emerald',
        hex: '#2AD1A3',
    },
    raspberry: {
        lightText: 'text-raspberry',
        darkText: 'text-raspberry',
        activeBtn: 'bg-raspberry font-semibold text-paper',
        darkActiveBtn: 'border-raspberry bg-raspberry font-medium text-paper',
        barBg: 'bg-raspberry',
        deepDiveBtn: 'text-raspberry hover:border-raspberry',
        deepDiveBorder: 'border-raspberry',
        hex: '#D93878',
    },
    amber: {
        lightText: 'text-amber-ink',
        darkText: 'text-amber',
        activeBtn: 'bg-amber font-semibold text-ink',
        darkActiveBtn: 'border-amber bg-amber font-medium text-ink',
        barBg: 'bg-amber',
        deepDiveBtn: 'text-amber hover:border-amber',
        deepDiveBorder: 'border-amber',
        hex: '#F59E0B',
    },
};

const TELEMETRY_LABELS: Record<string, LocalizedText> = {
    lookback_time: { pt: 'Tempo de viagem da luz', en: 'Light travel time' },
    speed_c: { pt: 'Velocidade', en: 'Speed' },
    scale_ratio: { pt: 'Escala', en: 'Scale' },
    band_focus: { pt: 'Faixa / fenômeno', en: 'Band / regime' },
    core_temp: { pt: 'Temperatura do núcleo', en: 'Core temperature' },
    fuel_left: { pt: 'Combustível restante', en: 'Fuel remaining' },
    infall_speed: { pt: 'Velocidade de colapso', en: 'Infall speed' },
    neutrino_share: { pt: 'Energia em neutrinos', en: 'Neutrino energy' },
    expansion: { pt: 'Expansão', en: 'Expansion' },
    radio_beacon: { pt: 'Assinatura espectral', en: 'Spectral signature' },
    remnant: { pt: 'Remanescente', en: 'Remnant' },
    mass_solar: { pt: 'Massa central', en: 'Central mass' },
};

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
    if (typeof val === 'number') return formatNumber(val, locale);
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

function horizonRingRadius(rsMultiplier: number | null): number {
    if (rsMultiplier === null || rsMultiplier <= 1) return 12;
    const norm = Math.log10(Math.min(rsMultiplier, 20000)) / Math.log10(20000);
    return Math.round(12 + norm * 62);
}

type ConsoleMode =
    | 'bh_plunge'
    | 'bh_horizons'
    | 'star_scale'
    | 'dust_pillars'
    | 'light_time'
    | 'stellar_death';

function detectMode(expedition: Expedition, waypoints: ExpeditionWaypoint[]): ConsoleMode {
    const firstTelemetry = waypoints[0]?.telemetry ?? {};

    if (expedition.category === 'black_hole') {
        return 'tidal_g' in firstTelemetry || 'time_dilation_factor' in firstTelemetry
            ? 'bh_plunge'
            : 'bh_horizons';
    }
    if (expedition.category === 'cosmic_scale') {
        return 'radius_solar' in firstTelemetry ? 'star_scale' : 'dust_pillars';
    }
    if (expedition.category === 'relativistic_time') {
        return 'light_time';
    }
    return 'stellar_death';
}

const MODE_EYEBROW: Record<ConsoleMode, LocalizedText> = {
    bh_plunge: { pt: 'Telemetria da sonda', en: 'Probe telemetry' },
    bh_horizons: { pt: 'Comparador de horizontes', en: 'Horizon comparator' },
    star_scale: { pt: 'Comparador de escala', en: 'Scale comparator' },
    dust_pillars: { pt: 'Escala & espectro', en: 'Scale & spectrum' },
    light_time: { pt: 'Linha do tempo da luz', en: 'Light lookback timeline' },
    stellar_death: { pt: 'Cronômetro de colapso', en: 'Core-collapse clock' },
};

export default function ExpeditionConsole({ expedition, locale }: ExpeditionConsoleProps) {
    const waypoints: ExpeditionWaypoint[] = expedition.waypoints ?? [];
    const [activeIndex, setActiveIndex] = useState(0);
    const [showDeepDive, setShowDeepDive] = useState(false);
    const [isAutoPilot, setIsAutoPilot] = useState(false);

    const activeWaypoint = waypoints[activeIndex] ?? null;
    const telemetry = activeWaypoint?.telemetry ?? null;
    const accent = ACCENT_STYLES[expedition.accent] ?? ACCENT_STYLES.cobalt;
    const mode = detectMode(expedition, waypoints);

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

    // Telemetria específica dos modos clássicos
    const rs = readNumber(telemetry, 'rs_multiplier');
    const timeDilation = readNumber(telemetry, 'time_dilation_factor');
    const tidalG = readNumber(telemetry, 'tidal_g');
    const probeX = probePositionX(rs);

    const radiusSolar = readNumber(telemetry, 'radius_solar');
    const lightOrbit = readLocalized(telemetry, 'light_orbit_label', locale);
    const scaleRatio = readLocalized(telemetry, 'scale_ratio', locale);
    const activeRadiusPx = scaleRingRadius(radiusSolar);
    const mercuryRadiusPx = scaleRingRadius(83.8);
    const earthRadiusPx = scaleRingRadius(215);
    const jupiterRadiusPx = scaleRingRadius(1118);

    const progressPct =
        waypoints.length > 1 ? Math.round((activeIndex / (waypoints.length - 1)) * 100) : 100;

    // Métricas genéricas para os novos modos
    const dynamicMetrics = Object.entries(telemetry ?? {})
        .filter(([key]) => key !== 'rs_multiplier')
        .slice(0, 2)
        .map(([key]) => ({
            key,
            label: TELEMETRY_LABELS[key] ? TELEMETRY_LABELS[key][locale] : key,
            value: readLocalized(telemetry, key, locale),
        }));

    return (
        <section
            data-surface="darkroom"
            className="mt-10 border-2 border-ink bg-paper p-6 shadow-brutal sm:p-8"
        >
            <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-5 lg:flex-row lg:items-end">
                <div>
                    <p className={`font-mono text-xs uppercase tracking-[0.14em] ${accent.lightText}`}>
                        {MODE_EYEBROW[mode][locale]}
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
                                ? accent.activeBtn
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

                            return (
                                <button
                                    key={wp.id}
                                    type="button"
                                    onClick={() => selectWaypoint(idx)}
                                    className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                        selected
                                            ? accent.darkActiveBtn
                                            : 'border-gridline bg-chamber text-starlight/80 hover:border-starlight/50'
                                    }`}
                                >
                                    {String(wp.step_order).padStart(2, '0')} ·{' '}
                                    {pickLocale(wp.title, locale)}
                                </button>
                            );
                        })}
                    </div>

                    <div className="h-1.5 w-full overflow-hidden border border-ink/20 bg-cream">
                        <div
                            className={`h-full transition-all duration-500 ${accent.barBg}`}
                            style={{ width: `${Math.max(progressPct, 6)}%` }}
                        />
                    </div>
                </div>
            )}

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col justify-between border border-gridline bg-chamber p-5 lg:col-span-7">
                    {/* 1. Escala de VY Canis Majoris */}
                    {mode === 'star_scale' && (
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
                            <circle
                                cx="180"
                                cy="96"
                                r="76"
                                fill="none"
                                stroke="rgba(232,236,244,0.14)"
                                strokeDasharray="4 4"
                            />
                            <circle
                                cx="180"
                                cy="96"
                                r={jupiterRadiusPx}
                                fill="none"
                                stroke="rgba(245,158,11,0.18)"
                                strokeDasharray="2 5"
                            />
                            <circle
                                cx="180"
                                cy="96"
                                r={earthRadiusPx}
                                fill="none"
                                stroke="rgba(56,189,248,0.22)"
                                strokeDasharray="2 4"
                            />
                            <circle
                                cx="180"
                                cy="96"
                                r={mercuryRadiusPx}
                                fill="none"
                                stroke="rgba(232,236,244,0.12)"
                                strokeDasharray="2 4"
                            />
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
                            <circle cx="180" cy="96" r="4" fill="#FFF3D6" />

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
                    )}

                    {/* 2. Queda em Sagittarius A* */}
                    {mode === 'bh_plunge' && (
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
                            <circle
                                cx="80"
                                cy="96"
                                r="56"
                                fill="none"
                                stroke="#D93878"
                                strokeOpacity="0.18"
                                strokeWidth="14"
                            />
                            <circle
                                cx="80"
                                cy="96"
                                r="66"
                                fill="none"
                                stroke="#38BDF8"
                                strokeOpacity="0.45"
                                strokeDasharray="4 4"
                            />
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

                    {/* 3. Horizontes ultramassivos (Sgr A* -> M87* -> TON 618 / Phoenix A) */}
                    {mode === 'bh_horizons' && (
                        <svg
                            viewBox="0 0 360 196"
                            role="img"
                            aria-label={
                                locale === 'pt'
                                    ? 'Comparação logarítmica de horizontes de eventos ultramassivos'
                                    : 'Logarithmic comparison of ultramassive event horizons'
                            }
                            className="h-auto w-full"
                        >
                            {/* TON 618 / Phoenix A */}
                            <circle
                                cx="180"
                                cy="94"
                                r="74"
                                fill="none"
                                stroke="rgba(217,56,120,0.35)"
                                strokeDasharray="4 4"
                            />
                            {/* M87* */}
                            <circle
                                cx="180"
                                cy="94"
                                r={horizonRingRadius(1500)}
                                fill="none"
                                stroke="rgba(56,189,248,0.35)"
                                strokeDasharray="3 4"
                            />
                            {/* Órbita de Plutão (~40 UA ≈ 470 rₛ de Sgr A*) */}
                            <circle
                                cx="180"
                                cy="94"
                                r={horizonRingRadius(470)}
                                fill="none"
                                stroke="rgba(245,158,11,0.35)"
                                strokeDasharray="2 4"
                            />
                            {/* Horizonte ativo */}
                            <circle
                                cx="180"
                                cy="94"
                                r={horizonRingRadius(rs)}
                                fill="#05070B"
                                fillOpacity="0.88"
                                stroke={accent.hex}
                                strokeWidth="2.2"
                                className="transition-all duration-500"
                            />
                            {/* Sgr A* núcleo */}
                            <circle cx="180" cy="94" r="4" fill="#D93878" />

                            <line x1="126" y1="68" x2="90" y2="68" stroke="rgba(245,158,11,0.5)" />
                            <text
                                x="84"
                                y="67"
                                textAnchor="end"
                                fill="rgba(245,158,11,0.85)"
                                fontSize="8.5"
                                fontFamily="monospace"
                            >
                                {locale === 'pt' ? 'Sistema Solar' : 'Solar System'}
                            </text>
                            <text
                                x="84"
                                y="77"
                                textAnchor="end"
                                fill="rgba(232,236,244,0.45)"
                                fontSize="8"
                                fontFamily="monospace"
                            >
                                ~40 UA (Plutão)
                            </text>

                            <line x1="254" y1="94" x2="274" y2="94" stroke="rgba(217,56,120,0.5)" />
                            <text
                                x="280"
                                y="92"
                                fill="rgba(232,236,244,0.75)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                TON 618
                            </text>
                            <text
                                x="280"
                                y="103"
                                fill="rgba(232,236,244,0.45)"
                                fontSize="8"
                                fontFamily="monospace"
                            >
                                ~1.300+ UA
                            </text>

                            <text
                                x="180"
                                y="186"
                                textAnchor="middle"
                                fill="rgba(232,236,244,0.6)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                {locale === 'pt'
                                    ? 'Escala logarítmica · Sgr A* · Sistema Solar · M87* · TON 618 / Phoenix A'
                                    : 'Logarithmic scale · Sgr A* · Solar System · M87* · TON 618 / Phoenix A'}
                            </text>
                        </svg>
                    )}

                    {/* 4. Viagem na luz até Andrômeda */}
                    {mode === 'light_time' && (
                        <svg
                            viewBox="0 0 360 196"
                            role="img"
                            aria-label={
                                locale === 'pt'
                                    ? 'Linha do tempo da luz da Terra até Andrômeda'
                                    : 'Light lookback timeline from Earth to Andromeda'
                            }
                            className="h-auto w-full"
                        >
                            {/* Eixo do feixe de luz */}
                            <line
                                x1="40"
                                y1="96"
                                x2="320"
                                y2="96"
                                stroke="rgba(232,236,244,0.18)"
                                strokeWidth="2"
                                strokeDasharray="4 4"
                            />
                            {/* Trecho percorrido */}
                            <line
                                x1="40"
                                y1="96"
                                x2={40 + (waypoints.length > 1 ? (activeIndex / (waypoints.length - 1)) * 280 : 280)}
                                y2="96"
                                stroke="#D93878"
                                strokeWidth="3"
                                className="transition-all duration-500"
                            />

                            {/* Cone de luz decorativo */}
                            <path
                                d="M 40 96 L 320 42 M 40 96 L 320 150"
                                stroke="rgba(217,56,120,0.18)"
                                strokeWidth="1"
                                fill="none"
                            />

                            {waypoints.map((wp, idx) => {
                                const cx =
                                    40 + (waypoints.length > 1 ? (idx / (waypoints.length - 1)) * 280 : 140);
                                const isActive = idx === activeIndex;
                                const shortLabels = ['8 min', '4,4 a', '1,3 ka', '2,5 Ma'];

                                return (
                                    <g key={wp.id}>
                                        {isActive && (
                                            <circle
                                                cx={cx}
                                                cy="96"
                                                r="14"
                                                fill="#D93878"
                                                fillOpacity="0.18"
                                                stroke="#D93878"
                                                strokeOpacity="0.6"
                                            />
                                        )}
                                        <circle
                                            cx={cx}
                                            cy="96"
                                            r={isActive ? 6 : 4}
                                            fill={idx <= activeIndex ? '#D93878' : '#334155'}
                                            stroke="#E8ECF4"
                                            strokeWidth={isActive ? 1.5 : 0.7}
                                        />
                                        <text
                                            x={cx}
                                            y={idx % 2 === 0 ? 72 : 128}
                                            textAnchor="middle"
                                            fill={isActive ? '#E8ECF4' : 'rgba(232,236,244,0.5)'}
                                            fontSize="9"
                                            fontFamily="monospace"
                                        >
                                            {shortLabels[idx] ?? `0${idx + 1}`}
                                        </text>
                                    </g>
                                );
                            })}

                            <text
                                x="40"
                                y="168"
                                fill="rgba(232,236,244,0.55)"
                                fontSize="8.5"
                                fontFamily="monospace"
                            >
                                {locale === 'pt' ? 'Agora (Terra)' : 'Now (Earth)'}
                            </text>
                            <text
                                x="320"
                                y="168"
                                textAnchor="end"
                                fill="rgba(217,56,120,0.85)"
                                fontSize="8.5"
                                fontFamily="monospace"
                            >
                                {locale === 'pt' ? 'Passado profundo (c = 299.792 km/s)' : 'Deep past (c = 299,792 km/s)'}
                            </text>
                        </svg>
                    )}

                    {/* 5. Por dentro dos Pilares da Águia (M16) */}
                    {mode === 'dust_pillars' && (
                        <svg
                            viewBox="0 0 360 196"
                            role="img"
                            aria-label={
                                locale === 'pt'
                                    ? 'Estrutura dos pilares de poeira em luz visível e infravermelho'
                                    : 'Dust pillar structure across visible and infrared light'
                            }
                            className="h-auto w-full"
                        >
                            {/* Raios UV vindos do topo */}
                            {[115, 160, 205, 250].map((x) => (
                                <line
                                    key={x}
                                    x1={x - 16}
                                    y1="14"
                                    x2={x}
                                    y2="52"
                                    stroke={activeIndex >= 1 ? '#38BDF8' : 'rgba(56,189,248,0.28)'}
                                    strokeWidth="1.2"
                                    strokeDasharray="3 3"
                                />
                            ))}

                            {/* Silhueta dos 3 pilares */}
                            <path
                                d="M 88 168 L 106 58 Q 118 42 132 58 L 146 168 Z"
                                fill={activeIndex === 2 ? 'rgba(245,158,11,0.16)' : '#151B28'}
                                stroke={activeIndex === 2 ? '#F59E0B' : 'rgba(245,158,11,0.65)'}
                                strokeWidth="1.5"
                                className="transition-all duration-500"
                            />
                            <path
                                d="M 158 168 L 172 80 Q 184 68 196 80 L 208 168 Z"
                                fill={activeIndex === 2 ? 'rgba(245,158,11,0.14)' : '#151B28'}
                                stroke={activeIndex === 2 ? '#F59E0B' : 'rgba(245,158,11,0.55)'}
                                strokeWidth="1.5"
                                className="transition-all duration-500"
                            />
                            <path
                                d="M 220 168 L 232 104 Q 242 94 252 104 L 262 168 Z"
                                fill={activeIndex === 2 ? 'rgba(245,158,11,0.12)' : '#151B28'}
                                stroke={activeIndex === 2 ? '#F59E0B' : 'rgba(245,158,11,0.45)'}
                                strokeWidth="1.5"
                                className="transition-all duration-500"
                            />

                            {/* Destaque do glóbulo (step 0) ou protoestrelas reveladas no IV (step 2) */}
                            {activeIndex === 0 && (
                                <g>
                                    <circle
                                        cx="119"
                                        cy="54"
                                        r="16"
                                        fill="none"
                                        stroke="#F59E0B"
                                        strokeDasharray="3 3"
                                    />
                                    <text
                                        x="144"
                                        y="48"
                                        fill="#F59E0B"
                                        fontSize="8.5"
                                        fontFamily="monospace"
                                    >
                                        EGG (~0,1 ly)
                                    </text>
                                </g>
                            )}

                            {activeIndex === 2 && (
                                <g>
                                    {[
                                        [116, 76],
                                        [124, 114],
                                        [112, 142],
                                        [184, 102],
                                        [178, 136],
                                        [242, 128],
                                    ].map(([cx, cy], idx) => (
                                        <g key={idx}>
                                            <circle cx={cx} cy={cy} r="6" fill="#2AD1A3" fillOpacity="0.25" />
                                            <circle cx={cx} cy={cy} r="2.2" fill="#FFF3D6" />
                                        </g>
                                    ))}
                                </g>
                            )}

                            <text
                                x="180"
                                y="186"
                                textAnchor="middle"
                                fill="rgba(232,236,244,0.6)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                {activeIndex === 2
                                    ? locale === 'pt'
                                        ? 'Infravermelho (2MASS / AllWISE): poeira transparente revela protoestrelas'
                                        : 'Infrared (2MASS / AllWISE): transparent dust unveils newborn protostars'
                                    : locale === 'pt'
                                      ? 'Pilares de M16 (~4–5 anos-luz) sob radiação UV de estrelas tipo O'
                                      : 'M16 Pillars (~4–5 light-years) under UV fire from O-type stars'}
                            </text>
                        </svg>
                    )}

                    {/* 6. A forja de uma supernova (Cas A) */}
                    {mode === 'stellar_death' && (
                        <svg
                            viewBox="0 0 360 196"
                            role="img"
                            aria-label={
                                locale === 'pt'
                                    ? 'Estágios do colapso de núcleo de uma supernova'
                                    : 'Stages of a core-collapse supernova'
                            }
                            className="h-auto w-full"
                        >
                            {/* Camadas da cebola estelar / onda de choque */}
                            <circle
                                cx="180"
                                cy="94"
                                r={activeIndex === 3 ? 74 : activeIndex === 2 ? 66 : 58}
                                fill="none"
                                stroke={activeIndex >= 2 ? '#D93878' : 'rgba(232,236,244,0.28)'}
                                strokeWidth={activeIndex >= 2 ? 2.5 : 1.2}
                                strokeDasharray={activeIndex === 3 ? '6 4' : undefined}
                                className="transition-all duration-500"
                            />
                            <circle
                                cx="180"
                                cy="94"
                                r={activeIndex === 1 ? 30 : 42}
                                fill="none"
                                stroke={activeIndex === 1 ? '#F59E0B' : 'rgba(56,189,248,0.35)'}
                                strokeDasharray="3 3"
                                className="transition-all duration-500"
                            />
                            <circle
                                cx="180"
                                cy="94"
                                r={activeIndex === 1 ? 10 : activeIndex === 3 ? 5 : 22}
                                fill={activeIndex >= 2 ? '#FF5C9E' : '#F59E0B'}
                                fillOpacity={activeIndex === 3 ? 0.95 : 0.28}
                                stroke={activeIndex >= 2 ? '#FF5C9E' : '#F59E0B'}
                                strokeWidth="1.8"
                                className="transition-all duration-500"
                            />

                            {/* Setas de implosão (step 1) ou expansão (step 2/3) */}
                            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                                const rad = (deg * Math.PI) / 180;
                                const r1 = activeIndex === 1 ? 52 : activeIndex >= 2 ? 32 : 0;
                                const r2 = activeIndex === 1 ? 22 : activeIndex >= 2 ? 64 : 0;
                                if (r1 === 0) return null;
                                return (
                                    <line
                                        key={deg}
                                        x1={180 + Math.cos(rad) * r1}
                                        y1={94 + Math.sin(rad) * r1}
                                        x2={180 + Math.cos(rad) * r2}
                                        y2={94 + Math.sin(rad) * r2}
                                        stroke={activeIndex === 1 ? '#F59E0B' : '#2AD1A3'}
                                        strokeWidth="1.4"
                                        strokeOpacity="0.7"
                                    />
                                );
                            })}

                            <text
                                x="180"
                                y="186"
                                textAnchor="middle"
                                fill="rgba(232,236,244,0.65)"
                                fontSize="9"
                                fontFamily="monospace"
                            >
                                {activeIndex === 0
                                    ? 'H → He → C → Ne → O → Si → Fe'
                                    : activeIndex === 1
                                      ? locale === 'pt'
                                          ? 'Implosão do núcleo de ferro (~0,23 c)'
                                          : 'Iron core implosion (~0.23 c)'
                                      : activeIndex === 2
                                        ? locale === 'pt'
                                            ? 'Rebote nuclear + onda de choque + neutrinos'
                                            : 'Core bounce + shockwave + neutrinos'
                                        : locale === 'pt'
                                          ? 'Remanescente em expansão (síncrotron em rádio)'
                                          : 'Expanding remnant (radio synchrotron shell)'}
                            </text>
                        </svg>
                    )}

                    {/* Relógio relativístico apenas para queda em buraco negro */}
                    {mode === 'bh_plunge' && (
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

                    {/* Rodapé de métricas */}
                    {mode === 'star_scale' ? (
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
                    ) : mode === 'bh_plunge' ? (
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
                    ) : (
                        <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-gridline pt-4 font-mono text-xs sm:grid-cols-3">
                            <div>
                                <dt className="text-starlight/50">
                                    {mode === 'stellar_death'
                                        ? locale === 'pt'
                                            ? 'Marco temporal'
                                            : 'Timeline'
                                        : locale === 'pt'
                                          ? 'Referência'
                                          : 'Reference'}
                                </dt>
                                <dd className="mt-1 text-starlight">
                                    {pickLocale(activeWaypoint?.distance_label, locale, '—')}
                                </dd>
                            </div>

                            {dynamicMetrics.map((metric, idx) => (
                                <div key={metric.key}>
                                    <dt className="text-starlight/50">{metric.label}</dt>
                                    <dd
                                        className={`mt-1 ${
                                            idx === 0 ? accent.darkText : 'text-starlight'
                                        }`}
                                    >
                                        {metric.value}
                                    </dd>
                                </div>
                            ))}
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
                                            className={`cursor-pointer border border-gridline px-3 py-1.5 font-mono text-xs transition-colors ${accent.deepDiveBtn}`}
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
                                                className={`mt-3 border-l-2 pl-3 text-xs leading-relaxed text-starlight/75 ${accent.deepDiveBorder}`}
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
                                    className={`cursor-pointer border px-3 py-1.5 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35 ${accent.darkActiveBtn}`}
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