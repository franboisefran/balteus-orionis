import { useEffect, useRef, useState } from 'react';
import { formatNumber, type Locale } from '../../lib/i18n';
import type { NBodyPreset } from '../../lib/nbody';

interface EvidenceSchematicProps {
    presetId: NBodyPreset['id'];
    title: string;
    hasPhoto: boolean;
    locale: Locale;
}

const START_X = 120;
const END_X = 548;
const SPAN_X = END_X - START_X;
const DURATION_MS = 2400;
const HILLS_DURATION_MS = 3000;
const HILLS_SPLIT = 0.42;

interface NewbornStar {
    x: number;
    y: number;
    r: number;
    color: string;
    opacity: number;
}

const NEWBORN_STARS: readonly NewbornStar[] = [
    { x: 142, y: 101, r: 1.2, color: '#fde68a', opacity: 0.85 },
    { x: 164, y: 109, r: 1.0, color: '#fbbf24', opacity: 0.75 },
    { x: 185, y: 103, r: 1.4, color: '#fde68a', opacity: 0.9 },
    { x: 208, y: 108, r: 1.1, color: '#f9a8d4', opacity: 0.7 },
    { x: 229, y: 100, r: 1.3, color: '#f472b6', opacity: 0.8 },
    { x: 252, y: 106, r: 0.9, color: '#ffffff', opacity: 0.75 },
    { x: 274, y: 110, r: 1.4, color: '#f472b6', opacity: 0.85 },
    { x: 296, y: 102, r: 1.1, color: '#fbcfe8', opacity: 0.8 },
    { x: 318, y: 107, r: 1.3, color: '#f472b6', opacity: 0.75 },
    { x: 342, y: 100, r: 1.0, color: '#e0f2fe', opacity: 0.8 },
    { x: 365, y: 109, r: 1.4, color: '#7dd3fc', opacity: 0.85 },
    { x: 389, y: 103, r: 1.1, color: '#bae6fd', opacity: 0.9 },
    { x: 412, y: 107, r: 1.5, color: '#38bdf8', opacity: 0.85 },
    { x: 436, y: 101, r: 1.2, color: '#ffffff', opacity: 0.9 },
    { x: 458, y: 109, r: 1.0, color: '#7dd3fc', opacity: 0.8 },
    { x: 482, y: 103, r: 1.4, color: '#38bdf8', opacity: 0.95 },
    { x: 504, y: 108, r: 1.2, color: '#bae6fd', opacity: 0.9 },
    { x: 525, y: 104, r: 1.5, color: '#ffffff', opacity: 0.95 },
];

function computeHillsPositions(p: number) {
    if (p <= HILLS_SPLIT) {
        const t = p / HILLS_SPLIT;
        const bx = 58 + (287.3 - 58) * t;
        const by = 48 + (83.2 - 48) * t - 10 * Math.sin(Math.PI * t);
        const theta = -1.5 * Math.PI + t * 2.0 * Math.PI;
        const sep = 13 - 4.8 * t;

        return {
            a: { x: bx + Math.cos(theta) * sep, y: by + Math.sin(theta) * sep },
            b: { x: bx - Math.cos(theta) * sep, y: by - Math.sin(theta) * sep },
        };
    }

    const u = (p - HILLS_SPLIT) / (1 - HILLS_SPLIT);

    // Companheira A contorna Sgr A* pelo periastro direito e para no apoastro esquerdo
    const phi = -0.25 * Math.PI + u * 1.25 * Math.PI;
    const ax = 235 + 74 * Math.cos(phi);
    const ay = 114 + 32 * Math.sin(phi);

    // Companheira B arremessada em hipervelocidade
    const inv = 1 - u;
    const bx = inv * inv * 287.3 + 2 * inv * u * 380 + u * u * 572;
    const by = inv * inv * 75 + 2 * inv * u * 74 + u * u * 92;

    return {
        a: { x: ax, y: ay },
        b: { x: bx, y: by },
    };
}

function buildTrailPath(p: number, star: 'a' | 'b', samples = 48): string {
    const steps = Math.max(2, Math.round(samples * p));
    const parts: string[] = [];

    for (let i = 0; i <= steps; i++) {
        const sampleP = (i / steps) * p;
        const pt = computeHillsPositions(sampleP)[star];
        parts.push(`${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
    }

    return parts.join(' ');
}

function HillsMechanismSchematic({
    title,
    hasPhoto,
    locale,
}: {
    title: string;
    hasPhoto: boolean;
    locale: Locale;
}) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const pathARef = useRef<SVGPathElement | null>(null);
    const pathBRef = useRef<SVGPathElement | null>(null);
    const starARef = useRef<SVGGElement | null>(null);
    const starBRef = useRef<SVGGElement | null>(null);
    const linkRef = useRef<SVGLineElement | null>(null);
    const capturedLabelRef = useRef<SVGTextElement | null>(null);
    const ejectedLabelRef = useRef<SVGTextElement | null>(null);
    const speedTextRef = useRef<SVGTextElement | null>(null);

    const [isVisible, setIsVisible] = useState(false);
    const [replayCount, setReplayCount] = useState(0);

    useEffect(() => {
        const el = containerRef.current;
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
            { threshold: 0.35 },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const applyProgress = (p: number) => {
            const clamped = Math.max(0, Math.min(1, p));
            const pos = computeHillsPositions(clamped);

            if (starARef.current) {
                starARef.current.setAttribute(
                    'transform',
                    `translate(${pos.a.x.toFixed(1)}, ${pos.a.y.toFixed(1)})`,
                );
            }

            if (starBRef.current) {
                starBRef.current.setAttribute(
                    'transform',
                    `translate(${pos.b.x.toFixed(1)}, ${pos.b.y.toFixed(1)})`,
                );
            }

            if (pathARef.current) {
                pathARef.current.setAttribute('d', buildTrailPath(clamped, 'a'));
            }

            if (pathBRef.current) {
                pathBRef.current.setAttribute('d', buildTrailPath(clamped, 'b'));
            }

            // Linha de ligação do par binário some exatamente na ruptura por maré
            if (linkRef.current) {
                const bondOpacity =
                    clamped <= HILLS_SPLIT ? Math.max(0, 1 - clamped / HILLS_SPLIT) * 0.75 + 0.15 : 0;
                linkRef.current.setAttribute('x1', pos.a.x.toFixed(1));
                linkRef.current.setAttribute('y1', pos.a.y.toFixed(1));
                linkRef.current.setAttribute('x2', pos.b.x.toFixed(1));
                linkRef.current.setAttribute('y2', pos.b.y.toFixed(1));
                linkRef.current.setAttribute('opacity', bondOpacity.toFixed(2));
            }

            const postSplit = Math.max(0, (clamped - HILLS_SPLIT) / (1 - HILLS_SPLIT));

            if (capturedLabelRef.current) {
                const op = postSplit <= 0.35 ? 0 : Math.min(1, (postSplit - 0.35) / 0.45);
                capturedLabelRef.current.setAttribute('opacity', op.toFixed(2));
            }

            if (ejectedLabelRef.current) {
                const op = postSplit <= 0.45 ? 0 : Math.min(1, (postSplit - 0.45) / 0.45);
                ejectedLabelRef.current.setAttribute('opacity', op.toFixed(2));
            }

            if (speedTextRef.current) {
                const speed = Math.round(180 + 1575 * Math.pow(postSplit, 0.75));
                speedTextRef.current.textContent =
                    locale === 'pt'
                        ? `Velocidade de ejeção (S5-HVS1): ~${formatNumber(speed, locale)} km/s · acima do escape galáctico`
                        : `Ejection speed (S5-HVS1): ~${formatNumber(speed, locale)} km/s · above galactic escape`;
            }
        };

        if (!isVisible) {
            applyProgress(0);
            return;
        }

        const prefersReducedMotion =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            applyProgress(1);
            return;
        }

        let rafId = 0;
        let startTime: number | null = null;
        applyProgress(0);

        const initialDelayMs = replayCount === 0 ? 250 : 0;

        const timerId = window.setTimeout(() => {
            const tick = (now: number) => {
                if (startTime === null) {
                    startTime = now;
                }

                const elapsed = now - startTime;
                const linear = Math.min(1, elapsed / HILLS_DURATION_MS);
                const eased = 1 - Math.pow(1 - linear, 2.2);

                applyProgress(eased);

                if (linear < 1) {
                    rafId = window.requestAnimationFrame(tick);
                }
            };

            rafId = window.requestAnimationFrame(tick);
        }, initialDelayMs);

        return () => {
            window.clearTimeout(timerId);
            window.cancelAnimationFrame(rafId);
        };
    }, [isVisible, replayCount, locale]);

    return (
        <div ref={containerRef} className="mt-6 border border-gridline bg-[#04060A] p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-starlight/55">
                    {hasPhoto
                        ? locale === 'pt'
                            ? 'Leitura esquemática · Mecanismo de Hills (ruptura de binária)'
                            : 'Schematic reading · Hills mechanism (binary tidal disruption)'
                        : locale === 'pt'
                          ? 'Esquema do Mecanismo de Hills'
                          : 'Hills mechanism schematic'}
                </p>

                <button
                    type="button"
                    onClick={() => {
                        setIsVisible(true);
                        setReplayCount((prev) => prev + 1);
                    }}
                    className="cursor-pointer border border-gridline px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-starlight/70 transition-colors hover:border-emerald hover:text-emerald"
                >
                    ↺ {locale === 'pt' ? 'Repetir' : 'Replay'}
                </button>
            </div>

            <svg viewBox="0 0 640 215" role="img" aria-label={title} className="h-48 w-full">
                <defs>
                    <radialGradient id="sgrAGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#04060a" stopOpacity="1" />
                        <stop offset="36%" stopColor="#fb923c" stopOpacity="0.95" />
                        <stop offset="62%" stopColor="#ea580c" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#04060a" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Referência discreta da elipse de captura */}
                <ellipse
                    cx="235"
                    cy="114"
                    rx="74"
                    ry="32"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                    opacity="0.22"
                />

                {/* Sagitário A* no foco direito da órbita */}
                <circle cx="288" cy="114" r="24" fill="url(#sgrAGlow)" />
                <circle cx="288" cy="114" r="8" fill="#04060A" stroke="#fb923c" strokeWidth="1.8" />
                <text
                    x="324"
                    y="136"
                    textAnchor="start"
                    fill="#fb923c"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                >
                    Sgr A* (4,3×10⁶ M☉)
                </text>

                {/* Rastros dinâmicos */}
                <path
                    ref={pathARef}
                    d=""
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.85"
                />
                <path
                    ref={pathBRef}
                    d=""
                    fill="none"
                    stroke="#f472b6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.9"
                />

                {/* Vínculo do par binário antes da ruptura */}
                <line
                    ref={linkRef}
                    x1="62"
                    y1="52"
                    x2="62"
                    y2="52"
                    stroke="#e2e8f0"
                    strokeWidth="1.2"
                    strokeDasharray="2 2"
                    opacity="0"
                />

                {/* Estrela A (capturada) */}
                <g ref={starARef} transform="translate(76, 52)">
                    <circle cx="0" cy="0" r="8" fill="#38bdf8" opacity="0.25" />
                    <circle cx="0" cy="0" r="4" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.5" />
                </g>

                {/* Estrela B (arremessada) */}
                <g ref={starBRef} transform="translate(48, 52)">
                    <circle
                        cx="0"
                        cy="0"
                        r="9"
                        fill="#f472b6"
                        opacity="0.28"
                        className="animate-pulse motion-reduce:animate-none"
                    />
                    <circle cx="0" cy="0" r="4.2" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
                </g>

                {/* Rótulos pedagógicos */}
                <text
                    x="84"
                    y="26"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                >
                    {locale === 'pt' ? 'Par binário entrando' : 'Incoming binary'}
                </text>

                <text
                    ref={capturedLabelRef}
                    x="225"
                    y="170"
                    textAnchor="middle"
                    fill="#38bdf8"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    opacity="0"
                >
                    {locale === 'pt'
                        ? 'Capturada em órbita apertada (tipo S2)'
                        : 'Captured in tight orbit (S2-like)'}
                </text>

                <text
                    ref={ejectedLabelRef}
                    x="532"
                    y="66"
                    textAnchor="middle"
                    fill="#f472b6"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    opacity="0"
                >
                    {locale === 'pt' ? 'Ejetada · S5-HVS1 →' : 'Ejected · S5-HVS1 →'}
                </text>

                <text
                    ref={speedTextRef}
                    x="320"
                    y="198"
                    textAnchor="middle"
                    fill="#34d399"
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                >
                    {locale === 'pt'
                        ? 'Velocidade de ejeção (S5-HVS1): ~1.755 km/s · acima do escape galáctico'
                        : 'Ejection speed (S5-HVS1): ~1,755 km/s · above galactic escape'}
                </text>
            </svg>
        </div>
    );
}

export default function EvidenceSchematic({
    presetId,
    title,
    hasPhoto,
    locale,
}: EvidenceSchematicProps) {
    if (presetId === 'sgr-a-slingshot') {
        return <HillsMechanismSchematic title={title} hasPhoto={hasPhoto} locale={locale} />;
    }

    const containerRef = useRef<HTMLDivElement | null>(null);
    const clipRectRef = useRef<SVGRectElement | null>(null);
    const bodyGroupRef = useRef<SVGGElement | null>(null);
    const bodyLabelRef = useRef<SVGTextElement | null>(null);
    const scaleLineRef = useRef<SVGLineElement | null>(null);
    const scaleEndTickRef = useRef<SVGLineElement | null>(null);
    const scaleTextRef = useRef<SVGTextElement | null>(null);

    const [isVisible, setIsVisible] = useState(false);
    const [replayCount, setReplayCount] = useState(0);

    useEffect(() => {
        const el = containerRef.current;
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
            { threshold: 0.35 },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const applyProgress = (p: number) => {
            const clamped = Math.max(0, Math.min(1, p));
            const currentX = START_X + SPAN_X * clamped;

            if (clipRectRef.current) {
                clipRectRef.current.setAttribute('width', String(Math.max(0, currentX - START_X)));
            }

            if (bodyGroupRef.current) {
                bodyGroupRef.current.setAttribute('transform', `translate(${currentX.toFixed(2)}, 105)`);
            }

            if (scaleLineRef.current) {
                scaleLineRef.current.setAttribute('x2', currentX.toFixed(2));
            }

            if (scaleEndTickRef.current) {
                scaleEndTickRef.current.setAttribute('x1', currentX.toFixed(2));
                scaleEndTickRef.current.setAttribute('x2', currentX.toFixed(2));
            }

            if (bodyLabelRef.current) {
                const labelOpacity = clamped <= 0.65 ? 0 : Math.min(1, (clamped - 0.65) / 0.35);
                bodyLabelRef.current.setAttribute('opacity', labelOpacity.toFixed(2));
            }

            if (scaleTextRef.current) {
                const ly = Math.round(200000 * clamped);
                scaleTextRef.current.textContent =
                    locale === 'pt'
                        ? `~${formatNumber(ly, locale)} anos-luz de estrelas recém-nascidas no rastro`
                        : `~${formatNumber(ly, locale)} light-years of newborn stars in the wake`;
            }
        };

        if (!isVisible) {
            applyProgress(0);
            return;
        }

        const prefersReducedMotion =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            applyProgress(1);
            return;
        }

        let rafId = 0;
        let startTime: number | null = null;
        applyProgress(0);

        const initialDelayMs = replayCount === 0 ? 250 : 0;

        const timerId = window.setTimeout(() => {
            const tick = (now: number) => {
                if (startTime === null) {
                    startTime = now;
                }

                const elapsed = now - startTime;
                const linear = Math.min(1, elapsed / DURATION_MS);
                const eased = 1 - Math.pow(1 - linear, 3);

                applyProgress(eased);

                if (linear < 1) {
                    rafId = window.requestAnimationFrame(tick);
                }
            };

            rafId = window.requestAnimationFrame(tick);
        }, initialDelayMs);

        return () => {
            window.clearTimeout(timerId);
            window.cancelAnimationFrame(rafId);
        };
    }, [isVisible, replayCount, locale]);

    return (
        <div ref={containerRef} className="mt-6 border border-gridline bg-[#04060A] p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-starlight/55">
                    {hasPhoto
                        ? locale === 'pt'
                            ? 'Leitura esquemática do rastro observado'
                            : 'Schematic reading of the observed trail'
                        : locale === 'pt'
                          ? 'Esquema da ejeção observada'
                          : 'Observed ejection schematic'}
                </p>

                <button
                    type="button"
                    onClick={() => {
                        setIsVisible(true);
                        setReplayCount((prev) => prev + 1);
                    }}
                    className="cursor-pointer border border-gridline px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-starlight/70 transition-colors hover:border-emerald hover:text-emerald"
                >
                    ↺ {locale === 'pt' ? 'Repetir' : 'Replay'}
                </button>
            </div>

            <svg viewBox="0 0 640 210" role="img" aria-label={title} className="h-44 w-full">
                <defs>
                    <linearGradient
                        id="wakeGrad"
                        gradientUnits="userSpaceOnUse"
                        x1="120"
                        y1="105"
                        x2="545"
                        y2="105"
                    >
                        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
                        <stop offset="45%" stopColor="#f472b6" stopOpacity="0.75" />
                        <stop offset="92%" stopColor="#38bdf8" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                    </linearGradient>

                    <radialGradient id="galaxyGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#fde68a" stopOpacity="1" />
                        <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#04060a" stopOpacity="0" />
                    </radialGradient>

                    <clipPath id="wakeRevealClip">
                        <rect ref={clipRectRef} x={START_X} y="75" width="0" height="60" />
                    </clipPath>
                </defs>

                <ellipse cx="98" cy="105" rx="46" ry="28" fill="url(#galaxyGlow)" />
                <circle cx="98" cy="105" r="7" fill="#fffbeb" />

                <g clipPath="url(#wakeRevealClip)">
                    <line
                        x1={START_X}
                        y1="105"
                        x2="545"
                        y2="105"
                        stroke="url(#wakeGrad)"
                        strokeWidth="14"
                        opacity="0.16"
                    />
                    <line
                        x1={START_X}
                        y1="105"
                        x2="545"
                        y2="105"
                        stroke="url(#wakeGrad)"
                        strokeWidth="3.2"
                        strokeDasharray="4 3"
                    />
                    {NEWBORN_STARS.map((star) => (
                        <circle
                            key={`${star.x}-${star.y}`}
                            cx={star.x}
                            cy={star.y}
                            r={star.r}
                            fill={star.color}
                            opacity={star.opacity}
                        />
                    ))}
                </g>

                <g ref={bodyGroupRef} transform={`translate(${START_X}, 105)`}>
                    <circle
                        cx="0"
                        cy="0"
                        r="12"
                        fill="#38bdf8"
                        opacity="0.26"
                        className="animate-pulse motion-reduce:animate-none"
                    />
                    <path
                        d="M 4 -11 Q 14 0 4 11"
                        fill="none"
                        stroke="#7dd3fc"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        opacity="0.85"
                    />
                    <circle cx="0" cy="0" r="5" fill="#04060A" stroke="#ffffff" strokeWidth="2" />
                </g>

                <line
                    ref={scaleLineRef}
                    x1={START_X}
                    y1="168"
                    x2={START_X}
                    y2="168"
                    stroke="#475569"
                    strokeWidth="1"
                />
                <line x1={START_X} y1="162" x2={START_X} y2="174" stroke="#475569" strokeWidth="1" />
                <line
                    ref={scaleEndTickRef}
                    x1={START_X}
                    y1="162"
                    x2={START_X}
                    y2="174"
                    stroke="#475569"
                    strokeWidth="1"
                />

                <text
                    x="98"
                    y="56"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                >
                    {locale === 'pt' ? 'Galáxia hospedeira' : 'Host galaxy'}
                </text>

                <text
                    ref={scaleTextRef}
                    x="334"
                    y="188"
                    textAnchor="middle"
                    fill="#34d399"
                    fontSize="11"
                    fontFamily="IBM Plex Mono, monospace"
                >
                    {locale === 'pt'
                        ? '~200.000 anos-luz de estrelas recém-nascidas no rastro'
                        : '~200,000 light-years of newborn stars in the wake'}
                </text>

                <text
                    ref={bodyLabelRef}
                    x={END_X}
                    y="74"
                    textAnchor="middle"
                    fill="#38bdf8"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    opacity="0"
                >
                    {locale === 'pt' ? 'Corpo ejetado' : 'Runaway body'}
                </text>
            </svg>
        </div>
    );
}