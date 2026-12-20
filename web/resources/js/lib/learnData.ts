import type { CelestialObjectType, LocalizedText } from '../types/domain';

export interface BodyGuideEntry {
    type: CelestialObjectType;
    accent: 'raspberry' | 'emerald' | 'amber' | 'cobalt';
    summary: LocalizedText;
    howItForms: LocalizedText;
    howToSpot: LocalizedText;
}

export const BODY_GUIDES: BodyGuideEntry[] = [
    {
        type: 'nebula',
        accent: 'raspberry',
        summary: {
            pt: 'Nuvens gigantescas de gás (sobretudo hidrogênio e hélio) e poeira cósmica. Podem ser berçários onde estrelas nascem (regiões H II) ou envelopes ejetados por estrelas moribundas (nebulosas planetárias)',
            en: 'Vast clouds of gas (mostly hydrogen and helium) and cosmic dust. They can be star-forming nurseries (H II regions) or glowing shells shed by dying stars (planetary nebulae)',
        },
        howItForms: {
            pt: 'Sob a própria gravidade, regiões densas colapsam formando protoestrelas cuja radiação UV ioniza o gás ao redor — ou, no fim da vida de estrelas tipo solar, as camadas externas são sopradas para o espaço',
            en: 'Under self-gravity, dense pockets collapse into protostars whose UV light ionizes surrounding gas — or, at the end of a Sun-like star’s life, outer layers drift off into space',
        },
        howToSpot: {
            pt: 'Compare DSS2 (óptico) com AllWISE (infravermelho médio): a poeira escura que bloqueia a luz visível acende como filamentos brilhantes no infravermelho',
            en: 'Compare DSS2 (optical) with AllWISE (mid-infrared): dark dust lanes blocking visible light ignite as glowing filaments in infrared',
        },
    },
    {
        type: 'star',
        accent: 'amber',
        summary: {
            pt: 'Esferas de plasma mantidas em equilíbrio entre a gravidade (que puxa para dentro) e a fusão nuclear no núcleo (que empurra para fora). Variam de anãs vermelhas frias a hipergigantes colossais',
            en: 'Plasma spheres balanced between inward gravity and outward nuclear fusion. They range from cool red dwarfs to colossal hypergiants',
        },
        howItForms: {
            pt: 'Nascem dentro de nuvens moleculares quando um núcleo denso atinge ~10 milhões de Kelvin e inicia a fusão de hidrogênio em hélio',
            en: 'Born inside molecular clouds when a collapsing core reaches ~10 million Kelvin and ignites hydrogen-to-helium fusion',
        },
        howToSpot: {
            pt: 'A cor denuncia a temperatura: estrelas azuis (O/B) passam de 20.000 K; amarelas como o Sol (G) ficam perto de 5.800 K; vermelhas (M) ficam abaixo de 3.800 K e explodem de brilho no 2MASS',
            en: 'Color reveals temperature: blue stars (O/B) top 20,000 K; yellow stars like the Sun (G) sit near 5,800 K; red stars (M) stay under 3,800 K and blaze in 2MASS',
        },
    },
    {
        type: 'star_system',
        accent: 'emerald',
        summary: {
            pt: 'Duas ou mais estrelas ligadas pela gravidade orbitando um centro de massa comum. Mais da metade das estrelas massivas da Via Láctea vive em pares ou sistemas múltiplos',
            en: 'Two or more gravitationally bound stars orbiting a common center of mass. Over half of massive Milky Way stars live in pairs or multiples',
        },
        howItForms: {
            pt: 'Fragmentação simultânea da mesma nuvem molecular durante o colapso — gerando irmãs que podem trocar massa ou colidir ventos estelares ao longo da vida',
            en: 'Simultaneous fragmentation of the same collapsing molecular cloud — creating siblings that can exchange mass or collide stellar winds',
        },
        howToSpot: {
            pt: 'Sistemas próximos como Alpha Centauri se separam em telescópios pequenos; pares extremos como Eta Carinae brilham forte no infravermelho pela poeira ejetada',
            en: 'Nearby systems like Alpha Centauri split in small scopes; extreme pairs like Eta Carinae blaze in infrared from freshly ejected dust',
        },
    },
    {
        type: 'galaxy',
        accent: 'cobalt',
        summary: {
            pt: 'Ilhas cósmicas contendo de dezenas de milhões a trilhões de estrelas, gás, poeira e matéria escura, mantidas unidas pela gravidade. Podem ser espirais, elípticas ou irregulares',
            en: 'Cosmic islands holding tens of millions to trillions of stars, gas, dust, and dark matter bound by gravity — shaped as spirals, ellipticals, or irregulars',
        },
        howItForms: {
            pt: 'Crescimento hierárquico ao longo de bilhões de anos: halos de matéria escura atraem gás primordial e fundem galáxias menores em discos e bojos gigantes',
            en: 'Hierarchical growth over billions of years: dark matter halos draw in primordial gas and merge smaller galaxies into giant disks and bulges',
        },
        howToSpot: {
            pt: 'No óptico (DSS2) você vê braços espirais e faixas escuras de poeira; no rádio (NVSS), radiogaláxias como Cygnus A revelam jatos muito maiores que a própria galáxia',
            en: 'Optical (DSS2) shows spiral arms and dust lanes; radio (NVSS) reveals jets in radio galaxies like Cygnus A dwarfing the galaxy itself',
        },
    },
    {
        type: 'star_cluster',
        accent: 'emerald',
        summary: {
            pt: 'Famílias de estrelas nascidas juntas da mesma nuvem. Aglomerados abertos (como as Plêiades) são jovens e soltos; globulares (como M13) são esferas antigas com centenas de milhares de estrelas',
            en: 'Families of stars born together from one cloud. Open clusters (like the Pleiades) are young and loose; globulars (like M13) are ancient spheres of hundreds of thousands of stars',
        },
        howItForms: {
            pt: 'Uma única nuvem molecular gigante forma centenas ou milhões de estrelas quase ao mesmo tempo, servindo de laboratório natural porque todas têm a mesma idade e distância',
            en: 'A single giant molecular cloud births hundreds to millions of stars at once, creating a natural lab where all members share the same age and distance',
        },
        howToSpot: {
            pt: 'No 2MASS (infravermelho próximo), poeira interestelar desaparece e os núcleos densos dos aglomerados ficam super nítidos',
            en: 'In 2MASS (near-infrared), interstellar dust fades away and dense cluster cores snap into sharp focus',
        },
    },
    {
        type: 'supernova_remnant',
        accent: 'raspberry',
        summary: {
            pt: 'A casca de gás e ondas de choque em expansão deixada depois que uma estrela massiva explode em supernova — enriquecendo o espaço com oxigênio, silício, cálcio e ferro',
            en: 'The expanding shell of gas and shockwaves left behind after a massive star detonates as a supernova — seeding space with oxygen, silicon, calcium, and iron',
        },
        howItForms: {
            pt: 'O colapso do núcleo de ferro lança as camadas externas a milhares de km/s, varrendo e aquecendo o meio interestelar ao redor por dezenas de milhares de anos',
            en: 'Iron-core collapse hurls outer layers outward at thousands of km/s, sweeping and heating surrounding interstellar gas for tens of thousands of years',
        },
        howToSpot: {
            pt: 'Troque para rádio (NVSS): elétrons relativísticos presos em campos magnéticos comprimidos fazem remanescentes como Cas A e M1 acenderem como anéis nítidos',
            en: 'Switch to radio (NVSS): relativistic electrons trapped in compressed magnetic fields make remnants like Cas A and M1 light up as crisp rings',
        },
    },
    {
        type: 'black_hole',
        accent: 'cobalt',
        summary: {
            pt: 'Regiões do espaço-tempo onde a gravidade é tão intensa que nada — nem a luz — escapa de dentro do horizonte de eventos. Podem ter massas estelares ou bilhões de Sóis nos centros galácticos',
            en: 'Regions of spacetime where gravity is so intense that nothing — not even light — escapes the event horizon, ranging from stellar-mass to billions of Suns in galactic cores',
        },
        howItForms: {
            pt: 'Buracos negros estelares nascem do colapso de estrelas muito massivas (>20–25 M☉); os supermassivos cresceram por acreção de gás e fusões desde o Universo jovem',
            en: 'Stellar black holes form from collapsing very massive stars (>20–25 M☉); supermassive ones grew via gas accretion and mergers since the early Universe',
        },
        howToSpot: {
            pt: 'Não vemos o buraco negro em si, mas o gás superaquecido ao redor, jatos em rádio (NVSS) e a poeira aquecida pelo núcleo ativo no AllWISE',
            en: 'We cannot see the black hole itself, but rather its glowing surrounding gas, radio jets (NVSS), and AGN-heated dust in AllWISE',
        },
    },
    {
        type: 'quasar',
        accent: 'raspberry',
        summary: {
            pt: 'Núcleos ativos de galáxias distantes alimentados por buracos negros supermassivos engolindo gás em ritmo extremo — tão luminosos que ofuscam toda a galáxia hospedeira a bilhões de anos-luz',
            en: 'Active galactic nuclei powered by supermassive black holes devouring gas at extreme rates — outshining their entire host galaxies across billions of light-years',
        },
        howItForms: {
            pt: 'Fritas gravitacionais em fusões de galáxias despejam enormes reservas de gás no disco de acreção central, convertendo até ~10–40% da massa em radiação pura',
            en: 'Gravitational torques from galaxy mergers funnel vast gas reserves into the central accretion disk, converting up to ~10–40% of mass directly into radiation',
        },
        howToSpot: {
            pt: 'No óptico (DSS2) parecem apenas uma estrela pontual discreta; no rádio (NVSS), quasares como 3C 273 e 3C 48 saltam na tela como faróis brilhantes',
            en: 'In optical plates (DSS2) they look like faint point-like stars; in radio (NVSS), quasars like 3C 273 and 3C 48 flare out like bright beacons',
        },
    },
    {
        type: 'pulsar',
        accent: 'emerald',
        summary: {
            pt: 'Estrelas de nêutrons ultradensas girando dezenas ou centenas de vezes por segundo e varrendo o espaço com feixes de rádio e raios X como um farol cósmico',
            en: 'Ultradense neutron stars spinning dozens to hundreds of times per second, sweeping beams of radio waves and X-rays like cosmic lighthouses',
        },
        howItForms: {
            pt: 'Nascem quando o núcleo de uma estrela massiva colapsa em supernova, esmagando mais massa que a do Sol numa esfera de ~20 km de diâmetro',
            en: 'Born when a massive star’s core collapses in a supernova, crushing over a Sun’s worth of mass into a ~20 km sphere',
        },
        howToSpot: {
            pt: 'Quase invisíveis no óptico (DSS2) — revelam-se em pulsos periódicos no rádio (NVSS) e em nebulosas de vento de pulsar nos raios X',
            en: 'Nearly invisible in optical plates (DSS2) — revealed via periodic radio pulses (NVSS) and X-ray pulsar wind nebulae',
        },
    },
    {
        type: 'white_dwarf',
        accent: 'cobalt',
        summary: {
            pt: 'O núcleo estelar exposto e densíssimo que resta quando estrelas como o Sol encerram a fusão nuclear — uma massa solar comprimida no tamanho da Terra',
            en: 'The exposed, superdense core left behind after Sun-like stars end nuclear fusion — a solar mass compressed into an Earth-sized sphere',
        },
        howItForms: {
            pt: 'Depois de soprar as camadas externas numa nebulosa planetária, o núcleo de carbono e oxigênio esfria lentamente sustentado por degenerescência eletrônica',
            en: 'After shedding its outer layers as a planetary nebula, the carbon-oxygen core cools over billions of years, held up by electron degeneracy pressure',
        },
        howToSpot: {
            pt: 'Brilham forte no azul e ultravioleta; companheiras próximas como Sirius B exigem alta resolução para escapar do ofuscamento da estrela principal',
            en: 'Shine strongly in blue and UV light; close companions like Sirius B require high resolution to separate from the primary star’s glare',
        },
    },
    {
        type: 'brown_dwarf',
        accent: 'raspberry',
        summary: {
            pt: 'Objetos subestelares entre planetas gigantes e estrelas — massivos demais para serem planetas, mas leves demais para sustentar fusão de hidrogênio',
            en: 'Substellar objects bridging giant planets and the smallest stars — too massive to be planets, yet too light for sustained hydrogen fusion',
        },
        howItForms: {
            pt: 'Colapsam de nuvens de gás como estrelas, mas abaixo de ~0,08 M☉ nunca atingem temperatura central suficiente e apenas esfriam ao longo da vida',
            en: 'Collapse from gas clouds like stars, yet below ~0.08 M☉ never sustain core hydrogen fusion and cool steadily over time',
        },
        howToSpot: {
            pt: 'Invisíveis ou muito fracas no óptico (DSS2), mas acendem com destaque no infravermelho próximo e médio (2MASS e AllWISE)',
            en: 'Faint or invisible in optical plates (DSS2), yet stand out brightly in near- and mid-infrared (2MASS and AllWISE)',
        },
    },
    {
        type: 'exoplanet',
        accent: 'emerald',
        summary: {
            pt: 'Planetas orbitando outras estrelas fora do Sistema Solar — de mundos rochosos na zona habitável a Júpiteres quentes com chuvas de silicatos',
            en: 'Planets orbiting stars beyond our Solar System — from rocky habitable-zone worlds to scorching hot Jupiters with silicate rain',
        },
        howItForms: {
            pt: 'Crescem por acreção de poeira e gás dentro de discos protoplanetários em volta de estrelas jovens, frequentemente migrando de órbita',
            en: 'Grow by accreting dust and gas inside protoplanetary disks around young stars, often migrating across orbits',
        },
        howToSpot: {
            pt: 'Detectados por trânsitos no óptico e velocidade radial; espectroscopia no infravermelho (JWST) revela água, CO₂ e metano em suas atmosferas',
            en: 'Found via optical transits and radial velocity; infrared spectroscopy (JWST) decodes water vapor, CO₂, and methane in their atmospheres',
        },
    },
    {
        type: 'galaxy_cluster',
        accent: 'cobalt',
        summary: {
            pt: 'As maiores estruturas gravitacionalmente ligadas do cosmos — reunindo dezenas a milhares de galáxias mergulhadas em gás a milhões de graus e halos de matéria escura',
            en: 'The largest gravitationally bound structures in the cosmos — binding dozens to thousands of galaxies inside million-degree gas and dark matter halos',
        },
        howItForms: {
            pt: 'Montam-se ao longo de bilhões de anos nos cruzamentos da teia cósmica, onde filamentos de matéria escura atraem e fundem grupos de galáxias',
            en: 'Assemble over billions of years at nodes of the cosmic web where dark matter filaments funnel and merge galaxy groups',
        },
        howToSpot: {
            pt: 'No óptico revelam centenas de galáxias elípticas e arcos de lente gravitacional; nos raios X brilha o gás quente intraglomerado',
            en: 'Optical light reveals hundreds of elliptical galaxies and lensing arcs; X-rays expose the superheated intracluster plasma',
        },
    },
    {
        type: 'solar_body',
        accent: 'amber',
        summary: {
            pt: 'Planetas rochosos, gigantes gasosos e de gelo, planetas-anões e luas oceânicas que orbitam o nosso Sol — a régua de escala mais próxima para entender o cosmos',
            en: 'Rocky planets, gas and ice giants, dwarf planets, and ocean moons orbiting our Sun — our closest yardstick for cosmic scale',
        },
        howItForms: {
            pt: 'Condensaram-se há ~4,5 bilhões de anos a partir do disco protoplanetário solar: metais e silicatos perto do Sol; gelos e gases leves nas regiões externas',
            en: 'Condensed ~4.5 billion years ago from the solar protoplanetary disk: metals and rock near the Sun; ices and light gases farther out',
        },
        howToSpot: {
            pt: 'Mapeados em alta resolução por sondas espaciais (Voyager, Cassini, Juno, New Horizons) e observáveis a olho nu ou em pequenos telescópios',
            en: 'Mapped in high resolution by robotic probes (Voyager, Cassini, Juno, New Horizons) and observable by naked eye or small scopes',
        },
    },
];

export interface OfficialSource {
    name: string;
    category: 'agency' | 'database' | 'telescope' | 'education';
    url: string;
    region: string;
    description: LocalizedText;
}

export const OFFICIAL_SOURCES: OfficialSource[] = [
    {
        name: 'CDS · SIMBAD & Aladin',
        category: 'database',
        url: 'https://simbad.cds.unistra.fr/simbad/',
        region: 'França / Europa',
        description: {
            pt: 'A maior base astronômica de referência do mundo (Estrasburgo) — de onde vêm as coordenadas, classificações e os recortes HiPS2FITS usados no Balteus Orionis.',
            en: 'The world’s reference astronomical database (Strasbourg) — powering the coordinates, classifications, and HiPS2FITS cutouts used in Balteus Orionis.',
        },
    },
    {
        name: 'NASA Science · Universe',
        category: 'agency',
        url: 'https://science.nasa.gov/universe/',
        region: 'EUA',
        description: {
            pt: 'Portal oficial de astrofísica da NASA com artigos atualizados sobre exoplanetas, buracos negros, cosmologia e missões em andamento.',
            en: 'NASA’s official astrophysics portal with up-to-date articles on exoplanets, black holes, cosmology, and active missions.',
        },
    },
    {
        name: 'ESA / Webb & Hubble',
        category: 'telescope',
        url: 'https://esawebb.org/images/',
        region: 'Europa / EUA',
        description: {
            pt: 'Arquivo europeu em altíssima resolução (incluindo arquivos FITS originais) das imagens científicas do Telescópio Espacial James Webb e do Hubble.',
            en: 'High-resolution European archive (including original FITS files) of James Webb and Hubble Space Telescope science imagery.',
        },
    },
    {
        name: 'ESO · European Southern Observatory',
        category: 'telescope',
        url: 'https://www.eso.org/public/images/',
        region: 'Chile / Europa',
        description: {
            pt: 'Observatório responsável pelo VLT, ALMA e pelo futuro ELT no deserto do Atacama — acervo fotográfico e científico sob licença aberta CC BY 4.0.',
            en: 'Operator of the VLT, ALMA, and the upcoming ELT in Chile’s Atacama Desert — open-access image and science archive under CC BY 4.0.',
        },
    },
    {
        name: 'NASA SDO · Solar Dynamics Observatory',
        category: 'telescope',
        url: 'https://sdo.gsfc.nasa.gov/data/',
        region: 'EUA',
        description: {
            pt: 'Monitoramento contínuo do Sol em múltiplas faixas ópticas e de ultravioleta extremo — fonte direta das 4 camadas solares do nosso Atlas.',
            en: 'Continuous multi-wavelength optical and extreme-UV monitoring of the Sun — the direct source of our Atlas’s 4 solar layers.',
        },
    },
    {
        name: 'Chandra X-ray Observatory',
        category: 'telescope',
        url: 'https://chandra.harvard.edu/photo/',
        region: 'EUA',
        description: {
            pt: 'Telescópio espacial de raios-X da NASA/Smithsonian com explicações didáticas excelentes sobre supernovas, pulsares e aglomerados de galáxias.',
            en: 'NASA/Smithsonian X-ray space observatory with outstanding educational explainers on supernovae, pulsars, and galaxy clusters.',
        },
    },
    {
        name: 'NOIRLab · NSF',
        category: 'telescope',
        url: 'https://noirlab.edu/public/images/',
        region: 'EUA / Chile',
        description: {
            pt: 'Centro dos observatórios Gemini, Vera C. Rubin e Cerro Tololo, com galeria aberta em alta resolução e materiais educativos.',
            en: 'Home to Gemini, Vera C. Rubin, and Cerro Tololo observatories, offering an open high-res gallery and educational resources.',
        },
    },
    {
        name: 'MAST · Mikulski Archive for Space Telescopes',
        category: 'database',
        url: 'https://mast.stsci.edu/',
        region: 'EUA',
        description: {
            pt: 'Repositório científico oficial do STScI com dados públicos brutos de Hubble, Webb, TESS, Kepler e GALEX.',
            en: 'Official STScI science archive hosting public raw datasets from Hubble, Webb, TESS, Kepler, and GALEX.',
        },
    },
    {
        name: 'IAU · International Astronomical Union',
        category: 'agency',
        url: 'https://www.iau.org/',
        region: 'Internacional',
        description: {
            pt: 'Autoridade internacional responsável pela nomenclatura oficial de estrelas, constelações, planetas e fenômenos astronômicos.',
            en: 'The international authority responsible for official naming of stars, constellations, planets, and astronomical phenomena.',
        },
    },
    {
        name: 'Observatório Nacional (ON / MCTI)',
        category: 'education',
        url: 'https://www.gov.br/observatorio/pt-br',
        region: 'Brasil',
        description: {
            pt: 'Instituição brasileira de pesquisa em astronomia, astrofísica e geofísica, com materiais de divulgação científica e efemérides em português.',
            en: 'Brazil’s national research institute in astronomy, astrophysics, and geophysics, offering science outreach and ephemerides in Portuguese.',
        },
    },
    {
        name: 'APOD · Astronomy Picture of the Day',
        category: 'education',
        url: 'https://apod.nasa.gov/apod/astropix.html',
        region: 'EUA (NASA)',
        description: {
            pt: 'Desde 1995 publica diariamente uma imagem ou fenômeno astronômico acompanhado de uma explicação curta escrita por astrônomos profissionais.',
            en: 'Since 1995, publishes a daily astronomical image or phenomenon accompanied by a concise explanation written by professional astronomers.',
        },
    },
];

export interface GlossaryTerm {
    term: LocalizedText;
    symbol?: string;
    category: 'coordinates' | 'photometry' | 'physics' | 'data';
    definition: LocalizedText;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
    {
        term: { pt: 'Ascensão Reta (RA) e Declinação (DEC)', en: 'Right Ascension (RA) & Declination (DEC)' },
        symbol: 'α / δ',
        category: 'coordinates',
        definition: {
            pt: 'O “GPS” do céu no sistema equatorial ICRS: RA equivale à longitude celeste (0° a 360°) e DEC equivale à latitude (−90° no Polo Sul Celeste a +90° no Polo Norte Celeste).',
            en: 'The sky’s “GPS” in the ICRS equatorial system: RA works like celestial longitude (0°–360°) and DEC like latitude (−90° South Celestial Pole to +90° North Celestial Pole).',
        },
    },
    {
        term: { pt: 'Ano-luz (ly)', en: 'Light-year (ly)' },
        symbol: 'ly',
        category: 'coordinates',
        definition: {
            pt: 'Unidade de distância — não de tempo. É o trajeto que a luz percorre no vácuo em um ano juliano: cerca de 9,46 trilhões de quilômetros.',
            en: 'A unit of distance — not time. It is how far light travels in a vacuum in one Julian year: roughly 9.46 trillion kilometers.',
        },
    },
    {
        term: { pt: 'Unidade Astronômica (UA)', en: 'Astronomical Unit (AU)' },
        symbol: 'UA / AU',
        category: 'coordinates',
        definition: {
            pt: 'Distância média entre a Terra e o Sol (~149,6 milhões de km). Ideal para medir órbitas planetárias, discos de poeira e horizontes de buracos negros ultramassivos.',
            en: 'Average Earth–Sun distance (~149.6 million km). Ideal for planetary orbits, dust disks, and ultramassive black hole horizons.',
        },
    },
    {
        term: { pt: 'Magnitude aparente (V)', en: 'Apparent magnitude (V)' },
        symbol: 'm_V',
        category: 'photometry',
        definition: {
            pt: 'Escala logarítmica invertida de brilho visto da Terra: quanto menor (ou mais negativo) o número, mais brilhante o objeto. O Sol tem −26,7; Sirius −1,46; o limite do olho nu fica perto de +6.',
            en: 'An inverted logarithmic brightness scale as seen from Earth: smaller (or more negative) numbers mean brighter objects. The Sun is −26.7; Sirius −1.46; naked-eye limit is ~+6.',
        },
    },
    {
        term: { pt: 'Paralaxe estelar', en: 'Stellar parallax' },
        symbol: 'π (mas)',
        category: 'coordinates',
        definition: {
            pt: 'Pequeno deslocamento aparente de uma estrela próxima quando observada de lados opostos da órbita da Terra. É o método geométrico mais direto para medir distâncias estelares.',
            en: 'Tiny apparent shift of a nearby star viewed from opposite sides of Earth’s orbit — the most direct geometric way to measure stellar distances.',
        },
    },
    {
        term: { pt: 'Redshift (desvio para o vermelho)', en: 'Redshift' },
        symbol: 'z',
        category: 'physics',
        definition: {
            pt: 'Estiramento do comprimento de onda da luz causado pela expansão do Universo. Quanto maior z (ex.: TON 618 em z = 2,22), mais distante e mais jovem era o Universo quando a luz partiu.',
            en: 'Stretching of light’s wavelength by cosmic expansion. Higher z (e.g., TON 618 at z = 2.22) means greater distance and an earlier epoch of cosmic history.',
        },
    },
    {
        term: { pt: 'Raio de Schwarzschild', en: 'Schwarzschild radius' },
        symbol: 'rₛ',
        category: 'physics',
        definition: {
            pt: 'Raio do horizonte de eventos de um buraco negro sem rotação: a fronteira a partir da qual a velocidade de escape supera a velocidade da luz.',
            en: 'The event horizon radius of a non-rotating black hole: the boundary where escape velocity exceeds the speed of light.',
        },
    },
    {
        term: { pt: 'Campo de Visão (FOV)', en: 'Field of View (FOV)' },
        symbol: 'FOV (°)',
        category: 'data',
        definition: {
            pt: 'Largura angular da fatia de céu capturada em uma imagem. A Lua cheia mede cerca de 0,5° — então um recorte com FOV de 2,0° (como Carina) equivale a quatro Luas lado a lado.',
            en: 'Angular width of the sky patch captured in an image. The full Moon spans ~0.5° — so a 2.0° cutout (like Carina) equals four full Moons side by side.',
        },
    },
    {
        term: { pt: 'FITS e HiPS', en: 'FITS & HiPS' },
        symbol: 'FITS',
        category: 'data',
        definition: {
            pt: 'FITS é o formato científico padrão de imagens astronômicas com dados fotométricos reais; HiPS é a pirâmide de mosaicos do CDS que permite recortar qualquer região do céu sob demanda.',
            en: 'FITS is the standard scientific format storing raw photometric pixel values; HiPS is CDS’s hierarchical sky-tile pyramid allowing on-demand cutouts anywhere in the sky.',
        },
    },
];