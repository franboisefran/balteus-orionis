import { useEffect, useRef } from 'react';
import type { Locale } from '../../lib/i18n';
import { formatNumber } from '../../lib/i18n';
import type { NBodySimulationState } from '../../lib/nbody';

interface OrbitsCanvasProps {
    simRef: React.RefObject<NBodySimulationState>;
    playing: boolean;
    speedMultiplier: number;
    zoom: number;
    showTrails: boolean;
    showLabels: boolean;
    locale: Locale;
    onAdvance: (speedMultiplier: number) => void;
}

interface BackgroundStar {
    nx: number;
    ny: number;
    size: number;
    alpha: number;
}

function generateStarfield(count: number): BackgroundStar[] {
    const stars: BackgroundStar[] = [];
    let seed = 42019;

    const nextRand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };

    for (let i = 0; i < count; i++) {
        stars.push({
            nx: nextRand(),
            ny: nextRand(),
            size: nextRand() > 0.88 ? 1.6 : 0.9,
            alpha: 0.14 + nextRand() * 0.48,
        });
    }

    return stars;
}

const STARFIELD = generateStarfield(180);

export default function OrbitsCanvas({
    simRef,
    playing,
    speedMultiplier,
    zoom,
    showTrails,
    showLabels,
    locale,
    onAdvance,
}: OrbitsCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const playingRef = useRef(playing);
    const speedRef = useRef(speedMultiplier);
    const zoomRef = useRef(zoom);
    const trailsRef = useRef(showTrails);
    const labelsRef = useRef(showLabels);
    const localeRef = useRef(locale);
    const onAdvanceRef = useRef(onAdvance);

    useEffect(() => {
        playingRef.current = playing;
        speedRef.current = speedMultiplier;
        zoomRef.current = zoom;
        trailsRef.current = showTrails;
        labelsRef.current = showLabels;
        localeRef.current = locale;
        onAdvanceRef.current = onAdvance;
    }, [playing, speedMultiplier, zoom, showTrails, showLabels, locale, onAdvance]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let rafId = 0;

        const drawFrame = () => {
            if (playingRef.current) {
                onAdvanceRef.current(speedRef.current);
            }

            const state = simRef.current;
            if (!state) {
                rafId = window.requestAnimationFrame(drawFrame);
                return;
            }

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            const width = Math.max(300, Math.round(rect.width));
            const height = Math.max(300, Math.round(rect.height));

            if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
            }

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            // Fundo espacial profundo
            const bgGrad = ctx.createRadialGradient(
                width * 0.5,
                height * 0.5,
                16,
                width * 0.5,
                height * 0.5,
                Math.max(width, height) * 0.72,
            );
            bgGrad.addColorStop(0, '#0C1220');
            bgGrad.addColorStop(0.65, '#070A12');
            bgGrad.addColorStop(1, '#04060A');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, width, height);

            // Campo estelar estático
            for (const star of STARFIELD) {
                ctx.fillStyle = `rgba(236, 240, 248, ${star.alpha})`;
                ctx.beginPath();
                ctx.arc(star.nx * width, star.ny * height, star.size, 0, Math.PI * 2);
                ctx.fill();
            }

            const cx = width * 0.5;
            const cy = height * 0.5;
            const effectiveRadius = state.preset.viewRadius / zoomRef.current;
            const pxPerUnit = (Math.min(width, height) * 0.44) / effectiveRadius;

            const toScreen = (x: number, y: number) => ({
                sx: cx + x * pxPerUnit,
                sy: cy - y * pxPerUnit,
            });

            // Grade polar discreta de laboratório
            ctx.save();
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
            ctx.lineWidth = 1;
            for (const ring of [0.33, 0.66, 1.0]) {
                ctx.beginPath();
                ctx.arc(cx, cy, Math.min(width, height) * 0.44 * ring, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.beginPath();
            ctx.moveTo(cx - 10, cy);
            ctx.lineTo(cx + 10, cy);
            ctx.moveTo(cx, cy - 10);
            ctx.lineTo(cx, cy + 10);
            ctx.stroke();
            ctx.restore();

            // Rastros luminosos com fade progressivo
            if (trailsRef.current) {
                for (const body of state.bodies) {
                    const trail = body.trail;
                    if (trail.length < 2) continue;

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    const segments = 14;
                    const chunkSize = Math.max(1, Math.floor((trail.length - 1) / segments));

                    for (let start = 0; start < trail.length - 1; start += chunkSize) {
                        const end = Math.min(trail.length - 1, start + chunkSize);
                        const progress = end / (trail.length - 1);

                        ctx.beginPath();
                        const p0 = toScreen(trail[start].x, trail[start].y);
                        ctx.moveTo(p0.sx, p0.sy);

                        for (let k = start + 1; k <= end; k++) {
                            const pk = toScreen(trail[k].x, trail[k].y);
                            ctx.lineTo(pk.sx, pk.sy);
                        }

                        ctx.strokeStyle = body.color;
                        ctx.globalAlpha = 0.06 + progress * 0.82;
                        ctx.lineWidth = 1.1 + progress * 1.9;
                        ctx.stroke();
                    }

                    ctx.restore();
                }
            }

            // Corpos celestes (buracos negros com horizonte + halo / estrelas com brilho)
            for (const body of state.bodies) {
                const { sx, sy } = toScreen(body.position.x, body.position.y);

                ctx.save();
                if (body.isBlackHole) {
                    // Anel de distorção gravitacional sutil
                    ctx.strokeStyle = 'rgba(241, 245, 249, 0.12)';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.arc(sx, sy, body.radiusPx * 2.1, 0, Math.PI * 2);
                    ctx.stroke();

                    // Halo de acreção luminoso
                    const halo = ctx.createRadialGradient(
                        sx,
                        sy,
                        body.radiusPx * 0.55,
                        sx,
                        sy,
                        body.radiusPx * 2.4,
                    );
                    halo.addColorStop(0, body.color);
                    halo.addColorStop(0.45, body.glowColor);
                    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
                    ctx.fillStyle = halo;
                    ctx.beginPath();
                    ctx.arc(sx, sy, body.radiusPx * 2.4, 0, Math.PI * 2);
                    ctx.fill();

                    // Horizonte de eventos escuro + anel de fótons
                    ctx.fillStyle = '#04060A';
                    ctx.beginPath();
                    ctx.arc(sx, sy, body.radiusPx * 0.82, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.strokeStyle = body.color;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(sx, sy, body.radiusPx * 0.92, 0, Math.PI * 2);
                    ctx.stroke();
                } else {
                    const glow = ctx.createRadialGradient(sx, sy, 1, sx, sy, body.radiusPx * 2.6);
                    glow.addColorStop(0, '#FFFFFF');
                    glow.addColorStop(0.35, body.color);
                    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
                    ctx.fillStyle = glow;
                    ctx.beginPath();
                    ctx.arc(sx, sy, body.radiusPx * 2.6, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.arc(sx, sy, Math.max(2.5, body.radiusPx * 0.55), 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();

                // Rótulo flutuante minimalista (massa + nome)
                if (labelsRef.current) {
                    const loc = localeRef.current;
                    ctx.save();
                    ctx.font = '500 11px "IBM Plex Mono", monospace';
                    ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
                    ctx.textAlign = 'center';
                    ctx.fillText(body.massLabel[loc], sx, sy - body.radiusPx - 10);
                    ctx.restore();
                }
            }

            // Telemetria HUD direta no canvas (estilo observatório)
            const loc = localeRef.current;
            const { elapsedYears, peakSpeedKmS } = state.telemetry;
            const timeFormatted =
                elapsedYears >= 10
                    ? formatNumber(Math.round(elapsedYears), loc)
                    : formatNumber(Number(elapsedYears.toFixed(2)), loc);
            const speedFormatted = formatNumber(Math.round(peakSpeedKmS), loc);

            ctx.save();
            ctx.font = '500 11px "IBM Plex Mono", monospace';
            ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
            ctx.textAlign = 'left';
            ctx.fillText(
                `${loc === 'pt' ? 'tempo' : 'time'}: ${timeFormatted} ${loc === 'pt' ? 'anos' : 'years'}`,
                16,
                height - 16,
            );
            ctx.textAlign = 'right';
            ctx.fillText(
                `${loc === 'pt' ? 'pico' : 'fastest'}: ${speedFormatted} km/s`,
                width - 16,
                height - 16,
            );
            ctx.restore();

            rafId = window.requestAnimationFrame(drawFrame);
        };

        rafId = window.requestAnimationFrame(drawFrame);

        return () => {
            window.cancelAnimationFrame(rafId);
        };
    }, [simRef]);

    return (
        <div className="relative h-110 w-full overflow-hidden border border-gridline bg-[#04060A] sm:h-130">
            <canvas
                ref={canvasRef}
                aria-label={
                    locale === 'pt'
                        ? 'Simulação gravitacional N-Body em tempo real'
                        : 'Real-time N-Body gravitational simulation'
                }
                className="block h-full w-full"
            />
        </div>
    );
}