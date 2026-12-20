import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import { normalizeSearchText } from '../../lib/search';
import type { CelestialObjectType, LocalizedText } from '../../types/domain';

interface CatalogSample {
    id: number;
    slug: string;
    catalog_id: string;
    name: LocalizedText;
    distance_label: LocalizedText | null;
    hero_image_path: string | null;
}

interface BodiesProps {
    catalogByType: Record<
        CelestialObjectType,
        { count: number; samples: CatalogSample[] }
    >;
    totalPublished: number;
}

type SpectralBandFilter = 'optical' | 'infrared' | 'radio' | 'uv' | 'xray';

interface BodyGuideEntry {
    type: CelestialObjectType;
    accent: string;
    bands: SpectralBandFilter[];
    summary: LocalizedText;
    howItForms: LocalizedText;
    bestBand: LocalizedText;
}

const BAND_FILTER_LABELS: Array<{
    id: SpectralBandFilter;
    label: Record<Locale, string>;
}> = [
    { id: 'optical', label: { pt: 'Óptico', en: 'Optical' } },
    { id: 'infrared', label: { pt: 'Infravermelho', en: 'Infrared' } },
    { id: 'radio', label: { pt: 'Rádio', en: 'Radio' } },
    { id: 'uv', label: { pt: 'Ultravioleta', en: 'Ultraviolet' } },
    { id: 'xray', label: { pt: 'Raios X', en: 'X-ray' } },
];

const BODY_GUIDES: BodyGuideEntry[] = [
    {
        type: 'nebula',
        accent: 'text-raspberry',
        bands: ['optical', 'infrared'],
        summary: {
            pt: 'Nuvens gigantes de gás (principalmente hidrogênio e hélio) e poeira cósmica. Podem ser berçários onde estrelas nascem ou cascas ejetadas por estrelas moribundas',
            en: 'Vast clouds of gas (mostly hydrogen and helium) and cosmic dust. They act either as stellar nurseries or glowing shells shed by dying stars',
        },
        howItForms: {
            pt: 'Regiões H II brilham ionizadas por estrelas jovens quentes (M42, Carina); nebulosas planetárias surgem quando estrelas como o Sol sopram suas camadas externas (M57, Hélice, Borboleta)',
            en: 'H II regions glow under ionizing light from hot newborn stars (M42, Carina); planetary nebulae form when Sun-like stars shed their outer envelopes (M57, Helix, Butterfly)',
        },
        bestBand: {
            pt: 'Óptico (DSS2) mostra gás ionizado; Infravermelho (AllWISE) acende a poeira aquecida',
            en: 'Optical (DSS2) reveals ionized gas; Mid-IR (AllWISE) lights up warm dust filaments',
        },
    },
    {
        type: 'star',
        accent: 'text-amber-ink',
        bands: ['optical', 'infrared', 'uv'],
        summary: {
            pt: 'Esferas autogravitantes de plasma que equilibram o peso da gravidade com a energia gerada pela fusão nuclear em seus núcleos',
            en: 'Self-gravitating spheres of plasma balancing inward gravity against nuclear fusion in their cores',
        },
        howItForms: {
            pt: 'Nascem do colapso gravitacional de nuvens moleculares frias. Sua massa inicial define tudo: cor, temperatura, tempo de vida e destino final',
            en: 'Born from the gravitational collapse of cold molecular clouds. Initial mass dictates everything: color, temperature, lifespan, and final remnant',
        },
        bestBand: {
            pt: 'Óptico para estrelas nuas; 2MASS/AllWISE para hipergigantes vermelhas enterradas em poeira (NML Cygni, Stephenson 2-18); SDO UV para o Sol',
            en: 'Optical for unobstructed stars; 2MASS/AllWISE for dust-shrouded red hypergiants (NML Cygni, Stephenson 2-18); SDO UV for the Sun',
        },
    },
    {
        type: 'star_system',
        accent: 'text-amber-ink',
        bands: ['optical', 'infrared'],
        summary: {
            pt: 'Duas ou mais estrelas ligadas gravitacionalmente orbitando um centro de massa comum — na verdade, a maioria das estrelas massivas nasce em pares ou trios',
            en: 'Two or more gravitationally bound stars orbiting a common center of mass — in fact, most massive stars form in pairs or multiples',
        },
        howItForms: {
            pt: 'Fragmentação do mesmo núcleo molecular durante o colapso. Sistemas próximos podem trocar massa, colidir ventos estelares (Eta Carinae) ou abrigar planetas (Alpha Centauri)',
            en: 'Fragmentation of the same collapsing molecular core. Close systems can exchange mass, slam stellar winds together (Eta Carinae), or host planets (Alpha Centauri)',
        },
        bestBand: {
            pt: 'Óptico para separação visual; Infravermelho quando há ejeção de poeira circunestelar',
            en: 'Optical for visual separation; Infrared when surrounded by freshly ejected dust',
        },
    },
    {
        type: 'star_cluster',
        accent: 'text-emerald',
        bands: ['optical', 'infrared'],
        summary: {
            pt: 'Famílias de centenas a milhões de estrelas que nasceram juntas da mesma nuvem e compartilham idade e composição química',
            en: 'Families of hundreds to millions of stars born together from the same cloud, sharing age and chemical makeup',
        },
        howItForms: {
            pt: 'Aglomerados abertos (Plêiades) são jovens e se dispersam em centenas de milhões de anos; aglomerados globulares (M13) são esferas densas e antiquíssimas no halo da galáxia',
            en: 'Open clusters (Pleiades) are young and disperse within hundreds of millions of years; globular clusters (M13) are ancient, tightly packed spheres in the galactic halo',
        },
        bestBand: {
            pt: 'Óptico (DSS2) e Infravermelho Próximo (2MASS) penetram o núcleo denso sem saturar',
            en: 'Optical (DSS2) and Near-IR (2MASS) resolve crowded cores cleanly',
        },
    },
    {
        type: 'supernova_remnant',
        accent: 'text-raspberry',
        bands: ['radio'],
        summary: {
            pt: 'A onda de choque em expansão deixada pela explosão catastrófica de uma estrela massiva — o principal mecanismo que espalha elementos pesados pelo cosmos',
            en: 'The expanding shockwave left behind by a massive star’s catastrophic explosion — the primary engine seeding the cosmos with heavy elements',
        },
        howItForms: {
            pt: 'Quando o núcleo de ferro colapsa, o rebote arremessa as camadas externas a milhares de km/s, varrendo e aquecendo o gás interestelar por milênios (M1, Cas A)',
            en: 'When an iron core collapses, the rebound hurls outer layers outward at thousands of km/s, sweeping and heating interstellar gas for millennia (M1, Cas A)',
        },
        bestBand: {
            pt: 'Rádio (NVSS) capta emissão síncrotron de elétrons acelerados mesmo quando o óptico quase não vê nada',
            en: 'Radio (NVSS) captures synchrotron emission from accelerated electrons even where optical light is nearly invisible',
        },
    },
    {
        type: 'galaxy',
        accent: 'text-cobalt',
        bands: ['optical', 'infrared', 'radio'],
        summary: {
            pt: 'Ilhas cósmicas contendo bilhões a trilhões de estrelas, gás, poeira e matéria escura mantidos juntos pela gravidade',
            en: 'Cosmic islands containing billions to trillions of stars, gas, dust, and dark matter bound by gravity',
        },
        howItForms: {
            pt: 'Crescem hierarquicamente por fusões desde o Universo jovem, assumindo formas espirais (M31, M51, M104), elípticas gigantes (M87) ou radiogaláxias ativas (Cygnus A)',
            en: 'Grow hierarchically through mergers since the early Universe, taking spiral (M31, M51, M104), giant elliptical (M87), or active radio-galaxy (Cygnus A) forms',
        },
        bestBand: {
            pt: 'Óptico mostra braços estelares; AllWISE destaca anéis de poeira; NVSS revela jatos de rádio',
            en: 'Optical traces starlight; AllWISE highlights dust rings; NVSS exposes radio jets',
        },
    },
    {
        type: 'black_hole',
        accent: 'text-cobalt',
        bands: ['radio', 'infrared'],
        summary: {
            pt: 'Regiões onde a gravidade curva o espaço-tempo tão intensamente que nem a luz consegue escapar além do horizonte de eventos',
            en: 'Regions where gravity curves spacetime so steeply that not even light can escape past the event horizon',
        },
        howItForms: {
            pt: 'Buracos negros estelares nascem do colapso de estrelas muito massivas; os supermassivos e ultramassivos (Sgr A*, M87*, Phoenix A) crescem no centro de galáxias por acreção e fusões',
            en: 'Stellar-mass black holes form from massive star collapse; supermassive and ultramassive ones (Sgr A*, M87*, Phoenix A) grow at galactic cores via accretion and mergers',
        },
        bestBand: {
            pt: 'Rádio (NVSS/EHT) e Infravermelho atravessam a poeira dos núcleos galácticos e revelam o disco e os jatos',
            en: 'Radio (NVSS/EHT) and Infrared pierce dusty galactic cores to expose accretion disks and jets',
        },
    },
    {
        type: 'quasar',
        accent: 'text-raspberry',
        bands: ['radio'],
        summary: {
            pt: 'Os objetos mais luminosos de forma contínua no Universo: núcleos galácticos ativos alimentados por buracos negros supermassivos devorando gás em ritmo extremo',
            en: 'The most continuously luminous objects in the Universe: active galactic nuclei powered by supermassive black holes devouring gas at extreme rates',
        },
        howItForms: {
            pt: 'Fricção intensa no disco de acreção aquece o gás a temperaturas extremas, fazendo o núcleo brilhar centenas de vezes mais que a galáxia inteira ao redor (3C 273, 3C 48, TON 618)',
            en: 'Intense friction in the accretion disk heats infalling gas to extremes, making the core outshine its entire host galaxy hundreds of times over (3C 273, 3C 48, TON 618)',
        },
        bestBand: {
            pt: 'Rádio (NVSS) destaca quasares radio-loud como faróis puros, mesmo quando parecem pontinhos no óptico',
            en: 'Radio (NVSS) lights up radio-loud quasars as unmistakable beacons even when they look like faint dots optically',
        },
    },
    {
        type: 'pulsar',
        accent: 'text-emerald',
        bands: ['radio', 'xray'],
        summary: {
            pt: 'Estrelas de nêutrons ultradensas girando dezenas ou centenas de vezes por segundo e varrendo o espaço com feixes de rádio e raios X como um farol cósmico',
            en: 'Ultradense neutron stars spinning dozens to hundreds of times per second, sweeping beams of radio waves and X-rays across space like cosmic lighthouses',
        },
        howItForms: {
            pt: 'Nascem quando o núcleo de uma estrela massiva colapsa em supernova, esmagando mais massa que a do Sol numa esfera de apenas ~20 km de diâmetro',
            en: 'Born when a massive star’s core collapses in a supernova, crushing more than the Sun’s mass into a sphere only ~20 km wide',
        },
        bestBand: {
            pt: 'Quase invisíveis no óptico — revelam-se em pulsos periódicos no rádio e em nebulosas de vento de pulsar nos raios X',
            en: 'Nearly invisible in optical light — revealed through periodic radio pulses and X-ray pulsar wind nebulae',
        },
    },
    {
        type: 'white_dwarf',
        accent: 'text-cobalt',
        bands: ['optical', 'uv', 'xray'],
        summary: {
            pt: 'O núcleo estelar exposto e extremamente quente que resta quando estrelas como o Sol encerram a fusão nuclear — uma massa solar comprimida no tamanho da Terra',
            en: 'The exposed, superheated stellar core left behind after Sun-like stars finish nuclear fusion — a Sun’s worth of mass packed into an Earth-sized sphere',
        },
        howItForms: {
            pt: 'Após soprar suas camadas externas numa nebulosa planetária, o núcleo de carbono e oxigênio resfria lentamente por bilhões de anos sustentado por pressão de degenerescência eletrônica',
            en: 'After shedding its outer layers as a planetary nebula, the carbon-oxygen core cools over billions of years, held up by electron degeneracy pressure',
        },
        bestBand: {
            pt: 'Brilham forte no ultravioleta e no óptico azulado; quando jovens ou em sistemas binários próximos, também emitem raios X',
            en: 'Shine brightly in ultraviolet and blue optical light; young or accreting binary white dwarfs also glow in X-rays',
        },
    },
    {
        type: 'brown_dwarf',
        accent: 'text-raspberry',
        bands: ['infrared'],
        summary: {
            pt: 'Objetos subestelares entre os maiores planetas gigantes e as menores estrelas — massivos demais para serem planetas, mas leves demais para sustentar fusão de hidrogênio',
            en: 'Substellar objects bridging giant planets and the smallest stars — too massive to be planets, yet too light to sustain hydrogen fusion',
        },
        howItForms: {
            pt: 'Formam-se do colapso de nuvens de gás como estrelas, mas abaixo de ~0,08 M☉ nunca atingem temperatura central suficiente e apenas esfriam devagar ao longo da vida',
            en: 'They collapse from gas clouds like stars, but below ~0.08 M☉ they never sustain core hydrogen fusion and gradually cool over time',
        },
        bestBand: {
            pt: 'Quase apagadas no óptico (DSS2), mas saltam aos olhos no infravermelho próximo e médio (2MASS e AllWISE)',
            en: 'Nearly invisible in optical surveys (DSS2), yet stand out dramatically in near- and mid-infrared (2MASS and AllWISE)',
        },
    },
    {
        type: 'exoplanet',
        accent: 'text-emerald',
        bands: ['optical', 'infrared'],
        summary: {
            pt: 'Planetas orbitando outras estrelas fora do Sistema Solar — de mundos rochosos na zona habitável a Júpiteres quentes com ventos supersônicos de silicatos',
            en: 'Planets orbiting stars beyond our Solar System — from rocky habitable-zone worlds to scorching hot Jupiters swept by supersonic silicate winds',
        },
        howItForms: {
            pt: 'Crescem por acreção de poeira e gás dentro de discos protoplanetários em volta de estrelas recém-nascidas, frequentemente migrando de órbita nos primeiros milhões de anos',
            en: 'Grow by accreting dust and gas inside protoplanetary disks around newborn stars, often migrating across orbits in their first few million years',
        },
        bestBand: {
            pt: 'Detectados sobretudo por trânsitos no óptico e velocidade radial; no infravermelho (JWST), espectroscopia revela vapor d’água, CO₂ e metano em suas atmosferas',
            en: 'Mostly found via optical transits and radial velocity; infrared spectroscopy (JWST) decodes water vapor, CO₂, and methane in their atmospheres',
        },
    },
    {
        type: 'galaxy_cluster',
        accent: 'text-cobalt',
        bands: ['optical', 'xray', 'radio'],
        summary: {
            pt: 'As maiores estruturas gravitacionalmente ligadas do Universo — reunindo de dezenas a milhares de galáxias mergulhadas em gás superaquecido e enormes halos de matéria escura',
            en: 'The largest gravitationally bound structures in the Universe — binding dozens to thousands of galaxies inside superheated gas and vast dark matter halos',
        },
        howItForms: {
            pt: 'Montam-se ao longo de bilhões de anos nos cruzamentos da teia cósmica, onde filamentos de matéria escura atraem e fundem grupos inteiros de galáxias',
            en: 'Assemble over billions of years at the nodes of the cosmic web, where dark matter filaments funnel and merge entire galaxy groups',
        },
        bestBand: {
            pt: 'No óptico mostram galáxias e arcos de lente gravitacional; nos raios X revelam o plasma intraglomerado a dezenas de milhões de graus',
            en: 'Optical light shows member galaxies and gravitational lensing arcs; X-rays reveal the tens-of-millions-of-kelvin intracluster plasma',
        },
    },
    {
        type: 'solar_body',
        accent: 'text-amber-ink',
        bands: ['optical', 'infrared'],
        summary: {
            pt: 'Planetas rochosos, gigantes gasosos e de gelo, planetas-anões e luas oceânicas que orbitam o nosso Sol — a régua de escala mais próxima para entender o resto do cosmos',
            en: 'Rocky planets, gas and ice giants, dwarf planets, and ocean moons orbiting our Sun — the closest yardstick for making sense of the wider cosmos',
        },
        howItForms: {
            pt: 'Condensaram-se há ~4,5 bilhões de anos a partir do disco protoplanetário solar: metais e silicatos perto do Sol; gelos e gases leves nas regiões externas frias',
            en: 'Condensed ~4.5 billion years ago from the solar protoplanetary disk: metals and rock close to the Sun, ices and light gases farther out',
        },
        bestBand: {
            pt: 'Mapeados em alta resolução no óptico e infravermelho por sondas espaciais (Voyager, Cassini, Juno, New Horizons) e radar planetário',
            en: 'Mapped in high resolution across optical and infrared bands by robotic spacecraft (Voyager, Cassini, Juno, New Horizons) and planetary radar',
        },
    },
];

export default function LearnBodies({ catalogByType, totalPublished }: BodiesProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const [query, setQuery] = useState('');
    const [selectedBand, setSelectedBand] = useState<SpectralBandFilter | 'all'>('all');

    const activeBandOptions = useMemo(
        () =>
            BAND_FILTER_LABELS.map((band) => ({
                ...band,
                count: BODY_GUIDES.filter((entry) => entry.bands.includes(band.id)).length,
            })).filter((band) => band.count > 0),
        [],
    );

    const visibleGuides = useMemo(() => {
        const q = normalizeSearchText(query.trim());

        return BODY_GUIDES.filter((entry) => {
            if (selectedBand !== 'all' && !entry.bands.includes(selectedBand)) {
                return false;
            }

            if (q !== '') {
                const group = catalogByType[entry.type];
                const sampleText =
                    group?.samples
                        .map((sample) => `${sample.catalog_id} ${sample.name.pt} ${sample.name.en}`)
                        .join(' ') ?? '';
                const typeLabels = OBJECT_TYPE_LABELS[entry.type];
                const haystack = normalizeSearchText(
                    [
                        typeLabels?.pt ?? '',
                        typeLabels?.en ?? '',
                        entry.summary.pt,
                        entry.summary.en,
                        entry.howItForms.pt,
                        entry.howItForms.en,
                        entry.bestBand.pt,
                        entry.bestBand.en,
                        sampleText,
                    ].join(' '),
                );

                if (!haystack.includes(q)) return false;
            }

            return true;
        });
    }, [query, selectedBand, catalogByType]);

    const hasActiveFilters = query.trim() !== '' || selectedBand !== 'all';

    const clearFilters = () => {
        setQuery('');
        setSelectedBand('all');
    };

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Corpos celestes · Caderno'
                        : 'Celestial bodies · Field Guide'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                        <span>
                            01 ·{' '}
                            {locale === 'pt' ? 'Caderno de astronomia' : 'Astronomy field guide'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt' ? 'Guia dos corpos celestes' : 'Guide to celestial bodies'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? `As ${BODY_GUIDES.length} categorias que estruturam os ${totalPublished} objetos publicados no Atlas — o que são, como nascem e em qual banda espectral observar cada uma`
                            : `The ${BODY_GUIDES.length} categories structuring all ${totalPublished} published objects in the Atlas — what they are, how they form, and which spectral band reveals them best`}
                    </p>
                </header>

                <section
                    aria-label={
                        locale === 'pt' ? 'Filtros de corpos celestes' : 'Celestial body filters'
                    }
                    className="mt-8 space-y-4 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 sm:max-w-md">
                            <label htmlFor="bodies-search" className="sr-only">
                                {locale === 'pt'
                                    ? 'Filtrar corpos celestes'
                                    : 'Filter celestial bodies'}
                            </label>
                            <input
                                id="bodies-search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={
                                    locale === 'pt'
                                        ? 'Filtrar tipo, formação, banda ou exemplar (ex.: M42, poeira)...'
                                        : 'Filter class, formation, band, or example (e.g. M42, dust)...'
                                }
                                className="w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                            <span>
                                {locale === 'pt'
                                    ? `${visibleGuides.length} de ${BODY_GUIDES.length} categorias`
                                    : `${visibleGuides.length} of ${BODY_GUIDES.length} categories`}
                            </span>
                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="cursor-pointer border border-ink bg-cream px-2 py-1 text-[11px] font-semibold text-ink hover:bg-ink hover:text-cream"
                                >
                                    {locale === 'pt' ? 'Limpar' : 'Clear'}
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-ink/15 pt-3">
                        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                            {locale === 'pt' ? 'Banda em destaque:' : 'Featured band:'}
                        </span>
                        <button
                            type="button"
                            onClick={() => setSelectedBand('all')}
                            className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                selectedBand === 'all'
                                    ? 'border-ink bg-ink font-semibold text-cream'
                                    : 'border-ink/30 bg-cream text-ink hover:border-ink'
                            }`}
                        >
                            {locale === 'pt' ? 'Todas' : 'All'} ({BODY_GUIDES.length})
                        </button>
                        {activeBandOptions.map((band) => (
                            <button
                                key={band.id}
                                type="button"
                                onClick={() => setSelectedBand(band.id)}
                                className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                    selectedBand === band.id
                                        ? 'border-raspberry bg-raspberry font-semibold text-cream'
                                        : 'border-ink/30 bg-cream text-ink hover:border-ink'
                                }`}
                            >
                                {band.label[locale]} ({band.count})
                            </button>
                        ))}
                    </div>
                </section>

                {visibleGuides.length === 0 ? (
                    <div className="mt-8 border-2 border-ink bg-paper p-8 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        <p>
                            {locale === 'pt'
                                ? 'Nenhuma categoria corresponde aos filtros atuais.'
                                : 'No celestial body categories match the current filters.'}
                        </p>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-3 cursor-pointer border-2 border-ink bg-cream px-3 py-1.5 font-semibold text-ink hover:bg-ink hover:text-cream"
                        >
                            {locale === 'pt' ? 'Limpar filtros' : 'Clear filters'}
                        </button>
                    </div>
                ) : (
                    <section className="mt-8 grid gap-6 md:grid-cols-2">
                        {visibleGuides.map((entry) => {
                            const group = catalogByType[entry.type] ?? { count: 0, samples: [] };

                            return (
                                <article
                                    key={entry.type}
                                    className="flex flex-col justify-between border-2 border-ink bg-paper p-6 shadow-brutal-sm"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <h2
                                                className={`font-editorial text-2xl font-bold ${entry.accent}`}
                                            >
                                                {pickLocale(OBJECT_TYPE_LABELS[entry.type], locale)}
                                            </h2>
                                            <span className="border border-ink/25 bg-cream px-2.5 py-0.5 font-mono text-xs text-ink">
                                                {group.count}{' '}
                                                {locale === 'pt' ? 'no Atlas' : 'in Atlas'}
                                            </span>
                                        </div>

                                        <p className="mt-3 text-sm leading-relaxed text-ink/90">
                                            {entry.summary[locale]}
                                        </p>

                                        <p className="mt-3 text-xs leading-relaxed text-muted">
                                            {entry.howItForms[locale]}
                                        </p>

                                        <div className="mt-4 border-l-2 border-ink bg-cream/80 px-3 py-2 font-mono text-[11px] text-ink/85">
                                            <span className="font-bold text-ink">
                                                {locale === 'pt' ? 'Melhor banda: ' : 'Best band: '}
                                            </span>
                                            {entry.bestBand[locale]}
                                        </div>
                                    </div>

                                    {group.samples.length > 0 && (
                                        <div className="mt-5 border-t border-ink/15 pt-4">
                                            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                                                {locale === 'pt'
                                                    ? 'Exemplares no Atlas'
                                                    : 'Examples in the Atlas'}
                                            </p>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {group.samples.map((sample) => (
                                                    <Link
                                                        key={sample.id}
                                                        href={`/atlas/${sample.slug}`}
                                                        className="inline-flex items-center gap-1.5 border border-ink/30 bg-cream px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                                                    >
                                                        <span className="opacity-65">
                                                            {sample.catalog_id}
                                                        </span>
                                                        <span>
                                                            {pickLocale(sample.name, locale)}
                                                        </span>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </section>
                )}
            </main>
        </AppLayout>
    );
}