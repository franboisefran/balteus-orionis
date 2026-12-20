import type { Locale } from './i18n';
import type { CelestialObjectType } from '../types/domain';

export type SkyRegionId = 'all' | 'orion' | 'galactic' | 'south' | 'north';

export interface SkyRegion {
    id: SkyRegionId;
    label: Record<Locale, string>;
    raMinDeg: number;
    raMaxDeg: number;
    decMinDeg: number;
    decMaxDeg: number;
    raStepHours: number;
    decStepDeg: number;
}

export const SKY_REGIONS: SkyRegion[] = [
    {
        id: 'all',
        label: { pt: 'Céu inteiro', en: 'All-sky' },
        raMinDeg: 0,
        raMaxDeg: 360,
        decMinDeg: -90,
        decMaxDeg: 90,
        raStepHours: 3,
        decStepDeg: 30,
    },
    {
        id: 'orion',
        label: { pt: 'Órion & Cinturão', en: 'Orion & Belt' },
        raMinDeg: 52.5, // 03h30
        raMaxDeg: 112.5, // 07h30
        decMinDeg: -22,
        decMaxDeg: 30,
        raStepHours: 1,
        decStepDeg: 10,
    },
    {
        id: 'galactic',
        label: { pt: 'Centro Galáctico & Sul', en: 'Galactic Center & South' },
        raMinDeg: 142.5, // 09h30
        raMaxDeg: 292.5, // 19h30
        decMinDeg: -72,
        decMaxDeg: 12,
        raStepHours: 2,
        decStepDeg: 15,
    },
    {
        id: 'south',
        label: { pt: 'Céu Austral (Dec ≤ 0°)', en: 'Southern Sky (Dec ≤ 0°)' },
        raMinDeg: 0,
        raMaxDeg: 360,
        decMinDeg: -90,
        decMaxDeg: 15,
        raStepHours: 3,
        decStepDeg: 15,
    },
    {
        id: 'north',
        label: { pt: 'Céu Boreal (Dec ≥ 0°)', en: 'Northern Sky (Dec ≥ 0°)' },
        raMinDeg: 0,
        raMaxDeg: 360,
        decMinDeg: -15,
        decMaxDeg: 90,
        raStepHours: 3,
        decStepDeg: 15,
    },
];

export const OBJECT_TYPE_COLORS: Record<CelestialObjectType, string> = {
    star: '#FDE68A',
    star_system: '#FBBF24',
    nebula: '#E84A7F',
    supernova_remnant: '#FB7185',
    star_cluster: '#38BDF8',
    galaxy: '#C084FC',
    black_hole: '#3CE8B5',
    quasar: '#60A5FA',
    pulsar: '#22D3EE',
    exoplanet: '#34D399',
    galaxy_cluster: '#A78BFA',
    white_dwarf: '#E2E8F0',
    brown_dwarf: '#F97316',
    solar_body: '#FACC15',
};

export interface ConstellationAsterism {
    id: string;
    name: Record<Locale, string>;
    labelRaDeg: number;
    labelDecDeg: number;
    highlight?: boolean;
    /** Segmentos [[ra1, dec1], [ra2, dec2]] em graus J2000 */
    segments: Array<[[number, number], [number, number]]>;
}

/**
 * Asterismos reais em J2000 (nenhum cruza RA 0h/24h para evitar quebras na projeção)
 */
export const CONSTELLATION_ASTERISMS: ConstellationAsterism[] = [
    {
        id: 'orion',
        name: { pt: 'ÓRION', en: 'ORION' },
        labelRaDeg: 83.5,
        labelDecDeg: 11.8,
        highlight: true,
        segments: [
            // Ombros: Betelgeuse -> Bellatrix
            [[88.79, 7.41], [81.28, 6.35]],
            // Tronco superior até o Cinturão
            [[88.79, 7.41], [85.19, -1.94]], // Betelgeuse -> Alnitak
            [[81.28, 6.35], [83.00, -0.30]], // Bellatrix -> Mintaka
            // Cinturão de Órion (δ · ε · ζ)
            [[83.00, -0.30], [84.05, -1.20]], // Mintaka -> Alnilam
            [[84.05, -1.20], [85.19, -1.94]], // Alnilam -> Alnitak
            // Pernas: Cinturão -> Rigel & Saiph
            [[83.00, -0.30], [78.63, -8.20]], // Mintaka -> Rigel
            [[85.19, -1.94], [86.94, -9.67]], // Alnitak -> Saiph
            [[78.63, -8.20], [86.94, -9.67]], // Rigel -> Saiph
        ],
    },
    {
        id: 'crux',
        name: { pt: 'CRUZEIRO DO SUL', en: 'CRUX' },
        labelRaDeg: 187.5,
        labelDecDeg: -66.5,
        segments: [
            [[186.65, -63.10], [187.79, -57.11]], // Acrux -> Gacrux
            [[191.93, -59.69], [183.79, -58.75]], // Mimosa -> Imai
        ],
    },
    {
        id: 'scorpius',
        name: { pt: 'ESCORPIÃO', en: 'SCORPIUS' },
        labelRaDeg: 253,
        labelDecDeg: -33,
        segments: [
            [[241.36, -19.81], [240.08, -22.62]], // Graffias -> Dschubba
            [[240.08, -22.62], [239.71, -26.11]], // Dschubba -> Pi Sco
            [[240.08, -22.62], [247.35, -26.43]], // Dschubba -> Antares
            [[247.35, -26.43], [252.54, -34.29]], // Antares -> Epsilon Sco
            [[252.54, -34.29], [258.04, -43.24]], // -> Eta Sco
            [[258.04, -43.24], [264.33, -42.99]], // -> Sargas
            [[264.33, -42.99], [263.40, -37.10]], // -> Shaula
        ],
    },
    {
        id: 'cygnus',
        name: { pt: 'CISNE', en: 'CYGNUS' },
        labelRaDeg: 306,
        labelDecDeg: 47.5,
        segments: [
            [[310.36, 45.28], [305.56, 40.26]], // Deneb -> Sadr
            [[305.56, 40.26], [292.68, 27.96]], // Sadr -> Albireo
            [[296.24, 45.13], [305.56, 40.26]], // Delta Cyg -> Sadr
            [[305.56, 40.26], [311.55, 33.97]], // Sadr -> Gienah
        ],
    },
    {
        id: 'canis-major',
        name: { pt: 'CÃO MAIOR', en: 'CANIS MAJOR' },
        labelRaDeg: 103.5,
        labelDecDeg: -26,
        segments: [
            [[101.29, -16.72], [95.67, -17.96]], // Sirius -> Mirzam
            [[101.29, -16.72], [107.10, -26.39]], // Sirius -> Wezen
            [[107.10, -26.39], [104.66, -28.97]], // Wezen -> Adhara
            [[107.10, -26.39], [111.02, -29.30]], // Wezen -> Aludra
        ],
    },
    {
        id: 'taurus',
        name: { pt: 'TOURO', en: 'TAURUS' },
        labelRaDeg: 67,
        labelDecDeg: 21,
        segments: [
            [[68.98, 16.51], [67.15, 15.63]], // Aldebaran -> Hyades V
            [[67.15, 15.63], [64.95, 15.63]],
            [[64.95, 15.63], [67.17, 19.18]],
            [[68.98, 16.51], [84.41, 21.14]], // -> Tianguan
            [[67.17, 19.18], [81.57, 28.61]], // -> Elnath
        ],
    },
    {
        id: 'ursa-major',
        name: { pt: 'URSA MAIOR', en: 'URSA MAJOR' },
        labelRaDeg: 186,
        labelDecDeg: 63,
        segments: [
            [[165.93, 61.75], [165.46, 56.38]], // Dubhe -> Merak
            [[165.46, 56.38], [178.46, 53.69]], // Merak -> Phecda
            [[178.46, 53.69], [183.86, 57.03]], // Phecda -> Megrez
            [[183.86, 57.03], [165.93, 61.75]], // Megrez -> Dubhe
            [[183.86, 57.03], [193.51, 55.96]], // Megrez -> Alioth
            [[193.51, 55.96], [200.98, 54.93]], // Alioth -> Mizar
            [[200.98, 54.93], [206.89, 49.31]], // Mizar -> Alkaid
        ],
    },
    {
        id: 'cassiopeia',
        name: { pt: 'CASSIOPEIA', en: 'CASSIOPEIA' },
        labelRaDeg: 15,
        labelDecDeg: 65,
        segments: [
            [[2.29, 59.15], [10.13, 56.54]], // Caph -> Schedar
            [[10.13, 56.54], [14.18, 60.72]], // Schedar -> Gamma Cas
            [[14.18, 60.72], [21.45, 60.24]], // Gamma Cas -> Ruchbah
            [[21.45, 60.24], [28.60, 63.67]], // Ruchbah -> Segin
        ],
    },
];

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

/**
 * Gera a curva exata do plano galáctico (b = 0°) em coordenadas equatoriais J2000
 * Polo Norte Galáctico: RA = 192.85948°, Dec = +27.12825°
 */
export function computeGalacticPlanePoints(stepDeg = 3): Array<[number, number]> {
    const raG = 192.85948 * DEG2RAD;
    const tanDecG = Math.tan(27.12825 * DEG2RAD);
    const points: Array<[number, number]> = [];

    for (let ra = 0; ra <= 360; ra += stepDeg) {
        const decRad = Math.atan(-Math.cos(ra * DEG2RAD - raG) / tanDecG);
        points.push([ra, decRad * RAD2DEG]);
    }
    return points;
}

/**
 * Gera a curva exata da eclíptica (obliquidade ε = 23.4393°)
 */
export function computeEclipticPoints(stepDeg = 4): Array<[number, number]> {
    const tanEps = Math.tan(23.4393 * DEG2RAD);
    const points: Array<[number, number]> = [];

    for (let ra = 0; ra <= 360; ra += stepDeg) {
        const decRad = Math.atan(tanEps * Math.sin(ra * DEG2RAD));
        points.push([ra, decRad * RAD2DEG]);
    }
    return points;
}

/**
 * Formata Ascensão Reta em graus para "05h 35m 17s"
 */
export function formatRaHms(raDeg: number): string {
    const norm = ((raDeg % 360) + 360) % 360;
    const totalSeconds = Math.round((norm / 15) * 3600) % 86400;
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

/**
 * Formata Declinação em graus para "−05° 23′"
 */
export function formatDecDms(decDeg: number): string {
    const sign = decDeg < 0 ? '−' : '+';
    const totalMinutes = Math.round(Math.abs(decDeg) * 60);
    const d = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return `${sign}${String(d).padStart(2, '0')}° ${String(m).padStart(2, '0')}′`;
}

/**
 * Calcula o raio do marcador na carta a partir da magnitude aparente
 */
export function computeMarkerRadius(magnitude: number | null, zoomed: boolean): number {
    const base = zoomed ? 1.25 : 1;
    if (magnitude === null || !Number.isFinite(magnitude)) return 4.6 * base;
    if (magnitude <= 0.5) return 6.4 * base;
    if (magnitude <= 2.5) return 5.5 * base;
    if (magnitude <= 6.0) return 4.6 * base;
    if (magnitude <= 10.0) return 3.9 * base;
    return 3.4 * base;
}