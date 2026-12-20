import type { Locale } from './i18n';
import type { SpectralBand, SpectralLayer } from '../types/domain';

export interface SpectralBandMeta {
    label: Record<Locale, string>;
    colorHex: string;
    badgeClass: string;
    reveals: Record<Locale, string>;
}

export const SPECTRAL_BAND_META: Record<SpectralBand, SpectralBandMeta> = {
    optical: {
        label: { pt: 'Óptico', en: 'Optical' },
        colorHex: '#60A5FA',
        badgeClass: 'border-cobalt/70 bg-cobalt/15 text-cobalt',
        reveals: {
            pt: 'Luz visível de estrelas e gás ionizado — mas bloqueada por nuvens densas de poeira',
            en: 'Visible starlight and ionized gas — easily blocked by dense dust lanes',
        },
    },
    infrared: {
        label: { pt: 'Infravermelho', en: 'Infrared' },
        colorHex: '#E84A7F',
        badgeClass: 'border-raspberry/70 bg-raspberry/15 text-raspberry',
        reveals: {
            pt: 'Atravessa a poeira interestelar para revelar estrelas ocultas, protoestrelas e filamentos aquecidos',
            en: 'Pierces interstellar dust to expose hidden stars, protostars, and warm glowing filaments',
        },
    },
    radio: {
        label: { pt: 'Rádio', en: 'Radio' },
        colorHex: '#3CE8B5',
        badgeClass: 'border-emerald/70 bg-emerald/15 text-emerald',
        reveals: {
            pt: 'Capta plasma magnetizado, jatos relativísticos, remanescentes de supernova e gás frio',
            en: 'Traces magnetized plasma, relativistic jets, supernova remnants, and cold gas',
        },
    },
    xray: {
        label: { pt: 'Raios X', en: 'X-Ray' },
        colorHex: '#C084FC',
        badgeClass: 'border-ink bg-ink/10 text-ink',
        reveals: {
            pt: 'Registra gás a milhões de kelvins, ondas de choque extremas e discos de acreção',
            en: 'Captures million-kelvin gas, extreme shock waves, and accretion disks',
        },
    },
    ultraviolet: {
        label: { pt: 'Ultravioleta', en: 'Ultraviolet' },
        colorHex: '#818CF8',
        badgeClass: 'border-cobalt/70 bg-cobalt/15 text-cobalt',
        reveals: {
            pt: 'Destaca estrelas jovens muito quentes (tipos O e B) e regiões de formação estelar recente',
            en: 'Highlights hot young O/B stars and sites of recent star formation',
        },
    },
    composite: {
        label: { pt: 'Composta', en: 'Composite' },
        colorHex: '#F59E0B',
        badgeClass: 'border-amber-ink/70 bg-amber/15 text-amber-ink',
        reveals: {
            pt: 'Combinação de múltiplas faixas para conectar estrutura fria, poeira e fontes de alta energia',
            en: 'Multi-band blend connecting cold structure, dust, and high-energy sources',
        },
    },
};

export interface LightboxPreset {
    slug: string;
    label: Record<Locale, string>;
    hint: Record<Locale, string>;
}

export const LIGHTBOX_PRESETS: LightboxPreset[] = [
    {
        slug: 'm42-orion-nebula',
        label: { pt: 'Nebulosa de Órion (M42)', en: 'Orion Nebula (M42)' },
        hint: { pt: 'Poeira × berçário estelar', en: 'Dust × stellar nursery' },
    },
    {
        slug: 'ic434-horsehead-nebula',
        label: { pt: 'Cabeça de Cavalo (IC 434)', en: 'Horsehead (IC 434)' },
        hint: { pt: 'Silhueta escura × IV', en: 'Dark silhouette × IR' },
    },
    {
        slug: 'm1-crab-nebula',
        label: { pt: 'Caranguejo (M1)', en: 'Crab Nebula (M1)' },
        hint: { pt: 'Filamentos × rádio', en: 'Filaments × radio' },
    },
    {
        slug: 'm31-andromeda-galaxy',
        label: { pt: 'Andrômeda (M31)', en: 'Andromeda (M31)' },
        hint: { pt: 'Estrelas × anéis de poeira', en: 'Stars × dust rings' },
    },
    {
        slug: 'm87-virgo-a',
        label: { pt: 'M87 (Virgo A)', en: 'M87 (Virgo A)' },
        hint: { pt: 'Galáxia elíptica × rádio', en: 'Elliptical host × radio' },
    },
    {
        slug: 'cas-a-supernova-remnant',
        label: { pt: 'Cassiopeia A', en: 'Cassiopeia A' },
        hint: { pt: 'Casca invisível no óptico', en: 'Shell hidden in optical' },
    },
];

export function formatLayerLabel(
    layer: Pick<SpectralLayer, 'mission' | 'band' | 'wavelength_label'>,
    locale: Locale,
): string {
    const bandLabel = SPECTRAL_BAND_META[layer.band].label[locale];
    const parts = [layer.mission, bandLabel];
    if (layer.wavelength_label) {
        parts.push(layer.wavelength_label);
    }
    return parts.join(' · ');
}

export function getMissionInsight(
    layer: Pick<SpectralLayer, 'mission' | 'band'>,
    locale: Locale,
): string {
    const mission = layer.mission.toUpperCase();

    if (mission.includes('DSS')) {
        return locale === 'pt'
            ? 'Levantamento óptico clássico (chapas fotográficas digitalizadas): ótimo para enxergar estrelas e nebulosas de emissão, mas opaco atrás de poeira'
            : 'Classic digitized optical sky survey: ideal for stars and emission nebulae, but blocked by dense dust';
    }

    if (mission.includes('2MASS')) {
        return locale === 'pt'
            ? 'Infravermelho próximo (J/H/K): penetra cortinas de poeira fina e revela populações de estrelas frias escondidas atrás de nebulosas'
            : 'Near-infrared (J/H/K): slices through thin dust curtains to reveal cooler star populations hiding inside nebulae';
    }

    if (mission.includes('WISE')) {
        return locale === 'pt'
            ? 'Infravermelho médio (3,4–22 μm): faz a poeira morna e os pilares moleculares brilharem onde o óptico só vê silhuetas negras'
            : 'Mid-infrared (3.4–22 μm): lights up warm dust and molecular pillars where optical images show only dark silhouettes';
    }

    if (mission.includes('NVSS')) {
        return locale === 'pt'
            ? 'Rádio em 1,4 GHz (VLA): ignora estrelas comuns e isola elétrons acelerados em campos magnéticos, jatos de buracos negros e choques de supernova'
            : '1.4 GHz radio (VLA): ignores ordinary stars and isolates magnetized plasma, black hole jets, and supernova shocks';
    }

    return SPECTRAL_BAND_META[layer.band].reveals[locale];
}