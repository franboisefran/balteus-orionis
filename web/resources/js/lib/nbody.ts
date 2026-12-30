export interface Vec2 {
    x: number;
    y: number;
}

export interface LocalizedCopy {
    pt: string;
    en: string;
}

export interface NBodyParticle {
    id: string;
    label: LocalizedCopy;
    mass: number; // em unidades de massScaleSolar
    massLabel: LocalizedCopy;
    position: Vec2;
    velocity: Vec2;
    color: string;
    glowColor: string;
    radiusPx: number;
    isBlackHole?: boolean;
    trail: Vec2[];
}

export interface TheoryTimelineItem {
    year: string;
    author: string;
    note: LocalizedCopy;
}

export interface TheoryRequirement {
    symbol: string;
    title: LocalizedCopy;
    detail: LocalizedCopy;
}

export interface SymmetryBreakAction {
    bodyId: string;
    factor: number;
    label: LocalizedCopy;
}

export interface EvidenceAnnotation {
    x: number;
    y: number;
    align?: 'left' | 'right';
    color: 'amber' | 'sky' | 'emerald' | 'raspberry';
    label: LocalizedCopy;
}

export interface EvidencePhoto {
    id: string;
    imageUrl: string;
    alt: LocalizedCopy;
    instrumentBadge: string;
    caption: LocalizedCopy;
    focusX: number;
    focusY: number;
    zoomScale: number;
    wideLabel?: LocalizedCopy;
    zoomLabel?: LocalizedCopy;
    targetLabel?: LocalizedCopy;
    annotations?: readonly EvidenceAnnotation[];
}

export interface RealEvidence {
    kind?: 'observation' | 'theory';
    title: LocalizedCopy;
    summary: LocalizedCopy;
    credit: string;
    imageUrl?: string;
    gallery?: readonly EvidencePhoto[];
    atlasSlug?: string;
    year: number;
    timeline?: readonly TheoryTimelineItem[];
    requirements?: readonly TheoryRequirement[];
    symmetryBreak?: SymmetryBreakAction;
}

export interface NBodyPreset {
    id: 'three-black-holes' | 'figure-eight' | 'sgr-a-slingshot' | 'circumbinary';
    title: LocalizedCopy;
    hook: LocalizedCopy;
    subtitle: LocalizedCopy;
    badge: LocalizedCopy;
    g: number;
    softening: number;
    dt: number;
    substepsPerFrame: number;
    viewRadius: number;
    maxTrailPoints: number;
    /** Conversão exata de unidades adimensionais -> físicas (G_phys = 4.30091727e-3 pc·M☉⁻¹·(km/s)²) */
    massScaleSolar: number;
    lengthScalePc: number;
    timeScaleYears: number;
    velocityScaleKmS: number;
    ejectionDistanceFactor: number;
    evidence?: RealEvidence;
    bodies: Omit<NBodyParticle, 'trail'>[];
}

export interface EnergySnapshot {
    kinetic: number;
    potential: number;
    total: number;
}

export interface EjectionEvent {
    bodyId: string;
    bodyLabel: LocalizedCopy;
    timeYears: number;
    speedKmS: number;
}

export interface NBodyTelemetry {
    elapsedSimTime: number;
    elapsedYears: number;
    maxSpeedKmS: number;
    peakSpeedKmS: number;
    energyDriftPct: number;
    ejection: EjectionEvent | null;
}

export interface NBodySimulationState {
    preset: NBodyPreset;
    bodies: NBodyParticle[];
    initialEnergy: number;
    telemetry: NBodyTelemetry;
}

/** Constante gravitacional em pc · M☉⁻¹ · (km/s)² */
const G_PC_MSUN_KMS2 = 4.30091727e-3;
/** 1 km/s em pc/ano */
const KMS_TO_PC_PER_YEAR = 1.022712165e-6;

function computePhysicalScales(massScaleSolar: number, lengthScalePc: number) {
    const velocityScaleKmS = Math.sqrt((G_PC_MSUN_KMS2 * massScaleSolar) / lengthScalePc);
    const timeScaleYears = lengthScalePc / (velocityScaleKmS * KMS_TO_PC_PER_YEAR);

    return { velocityScaleKmS, timeScaleYears };
}

const threeBhScales = computePhysicalScales(1e6, 0.05);
const figure8Scales = computePhysicalScales(1, 0.00005); // ~10 AU
const sgrAScales = computePhysicalScales(1e6, 0.02);
const binaryScales = computePhysicalScales(1, 0.00001); // ~2 AU

export const NBODY_PRESETS: readonly NBodyPreset[] = [
    {
        id: 'three-black-holes',
        title: {
            pt: 'Três buracos negros',
            en: 'Three Black Holes',
        },
        hook: {
            pt: 'Três buracos negros se encontraram - um foi expulso',
            en: 'Three black holes met - one got kicked out',
        },
        subtitle: {
            pt: 'Dois de 13 milhões de sóis e um intruso de 10 milhões em encontro caótico',
            en: 'Two of 13 million Suns and a 10-million-Sun intruder in a chaotic encounter',
        },
        badge: {
            pt: 'SIMULAÇÃO FÍSICA EM TEMPO REAL · RK4',
            en: 'REAL-TIME PHYSICS SIMULATION · RK4',
        },
        g: 1,
        softening: 0.06,
        dt: 0.0018,
        substepsPerFrame: 6,
        viewRadius: 4.2,
        maxTrailPoints: 420,
        massScaleSolar: 1e6,
        lengthScalePc: 0.05,
        velocityScaleKmS: threeBhScales.velocityScaleKmS,
        timeScaleYears: threeBhScales.timeScaleYears,
        ejectionDistanceFactor: 2.6,
        evidence: {
            kind: 'observation',
            title: {
                pt: 'O rastro real, como o Hubble viu',
                en: 'The real trail, as Hubble saw it',
            },
            summary: {
                pt: 'Em 2023, Pieter van Dokkum (Yale) identificou em imagens do Hubble uma trilha retilínea de 200 mil anos-luz de estrelas recém-nascidas — possível rastro de um buraco negro supermassivo expulso de uma interação de três corpos',
                en: 'In 2023, Pieter van Dokkum (Yale) spotted a 200,000-light-year streak of newborn stars in Hubble data — a candidate wake of a supermassive black hole ejected by a three-body encounter',
            },
            imageUrl: '/images/orbits/hubble-rcp28.webp',
            credit: 'NASA, ESA, P. van Dokkum (Yale); STScI (J. DePasquale) · ApJL 946 L50 (2023)',
            year: 2023,
        },
        bodies: [
            {
                id: 'bh-alpha',
                label: { pt: 'Buraco Negro A', en: 'Black Hole A' },
                mass: 13,
                massLabel: { pt: '13 milhões de sóis', en: '13 million Suns' },
                position: { x: -0.52, y: 0.02 },
                velocity: { x: 0.05, y: 2.52 },
                color: '#f472b6',
                glowColor: 'rgba(244, 114, 182, 0.55)',
                radiusPx: 12,
                isBlackHole: true,
            },
            {
                id: 'bh-beta',
                label: { pt: 'Buraco Negro B', en: 'Black Hole B' },
                mass: 13,
                massLabel: { pt: '13 milhões de sóis', en: '13 million Suns' },
                position: { x: 0.52, y: -0.02 },
                velocity: { x: -0.05, y: -2.52 },
                color: '#fbbf24',
                glowColor: 'rgba(251, 191, 36, 0.55)',
                radiusPx: 12,
                isBlackHole: true,
            },
            {
                id: 'bh-intruder',
                label: { pt: 'Intruso', en: 'Intruder' },
                mass: 10,
                massLabel: { pt: '10 milhões de sóis', en: '10 million Suns' },
                position: { x: 2.55, y: 0.72 },
                velocity: { x: -3.05, y: -0.58 },
                color: '#38bdf8',
                glowColor: 'rgba(56, 189, 248, 0.55)',
                radiusPx: 10,
                isBlackHole: true,
            },
        ],
    },
    {
        id: 'figure-eight',
        title: {
            pt: 'Coreografia em oito',
            en: 'Figure-Eight Choreography',
        },
        hook: {
            pt: 'Três estrelas idênticas perseguindo a mesma trajetória infinita',
            en: 'Three identical stars chasing the exact same infinity path',
        },
        subtitle: {
            pt: 'Solução periódica descoberta por Cris Moore (1993) e provada por Chenciner & Montgomery (2000)',
            en: 'Periodic solution discovered by Cris Moore (1993) and proved by Chenciner & Montgomery (2000)',
        },
        badge: {
            pt: 'SOLUÇÃO PERIÓDICA EXATA · RK4',
            en: 'EXACT PERIODIC SOLUTION · RK4',
        },
        g: 1,
        softening: 1e-6,
        dt: 0.004,
        substepsPerFrame: 5,
        viewRadius: 1.65,
        maxTrailPoints: 500,
        massScaleSolar: 1,
        lengthScalePc: 0.00005,
        velocityScaleKmS: figure8Scales.velocityScaleKmS,
        timeScaleYears: figure8Scales.timeScaleYears,
        ejectionDistanceFactor: 4.5,
        evidence: {
            kind: 'theory',
            title: {
                pt: 'Por que nunca fotografamos uma coreografia em oito?',
                en: 'Why have we never photographed a figure-eight orbit?',
            },
            summary: {
                pt: 'Diferente dos buracos negros fugitivos, nenhuma órbita em oito foi observada até hoje no universo. Ela é uma ilha estreita de estabilidade descoberta na matemática — exige uma sintonia tão precisa que o cosmos quase nunca consegue montá-la por acaso',
                en: 'Unlike runaway black holes, no figure-eight star system has ever been observed in the universe. It is a narrow island of stability discovered in mathematics — demanding such extreme fine-tuning that nature almost never assembles it by chance',
            },
            credit: 'C. Moore (1993) · A. Chenciner & R. Montgomery (2000) · C. Simó & D. Heggie (2000)',
            year: 2000,
            timeline: [
                {
                    year: '1993',
                    author: 'Cris Moore',
                    note: {
                        pt: 'Descobre numericamente a primeira solução periódica em formato de 8 para três massas iguais no problema clássico dos 3 corpos',
                        en: 'Numerically discovers the first periodic figure-eight solution for three equal masses in the classical three-body problem',
                    },
                },
                {
                    year: '2000',
                    author: 'Chenciner & Montgomery',
                    note: {
                        pt: 'Publicam na Annals of Mathematics a prova rigorosa de existência dessa órbita — confirmando que ela não é um artefato numérico',
                        en: 'Publish the rigorous existence proof in Annals of Mathematics — confirming the orbit is real mathematics, not a numerical artifact',
                    },
                },
                {
                    year: '2000',
                    author: 'Carles Simó & Douglas Heggie',
                    note: {
                        pt: 'Simó demonstra que a órbita tolera perturbações minúsculas; Heggie simula encontros estelares reais e estima uma chance ínfima (< 0,01%) de surgir naturalmente',
                        en: 'Simó proves the orbit survives tiny perturbations; Heggie simulates real stellar encounters and estimates a minuscule chance (< 0.01%) of forming naturally',
                    },
                },
            ],
            requirements: [
                {
                    symbol: 'm₁ = m₂ = m₃',
                    title: {
                        pt: 'Massas praticamente idênticas',
                        en: 'Nearly identical masses',
                    },
                    detail: {
                        pt: 'Uma pequena diferença em uma das estrelas já basta para quebrar a ressonância e devolver o sistema ao caos',
                        en: 'Even a small mass difference in one star breaks the resonance and sends the system back into chaos',
                    },
                },
                {
                    symbol: 'z = 0',
                    title: {
                        pt: 'Mesmo plano orbital',
                        en: 'Single orbital plane',
                    },
                    detail: {
                        pt: 'As três estrelas precisam se mover no mesmo plano, sem inclinação fora do eixo',
                        en: 'All three stars must move strictly in the same plane with no out-of-plane tilt',
                    },
                },
                {
                    symbol: 'L = 0',
                    title: {
                        pt: 'Momento angular total nulo',
                        en: 'Zero total angular momentum',
                    },
                    detail: {
                        pt: 'O giro nos dois laços do 8 se cancela por completo — condição raríssima em nuvens estelares que nascem girando',
                        en: 'Rotation in the two loops cancels out completely — exceedingly rare in rotating star-forming clouds',
                    },
                },
            ],
            symmetryBreak: {
                bodyId: 'star-1',
                factor: 1.05,
                label: {
                    pt: 'Quebrar a simetria (+5% na Estrela α) →',
                    en: 'Break symmetry (+5% on Star α) →',
                },
            },
        },
        bodies: [
            {
                id: 'star-1',
                label: { pt: 'Estrela α', en: 'Star α' },
                mass: 1,
                massLabel: { pt: '1,0 M☉', en: '1.0 M☉' },
                position: { x: -0.97000436, y: 0.24308753 },
                velocity: { x: 0.466203685, y: 0.43236573 },
                color: '#f472b6',
                glowColor: 'rgba(244, 114, 182, 0.45)',
                radiusPx: 7,
            },
            {
                id: 'star-2',
                label: { pt: 'Estrela β', en: 'Star β' },
                mass: 1,
                massLabel: { pt: '1,0 M☉', en: '1.0 M☉' },
                position: { x: 0.97000436, y: -0.24308753 },
                velocity: { x: 0.466203685, y: 0.43236573 },
                color: '#34d399',
                glowColor: 'rgba(52, 211, 153, 0.45)',
                radiusPx: 7,
            },
            {
                id: 'star-3',
                label: { pt: 'Estrela γ', en: 'Star γ' },
                mass: 1,
                massLabel: { pt: '1,0 M☉', en: '1.0 M☉' },
                position: { x: 0, y: 0 },
                velocity: { x: -0.93240737, y: -0.86473146 },
                color: '#fbbf24',
                glowColor: 'rgba(251, 191, 36, 0.45)',
                radiusPx: 7,
            },
        ],
    },
    {
        id: 'sgr-a-slingshot',
        title: {
            pt: 'Estilingue em Sgr A*',
            en: 'Sgr A* Slingshot',
        },
        hook: {
            pt: 'Uma estrela binária chega perto demais do centro da Via Láctea',
            en: 'A binary star gets too close to the center of the Milky Way',
        },
        subtitle: {
            pt: 'Mecanismo de Hills: uma companheira é capturada e a outra é arremessada em hipervelocidade',
            en: 'Hills mechanism: one companion is captured while the other is flung at hypervelocity',
        },
        badge: {
            pt: 'MECANISMO DE HILLS · RK4',
            en: 'HILLS MECHANISM · RK4',
        },
        g: 1,
        softening: 0.04,
        dt: 0.0012,
        substepsPerFrame: 6,
        viewRadius: 3.8,
        maxTrailPoints: 420,
        massScaleSolar: 1e6,
        lengthScalePc: 0.02,
        velocityScaleKmS: sgrAScales.velocityScaleKmS,
        timeScaleYears: sgrAScales.timeScaleYears,
        ejectionDistanceFactor: 2.5,
        evidence: {
            kind: 'observation',
            title: {
                pt: 'O motor no centro da Via Láctea e as estrelas que escapam',
                en: 'The engine at the Milky Way’s core and the stars that escape it',
            },
            summary: {
                pt: 'Estrelas como a S5-HVS1 foram medidas cruzando a Via Láctea a mais de 1.700 km/s — rápidas demais para permanecerem presas à galáxia após um encontro com Sagitário A*. Abaixo, o enxame de estrelas-S vigiado pelo VLT e o próprio horizonte de eventos fotografado pelo EHT',
                en: 'Hypervelocity stars like S5-HVS1 have been clocked crossing the Milky Way at over 1,700 km/s — too fast to stay bound to the galaxy after encountering Sagittarius A*. Below: the S-star cluster tracked by the VLT alongside the event horizon imaged by the EHT',
            },
            atlasSlug: 'sagittarius-a-star',
            credit: 'ESO / GRAVITY Collaboration (2021) · EHT Collaboration (2022) · Koposov et al. / S5 & Gaia (2019)',
            year: 2022,
            gallery: [
                {
                    id: 'sgr-a-vlt',
                    imageUrl: '/images/orbits/sgr-a-vlt.webp',
                    alt: {
                        pt: 'Estrelas orbitando Sagitário A* observadas pelo interferômetro VLTI/GRAVITY da ESO',
                        en: 'Stars orbiting Sagittarius A* observed by ESO’s VLTI/GRAVITY interferometer',
                    },
                    instrumentBadge: 'ESO VLTI · GRAVITY',
                    caption: {
                        pt: 'Enxame de estrelas-S orbitando o ponto invisível de 4,3 milhões de massas solares no coração da Via Láctea — é desse berçário extremo que nascem as ejeções pelo Mecanismo de Hills',
                        en: 'The S-star cluster whipping around an invisible 4.3-million-solar-mass anchor at the Milky Way’s heart — the extreme arena where Hills ejections happen',
                    },
                    focusX: 50,
                    focusY: 50,
                    zoomScale: 1.6,
                    targetLabel: {
                        pt: 'NÚCLEO · ESTRELAS-S',
                        en: 'CORE · S-STARS',
                    },
                    annotations: [
                    {
                            x: 49.8,
                            y: 49.8,
                            align: 'left',
                            color: 'amber',
                            label: {
                                pt: 'Posição de Sgr A*',
                                en: 'Sgr A* position',
                            },
                        },
                        {
                            x: 59,
                            y: 34.2,
                            align: 'right',
                            color: 'sky',
                            label: {
                                pt: 'Estrelas-S em órbita',
                                en: 'Orbiting S-stars',
                            },
                        },
                    ],
                },
                {
                    id: 'sgr-a-eht',
                    imageUrl: '/images/orbits/sgr-a-eht.webp',
                    alt: {
                        pt: 'Primeira imagem direta da sombra e do anel de plasma de Sagitário A* pelo Event Horizon Telescope',
                        en: 'First direct image of Sagittarius A*’s shadow and glowing plasma ring by the Event Horizon Telescope',
                    },
                    instrumentBadge: 'EHT · 1,3 MM (2022)',
                    caption: {
                        pt: 'A própria âncora do estilingue: anel de gás superaquecido contornando a sombra gravitacional de Sgr A*, cujo raio de Schwarzschild (~12,7 milhões de km) cabe dentro da órbita de Mercúrio',
                        en: 'The slingshot’s anchor itself: a glowing ring of superheated gas framing Sgr A*’s shadow, whose Schwarzschild radius (~12.7 million km) fits inside Mercury’s orbit',
                    },
                    focusX: 50,
                    focusY: 50,
                    zoomScale: 1.35,
                    targetLabel: {
                        pt: 'HORIZONTE · SGR A*',
                        en: 'HORIZON · SGR A*',
                    },
                    annotations: [
                    {
                        x: 50,
                        y: 49,
                        align: 'right',
                        color: 'raspberry',
                        label: {
                            pt: 'Sombra (rₛ ≈ 12,7 mi km)',
                            en: 'Shadow (rₛ ≈ 12.7M km)',
                        },
                    },
                    {
                        x: 58,
                        y: 31,
                        align: 'right',
                        color: 'amber',
                        label: {
                            pt: 'Anel de plasma',
                            en: 'Plasma ring',
                        },
                    },
                ],
                },
            ],
        },
        bodies: [
            {
                id: 'sgr-a',
                label: { pt: 'Sagitário A*', en: 'Sagittarius A*' },
                mass: 4.3,
                massLabel: { pt: '4,3 milhões de sóis', en: '4.3 million Suns' },
                position: { x: 0, y: 0 },
                velocity: { x: 0, y: 0 },
                color: '#fb923c',
                glowColor: 'rgba(251, 146, 60, 0.65)',
                radiusPx: 14,
                isBlackHole: true,
            },
            {
                id: 'star-captured',
                label: { pt: 'Companheira A', en: 'Companion A' },
                mass: 0.08,
                massLabel: { pt: 'Estrela massiva', en: 'Massive star' },
                position: { x: -2.1, y: 0.42 },
                velocity: { x: 1.48, y: -0.68 },
                color: '#38bdf8',
                glowColor: 'rgba(56, 189, 248, 0.5)',
                radiusPx: 6,
            },
            {
                id: 'star-ejected',
                label: { pt: 'Companheira B', en: 'Companion B' },
                mass: 0.08,
                massLabel: { pt: 'Estrela massiva', en: 'Massive star' },
                position: { x: -1.86, y: 0.56 },
                velocity: { x: 1.62, y: 0.16 },
                color: '#f472b6',
                glowColor: 'rgba(244, 114, 182, 0.5)',
                radiusPx: 6,
            },
        ],
    },
    {
        id: 'circumbinary',
        title: {
            pt: 'Órbita circumbinária',
            en: 'Circumbinary Orbit',
        },
        hook: {
            pt: 'Um planeta orbitando dois sóis ao mesmo tempo',
            en: 'A planet orbiting two suns at the same time',
        },
        subtitle: {
            pt: 'Equilíbrio gravitacional estável semelhante ao sistema Kepler-16b',
            en: 'Stable gravitational balance similar to the Kepler-16b system',
        },
        badge: {
            pt: 'SISTEMA TIPO KEPLER-16 · RK4',
            en: 'KEPLER-16 SYSTEM · RK4',
        },
        g: 1,
        softening: 0.015,
        dt: 0.004,
        substepsPerFrame: 5,
        viewRadius: 3.1,
        maxTrailPoints: 460,
        massScaleSolar: 1,
        lengthScalePc: 0.00001,
        velocityScaleKmS: binaryScales.velocityScaleKmS,
        timeScaleYears: binaryScales.timeScaleYears,
        ejectionDistanceFactor: 5.0,
        evidence: {
            kind: 'observation',
            title: {
                pt: 'Como o telescópio Kepler descobriu um mundo com dois sóis',
                en: 'How the Kepler telescope discovered a world with two suns',
            },
            summary: {
                pt: 'A 245 anos-luz na constelação de Cisne, Kepler-16b é pequeno e distante demais para ser fotografado diretamente. Em 2011, o telescópio espacial Kepler confirmou sua existência flagrando três assinaturas periódicas na curva de brilho do sistema: os eclipses mútuos dos dois sóis e as micro-quedas causadas pelo trânsito do planeta',
                en: 'At 245 light-years away in Cygnus, Kepler-16b is far too small and distant for a direct photograph. In 2011, NASA’s Kepler space telescope proved its existence by catching three repeating dips in the system’s brightness: the two stars eclipsing each other and tiny transits from the planet itself',
            },
            imageUrl: '/images/orbits/kepler-16b-nasa.webp',
            credit: 'NASA / Ames / Kepler · L. Doyle et al., Science 333, 1602 (2011) · Ilustração: NASA/JPL-Caltech/T. Pyle (PIA14726)',
            year: 2011,
        },
        bodies: [
            {
                id: 'sun-a',
                label: { pt: 'Estrela primária', en: 'Primary Star' },
                mass: 1.1,
                massLabel: { pt: '1,1 M☉', en: '1.1 M☉' },
                position: { x: -0.35, y: 0 },
                velocity: { x: 0, y: 0.78 },
                color: '#fbbf24',
                glowColor: 'rgba(251, 191, 36, 0.55)',
                radiusPx: 10,
            },
            {
                id: 'sun-b',
                label: { pt: 'Estrela secundária', en: 'Secondary Star' },
                mass: 0.85,
                massLabel: { pt: '0,85 M☉', en: '0.85 M☉' },
                position: { x: 0.45, y: 0 },
                velocity: { x: 0, y: -1.01 },
                color: '#fb7185',
                glowColor: 'rgba(251, 113, 133, 0.55)',
                radiusPx: 8,
            },
            {
                id: 'planet',
                label: { pt: 'Exoplaneta', en: 'Exoplanet' },
                mass: 0.002,
                massLabel: { pt: 'Gigante gasoso', en: 'Gas giant' },
                position: { x: 0, y: 2.15 },
                velocity: { x: -0.95, y: 0 },
                color: '#34d399',
                glowColor: 'rgba(52, 211, 153, 0.5)',
                radiusPx: 5,
            },
        ],
    },
];

export function getPresetById(id: NBodyPreset['id']): NBodyPreset {
    return NBODY_PRESETS.find((preset) => preset.id === id) ?? NBODY_PRESETS[0];
}

/** Centraliza posição e momento linear no centro de massa (evita drift na tela). */
export function zeroCenterOfMass(bodies: NBodyParticle[]): NBodyParticle[] {
    const totalMass = bodies.reduce((sum, body) => sum + body.mass, 0);

    if (totalMass <= 0) {
        return bodies;
    }

    let comX = 0;
    let comY = 0;
    let velX = 0;
    let velY = 0;

    for (const body of bodies) {
        comX += body.mass * body.position.x;
        comY += body.mass * body.position.y;
        velX += body.mass * body.velocity.x;
        velY += body.mass * body.velocity.y;
    }

    comX /= totalMass;
    comY /= totalMass;
    velX /= totalMass;
    velY /= totalMass;

    return bodies.map((body) => ({
        ...body,
        position: { x: body.position.x - comX, y: body.position.y - comY },
        velocity: { x: body.velocity.x - velX, y: body.velocity.y - velY },
        trail: [{ x: body.position.x - comX, y: body.position.y - comY }],
    }));
}

function computeAccelerations(
    positions: readonly Vec2[],
    masses: readonly number[],
    g: number,
    softening: number,
): Vec2[] {
    const count = positions.length;
    const acc: Vec2[] = Array.from({ length: count }, () => ({ x: 0, y: 0 }));
    const softSq = softening * softening;

    for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
            const dx = positions[j].x - positions[i].x;
            const dy = positions[j].y - positions[i].y;
            const distSq = dx * dx + dy * dy + softSq;
            const invDist3 = g / (distSq * Math.sqrt(distSq));

            const fx = dx * invDist3;
            const fy = dy * invDist3;

            acc[i].x += fx * masses[j];
            acc[i].y += fy * masses[j];
            acc[j].x -= fx * masses[i];
            acc[j].y -= fy * masses[i];
        }
    }

    return acc;
}

export function computeEnergy(bodies: readonly NBodyParticle[], g: number, softening: number): EnergySnapshot {
    let kinetic = 0;
    let potential = 0;
    const softSq = softening * softening;

    for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const v2 = b.velocity.x * b.velocity.x + b.velocity.y * b.velocity.y;
        kinetic += 0.5 * b.mass * v2;

        for (let j = i + 1; j < bodies.length; j++) {
            const dx = bodies[j].position.x - b.position.x;
            const dy = bodies[j].position.y - b.position.y;
            const dist = Math.sqrt(dx * dx + dy * dy + softSq);
            potential -= (g * b.mass * bodies[j].mass) / dist;
        }
    }

    return { kinetic, potential, total: kinetic + potential };
}

export function stepRK4(
    bodies: readonly NBodyParticle[],
    dt: number,
    g: number,
    softening: number,
): NBodyParticle[] {
    const n = bodies.length;
    const masses = bodies.map((b) => b.mass);
    const r0 = bodies.map((b) => b.position);
    const v0 = bodies.map((b) => b.velocity);

    const a1 = computeAccelerations(r0, masses, g, softening);

    const r1 = r0.map((p, i) => ({ x: p.x + 0.5 * dt * v0[i].x, y: p.y + 0.5 * dt * v0[i].y }));
    const v1 = v0.map((v, i) => ({ x: v.x + 0.5 * dt * a1[i].x, y: v.y + 0.5 * dt * a1[i].y }));
    const a2 = computeAccelerations(r1, masses, g, softening);

    const r2 = r0.map((p, i) => ({ x: p.x + 0.5 * dt * v1[i].x, y: p.y + 0.5 * dt * v1[i].y }));
    const v2 = v0.map((v, i) => ({ x: v.x + 0.5 * dt * a2[i].x, y: v.y + 0.5 * dt * a2[i].y }));
    const a3 = computeAccelerations(r2, masses, g, softening);

    const r3 = r0.map((p, i) => ({ x: p.x + dt * v2[i].x, y: p.y + dt * v2[i].y }));
    const v3 = v0.map((v, i) => ({ x: v.x + dt * a3[i].x, y: v.y + dt * a3[i].y }));
    const a4 = computeAccelerations(r3, masses, g, softening);

    const next: NBodyParticle[] = new Array(n);

    for (let i = 0; i < n; i++) {
        const position: Vec2 = {
            x: r0[i].x + (dt / 6) * (v0[i].x + 2 * v1[i].x + 2 * v2[i].x + v3[i].x),
            y: r0[i].y + (dt / 6) * (v0[i].y + 2 * v1[i].y + 2 * v2[i].y + v3[i].y),
        };

        const velocity: Vec2 = {
            x: v0[i].x + (dt / 6) * (a1[i].x + 2 * a2[i].x + 2 * a3[i].x + a4[i].x),
            y: v0[i].y + (dt / 6) * (a1[i].y + 2 * a2[i].y + 2 * a3[i].y + a4[i].y),
        };

        next[i] = {
            ...bodies[i],
            position,
            velocity,
        };
    }

    return next;
}

export function detectEjection(
    bodies: readonly NBodyParticle[],
    g: number,
    minDistance: number,
    elapsedYears: number,
    velocityScaleKmS: number,
): EjectionEvent | null {
    if (bodies.length < 3) {
        return null;
    }

    for (let i = 0; i < bodies.length; i++) {
        const candidate = bodies[i];
        let nearestNeighborDist = Infinity;
        let otherMass = 0;
        let otherComX = 0;
        let otherComY = 0;
        let otherVelX = 0;
        let otherVelY = 0;

        for (let j = 0; j < bodies.length; j++) {
            if (i === j) continue;

            const pairDist = Math.hypot(
                candidate.position.x - bodies[j].position.x,
                candidate.position.y - bodies[j].position.y,
            );
            if (pairDist < nearestNeighborDist) {
                nearestNeighborDist = pairDist;
            }

            otherMass += bodies[j].mass;
            otherComX += bodies[j].mass * bodies[j].position.x;
            otherComY += bodies[j].mass * bodies[j].position.y;
            otherVelX += bodies[j].mass * bodies[j].velocity.x;
            otherVelY += bodies[j].mass * bodies[j].velocity.y;
        }

        // Se ainda faz parte de uma binária próxima, não foi o corpo ejetado
        if (otherMass <= 0 || nearestNeighborDist < minDistance) continue;

        otherComX /= otherMass;
        otherComY /= otherMass;
        otherVelX /= otherMass;
        otherVelY /= otherMass;

        const rx = candidate.position.x - otherComX;
        const ry = candidate.position.y - otherComY;
        const dist = Math.hypot(rx, ry);

        if (dist < minDistance) continue;

        const rvx = candidate.velocity.x - otherVelX;
        const rvy = candidate.velocity.y - otherVelY;
        const radialDot = rx * rvx + ry * rvy;

        if (radialDot <= 0) continue;

        const relSpeedSq = rvx * rvx + rvy * rvy;
        const reducedEscapeSq = (2 * g * (otherMass + candidate.mass)) / dist;

        if (relSpeedSq > reducedEscapeSq) {
            return {
                bodyId: candidate.id,
                bodyLabel: candidate.label,
                timeYears: elapsedYears,
                speedKmS: Math.hypot(candidate.velocity.x, candidate.velocity.y) * velocityScaleKmS,
            };
        }
    }

    return null;
}

function formatDynamicMassLabel(
    mass: number,
    massScaleSolar: number,
    fallback: LocalizedCopy,
): LocalizedCopy {
    const solarMasses = mass * massScaleSolar;

    if (solarMasses >= 1e6) {
        const millions = solarMasses / 1e6;
        const ptVal = millions.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
        const enVal = millions.toLocaleString('en-US', { maximumFractionDigits: 1 });
        return {
            pt: `${ptVal} milhões de sóis`,
            en: `${enVal} million Suns`,
        };
    }

    if (solarMasses >= 0.05) {
        const ptVal = solarMasses.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
        const enVal = solarMasses.toLocaleString('en-US', { maximumFractionDigits: 2 });
        return {
            pt: `${ptVal} M☉`,
            en: `${enVal} M☉`,
        };
    }

    return fallback;
}

export function createSimulationState(
    presetId: NBodyPreset['id'],
    massScaleOverrides?: Partial<Record<string, number>>,
): NBodySimulationState {
    const preset = getPresetById(presetId);

    const rawBodies: NBodyParticle[] = preset.bodies.map((body) => {
        const hasOverride = massScaleOverrides?.[body.id] !== undefined;
        const nextMass = massScaleOverrides?.[body.id] ?? body.mass;

        return {
            ...body,
            mass: nextMass,
            massLabel: hasOverride
                ? formatDynamicMassLabel(nextMass, preset.massScaleSolar, body.massLabel)
                : body.massLabel,
            position: { ...body.position },
            velocity: { ...body.velocity },
            trail: [{ ...body.position }],
        };
    });

    const bodies = zeroCenterOfMass(rawBodies);
    const initialEnergy = computeEnergy(bodies, preset.g, preset.softening).total;
    const maxSimSpeed = Math.max(...bodies.map((b) => Math.hypot(b.velocity.x, b.velocity.y)));
    const initialMaxKmS = maxSimSpeed * preset.velocityScaleKmS;

    return {
        preset,
        bodies,
        initialEnergy,
        telemetry: {
            elapsedSimTime: 0,
            elapsedYears: 0,
            maxSpeedKmS: initialMaxKmS,
            peakSpeedKmS: initialMaxKmS,
            energyDriftPct: 0,
            ejection: null,
        },
    };
}

export function advanceSimulation(
    state: NBodySimulationState,
    dtOverride?: number,
    speedMultiplier = 1,
): NBodySimulationState {
    const baseDt = dtOverride ?? state.preset.dt;
    const totalDt = baseDt * speedMultiplier;

    // 4x mais subpassos por frame para manter o erro de energia (ΔE) baixo nos encontros próximos
    const substeps = Math.max(
        state.preset.substepsPerFrame * 4,
        Math.round(state.preset.substepsPerFrame * 4 * speedMultiplier),
    );
    const h = totalDt / substeps;

    let bodies = state.bodies;

    for (let i = 0; i < substeps; i++) {
        bodies = stepRK4(bodies, h, state.preset.g, state.preset.softening);
    }

    const elapsedSimTime = state.telemetry.elapsedSimTime + totalDt;
    const elapsedYears = elapsedSimTime * state.preset.timeScaleYears;

    // Atualiza o rastro (trail) respeitando maxTrailPoints do preset
    const nextBodies = bodies.map((body) => {
        const nextTrail = [...body.trail, { x: body.position.x, y: body.position.y }];
        if (nextTrail.length > state.preset.maxTrailPoints) {
            nextTrail.shift();
        }
        return {
            ...body,
            trail: nextTrail,
        };
    });

    // Telemetria de velocidade e conservação de energia
    const maxSimSpeed = Math.max(
        ...nextBodies.map((b) => Math.hypot(b.velocity.x, b.velocity.y)),
    );
    const maxSpeedKmS = maxSimSpeed * state.preset.velocityScaleKmS;
    const peakSpeedKmS = Math.max(state.telemetry.peakSpeedKmS, maxSpeedKmS);

    const currentEnergy = computeEnergy(
        nextBodies,
        state.preset.g,
        state.preset.softening,
    ).total;

    const energyDriftPct =
        Math.abs(state.initialEnergy) > 1e-12
            ? (Math.abs(currentEnergy - state.initialEnergy) / Math.abs(state.initialEnergy)) * 100
            : 0;

    // Detecção de ejeção usando a função física detectEjection já existente
    const minDistance = state.preset.viewRadius * state.preset.ejectionDistanceFactor;
    const ejection =
        state.telemetry.ejection ??
        detectEjection(
            nextBodies,
            state.preset.g,
            minDistance,
            elapsedYears,
            state.preset.velocityScaleKmS,
        );

    return {
        ...state,
        bodies: nextBodies,
        telemetry: {
            elapsedSimTime,
            elapsedYears,
            maxSpeedKmS,
            peakSpeedKmS,
            energyDriftPct,
            ejection,
        },
    };
}