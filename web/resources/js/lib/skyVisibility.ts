import type { Locale } from './i18n';

export type HemispherePresetId = 'south' | 'equator' | 'north';

export type VisibilityStatus = 'prime' | 'visible' | 'out_of_season' | 'never_rises';

export type EquipmentTier = 'naked_eye' | 'binoculars' | 'telescope' | 'observatory';

export interface HemispherePreset {
    id: HemispherePresetId;
    latitudeDeg: number;
    label: Record<Locale, string>;
    shortLabel: Record<Locale, string>;
    reference: Record<Locale, string>;
}

export const HEMISPHERE_PRESETS: HemispherePreset[] = [
    {
        id: 'south',
        latitudeDeg: -28,
        label: { pt: 'Hemisfério Sul (−28°)', en: 'Southern Hemisphere (−28°)' },
        shortLabel: { pt: 'Sul · −28°', en: 'South · −28°' },
        reference: {
            pt: 'Referência: Sul do Brasil, Chile, África do Sul e Austrália',
            en: 'Reference: Southern Brazil, Chile, South Africa & Australia',
        },
    },
    {
        id: 'equator',
        latitudeDeg: 0,
        label: { pt: 'Faixa Equatorial (0°)', en: 'Equatorial Belt (0°)' },
        shortLabel: { pt: 'Equador · 0°', en: 'Equator · 0°' },
        reference: {
            pt: 'Referência: Norte do Brasil, Equador, Quênia e Indonésia',
            en: 'Reference: Northern Brazil, Ecuador, Kenya & Indonesia',
        },
    },
    {
        id: 'north',
        latitudeDeg: 40,
        label: { pt: 'Hemisfério Norte (+40°)', en: 'Northern Hemisphere (+40°)' },
        shortLabel: { pt: 'Norte · +40°', en: 'North · +40°' },
        reference: {
            pt: 'Referência: Europa Meridional, EUA e Japão',
            en: 'Reference: Southern Europe, United States & Japan',
        },
    },
];

export const MONTH_LABELS: Record<Locale, string[]> = {
    pt: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export interface AltitudeSample {
    hour: number; // 19..29 (24 = 00:00, 29 = 05:00)
    altitudeDeg: number;
    azimuthDeg: number;
}

export interface SkyVisibilityResult {
    status: VisibilityStatus;
    isCircumpolar: boolean;
    maxPossibleAltitudeDeg: number;
    peakAltitudeTonightDeg: number;
    peakHourTonight: number;
    azimuthAtPeakDeg: number;
    cardinalDirection: string;
    bestMonthIndex: number; // 0..11
    curve: AltitudeSample[];
}

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

function mod360(deg: number): number {
    return ((deg % 360) + 360) % 360;
}

/**
 * Ascensão Reta aproximada do Sol (em graus) para uma data calendário,
 * usando a fórmula solar de baixa precisão do USNO/Meeus (precisão < 0,02°)
 */
function getSunRightAscensionDeg(date: Date): number {
    const utcNoon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
    const jd = utcNoon / 86400000 + 2440587.5;
    const d = jd - 2451545.0;

    const meanLongitude = mod360(280.46 + 0.9856474 * d);
    const meanAnomalyRad = mod360(357.528 + 0.9856003 * d) * DEG_TO_RAD;

    const eclipticLonRad =
        mod360(
            meanLongitude +
                1.915 * Math.sin(meanAnomalyRad) +
                0.02 * Math.sin(2 * meanAnomalyRad),
        ) * DEG_TO_RAD;

    const obliquityRad = (23.439 - 0.0000004 * d) * DEG_TO_RAD;

    const raRad = Math.atan2(
        Math.cos(obliquityRad) * Math.sin(eclipticLonRad),
        Math.cos(eclipticLonRad),
    );

    return mod360(raRad * RAD_TO_DEG);
}

/**
 * Calcula altitude e azimute (0°=N, 90°=E, 180°=S, 270°=W) de um objeto
 * dado RA, Dec, latitude do observador e Tempo Sideral Local (em graus)
 */
function computeHorizontalCoords(
    raDeg: number,
    decDeg: number,
    latitudeDeg: number,
    lstDeg: number,
): { altitudeDeg: number; azimuthDeg: number } {
    const lat = latitudeDeg * DEG_TO_RAD;
    const dec = decDeg * DEG_TO_RAD;
    const hourAngle = (lstDeg - raDeg) * DEG_TO_RAD;

    const sinAlt =
        Math.sin(lat) * Math.sin(dec) +
        Math.cos(lat) * Math.cos(dec) * Math.cos(hourAngle);

    const clampedSinAlt = Math.max(-1, Math.min(1, sinAlt));
    const altitudeDeg = Math.asin(clampedSinAlt) * RAD_TO_DEG;

    const y = -Math.sin(hourAngle) * Math.cos(dec);
    const x =
        Math.sin(dec) * Math.cos(lat) -
        Math.cos(dec) * Math.sin(lat) * Math.cos(hourAngle);

    const azimuthDeg = mod360(Math.atan2(y, x) * RAD_TO_DEG);

    return { altitudeDeg, azimuthDeg };
}

export function azimuthToCardinal(azimuthDeg: number, locale: Locale): string {
    const dirs =
        locale === 'pt'
            ? ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO']
            : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

    const index = Math.round(mod360(azimuthDeg) / 45) % 8;
    return dirs[index];
}

export function formatHourLabel(hour: number): string {
    const normalized = ((hour % 24) + 24) % 24;
    const whole = Math.floor(normalized);
    const minutes = Math.round((normalized - whole) * 60);
    return `${String(whole).padStart(2, '0')}h${minutes === 0 ? '00' : String(minutes).padStart(2, '0')}`;
}

/**
 * Estima o mês em que o objeto culmina por volta das 22h locais (horário nobre)
 */
function estimateBestMonthIndex(raDeg: number): number {
    // Às 22h locais, LST ≈ RA_sol + 150° -> RA_sol ≈ RA_obj - 150°
    const targetSunRa = mod360(raDeg - 150);
    // Equinócio de março (~dia 80 do ano) tem RA_sol = 0°
    const dayOfYear = (80 + targetSunRa / 0.9856474) % 365.24;
    const monthIndex = Math.floor((dayOfYear / 365.24) * 12);
    return Math.max(0, Math.min(11, monthIndex));
}

export function evaluateSkyVisibility(
    raDeg: number,
    decDeg: number,
    date: Date,
    latitudeDeg: number,
    locale: Locale,
): SkyVisibilityResult {
    const sunRaDeg = getSunRightAscensionDeg(date);

    const maxPossibleAltitudeDeg = 90 - Math.abs(latitudeDeg - decDeg);
    const minPossibleAltitudeDeg =
        Math.asin(
            Math.max(
                -1,
                Math.min(
                    1,
                    Math.sin(latitudeDeg * DEG_TO_RAD) * Math.sin(decDeg * DEG_TO_RAD) -
                        Math.cos(latitudeDeg * DEG_TO_RAD) * Math.cos(decDeg * DEG_TO_RAD),
                ),
            ),
        ) * RAD_TO_DEG;

    const isCircumpolar = minPossibleAltitudeDeg > 0;

    // Amostra a curva das 19h às 05h a cada 30 min (21 pontos)
    const curve: AltitudeSample[] = [];
    for (let step = 0; step <= 20; step += 1) {
        const hour = 19 + step * 0.5;
        // À meia-noite solar local (hour = 24), LST = RA_sol + 180°
        const lstDeg = mod360(sunRaDeg + 180 + (hour - 24) * 15.04107);
        const { altitudeDeg, azimuthDeg } = computeHorizontalCoords(
            raDeg,
            decDeg,
            latitudeDeg,
            lstDeg,
        );
        curve.push({ hour, altitudeDeg, azimuthDeg });
    }

    // Janela principal de observação noturna: 20h às 04h (índices 2..18)
    let bestSample = curve[2];
    for (let i = 2; i <= 18; i += 1) {
        if (curve[i].altitudeDeg > bestSample.altitudeDeg) {
            bestSample = curve[i];
        }
    }

    let status: VisibilityStatus;
    if (maxPossibleAltitudeDeg <= 5) {
        status = 'never_rises';
    } else if (bestSample.altitudeDeg >= 30) {
        status = 'prime';
    } else if (bestSample.altitudeDeg >= 10) {
        status = 'visible';
    } else {
        status = 'out_of_season';
    }

    return {
        status,
        isCircumpolar,
        maxPossibleAltitudeDeg,
        peakAltitudeTonightDeg: bestSample.altitudeDeg,
        peakHourTonight: bestSample.hour,
        azimuthAtPeakDeg: bestSample.azimuthDeg,
        cardinalDirection: azimuthToCardinal(bestSample.azimuthDeg, locale),
        bestMonthIndex: estimateBestMonthIndex(raDeg),
        curve,
    };
}

export function getEquipmentHint(
    apparentMagnitude: number | null,
    locale: Locale,
): { tier: EquipmentTier; label: string } {
    if (apparentMagnitude === null || !Number.isFinite(apparentMagnitude)) {
        return {
            tier: 'observatory',
            label: locale === 'pt' ? 'Observatório / rádio' : 'Observatory / radio',
        };
    }

    if (apparentMagnitude <= 5.5) {
        return {
            tier: 'naked_eye',
            label: locale === 'pt' ? 'Olho nu' : 'Naked eye',
        };
    }

    if (apparentMagnitude <= 9.5) {
        return {
            tier: 'binoculars',
            label: locale === 'pt' ? 'Binóculo' : 'Binoculars',
        };
    }

    if (apparentMagnitude <= 13.5) {
        return {
            tier: 'telescope',
            label: locale === 'pt' ? 'Telescópio amador' : 'Backyard telescope',
        };
    }

    return {
        tier: 'observatory',
        label: locale === 'pt' ? 'Longa exposição / obs.' : 'Deep-sky / observatory',
    };
}