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

interface NewbornStar {
    x: number;
    y: number;
    r: number;
    color: string;
    opacity: number;
}

// Estrelas recém-nascidas ao longo da trilha (determinístico)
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

export default function EvidenceSchematic({
    presetId,
    title,
    hasPhoto,
    locale,
}: EvidenceSchematicProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const clipRectRef = useRef<SVGRectElement | null>(null);
    const bodyGroupRef = useRef<SVGGElement | null>(null);
    const bodyLabelRef = useRef<SVGTextElement | null>(null);
    const scaleLineRef = useRef<SVGLineElement | null>(null);
    const scaleEndTickRef = useRef<SVGLineElement | null>(null);
    const scaleTextRef = useRef<SVGTextElement | null>(null);

    const [isVisible, setIsVisible] = useState(false);
    const [replayCount, setReplayCount] = useState(0);

    // Só inicia a animação quando o diagrama entra na área visível da tela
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
                if (presetId === 'three-black-holes') {
                    const ly = Math.round(200000 * clamped);
                    scaleTextRef.current.textContent =
                        locale === 'pt'
                            ? `~${formatNumber(ly, locale)} anos-luz de estrelas recém-nascidas no rastro`
                            : `~${formatNumber(ly, locale)} light-years of newborn stars in the wake`;
                } else {
                    const speed = Math.round(1700 * clamped);
                    scaleTextRef.current.textContent =
                        locale === 'pt'
                            ? `Velocidade observada > ${formatNumber(speed, locale)} km/s (acima da velocidade de escape)`
                            : `Observed speed > ${formatNumber(speed, locale)} km/s (above galactic escape speed)`;
                }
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
                // Ease-out cúbico para saída rápida e desaceleração suave na ponta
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
    }, [isVisible, replayCount, presetId, locale]);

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

                {/* Galáxia hospedeira */}
                <ellipse cx="98" cy="105" rx="46" ry="28" fill="url(#galaxyGlow)" />
                <circle cx="98" cy="105" r="7" fill="#fffbeb" />

                {/* Rastro + estrelas recém-nascidas revelados conforme o corpo avança */}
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

                {/* Corpo ejetado + arco de frente de choque */}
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

                {/* Cota de escala acompanhando o avanço */}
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
                    {presetId === 'three-black-holes'
                        ? locale === 'pt'
                            ? '~200.000 anos-luz de estrelas recém-nascidas no rastro'
                            : '~200,000 light-years of newborn stars in the wake'
                        : locale === 'pt'
                          ? 'Velocidade observada > 1.700 km/s (acima da velocidade de escape)'
                          : 'Observed speed > 1,700 km/s (above galactic escape speed)'}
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