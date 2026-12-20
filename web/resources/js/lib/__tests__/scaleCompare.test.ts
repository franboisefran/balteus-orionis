import { describe, expect, it } from 'vitest';
import {
    EARTH_DIAMETER_KM,
    KM_PER_LY,
    SCHWARZSCHILD_KM_PER_SOLAR_MASS,
    SOLAR_DIAMETER_KM,
    formatCompactNumber,
    formatDiameter,
    formatRatio,
    readMetric,
    resolveDiameter,
} from '../scaleCompare';

describe('scaleCompare', () => {
    it('reads numeric and numeric-string metrics safely', () => {
        expect(readMetric({ diameter_km: 12_742 }, 'diameter_km')).toBe(12_742);
        expect(readMetric({ diameter_km: '3474' }, 'diameter_km')).toBe(3474);
        expect(readMetric({ diameter_km: '' }, 'diameter_km')).toBeNull();
        expect(readMetric(null, 'diameter_km')).toBeNull();
    });

    it('resolves physical diameters across all astronomical sources', () => {
        // 1. Galáxia em anos-luz
        const galaxy = resolveDiameter({
            object_type: 'galaxy',
            physical_metrics: { diameter_ly: 100_000 },
        });
        expect(galaxy).toEqual({ km: 100_000 * KM_PER_LY, source: 'diameter_ly' });

        // 2. Pulsar / corpo em km
        const pulsar = resolveDiameter({
            object_type: 'pulsar',
            physical_metrics: { diameter_km: 20 },
        });
        expect(pulsar).toEqual({ km: 20, source: 'diameter_km' });

        // 3. Exoplaneta em raios terrestres
        const exoplanet = resolveDiameter({
            object_type: 'exoplanet',
            physical_metrics: { radius_earth: 2 },
        });
        expect(exoplanet).toEqual({ km: 2 * EARTH_DIAMETER_KM, source: 'radius_earth' });

        // 4. Estrela com raio solar explícito
        const star = resolveDiameter({
            object_type: 'star',
            physical_metrics: { radius_solar: 10 },
        });
        expect(star).toEqual({ km: 10 * SOLAR_DIAMETER_KM, source: 'radius_solar' });

        // 5. Buraco negro com raio de Schwarzschild explícito
        const bh = resolveDiameter({
            object_type: 'black_hole',
            physical_metrics: { schwarzschild_radius_km: 62.6 },
        });
        expect(bh).toEqual({ km: 125.2, source: 'horizon' });

        // 6. Quasar derivando horizonte pela massa
        const quasar = resolveDiameter({
            object_type: 'quasar',
            physical_metrics: { mass_solar: 1_000_000 },
        });
        expect(quasar?.source).toBe('horizon_derived');
        expect(quasar?.km).toBeCloseTo(1_000_000 * SCHWARZSCHILD_KM_PER_SOLAR_MASS * 2, 2);

        // 7. Estrela derivando raio via Stefan–Boltzmann (1 L☉ e 5778 K = 1 D☉)
        const sunLike = resolveDiameter({
            object_type: 'star',
            physical_metrics: { luminosity_solar: 1, surface_temp_k: 5_778 },
        });
        expect(sunLike?.source).toBe('stefan_boltzmann');
        expect(sunLike?.km).toBeCloseTo(SOLAR_DIAMETER_KM, 0);
    });

    it('returns null when metrics cannot derive a diameter', () => {
        expect(
            resolveDiameter({ object_type: 'nebula', physical_metrics: { age_myr: 10 } }),
        ).toBeNull();
    });

    it('formats diameters cleanly from km to D☉, AU, and light-years', () => {
        expect(formatDiameter(20, 'pt')).toBe('20 km');
        expect(formatDiameter(SOLAR_DIAMETER_KM, 'en')).toBe('1 D☉');
        expect(formatDiameter(10 * KM_PER_LY, 'pt')).toContain('anos-luz');
        expect(formatDiameter(10 * KM_PER_LY, 'en')).toContain('ly');
    });

    it('formats compact numbers and ratios across orders of magnitude', () => {
        expect(formatCompactNumber(2_500_000_000, 'pt')).toBe('2,5 bi');
        expect(formatCompactNumber(2_500_000_000, 'en')).toBe('2.5 B');
        expect(formatRatio(0, 'en')).toBe('—');
        expect(formatRatio(1.5, 'en')).toBe('1.5×');
        expect(formatRatio(1e14, 'en')).toContain('×10^14');
    });
});