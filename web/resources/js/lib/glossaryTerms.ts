import type { Locale } from './i18n';

export type GlossaryCategory = 'coordinates' | 'photometry' | 'physics' | 'worlds';

export interface GlossaryEntry {
    term: Record<Locale, string>;
    symbol?: string;
    category: GlossaryCategory;
    definition: Record<Locale, string>;
}

export const GLOSSARY_CATEGORY_LABELS: Record<GlossaryCategory, Record<Locale, string>> = {
    coordinates: { pt: 'Céu & Escalas', en: 'Sky & Scales' },
    photometry: { pt: 'Luz & Dados', en: 'Light & Data' },
    physics: { pt: 'Astrofísica', en: 'Astrophysics' },
    worlds: { pt: 'Mundos & Órbitas', en: 'Worlds & Orbits' },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
    // ── CÉU & ESCALAS (9) ────────────────────────────────────────────────
    {
        term: {
            pt: 'Ascensão Reta e Declinação (RA/DEC)',
            en: 'Right Ascension & Declination (RA/DEC)',
        },
        symbol: 'α / δ',
        category: 'coordinates',
        definition: {
            pt: 'O sistema equatorial de coordenadas do céu (ICRS), equivalente à longitude e latitude da Terra projetadas na esfera celeste',
            en: 'The sky’s equatorial coordinate grid (ICRS), equivalent to Earth’s longitude and latitude projected onto the celestial sphere',
        },
    },
    {
        term: { pt: 'Ano-luz', en: 'Light-year' },
        symbol: 'ly',
        category: 'coordinates',
        definition: {
            pt: 'Unidade de distância — não de tempo: o trajeto que a luz percorre no vácuo em um ano juliano (~9,46 trilhões de km)',
            en: 'A unit of distance — not time: how far light travels through a vacuum in one Julian year (~9.46 trillion km)',
        },
    },
    {
        term: { pt: 'Unidade Astronômica', en: 'Astronomical Unit' },
        symbol: 'UA / AU',
        category: 'coordinates',
        definition: {
            pt: 'Distância média entre a Terra e o Sol (~149,6 milhões de km), usada para órbitas planetárias, cinturões de detritos e horizontes de buracos negros ultramassivos',
            en: 'Average Earth–Sun distance (~149.6 million km), used for planetary orbits, debris belts, and ultramassive black hole horizons',
        },
    },
    {
        term: { pt: 'Parsec', en: 'Parsec' },
        symbol: 'pc',
        category: 'coordinates',
        definition: {
            pt: 'Unidade padrão da astronomia profissional equivalente a 3,26 anos-luz — a distância na qual o raio da órbita da Terra (1 UA) subtende um ângulo de 1 segundo de arco',
            en: 'Standard professional astronomy distance unit equal to 3.26 light-years — the distance at which 1 AU subtends an angle of one arcsecond',
        },
    },
    {
        term: { pt: 'Paralaxe', en: 'Parallax' },
        symbol: 'π (mas)',
        category: 'coordinates',
        definition: {
            pt: 'Pequeno deslocamento aparente de uma estrela próxima quando a Terra muda de lado na órbita solar — permite medir distâncias diretamente por trigonometria (como faz a sonda Gaia)',
            en: 'Tiny apparent shift of a nearby star as Earth moves across its orbit — allowing direct geometric distance measurements (as done by Gaia)',
        },
    },
    {
        term: { pt: 'Eclíptica', en: 'Ecliptic' },
        symbol: 'ε = 23,4°',
        category: 'coordinates',
        definition: {
            pt: 'O caminho aparente que o Sol percorre na esfera celeste ao longo do ano, inclinado 23,4° em relação ao equador celeste — faixa onde também transitam a Lua e os planetas',
            en: 'The Sun’s apparent yearly path across the celestial sphere, tilted 23.4° to the celestial equator — the band along which the Moon and planets travel',
        },
    },
    {
        term: { pt: 'Zênite e Objeto Circumpolar', en: 'Zenith & Circumpolar Object' },
        symbol: '90°',
        category: 'coordinates',
        definition: {
            pt: 'O zênite é o ponto exatamente acima da sua cabeça; objetos circumpolares ficam tão perto do polo celeste visível que giram no céu sem nunca se pôr abaixo do horizonte',
            en: 'The zenith is the point directly overhead; circumpolar objects sit close enough to the visible celestial pole that they circle the sky without ever setting',
        },
    },
    {
        term: { pt: 'Movimento próprio', en: 'Proper motion' },
        symbol: 'μ (″/ano)',
        category: 'coordinates',
        definition: {
            pt: 'Deslocamento angular real de uma estrela sobre o fundo do céu ao longo dos anos devido à sua órbita pela galáxia — recordista absoluto na Estrela de Barnard (10,36″/ano)',
            en: 'A star’s real angular drift across the sky over the years as it orbits the galaxy — topped by Barnard’s Star at 10.36″/year',
        },
    },
    {
        term: { pt: 'Oposição e Periélio', en: 'Opposition & Perihelion' },
        symbol: 'q',
        category: 'coordinates',
        definition: {
            pt: 'Oposição ocorre quando um planeta externo fica no lado oposto ao Sol visto da Terra (melhor época para observá-lo); periélio é o ponto da órbita em que um astro passa mais perto do Sol',
            en: 'Opposition happens when an outer planet lies opposite the Sun from Earth (prime viewing window); perihelion is an orbit’s closest approach to the Sun',
        },
    },

    // ── LUZ & DADOS (9) ──────────────────────────────────────────────────
    {
        term: { pt: 'Magnitude aparente', en: 'Apparent magnitude' },
        symbol: 'mᵥ',
        category: 'photometry',
        definition: {
            pt: 'Escala logarítmica invertida de brilho visto da Terra: quanto menor (ou mais negativo) o número, mais brilhante o astro. O Sol marca −26,7, Sirius −1,46 e o limite do olho nu fica perto de +6',
            en: 'An inverted logarithmic brightness scale as seen from Earth: lower (or negative) numbers mean brighter objects. The Sun is −26.7, Sirius −1.46, and the naked-eye limit sits near +6',
        },
    },
    {
        term: { pt: 'Campo de Visão (FOV)', en: 'Field of View (FOV)' },
        symbol: '°',
        category: 'photometry',
        definition: {
            pt: 'Largura angular da fatia do céu exibida numa imagem. Para referência, a Lua cheia mede cerca de 0,5° — então um recorte de 2,0° equivale a quatro Luas cheias lado a lado',
            en: 'Angular width of the sky patch shown in an image. For scale, the full Moon spans ~0.5° — so a 2.0° cutout equals four full Moons side by side',
        },
    },
    {
        term: { pt: 'FITS & HiPS', en: 'FITS & HiPS' },
        symbol: 'CDS',
        category: 'photometry',
        definition: {
            pt: 'FITS é o formato científico padrão de imagens astronômicas (guarda fluxo real de fótons e coordenadas); HiPS é o mosaico hierárquico usado pelo CDS para recortar qualquer ponto do céu sob demanda',
            en: 'FITS is the scientific standard for astronomical imagery (preserving true photon flux and coordinates); HiPS is CDS’s hierarchical sky tiling for on-demand cutouts',
        },
    },
    {
        term: { pt: 'Desvio para o vermelho (Redshift)', en: 'Redshift' },
        symbol: 'z',
        category: 'photometry',
        definition: {
            pt: 'Estiramento do comprimento de onda da luz pela expansão do Universo (ou movimento de afastamento). Quanto maior z, mais distante e mais cedo na história cósmica a luz foi emitida',
            en: 'Stretching of light’s wavelength by cosmic expansion (or recession motion). Higher z means farther away and earlier in cosmic history',
        },
    },
    {
        term: { pt: 'Espectroscopia de transmissão', en: 'Transmission spectroscopy' },
        symbol: 'λ',
        category: 'photometry',
        definition: {
            pt: 'Técnica usada pelo Hubble e pelo James Webb para ler a química de exoplanetas: analisa quais comprimentos de onda da luz estelar foram absorvidos ao atravessar a atmosfera do planeta durante um trânsito',
            en: 'Technique used by Hubble and JWST to decode exoplanet atmospheres by measuring which starlight wavelengths are absorbed as light filters through the planet’s limb during transit',
        },
    },
    {
        term: { pt: 'Trânsito planetário', en: 'Planetary transit' },
        symbol: 'ΔF',
        category: 'photometry',
        definition: {
            pt: 'Pequena queda periódica no brilho de uma estrela quando um exoplaneta passa na frente de seu disco na nossa linha de visada — método principal dos telescópios Kepler e TESS',
            en: 'Tiny periodic dip in a star’s brightness as an exoplanet crosses in front of its disk along our line of sight — the primary method of Kepler and TESS',
        },
    },
    {
        term: { pt: 'Velocidade radial', en: 'Radial velocity' },
        symbol: 'vᵣ',
        category: 'photometry',
        definition: {
            pt: 'Pequeno vai-e-vem de uma estrela puxada pela gravidade de um planeta ou companheira invisível, medido pelo efeito Doppler nas linhas espectrais — revela a massa mínima do companheiro',
            en: 'Subtle back-and-forth wobble of a star tugged by an orbiting planet or unseen companion, measured via Doppler shifts to reveal the companion’s minimum mass',
        },
    },
    {
        term: { pt: 'Interferometria (VLBI)', en: 'Interferometry (VLBI)' },
        symbol: 'B / λ',
        category: 'photometry',
        definition: {
            pt: 'Combinação sincronizada de vários telescópios separados por quilômetros — ou continentes inteiros, como no Event Horizon Telescope — para alcançar a nitidez de uma única antena gigante',
            en: 'Synchronized linking of multiple telescopes separated by kilometers — or entire continents, as in the Event Horizon Telescope — to match the sharpness of a single giant dish',
        },
    },
    {
        term: { pt: 'Variáveis Cefeidas', en: 'Cepheid variables' },
        symbol: 'P–L',
        category: 'photometry',
        definition: {
            pt: 'Estrelas gigantes pulsantes cujo ritmo de variação de brilho revela diretamente sua luminosidade real (Lei de Leavitt) — servem como “velas padrão” para medir distâncias até outras galáxias',
            en: 'Pulsating giant stars whose brightness period directly reveals their true luminosity (Leavitt’s Law) — acting as “standard candles” to measure distances to other galaxies',
        },
    },

    // ── ASTROFÍSICA (11) ─────────────────────────────────────────────────
    {
        term: { pt: 'Massa Solar & Raio Solar', en: 'Solar Mass & Solar Radius' },
        symbol: 'M☉ / R☉',
        category: 'physics',
        definition: {
            pt: 'Réguas padrão da astrofísica ancoradas no nosso Sol (1 M☉ ≈ 1,99 × 10³⁰ kg; 1 R☉ ≈ 695.700 km)',
            en: 'Standard astrophysical yardsticks anchored to our Sun (1 M☉ ≈ 1.99 × 10³⁰ kg; 1 R☉ ≈ 695,700 km)',
        },
    },
    {
        term: { pt: 'Raio de Schwarzschild', en: 'Schwarzschild radius' },
        symbol: 'rₛ',
        category: 'physics',
        definition: {
            pt: 'O raio do horizonte de eventos de um buraco negro sem rotação (~2,95 km por massa solar) — a fronteira a partir da qual a velocidade de escape supera a velocidade da luz',
            en: 'The event-horizon radius of a non-rotating black hole (~2.95 km per solar mass) — the boundary where escape velocity exceeds the speed of light',
        },
    },
    {
        term: { pt: 'Disco de acreção', en: 'Accretion disk' },
        symbol: 'AGN',
        category: 'physics',
        definition: {
            pt: 'Redemoinho de gás e poeira espiralando em torno de um buraco negro, estrela de nêutrons ou protoestrela; o atrito extremo aquece a matéria até milhões de graus, alimentando quasares e microquasares',
            en: 'Swirling disk of gas and dust spiraling into a black hole, neutron star, or protostar; extreme friction heats the matter to millions of degrees, powering quasars and microquasars',
        },
    },
    {
        term: { pt: 'Lente gravitacional', en: 'Gravitational lensing' },
        symbol: 'θ_E',
        category: 'physics',
        definition: {
            pt: 'Desvio e ampliação da luz de astros distantes pela curvatura do espaço-tempo ao redor de galáxias ou aglomerados em primeiro plano — cria arcos luminosos e imagens múltiplas como a Cruz de Einstein',
            en: 'Bending and magnification of distant light by spacetime curved around foreground galaxies or clusters — producing glowing arcs and multiple images such as the Einstein Cross',
        },
    },
    {
        term: { pt: 'Movimento superluminal', en: 'Superluminal motion' },
        symbol: 'β_app > 1',
        category: 'physics',
        definition: {
            pt: 'Ilusão relativística observada em jatos de quasares e blazares apontados quase direto para a Terra: nuvens de plasma viajando perto de c parecem cruzar o céu mais rápido do que a luz',
            en: 'Relativistic projection illusion in quasar and blazar jets aimed nearly straight at Earth: plasma knots moving near c appear to sweep sideways faster than light',
        },
    },
    {
        term: { pt: 'Matéria escura', en: 'Dark matter' },
        symbol: 'DM',
        category: 'physics',
        definition: {
            pt: 'Componente invisível que não emite nem absorve luz, mas responde por ~85% de toda a matéria do Universo — mantendo galáxias coesas e esculpindo os grandes aglomerados como Coma e Aglomerado da Bala',
            en: 'Invisible component that neither emits nor absorbs light yet accounts for ~85% of all matter in the Universe — binding galaxies and shaping massive clusters like Coma and the Bullet Cluster',
        },
    },
    {
        term: { pt: 'Limite de Chandrasekhar', en: 'Chandrasekhar limit' },
        symbol: '1,4 M☉',
        category: 'physics',
        definition: {
            pt: 'Massa máxima (~1,4 M☉) que uma anã branca consegue sustentar sem colapsar. Acima desse teto, o núcleo explode numa supernova termonuclear Tipo Ia ou colapsa em estrela de nêutrons',
            en: 'Maximum mass (~1.4 M☉) a white dwarf can support against gravity. Beyond this ceiling, the core detonates as a Type Ia supernova or collapses into a neutron star',
        },
    },
    {
        term: { pt: 'Pressão de degenerescência', en: 'Degeneracy pressure' },
        symbol: 'WD / NS',
        category: 'physics',
        definition: {
            pt: 'Força quântica nascida do princípio de exclusão de Pauli que impede elétrons (em anãs brancas) ou nêutrons (em pulsares) de ocupar o mesmo estado — segurando cadáveres estelares sem fusão nuclear',
            en: 'Quantum force rooted in the Pauli exclusion principle preventing electrons (in white dwarfs) or neutrons (in pulsars) from sharing identical states — propping up dead stars without fusion',
        },
    },
    {
        term: { pt: 'Região H II', en: 'H II region' },
        symbol: 'H II',
        category: 'physics',
        definition: {
            pt: 'Nuvem gigante de hidrogênio ionizado pela radiação ultravioleta feroz de estrelas jovens e massivas recém-nascidas — como a Nebulosa de Órion, Lagoa, Carina e Tarântula',
            en: 'Giant cloud of hydrogen ionized by intense ultraviolet light from hot, massive newborn stars — such as the Orion, Lagoon, Carina, and Tarantula nebulae',
        },
    },
    {
        term: { pt: 'Estrela Wolf-Rayet', en: 'Wolf-Rayet star' },
        symbol: 'WR',
        category: 'physics',
        definition: {
            pt: 'Fase avançada, rara e violenta de estrelas supermassivas que já perderam suas camadas externas de hidrogênio e sopram ventos furiosos acima de 1.500 km/s antes de explodir em supernova',
            en: 'Rare, furious late stage of very massive stars stripped of their outer hydrogen envelopes, blasting winds past 1,500 km/s shortly before core-collapse supernova',
        },
    },
    {
        term: { pt: 'Galáxia Starburst', en: 'Starburst galaxy' },
        symbol: 'SFR',
        category: 'physics',
        definition: {
            pt: 'Galáxia passando por um surto frenético de nascimento de estrelas — dezenas de vezes acima do ritmo normal, frequentemente disparado por colisões galácticas (como M82 e as Antenas)',
            en: 'Galaxy undergoing a short-lived frenzy of star formation — dozens of times above the normal rate, often ignited by galactic encounters (like M82 and the Antennae)',
        },
    },

    // ── MUNDOS & ÓRBITAS (7) ─────────────────────────────────────────────
    {
        term: { pt: 'Zona habitável', en: 'Habitable zone' },
        symbol: 'HZ',
        category: 'worlds',
        definition: {
            pt: 'Faixa de distâncias ao redor de uma estrela onde um planeta rochoso com atmosfera adequada poderia manter água líquida na superfície — varia bastante entre anãs vermelhas e estrelas tipo Sol',
            en: 'Range of orbital distances around a star where a rocky planet with a suitable atmosphere could sustain surface liquid water — shifting tightly inward around cool red dwarfs',
        },
    },
    {
        term: { pt: 'Acoplamento de maré', en: 'Tidal locking' },
        symbol: '1:1',
        category: 'worlds',
        definition: {
            pt: 'Estado em que a rotação de um astro sincroniza com sua órbita, mantendo sempre a mesma face voltada para o corpo maior — caso da nossa Lua em relação à Terra e de exoplanetas próximos como TRAPPIST-1e',
            en: 'State where a body’s spin matches its orbital period, keeping one hemisphere permanently facing its host — seen in Earth’s Moon and close-in exoplanets like TRAPPIST-1e',
        },
    },
    {
        term: { pt: 'Ressonância orbital', en: 'Orbital resonance' },
        symbol: 'p:q',
        category: 'worlds',
        definition: {
            pt: 'Sincronia gravitacional em que os períodos orbitais de dois ou mais corpos mantêm uma razão simples de números inteiros — como Io, Europa e Ganimedes (4:2:1) ou Plutão e Netuno (2:3)',
            en: 'Gravitational lock where orbital periods of two or more bodies form simple integer ratios — such as Io, Europa, and Ganymede (4:2:1) or Pluto and Neptune (2:3)',
        },
    },
    {
        term: { pt: 'Limite de Roche', en: 'Roche limit' },
        symbol: 'd_R',
        category: 'worlds',
        definition: {
            pt: 'Distância mínima que uma lua ou cometa pode se aproximar de um planeta antes que a força de maré supere sua própria gravidade e o despedace — formando anéis planetários',
            en: 'Minimum distance a moon or comet can approach a planet before tidal forces overwhelm its self-gravity and tear it apart — seeding planetary rings',
        },
    },
    {
        term: { pt: 'Criovulcanismo', en: 'Cryovolcanism' },
        symbol: 'H₂O / N₂',
        category: 'worlds',
        definition: {
            pt: 'Vulcanismo gelado no qual, em vez de lava rochosa, um mundo expele água líquida, amônia, salmouras ou nitrogênio — observado em plumas ativas de Encélado, Tritão e nos depósitos de Ceres',
            en: 'Ice volcanism erupting liquid water, brines, ammonia, or nitrogen instead of molten rock — observed in active plumes on Enceladus and Triton and salt domes on Ceres',
        },
    },
    {
        term: { pt: 'Efeito estufa descontrolado', en: 'Runaway greenhouse' },
        symbol: 'CO₂',
        category: 'worlds',
        definition: {
            pt: 'Ciclo de retroalimentação extrema em que o calor evapora oceanos e acumula gases estufa opacos ao infravermelho até tornar o planeta permanentemente escaldante — o destino dramático de Vênus',
            en: 'Extreme feedback loop where warming evaporates oceans and builds an infrared-trapping atmosphere until surface temperatures soar permanently — the dramatic fate of Venus',
        },
    },
    {
        term: { pt: 'Mundo Hycean & Super-Terra', en: 'Hycean World & Super-Earth' },
        symbol: 'R⊕',
        category: 'worlds',
        definition: {
            pt: 'Super-Terras são exoplanetas mais massivos que a Terra e menores que Netuno; mundos “Hycean” são uma classe proposta de sub-Netunos temperados com oceanos globais sob atmosferas ricas em hidrogênio (como o debate em torno de K2-18b)',
            en: 'Super-Earths are exoplanets more massive than Earth yet lighter than Neptune; “Hycean” worlds are a proposed class of temperate sub-Neptunes combining global oceans with hydrogen-rich skies (debated for K2-18b)',
        },
    },
];