import type { Locale } from './i18n';
import type { CelestialObject } from '../types/domain';

export const SOLAR_RADIUS_KM = 695_700;
export const SOLAR_DIAMETER_KM = SOLAR_RADIUS_KM * 2;
export const EARTH_RADIUS_KM = 6_371;
export const EARTH_DIAMETER_KM = EARTH_RADIUS_KM * 2;
export const KM_PER_AU = 149_597_870.7;
export const KM_PER_LY = 9.460_730_472_580_8e12;
export const SPEED_OF_LIGHT_KM_S = 299_792.458;
export const SCHWARZSCHILD_KM_PER_SOLAR_MASS = 2.953_25;
export const SOLAR_TEMP_K = 5_778;

export type DiameterSource =
    | 'diameter_ly'
    | 'diameter_km'
    | 'radius_earth'
    | 'radius_solar'
    | 'horizon'
    | 'horizon_derived'
    | 'stefan_boltzmann';
    

export interface PhysicalDiameter {
    km: number;
    source: DiameterSource;
}

export interface ComparisonPreset {
    id: string;
    slugA: string;
    slugB: string;
    label: Record<Locale, string>;
}

export const COMPARISON_PRESETS: ComparisonPreset[] = [
    {
        id: 'sun-stephenson',
        slugA: 'sun',
        slugB: 'stephenson-2-18',
        label: { pt: 'Sol × Stephenson 2-18', en: 'Sun × Stephenson 2-18' },
    },
    {
        id: 'belt-stars',
        slugA: 'alnitak',
        slugB: 'alnilam',
        label: { pt: 'Alnitak × Alnilam', en: 'Alnitak × Alnilam' },
    },
    {
        id: 'black-holes',
        slugA: 'sagittarius-a-star',
        slugB: 'm87-virgo-a',
        label: { pt: 'Sgr A* × M87*', en: 'Sgr A* × M87*' },
    },
    {
        id: 'hypergiant-ultramassive',
        slugA: 'stephenson-2-18',
        slugB: 'phoenix-a',
        label: { pt: 'Stephenson 2-18 × Phoenix A', en: 'Stephenson 2-18 × Phoenix A' },
    },
    {
        id: 'nebulae',
        slugA: 'm42-orion-nebula',
        slugB: 'ngc-3372-carina-nebula',
        label: { pt: 'Órion × Carina', en: 'Orion × Carina' },
    },
    {
        id: 'galaxies',
        slugA: 'm51-whirlpool-galaxy',
        slugB: 'm31-andromeda-galaxy',
        label: { pt: 'Redemoinho × Andrômeda', en: 'Whirlpool × Andromeda' },
    },
];

export function readMetric(
    metrics: Record<string, unknown> | null | undefined,
    key: string,
): number | null {
    if (!metrics) return null;
    const raw = metrics[key];
    if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
    if (typeof raw === 'string' && raw.trim() !== '') {
        const parsed = Number(raw);
        return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
}

/**
 * Extrai ou deriva o diâmetro físico (em km) de um objeto do catálogo.
 * - `diameter_ly`: nebulosas, galáxias, aglomerados e remanescentes
 * - `radius_solar`: estrelas com raio medido
 * - `schwarzschild_radius_km`: diâmetro do horizonte de eventos (2 × Rs)
 * - Quasares / buracos negros com `mass_solar`: 2 × Rs via massa
 * - Estrelas sem raio explícito com `luminosity_solar` + `surface_temp_k`: Stefan-Boltzmann
 */
export function resolveDiameter(
    object: Pick<CelestialObject, 'object_type' | 'physical_metrics'>,
): PhysicalDiameter | null {
    const m = object.physical_metrics;

    const diameterLy = readMetric(m, 'diameter_ly');
    if (diameterLy && diameterLy > 0) {
        return { km: diameterLy * KM_PER_LY, source: 'diameter_ly' };
    }

    const diameterKm = readMetric(m, 'diameter_km');
    if (diameterKm && diameterKm > 0) {
        return { km: diameterKm, source: 'diameter_km' };
    }

    const radiusEarth = readMetric(m, 'radius_earth');
    if (radiusEarth && radiusEarth > 0) {
        return { km: radiusEarth * EARTH_DIAMETER_KM, source: 'radius_earth' };
    }

    const radiusSolar = readMetric(m, 'radius_solar');
    if (radiusSolar && radiusSolar > 0) {
        return { km: radiusSolar * SOLAR_DIAMETER_KM, source: 'radius_solar' };
    }

    const rsKm = readMetric(m, 'schwarzschild_radius_km');
    if (rsKm && rsKm > 0) {
        return { km: rsKm * 2, source: 'horizon' };
    }

    const massSolar = readMetric(m, 'mass_solar');
    if (
        (object.object_type === 'black_hole' || object.object_type === 'quasar') &&
        massSolar &&
        massSolar > 0
    ) {
        return {
            km: massSolar * SCHWARZSCHILD_KM_PER_SOLAR_MASS * 2,
            source: 'horizon_derived',
        };
    }

    const lumSolar = readMetric(m, 'luminosity_solar');
    const tempK = readMetric(m, 'surface_temp_k');
    if (object.object_type === 'star' && lumSolar && lumSolar > 0 && tempK && tempK > 0) {
        const radiusInSuns = Math.sqrt(lumSolar) * (SOLAR_TEMP_K / tempK) ** 2;
        return { km: radiusInSuns * SOLAR_DIAMETER_KM, source: 'stefan_boltzmann' };
    }

    return null;
}

export function diameterSourceLabel(source: DiameterSource, locale: Locale): string {
    const labels: Record<DiameterSource, Record<Locale, string>> = {
        diameter_ly: { pt: 'Diâmetro físico', en: 'Physical diameter' },
        radius_solar: { pt: 'Diâmetro estelar (2R)', en: 'Stellar diameter (2R)' },
        horizon: { pt: 'Horizonte de eventos (2Rₛ)', en: 'Event horizon (2Rₛ)' },
        horizon_derived: {
            pt: 'Horizonte estimado pela massa (2Rₛ)',
            en: 'Mass-derived event horizon (2Rₛ)',
        },
        stefan_boltzmann: {
            pt: 'Diâmetro estelar (Stefan-Boltzmann)',
            en: 'Stellar diameter (Stefan-Boltzmann)',
        },
        diameter_km: { pt: 'Diâmetro físico (km)', en: 'Physical diameter (km)' },
        radius_earth: { pt: 'Diâmetro planetário (2R⊕)', en: 'Planetary diameter (2R⊕)' },
    };
    return labels[source][locale];
}

export function formatCompactNumber(value: number, locale: Locale, maxDecimals = 1): string {
    const tag = locale === 'pt' ? 'pt-BR' : 'en-US';
    const abs = Math.abs(value);

    if (abs >= 1e12) {
        const unit = locale === 'pt' ? 'tri' : 'T';
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: maxDecimals }).format(value / 1e12)} ${unit}`;
    }
    if (abs >= 1e9) {
        const unit = locale === 'pt' ? 'bi' : 'B';
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: maxDecimals }).format(value / 1e9)} ${unit}`;
    }
    if (abs >= 1e6) {
        const unit = locale === 'pt' ? 'mi' : 'M';
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: maxDecimals }).format(value / 1e6)} ${unit}`;
    }

    return new Intl.NumberFormat(tag, {
        maximumFractionDigits: abs >= 100 ? 0 : maxDecimals,
    }).format(value);
}

export function formatDiameter(km: number, locale: Locale): string {
    const tag = locale === 'pt' ? 'pt-BR' : 'en-US';

    if (km >= 0.05 * KM_PER_LY) {
        const ly = km / KM_PER_LY;
        const unit = locale === 'pt' ? 'anos-luz' : 'ly';
        return `${formatCompactNumber(ly, locale, ly < 10 ? 2 : 1)} ${unit}`;
    }

    if (km >= 2 * KM_PER_AU) {
        const au = km / KM_PER_AU;
        const unit = locale === 'pt' ? 'UA' : 'AU';
        return `${formatCompactNumber(au, locale, 1)} ${unit}`;
    }

    const solarDiameters = km / SOLAR_DIAMETER_KM;
    if (solarDiameters >= 0.5) {
        return `${new Intl.NumberFormat(tag, {
            maximumFractionDigits: solarDiameters >= 100 ? 0 : 1,
        }).format(solarDiameters)} D☉`;
    }

    return `${formatCompactNumber(km, locale, 1)} km`;
}

export function formatRatio(ratio: number, locale: Locale): string {
    if (!Number.isFinite(ratio) || ratio <= 0) return '—';
    const tag = locale === 'pt' ? 'pt-BR' : 'en-US';

    if (ratio >= 1e12) {
        const exp = Math.floor(Math.log10(ratio));
        const mantissa = ratio / 10 ** exp;
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(mantissa)}×10^${exp}`;
    }

    if (ratio >= 1e6) {
        return `${formatCompactNumber(ratio, locale, 1)}×`;
    }

    if (ratio >= 100) {
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 0 }).format(ratio)}×`;
    }

    if (ratio >= 10) {
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(ratio)}×`;
    }

    return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 2 }).format(ratio)}×`;
}

export function formatLightCrossingTime(km: number, locale: Locale): string {
    const seconds = km / SPEED_OF_LIGHT_KM_S;
    const tag = locale === 'pt' ? 'pt-BR' : 'en-US';

    if (seconds < 90) {
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(seconds)} s`;
    }

    const minutes = seconds / 60;
    if (minutes < 90) {
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(minutes)} min`;
    }

    const hours = minutes / 60;
    if (hours < 48) {
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(hours)} h`;
    }

    const days = hours / 24;
    if (days < 365.25) {
        const unit = locale === 'pt' ? 'dias' : 'days';
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(days)} ${unit}`;
    }

    const years = days / 365.25;
    const unit = locale === 'pt' ? 'anos' : 'yr';
    return `${formatCompactNumber(years, locale, years < 10 ? 2 : 1)} ${unit}`;
}

export function formatDistanceLy(ly: number, locale: Locale): string {
    if (ly < 0.001) {
        // Ex.: Sol (~8,3 min-luz)
        const minutes = ly * 365.25 * 24 * 60;
        const tag = locale === 'pt' ? 'pt-BR' : 'en-US';
        const unit = locale === 'pt' ? 'min-luz' : 'light-min';
        return `${new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(minutes)} ${unit}`;
    }

    const unit = locale === 'pt' ? 'anos-luz' : 'ly';
    return `${formatCompactNumber(ly, locale, ly < 100 ? 1 : 1)} ${unit}`;
}

/**
 * Calcula os diâmetros visuais (em px) dos dois círculos no palco darkroom.
 * - `linear`: proporção real (o menor pode ficar sub-pixel e dispara `subpixelWarning`)
 * - `log`: escala log10 relativa, mantendo ambos legíveis mesmo em diferenças de 10^9×
 */
export function computeVisualSizes(
    kmA: number,
    kmB: number,
    mode: 'linear' | 'log',
    maxPx = 220,
): { pxA: number; pxB: number; subpixelSide: 'a' | 'b' | null } {
    const maxKm = Math.max(kmA, kmB);
    const minKm = Math.min(kmA, kmB);
    const ratio = maxKm / minKm;

    if (mode === 'linear') {
        const rawA = (kmA / maxKm) * maxPx;
        const rawB = (kmB / maxKm) * maxPx;

        const subpixelSide =
            rawA < 6 ? 'a' : rawB < 6 ? 'b' : null;

        return {
            pxA: Math.max(4, rawA),
            pxB: Math.max(4, rawB),
            subpixelSide,
        };
    }

    // Escala logarítmica baseada em ordens de grandeza (decades)
    const decades = Math.log10(Math.max(1, ratio));
    const minPx = Math.max(24, maxPx / (1 + decades * 1.15));

    if (kmA >= kmB) {
        return { pxA: maxPx, pxB: minPx, subpixelSide: null };
    }
    return { pxA: minPx, pxB: maxPx, subpixelSide: null };
}