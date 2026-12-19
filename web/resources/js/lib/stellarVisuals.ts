import type { CSSProperties } from 'react';

export const BLACK_HOLE_CORE_HEX = '#05070C';
export const BLACK_HOLE_RING_HEX = '#FF8A2B';

interface StageVisualInput {
    color_hex: string;
    surface_temp_k?: number | null;
}

export function isBlackHoleStage(stage: StageVisualInput): boolean {
    if (stage.surface_temp_k === 0) {
        return true;
    }

    const hex = stage.color_hex.replace('#', '');
    if (hex.length !== 6) {
        return false;
    }

    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    return luminance < 0.18;
}

export function getStageDotStyle(
    stage: StageVisualInput,
    options: { glowPx?: number; ringWidthPx?: number; withGlow?: boolean } = {},
): CSSProperties {
    const { glowPx = 12, ringWidthPx = 1.5, withGlow = true } = options;

    if (isBlackHoleStage(stage)) {
        return {
            backgroundColor: BLACK_HOLE_CORE_HEX,
            border: `${ringWidthPx}px solid ${BLACK_HOLE_RING_HEX}`,
            boxShadow: withGlow
                ? `0 0 ${glowPx}px rgba(255, 138, 43, 0.8), inset 0 0 ${Math.round(glowPx / 3)}px rgba(255, 138, 43, 0.35)`
                : undefined,
        };
    }

    return {
        backgroundColor: stage.color_hex,
        boxShadow: withGlow ? `0 0 ${glowPx}px ${stage.color_hex}75` : undefined,
    };
}