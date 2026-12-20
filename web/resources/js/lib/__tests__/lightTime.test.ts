import { describe, expect, it } from 'vitest';
import {
    analyzeLightTime,
    computeTimelinePercent,
    formatDepartureShort,
    getEraForDistance,
} from '../lightTime';

describe('lightTime', () => {
    it('keeps timeline positions strictly increasing from Moon to distant quasars', () => {
        const distances = [
            0.0000000406, // Lua (~1,28 s)
            0.0000158, // Sol (~8,3 min)
            0.00061, // Plutão (~5,3 h)
            4.25, // Proxima b
            1_350, // Órion
            2_537_000, // Andrômeda
            10_400_000_000, // TON 618
        ];

        const percents = distances.map((d) => computeTimelinePercent(d));
        for (let i = 1; i < percents.length; i++) {
            expect(percents[i]).toBeGreaterThan(percents[i - 1]);
        }
        expect(percents[0]).toBeGreaterThanOrEqual(2);
        expect(percents[percents.length - 1]).toBeLessThanOrEqual(100);
    });

    it('formats Solar System light-travel times in seconds, minutes, and hours', () => {
        expect(formatDepartureShort(0.0000000406, 2026, 'pt')).toMatch(/s$/);
        expect(formatDepartureShort(0.0000158, 2026, 'pt')).toMatch(/min$/);
        expect(formatDepartureShort(0.00061, 2026, 'en')).toMatch(/h ago$/);
    });

    it('analyzes Solar System and cosmological epochs accurately', () => {
        const moon = analyzeLightTime(0.0000000406, 2026, 'pt');
        expect(moon.beforeEarth).toBe(false);
        expect(moon.isCosmological).toBe(false);
        expect(moon.earthTitle).toContain('piscar');

        const pluto = analyzeLightTime(0.00061, 2026, 'en');
        expect(pluto.beforeEarth).toBe(false);
        expect(pluto.earthTitle.toLowerCase()).toContain('hours');

        const primordial = analyzeLightTime(13_030_000_000, 2026, 'en');
        expect(primordial.beforeEarth).toBe(true);
        expect(primordial.isCosmological).toBe(true);
        expect(getEraForDistance(13_030_000_000).id).toBe('before_earth');
    });
});