import type { CelestialObjectType, LocalizedText, SpectralBand } from '../types/domain';

export type Locale = 'pt' | 'en';

export interface SharedPageProps {
    locale: Locale;
    [key: string]: unknown;
}

export function pickLocale(
    value: LocalizedText | null | undefined,
    locale: Locale,
    fallback = '',
): string {
    if (!value) return fallback;
    return value[locale] || value.pt || value.en || fallback;
}

export const OBJECT_TYPE_LABELS: Record<CelestialObjectType, LocalizedText> = {
    nebula: { pt: 'Nebulosa', en: 'Nebula' },
    supernova_remnant: { pt: 'Remanescente de supernova', en: 'Supernova remnant' },
    star: { pt: 'Estrela', en: 'Star' },
    black_hole: { pt: 'Buraco negro', en: 'Black hole' },
    galaxy: { pt: 'Galáxia', en: 'Galaxy' },
    star_cluster: { pt: 'Aglomerado estelar', en: 'Star cluster' },
};

export const SPECTRAL_BAND_LABELS: Record<SpectralBand, LocalizedText> = {
    optical: { pt: 'Óptico', en: 'Optical' },
    infrared: { pt: 'Infravermelho', en: 'Infrared' },
    xray: { pt: 'Raios-X', en: 'X-ray' },
    radio: { pt: 'Rádio', en: 'Radio' },
    ultraviolet: { pt: 'Ultravioleta', en: 'Ultraviolet' },
    composite: { pt: 'Composto', en: 'Composite' },
};

export const METRIC_LABELS: Record<string, LocalizedText> = {
    diameter_ly: { pt: 'Diâmetro (anos-luz)', en: 'Diameter (light-years)' },
    mass_solar: { pt: 'Massa (M☉)', en: 'Mass (M☉)' },
    age_myr: { pt: 'Idade (Ma)', en: 'Age (Myr)' },
    radius_solar: { pt: 'Raio (R☉)', en: 'Radius (R☉)' },
    surface_temp_k: { pt: 'Temperatura efetiva (K)', en: 'Effective temp (K)' },
    luminosity_solar: { pt: 'Luminosidade (L☉)', en: 'Luminosity (L☉)' },
    schwarzschild_radius_km: { pt: 'Raio de Schwarzschild (km)', en: 'Schwarzschild radius (km)' },
};

export function formatNumber(value: unknown, locale: Locale): string {
    if (typeof value !== 'number') return String(value ?? '—');
    return new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
        maximumFractionDigits: 2,
    }).format(value);
}