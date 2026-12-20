import type {
    CelestialObjectType,
    EvolutionPhase,
    ExpeditionCategory,
    LocalizedText,
    SpectralBand,
    StellarRemnant,
} from '../types/domain';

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
    star_system: { pt: 'Sistema estelar', en: 'Star system' },
    black_hole: { pt: 'Buraco negro', en: 'Black hole' },
    quasar: { pt: 'Quasar', en: 'Quasar' },
    galaxy: { pt: 'Galáxia', en: 'Galaxy' },
    star_cluster: { pt: 'Aglomerado estelar', en: 'Star cluster' },
    pulsar: { pt: 'Pulsar/ Estrela de nêutrons', en: 'Pulsar/Neutron star' },
    exoplanet: { pt: 'Exoplaneta', en: 'Exoplanet' },
    galaxy_cluster: { pt: 'Aglomerado de galáxias', en: 'Galaxy cluster' },
    white_dwarf: { pt: 'Anã branca', en: 'White dwarf' },
    brown_dwarf: { pt: 'Anã marrom', en: 'Brown dwarf' },
    solar_body: { pt: 'Sistema Solar', en: 'Solar System' },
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
    expansion_km_s: { pt: 'Velocidade de expansão (km/s)', en: 'Expansion velocity (km/s)' },
    diameter_km: { pt: 'Diâmetro (km)', en: 'Diameter (km)' },
    radius_earth: { pt: 'Raio (R⊕)', en: 'Radius (R⊕)' },
    mass_earth: { pt: 'Massa (M⊕)', en: 'Mass (M⊕)' },
    mass_jupiter: { pt: 'Massa (M♃)', en: 'Mass (M♃)' },
    orbital_period_days: { pt: 'Período orbital (dias)', en: 'Orbital period (days)' },
    spin_period_ms: { pt: 'Período de rotação (ms)', en: 'Spin period (ms)' },
    member_galaxies: { pt: 'Galáxias-membro (est.)', en: 'Member galaxies (est.)' },
    moons_count: { pt: 'Luas conhecidas', en: 'Known moons' },
};

export function formatNumber(value: unknown, locale: Locale): string {
    if (typeof value !== 'number') return String(value ?? '—');
    return new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
        maximumFractionDigits: 2,
    }).format(value);
}

export const STELLAR_REMNANT_LABELS: Record<StellarRemnant, LocalizedText> = {
    white_dwarf: { pt: 'Anã branca', en: 'White dwarf' },
    neutron_star: { pt: 'Estrela de nêutrons', en: 'Neutron star' },
    black_hole: { pt: 'Buraco negro', en: 'Black hole' },
    pair_instability_sn: { pt: 'Sem remanescente (instabilidade de pares)', en: 'No remnant (pair-instability)' },
};

export const EVOLUTION_PHASE_LABELS: Record<EvolutionPhase, LocalizedText> = {
    protostar: { pt: 'Protoestrela', en: 'Protostar' },
    main_sequence: { pt: 'Sequência principal', en: 'Main sequence' },
    subgiant: { pt: 'Subgigante', en: 'Subgiant' },
    red_giant: { pt: 'Gigante vermelha', en: 'Red giant' },
    red_supergiant: { pt: 'Supergigante vermelha', en: 'Red supergiant' },
    blue_supergiant: { pt: 'Supergigante azul', en: 'Blue supergiant' },
    planetary_nebula: { pt: 'Nebulosa planetária', en: 'Planetary nebula' },
    supernova: { pt: 'Supernova', en: 'Supernova' },
    remnant: { pt: 'Remanescente', en: 'Remnant' },
};

export const EXPEDITION_CATEGORY_LABELS: Record<ExpeditionCategory, LocalizedText> = {
    black_hole: { pt: 'Buraco negro', en: 'Black hole' },
    cosmic_scale: { pt: 'Escala cósmica', en: 'Cosmic scale' },
    relativistic_time: { pt: 'Tempo relativístico', en: 'Relativistic time' },
    stellar_death: { pt: 'Morte estelar', en: 'Stellar death' },
    planetary_worlds: { pt: 'Mundos & Oceanos', en: 'Worlds & Oceans' },
};

export function formatLifespan(myr: number, locale: Locale): string {
    if (myr >= 1000) {
        const gyr = myr / 1000;
        const unit = locale === 'pt' ? (gyr === 1 ? 'bilhão de anos' : 'bilhões de anos') : 'billion years';
        return `${formatNumber(gyr, locale)} ${unit}`;
    }

    if (myr < 0.01) {
        const years = Math.max(1, Math.round(myr * 1_000_000));
        return `${formatNumber(years, locale)} ${locale === 'pt' ? 'anos' : 'years'}`;
    }

    return `${formatNumber(myr, locale)} ${locale === 'pt' ? 'milhões de anos' : 'million years'}`;
}

export const OBJECT_TYPE_PLURAL_LABELS: Record<CelestialObjectType, LocalizedText> = {
    nebula: { pt: 'Nebulosas', en: 'Nebulae' },
    supernova_remnant: { pt: 'Remanescentes', en: 'Remnants' },
    star: { pt: 'Estrelas', en: 'Stars' },
    star_system: { pt: 'Sistemas estelares', en: 'Star systems' },
    black_hole: { pt: 'Buracos negros', en: 'Black holes' },
    quasar: { pt: 'Quasares', en: 'Quasars' },
    galaxy: { pt: 'Galáxias', en: 'Galaxies' },
    star_cluster: { pt: 'Aglomerados', en: 'Star clusters' },
    pulsar: { pt: 'Pulsares', en: 'Pulsars' },
    exoplanet: { pt: 'Exoplanetas', en: 'Exoplanets' },
    galaxy_cluster: { pt: 'Aglomerados de galáxias', en: 'Galaxy clusters' },
    white_dwarf: { pt: 'Anãs brancas', en: 'White dwarfs' },
    brown_dwarf: { pt: 'Anãs marrons', en: 'Brown dwarfs' },
    solar_body: { pt: 'Sistema Solar', en: 'Solar System' },
};

const CONSTELLATION_LABELS: Record<string, LocalizedText> = {
    Andromeda: { pt: 'Andrômeda', en: 'Andromeda' },
    Aquarius: { pt: 'Aquário', en: 'Aquarius' },
    Boötes: { pt: 'Boieiro', en: 'Boötes' },
    'Canes Venatici': { pt: 'Cães de Caça', en: 'Canes Venatici' },
    'Canis Major': { pt: 'Cão Maior', en: 'Canis Major' },
    Carina: { pt: 'Carina', en: 'Carina' },
    Cassiopeia: { pt: 'Cassiopeia', en: 'Cassiopeia' },
    Centaurus: { pt: 'Centauro', en: 'Centaurus' },
    Cygnus: { pt: 'Cisne', en: 'Cygnus' },
    Draco: { pt: 'Dragão', en: 'Draco' },
    Hercules: { pt: 'Hércules', en: 'Hercules' },
    Lyra: { pt: 'Lira', en: 'Lyra' },
    Monoceros: { pt: 'Unicórnio', en: 'Monoceros' },
    Orion: { pt: 'Órion', en: 'Orion' },
    Phoenix: { pt: 'Fênix', en: 'Phoenix' },
    Sagittarius: { pt: 'Sagitário', en: 'Sagittarius' },
    Scorpius: { pt: 'Escorpião', en: 'Scorpius' },
    Scutum: { pt: 'Escudo', en: 'Scutum' },
    Serpens: { pt: 'Serpente', en: 'Serpens' },
    Virgo: { pt: 'Virgem', en: 'Virgo' },
    Cancer: { pt: 'Câncer', en: 'Cancer' },
    'Canis Minor': { pt: 'Cão Menor', en: 'Canis Minor' },
    'Coma Berenices': { pt: 'Cabeleira de Berenice', en: 'Coma Berenices' },
    Crux: { pt: 'Cruzeiro do Sul', en: 'Crux' },
    Dorado: { pt: 'Dourado', en: 'Dorado' },
    Fornax: { pt: 'Fornalha', en: 'Fornax' },
    Gemini: { pt: 'Gêmeos', en: 'Gemini' },
    Hydra: { pt: 'Hidra', en: 'Hydra' },
    Leo: { pt: 'Leão', en: 'Leo' },
    Lepus: { pt: 'Lebre', en: 'Lepus' },
    Ophiuchus: { pt: 'Ofiúco', en: 'Ophiuchus' },
    Pegasus: { pt: 'Pégaso', en: 'Pegasus' },
    Perseus: { pt: 'Perseu', en: 'Perseus' },
    Pisces: { pt: 'Peixes', en: 'Pisces' },
    Taurus: { pt: 'Touro', en: 'Taurus' },
    Triangulum: { pt: 'Triângulo', en: 'Triangulum' },
    Tucana: { pt: 'Tucano', en: 'Tucana' },
    'Ursa Major': { pt: 'Ursa Maior', en: 'Ursa Major' },
    'Ursa Minor': { pt: 'Ursa Menor', en: 'Ursa Minor' },
    Vela: { pt: 'Vela', en: 'Vela' },
    Volans: { pt: 'Peixe Voador', en: 'Volans' },
    Vulpecula: { pt: 'Raposa', en: 'Vulpecula' },
    Aquila: { pt: 'Águia', en: 'Aquila' },
    Cetus: { pt: 'Baleia', en: 'Cetus' },
    Corvus: { pt: 'Corvo', en: 'Corvus' },
    Eridanus: { pt: 'Erídano', en: 'Eridanus' },
    Lupus: { pt: 'Lobo', en: 'Lupus' },
    Lynx: { pt: 'Lince', en: 'Lynx' },
    'Piscis Austrinus': { pt: 'Peixe Austral', en: 'Piscis Austrinus' },
    Puppis: { pt: 'Popa', en: 'Puppis' },
    Sculptor: { pt: 'Escultor', en: 'Sculptor' },
};

export function formatConstellation(name: string | null | undefined, locale: Locale): string {
    if (!name) return '—';
    const mapped = CONSTELLATION_LABELS[name];
    return mapped ? mapped[locale] : name;
}

export function lowercaseFirst(text: string): string {
    if (!text) return '';
    return text.charAt(0).toLowerCase() + text.slice(1);
}

