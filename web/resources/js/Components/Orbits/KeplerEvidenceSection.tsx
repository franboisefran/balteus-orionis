import { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '../../lib/i18n';

interface KeplerEvidenceSectionProps {
    imageUrl?: string;
    title: string;
    locale: Locale;
}

const CHART_LEFT = 56;
const CHART_RIGHT = 596;
const CHART_SPAN = CHART_RIGHT - CHART_LEFT;
const BASELINE_Y = 148;
const DURATION_MS = 6500;

const P_PRIMARY = 0.22;
const P_SECONDARY = 0.64;
const P_TRANSIT = 0.84;
const HALF_PERIOD = P_SECONDARY - P_PRIMARY; // 0.42

function superGaussian(p: number, center: number, halfWidth: number): number {
    const u = (p - center) / halfWidth;
    return Math.exp(-(u * u * u * u));
}

function evaluatePhotometry(p: number) {
    const gPrimary = superGaussian(p, P_PRIMARY, 0.028);
    const gSecondary = superGaussian(p, P_SECONDARY, 0.024);
    const gTransit = superGaussian(p, P_TRANSIT, 0.015);

    const fluxPct = 100 - (13.0 * gPrimary + 1.6 * gSecondary + 0.17 * gTransit);
    // Escala vertical amplificada nos eventos menores para manter legibilidade didática
    const y = BASELINE_Y + 74 * gPrimary + 26 * gSecondary + 13 * gTransit;

    return { fluxPct, y, gPrimary, gSecondary, gTransit };
}

function evaluateBodies(p: number) {
    const theta = ((p - P_PRIMARY) / HALF_PERIOD) * Math.PI;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    // Razão de massas 0,69 M☉ vs 0,20 M☉ -> Estrela A oscila menos, Estrela B varre um arco maior
    const xA = 320 + 22 * sinT;
    const xB = 320 - 62 * sinT;
    const bInFront = cosT >= 0;

    // Planeta cruza o disco de Kepler-16A exatamente em p = 0.84 (com Kepler-16B bem afastada à direita)
    const xP = 298.1 + (p - P_TRANSIT) * 165;

    return { xA, xB, bInFront, xP };
}

const INSPECT_EVENTS = [
    {
        id: 'primary',
        phase: P_PRIMARY,
        label: { pt: '1. Eclipse primário (−13%)', en: '1. Primary eclipse (−13%)' },
        colorClass: 'border-amber/60 text-amber hover:bg-amber/15',
        activeClass: 'border-amber bg-amber font-bold text-chamber',
    },
    {
        id: 'secondary',
        phase: P_SECONDARY,
        label: { pt: '2. Eclipse secundário (−1,6%)', en: '2. Secondary eclipse (−1.6%)' },
        colorClass: 'border-rose-400/60 text-rose-300 hover:bg-rose-400/15',
        activeClass: 'border-rose-400 bg-rose-400 font-bold text-chamber',
    },
    {
        id: 'transit',
        phase: P_TRANSIT,
        label: { pt: '3. Trânsito do planeta (−0,17%)', en: '3. Planet transit (−0.17%)' },
        colorClass: 'border-emerald/60 text-emerald hover:bg-emerald/15',
        activeClass: 'border-emerald bg-emerald font-bold text-chamber',
    },
] as const;

export default function KeplerEvidenceSection({
    imageUrl,
    title,
    locale,
}: KeplerEvidenceSectionProps) {
    const [zoomed, setZoomed] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [playing, setPlaying] = useState(true);
    const [activeEventId, setActiveEventId] = useState<string | null>(null);

    const monitorRef = useRef<HTMLDivElement | null>(null);
    const progressRef = useRef(0);

    // Refs SVG atualizadas diretamente no rAF (60 fps sem re-render)
    const starAGroupRef = useRef<SVGGElement | null>(null);
    const starBBehindRef = useRef<SVGGElement | null>(null);
    const starBFrontRef = useRef<SVGGElement | null>(null);
    const planetGroupRef = useRef<SVGGElement | null>(null);
    const curveClipRectRef = useRef<SVGRectElement | null>(null);
    const cursorLineRef = useRef<SVGLineElement | null>(null);
    const cursorDotRef = useRef<SVGCircleElement | null>(null);
    const fluxReadoutRef = useRef<SVGTextElement | null>(null);
    const primaryTagRef = useRef<SVGGElement | null>(null);
    const secondaryTagRef = useRef<SVGGElement | null>(null);
    const transitTagRef = useRef<SVGGElement | null>(null);

    const fullCurvePath = useMemo(() => {
        const samples = 260;
        const parts: string[] = [];

        for (let i = 0; i <= samples; i++) {
            const p = i / samples;
            const x = CHART_LEFT + CHART_SPAN * p;
            const { y } = evaluatePhotometry(p);
            parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
        }

        return parts.join(' ');
    }, []);

    const applyProgress = (p: number) => {
        const clamped = Math.max(0, Math.min(1, p));
        progressRef.current = clamped;

        const { xA, xB, bInFront, xP } = evaluateBodies(clamped);
        const { fluxPct, y } = evaluatePhotometry(clamped);
        const cursorX = CHART_LEFT + CHART_SPAN * clamped;

        if (starAGroupRef.current) {
            starAGroupRef.current.setAttribute('transform', `translate(${xA.toFixed(1)}, 56)`);
        }

        if (starBBehindRef.current) {
            starBBehindRef.current.setAttribute('transform', `translate(${xB.toFixed(1)}, 56)`);
            starBBehindRef.current.setAttribute('opacity', bInFront ? '0' : '1');
        }

        if (starBFrontRef.current) {
            starBFrontRef.current.setAttribute('transform', `translate(${xB.toFixed(1)}, 56)`);
            starBFrontRef.current.setAttribute('opacity', bInFront ? '1' : '0');
        }

        if (planetGroupRef.current) {
            planetGroupRef.current.setAttribute('transform', `translate(${xP.toFixed(1)}, 56)`);
        }

        if (curveClipRectRef.current) {
            curveClipRectRef.current.setAttribute('width', String(Math.max(0, cursorX - CHART_LEFT)));
        }

        if (cursorLineRef.current) {
            cursorLineRef.current.setAttribute('x1', cursorX.toFixed(1));
            cursorLineRef.current.setAttribute('x2', cursorX.toFixed(1));
        }

        if (cursorDotRef.current) {
            cursorDotRef.current.setAttribute('cx', cursorX.toFixed(1));
            cursorDotRef.current.setAttribute('cy', y.toFixed(1));
        }

        if (fluxReadoutRef.current) {
            const formatted = fluxPct.toFixed(2).replace('.', locale === 'pt' ? ',' : '.');
            fluxReadoutRef.current.textContent =
                locale === 'pt' ? `Fluxo medido: ${formatted}%` : `Measured flux: ${formatted}%`;
        }

        if (primaryTagRef.current) {
            const op = clamped >= P_PRIMARY ? Math.min(1, (clamped - P_PRIMARY) / 0.05 + 0.35) : 0;
            primaryTagRef.current.setAttribute('opacity', op.toFixed(2));
        }

        if (secondaryTagRef.current) {
            const op =
                clamped >= P_SECONDARY ? Math.min(1, (clamped - P_SECONDARY) / 0.05 + 0.35) : 0;
            secondaryTagRef.current.setAttribute('opacity', op.toFixed(2));
        }

        if (transitTagRef.current) {
            const op = clamped >= P_TRANSIT ? Math.min(1, (clamped - P_TRANSIT) / 0.04 + 0.35) : 0;
            transitTagRef.current.setAttribute('opacity', op.toFixed(2));
        }
    };

    useEffect(() => {
        const el = monitorRef.current;
        if (!el) return;

        if (typeof IntersectionObserver === 'undefined') {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.25 },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) {
            applyProgress(0);
            return;
        }

        const prefersReducedMotion =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion && playing && progressRef.current === 0) {
            applyProgress(1);
            setPlaying(false);
            return;
        }

        if (!playing) {
            applyProgress(progressRef.current);
            return;
        }

        let rafId = 0;
        let lastTime = performance.now();

        const tick = (now: number) => {
            const dt = now - lastTime;
            lastTime = now;

            const nextP = progressRef.current + dt / DURATION_MS;

            if (nextP >= 1) {
                applyProgress(1);
                setPlaying(false);
                return;
            }

            applyProgress(nextP);
            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(rafId);
    }, [isVisible, playing, locale]);

    const handleInspectEvent = (eventId: string, phase: number) => {
        setIsVisible(true);
        setPlaying(false);
        setActiveEventId(eventId);
        applyProgress(phase);
    };

    const handleReplay = () => {
        setIsVisible(true);
        setActiveEventId(null);
        applyProgress(0);
        setPlaying(true);
    };

    const handleTogglePlay = () => {
        setIsVisible(true);
        setActiveEventId(null);
        if (!playing && progressRef.current >= 0.995) {
            applyProgress(0);
        }
        setPlaying((prev) => !prev);
    };

    const primaryX = CHART_LEFT + CHART_SPAN * P_PRIMARY;
    const secondaryX = CHART_LEFT + CHART_SPAN * P_SECONDARY;
    const transitX = CHART_LEFT + CHART_SPAN * P_TRANSIT;

    return (
        <div className="mt-6 space-y-6">
            {/* Bloco 1: Concepção artística oficial da NASA + Ficha observacional real */}
            <div className="grid gap-4 lg:grid-cols-12">
                {imageUrl && (
                    <figure className="flex flex-col justify-between space-y-2.5 border border-gridline bg-[#04060A] p-3 lg:col-span-7">
                        <div className="space-y-2.5">
                            <div
                                onClick={() => setZoomed((prev) => !prev)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setZoomed((prev) => !prev);
                                    }
                                }}
                                aria-label={
                                    zoomed
                                        ? locale === 'pt'
                                            ? 'Reduzir concepção artística de Kepler-16b'
                                            : 'Zoom out artist concept of Kepler-16b'
                                        : locale === 'pt'
                                          ? 'Ampliar concepção artística de Kepler-16b'
                                          : 'Zoom in artist concept of Kepler-16b'
                                }
                                className="relative aspect-16/10 w-full overflow-hidden border border-gridline bg-black"
                                style={{ cursor: zoomed ? 'zoom-out' : 'zoom-in' }}
                            >
                                <img
                                    src={imageUrl}
                                    alt={
                                        locale === 'pt'
                                            ? 'Concepção artística oficial da NASA/JPL-Caltech mostrando o exoplaneta Kepler-16b diante dos seus dois sóis'
                                            : 'Official NASA/JPL-Caltech artist concept depicting exoplanet Kepler-16b before its two suns'
                                    }
                                    className="h-full w-full object-cover transition-transform duration-1400ms ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:duration-0"
                                    style={{
                                        transformOrigin: '45% 48%',
                                        transform: zoomed ? 'scale(1.4)' : 'scale(1)',
                                    }}
                                />

                                <div className="pointer-events-none absolute left-2.5 top-2.5 border border-amber/65 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.11em] text-amber backdrop-blur-xs">
                                    {locale === 'pt'
                                        ? 'CONCEPÇÃO ARTÍSTICA · NASA / JPL-CALTECH'
                                        : 'ARTIST CONCEPT · NASA / JPL-CALTECH'}
                                </div>
                            </div>

                            <figcaption className="text-xs leading-relaxed text-starlight/75">
                                {locale === 'pt'
                                    ? 'A ~245 anos-luz, nenhum telescópio consegue fotografar o disco de Kepler-16b — o sistema inteiro aparece como um único ponto de luz. Esta ilustração oficial da NASA traduz visualmente a arquitetura revelada pela curva de luz abaixo'
                                    : 'At ~245 light-years away, no telescope can directly resolve Kepler-16b — the entire system appears as a single point of light. This official NASA illustration visualizes the architecture uncovered by the light curve below'}
                            </figcaption>
                        </div>

                        <div className="flex items-center justify-between gap-2 border-t border-gridline/70 pt-2.5 font-mono text-[10px]">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => setZoomed(false)}
                                    className={`cursor-pointer border px-2 py-0.5 transition-colors ${
                                        !zoomed
                                            ? 'border-emerald bg-emerald font-bold text-chamber'
                                            : 'border-gridline text-starlight/70 hover:text-starlight'
                                    }`}
                                >
                                    {locale === 'pt' ? 'Enquadramento (1×)' : 'Wide (1×)'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setZoomed(true)}
                                    className={`cursor-pointer border px-2 py-0.5 transition-colors ${
                                        zoomed
                                            ? 'border-emerald bg-emerald font-bold text-chamber'
                                            : 'border-gridline text-starlight/70 hover:text-starlight'
                                    }`}
                                >
                                    {locale === 'pt' ? 'Detalhe (1,4×)' : 'Detail (1.4×)'}
                                </button>
                            </div>
                            <span className="text-starlight/50">PIA14726 · T. Pyle</span>
                        </div>
                    </figure>
                )}

                {/* Ficha observacional real do sistema Kepler-16 */}
                <div className="flex flex-col justify-between border border-gridline bg-[#04060A] p-4 lg:col-span-5">
                    <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">
                            {locale === 'pt'
                                ? 'Dados reais · Sistema Kepler-16 (KIC 12644769)'
                                : 'Real measurements · Kepler-16 system (KIC 12644769)'}
                        </p>

                        <dl className="mt-3.5 grid grid-cols-2 gap-2.5 font-mono">
                            <div className="border border-gridline/80 bg-[#06080D] p-2.5">
                                <dt className="text-[10px] uppercase text-starlight/50">
                                    {locale === 'pt' ? 'Distância' : 'Distance'}
                                </dt>
                                <dd className="mt-1 text-xs font-bold text-starlight">
                                    {locale === 'pt' ? '~245 anos-luz · Cisne' : '~245 ly · Cygnus'}
                                </dd>
                            </div>

                            <div className="border border-gridline/80 bg-[#06080D] p-2.5">
                                <dt className="text-[10px] uppercase text-starlight/50">
                                    {locale === 'pt' ? 'Estrela A (laranja)' : 'Star A (orange)'}
                                </dt>
                                <dd className="mt-1 text-xs font-bold text-amber">
                                    {locale === 'pt' ? '0,69 M☉ · Anã K' : '0.69 M☉ · K dwarf'}
                                </dd>
                            </div>

                            <div className="border border-gridline/80 bg-[#06080D] p-2.5">
                                <dt className="text-[10px] uppercase text-starlight/50">
                                    {locale === 'pt' ? 'Estrela B (vermelha)' : 'Star B (red)'}
                                </dt>
                                <dd className="mt-1 text-xs font-bold text-rose-300">
                                    {locale === 'pt' ? '0,20 M☉ · Anã M' : '0.20 M☉ · M dwarf'}
                                </dd>
                            </div>

                            <div className="border border-gridline/80 bg-[#06080D] p-2.5">
                                <dt className="text-[10px] uppercase text-starlight/50">
                                    {locale === 'pt' ? 'Órbita dos sóis' : 'Binary period'}
                                </dt>
                                <dd className="mt-1 text-xs font-bold text-starlight">
                                    {locale === 'pt' ? '41,1 dias' : '41.1 days'}
                                </dd>
                            </div>

                            <div className="border border-gridline/80 bg-[#06080D] p-2.5">
                                <dt className="text-[10px] uppercase text-starlight/50">
                                    {locale === 'pt' ? 'Ano de Kepler-16b' : 'Kepler-16b year'}
                                </dt>
                                <dd className="mt-1 text-xs font-bold text-emerald">
                                    {locale === 'pt' ? '228,8 dias (0,70 UA)' : '228.8 days (0.70 AU)'}
                                </dd>
                            </div>

                            <div className="border border-gridline/80 bg-[#06080D] p-2.5">
                                <dt className="text-[10px] uppercase text-starlight/50">
                                    {locale === 'pt' ? 'Massa do planeta' : 'Planet mass'}
                                </dt>
                                <dd className="mt-1 text-xs font-bold text-starlight">
                                    {locale === 'pt' ? '0,33 M_J (~Saturno)' : '0.33 M_J (~Saturn)'}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="mt-4 border-t border-gridline/70 pt-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">
                            {locale === 'pt'
                                ? 'Como pesaram o planeta sem fotografá-lo?'
                                : 'How did astronomers weigh it without a photo?'}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-starlight/75">
                            {locale === 'pt'
                                ? 'Além das micro-quedas de 0,17% no brilho durante os trânsitos, o puxão gravitacional de Kepler-16b atrasa e adianta em minutos o relógio dos eclipses das duas estrelas — entregando sua massa exata'
                                : 'Beyond the tiny 0.17% transit dips, Kepler-16b’s gravitational tug shifts the timing of the two stars’ eclipses by minutes — revealing its exact mass'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Bloco 2: Monitor interativo de fotometria (Curva de luz do Kepler) */}
            <div ref={monitorRef} className="border border-gridline bg-[#04060A] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">
                            {locale === 'pt'
                                ? 'A prova fotométrica · Curva de luz sincronizada do Kepler'
                                : 'Photometric evidence · Synchronized Kepler light curve'}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-starlight/60">
                            {locale === 'pt'
                                ? 'Clique em um evento para congelar o alinhamento exato das estrelas e a assinatura na curva'
                                : 'Click an event to freeze the exact star alignment and its photometric signature'}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                        <button
                            type="button"
                            onClick={handleTogglePlay}
                            className="cursor-pointer border border-emerald bg-emerald px-2.5 py-1 font-bold uppercase tracking-wider text-chamber transition-opacity hover:opacity-90"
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
                            onClick={handleReplay}
                            className="cursor-pointer border border-gridline px-2 py-1 uppercase tracking-wider text-starlight/75 transition-colors hover:border-emerald hover:text-emerald"
                        >
                            ↺ {locale === 'pt' ? 'Repetir' : 'Replay'}
                        </button>
                    </div>
                </div>

                {/* Botões de inspeção direta dos 3 eventos */}
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px]">
                    {INSPECT_EVENTS.map((ev) => {
                        const isActive = activeEventId === ev.id;
                        return (
                            <button
                                key={ev.id}
                                type="button"
                                onClick={() => handleInspectEvent(ev.id, ev.phase)}
                                className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                                    isActive ? ev.activeClass : ev.colorClass
                                }`}
                            >
                                {ev.label[locale]}
                            </button>
                        );
                    })}
                </div>

                <svg
                    viewBox="0 0 640 280"
                    role="img"
                    aria-label={title}
                    className="mt-3 h-64 w-full sm:h-72"
                >
                    <defs>
                        <radialGradient id="keplerStarAGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#fffbeb" stopOpacity="1" />
                            <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.95" />
                            <stop offset="82%" stopColor="#f59e0b" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#04060a" stopOpacity="0" />
                        </radialGradient>

                        <radialGradient id="keplerStarBGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#ffe4e6" stopOpacity="1" />
                            <stop offset="55%" stopColor="#fb7185" stopOpacity="0.95" />
                            <stop offset="85%" stopColor="#e11d48" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#04060a" stopOpacity="0" />
                        </radialGradient>

                        <clipPath id="keplerCurveReveal">
                            <rect
                                ref={curveClipRectRef}
                                x={CHART_LEFT}
                                y="116"
                                width="0"
                                height="145"
                            />
                        </clipPath>
                    </defs>

                    {/* ===== FAIXA SUPERIOR: LINHA DE VISADA DO TELESCÓPIO (DE PERFIL) ===== */}
                    <rect
                        x="18"
                        y="12"
                        width="604"
                        height="88"
                        fill="#06080D"
                        stroke="#1e293b"
                        strokeWidth="1"
                    />
                    <text
                        x="28"
                        y="26"
                        fill="#94a3b8"
                        fontSize="9"
                        fontFamily="IBM Plex Mono, monospace"
                    >
                        {locale === 'pt'
                            ? 'LINHA DE VISADA DO KEPLER (PERFIL DO PLANO ORBITAL)'
                            : 'KEPLER LINE OF SIGHT (EDGE-ON ORBITAL PLANE)'}
                    </text>

                    {/* Linha discreta do plano orbital */}
                    <line
                        x1="44"
                        y1="56"
                        x2="596"
                        y2="56"
                        stroke="#1e293b"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                    />

                    {/* Estrela B quando passa ATRÁS da Estrela A (eclipse secundário) */}
                    <g ref={starBBehindRef} transform="translate(320, 56)" opacity="0">
                        <circle cx="0" cy="0" r="15" fill="url(#keplerStarBGlow)" />
                        <circle cx="0" cy="0" r="9.5" fill="#fb7185" />
                    </g>

                    {/* Estrela A (anã laranja principal) */}
                    <g ref={starAGroupRef} transform="translate(320, 56)">
                        <circle cx="0" cy="0" r="29" fill="url(#keplerStarAGlow)" />
                        <circle cx="0" cy="0" r="19" fill="#fbbf24" />
                    </g>

                    {/* Estrela B quando passa NA FRENTE da Estrela A (eclipse primário) */}
                    <g ref={starBFrontRef} transform="translate(320, 56)" opacity="1">
                        <circle cx="0" cy="0" r="15" fill="url(#keplerStarBGlow)" />
                        <circle
                            cx="0"
                            cy="0"
                            r="9.5"
                            fill="#fb7185"
                            stroke="#04060a"
                            strokeWidth="1"
                        />
                    </g>

                    {/* Planeta Kepler-16b (silhueta escura com borda esmeralda cruzando pela frente) */}
                    <g ref={planetGroupRef} transform="translate(160, 56)">
                        <circle cx="0" cy="0" r="7.5" fill="#34d399" opacity="0.22" />
                        <circle
                            cx="0"
                            cy="0"
                            r="3.8"
                            fill="#04060a"
                            stroke="#34d399"
                            strokeWidth="1.5"
                        />
                    </g>

                    {/* Legenda compacta dos 3 corpos */}
                    <g fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#cbd5e1">
                        <circle cx="34" cy="89" r="3.5" fill="#fbbf24" />
                        <text x="43" y="92">
                            Kepler-16A (0,69 M☉)
                        </text>

                        <circle cx="192" cy="89" r="3" fill="#fb7185" />
                        <text x="200" y="92">
                            Kepler-16B (0,20 M☉)
                        </text>

                        <circle
                            cx="348"
                            cy="89"
                            r="2.8"
                            fill="#04060a"
                            stroke="#34d399"
                            strokeWidth="1.4"
                        />
                        <text x="356" y="92" fill="#34d399">
                            Kepler-16b
                        </text>
                    </g>

                    {/* ===== FAIXA INFERIOR: GRÁFICO DE FOTOMETRIA (CURVA DE LUZ) ===== */}
                    <line x1={CHART_LEFT} y1="126" x2={CHART_LEFT} y2="246" stroke="#334155" strokeWidth="1" />
                    <line x1={CHART_LEFT} y1="246" x2={CHART_RIGHT} y2="246" stroke="#334155" strokeWidth="1" />

                    {/* Linha de referência 100% */}
                    <line
                        x1={CHART_LEFT}
                        y1={BASELINE_Y}
                        x2={CHART_RIGHT}
                        y2={BASELINE_Y}
                        stroke="#334155"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                    />
                    <text
                        x={CHART_LEFT - 6}
                        y={BASELINE_Y + 3}
                        textAnchor="end"
                        fill="#94a3b8"
                        fontSize="9"
                        fontFamily="IBM Plex Mono, monospace"
                    >
                        100%
                    </text>
                    <text
                        x={CHART_LEFT - 6}
                        y="225"
                        textAnchor="end"
                        fill="#94a3b8"
                        fontSize="9"
                        fontFamily="IBM Plex Mono, monospace"
                    >
                        87%
                    </text>

                    {/* Leitura ao vivo do fluxo no topo direito do gráfico */}
                    <text
                        ref={fluxReadoutRef}
                        x={CHART_RIGHT}
                        y="124"
                        textAnchor="end"
                        fill="#34d399"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="IBM Plex Mono, monospace"
                    >
                        {locale === 'pt' ? 'Fluxo medido: 100,00%' : 'Measured flux: 100.00%'}
                    </text>

                    {/* Prévia sutil da curva inteira */}
                    <path
                        d={fullCurvePath}
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="1.2"
                        opacity="0.16"
                    />

                    {/* Traço luminoso revelado até o cursor */}
                    <g clipPath="url(#keplerCurveReveal)">
                        <path
                            d={fullCurvePath}
                            fill="none"
                            stroke="#34d399"
                            strokeWidth="6"
                            opacity="0.16"
                        />
                        <path
                            d={fullCurvePath}
                            fill="none"
                            stroke="#34d399"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                        />
                    </g>

                    {/* Cursor de varredura temporal */}
                    <line
                        ref={cursorLineRef}
                        x1={CHART_LEFT}
                        y1="126"
                        x2={CHART_LEFT}
                        y2="246"
                        stroke="#e2e8f0"
                        strokeWidth="1"
                        strokeDasharray="2 3"
                        opacity="0.45"
                    />
                    <circle
                        ref={cursorDotRef}
                        cx={CHART_LEFT}
                        cy={BASELINE_Y}
                        r="3.8"
                        fill="#34d399"
                        stroke="#04060a"
                        strokeWidth="1.5"
                    />

                    {/* Anotação 1: Eclipse primário */}
                    <g ref={primaryTagRef} opacity="0">
                        <line
                            x1={primaryX}
                            y1="224"
                            x2={primaryX}
                            y2="239"
                            stroke="#fbbf24"
                            strokeWidth="1"
                        />
                        <text
                            x={primaryX}
                            y="260"
                            textAnchor="middle"
                            fill="#fbbf24"
                            fontSize="9.5"
                            fontFamily="IBM Plex Mono, monospace"
                        >
                            {locale === 'pt' ? 'Eclipse 1º (−13%)' : 'Primary (−13%)'}
                        </text>
                    </g>

                    {/* Anotação 2: Eclipse secundário */}
                    <g ref={secondaryTagRef} opacity="0">
                        <line
                            x1={secondaryX}
                            y1="176"
                            x2={secondaryX}
                            y2="239"
                            stroke="#fb7185"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                        />
                        <text
                            x={secondaryX}
                            y="260"
                            textAnchor="middle"
                            fill="#fb7185"
                            fontSize="9.5"
                            fontFamily="IBM Plex Mono, monospace"
                        >
                            {locale === 'pt' ? 'Eclipse 2º (−1,6%)' : 'Secondary (−1.6%)'}
                        </text>
                    </g>

                    {/* Anotação 3: Trânsito do planeta (destaque na micro-queda) */}
                    <g ref={transitTagRef} opacity="0">
                        <rect
                            x={transitX - 15}
                            y="142"
                            width="30"
                            height="26"
                            fill="#34d399"
                            fillOpacity="0.1"
                            stroke="#34d399"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                        />
                        <line
                            x1={transitX}
                            y1="168"
                            x2={transitX}
                            y2="239"
                            stroke="#34d399"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                        />
                        <text
                            x={transitX}
                            y="260"
                            textAnchor="middle"
                            fill="#34d399"
                            fontSize="9.5"
                            fontWeight="700"
                            fontFamily="IBM Plex Mono, monospace"
                        >
                            {locale === 'pt' ? 'Kepler-16b (−0,17%)' : 'Kepler-16b (−0.17%)'}
                        </text>
                    </g>

                    {/* Nota honesta sobre a escala vertical */}
                    <text
                        x={CHART_RIGHT}
                        y="274"
                        textAnchor="end"
                        fill="#64748b"
                        fontSize="8.5"
                        fontFamily="IBM Plex Mono, monospace"
                    >
                        {locale === 'pt'
                            ? '* Eixo vertical não-linear para evidenciar a micro-queda de 0,17% do planeta'
                            : '* Non-linear vertical scale to make the planet’s 0.17% micro-dip visible'}
                    </text>
                </svg>
            </div>
        </div>
    );
}