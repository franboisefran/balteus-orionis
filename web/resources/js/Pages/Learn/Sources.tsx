import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../../lib/i18n';

type SourceRegion =
    | 'all'
    | 'latam'
    | 'africa_oceania'
    | 'asia'
    | 'europe'
    | 'north_america'
    | 'global';

interface SourceEntry {
    name: string;
    url: string;
    region: Exclude<SourceRegion, 'all'>;
    countryTag: Record<Locale, string>;
    roleTag: Record<Locale, string>;
    description: Record<Locale, string>;
}

const SOURCES: SourceEntry[] = [
    // Brasil & América Latina
    {
        name: 'LNA · Laboratório Nacional de Astrofísica',
        url: 'https://www.gov.br/lna/pt-br',
        region: 'latam',
        countryTag: { pt: 'Brasil · MG', en: 'Brazil' },
        roleTag: { pt: 'Pico dos Dias · SOAR · Gemini', en: 'Pico dos Dias · SOAR · Gemini' },
        description: {
            pt: 'Principal instituto brasileiro de astronomia observacional: opera o Observatório do Pico dos Dias e coordena a participação do Brasil nos telescópios SOAR e Gemini',
            en: 'Brazil’s flagship observational astrophysics institute, operating Pico dos Dias Observatory and managing Brazilian access to SOAR and Gemini',
        },
    },
    {
        name: 'Observatório Nacional (ON)',
        url: 'https://www.gov.br/observatorio/pt-br',
        region: 'latam',
        countryTag: { pt: 'Brasil · RJ', en: 'Brazil' },
        roleTag: { pt: 'Pesquisa & Divulgação', en: 'Research & Outreach' },
        description: {
            pt: 'Uma das instituições científicas mais antigas da América Latina (1827), com pesquisa em cosmologia, astrofísica estelar, geofísica e extensa produção aberta em português',
            en: 'One of Latin America’s oldest scientific institutions (1827), leading research in cosmology, stellar astrophysics, and public outreach in Portuguese',
        },
    },
    {
        name: 'INPE · Astrofísica & Clima Espacial',
        url: 'https://www.gov.br/inpe/pt-br',
        region: 'latam',
        countryTag: { pt: 'Brasil · SP', en: 'Brazil' },
        roleTag: { pt: 'Altas energias · EMBRACE', en: 'High energy · Space Weather' },
        description: {
            pt: 'Pesquisa brasileira em astrofísica de altas energias, ondas gravitacionais, cosmologia e monitoramento solar em tempo real pelo programa EMBRACE',
            en: 'Brazilian research in high-energy astrophysics, gravitational waves, cosmology, and real-time solar monitoring via EMBRACE',
        },
    },
    {
        name: 'ALMA · Atacama Large Millimeter Array',
        url: 'https://www.almaobservatory.org/',
        region: 'latam',
        countryTag: { pt: 'Chile · Atacama (Global)', en: 'Chile · Atacama (Global)' },
        roleTag: { pt: '66 antenas · Submilimétrico', en: '66 antennas · Submillimeter' },
        description: {
            pt: 'Parceria entre Chile, Europa (ESO), Leste Asiático (Japão/Taiwan/Coreia do Sul) e América do Norte a 5.000 m de altitude — revela discos planetários e poeira fria como nenhum outro instrumento',
            en: 'Partnership of Chile, Europe (ESO), East Asia (Japan/Taiwan/South Korea), and North America at 5,000 m altitude — unveiling planet-forming disks and cold dust',
        },
    },

    // África & Oceania
    {
        name: 'SARAO · Radiotelescópio MeerKAT',
        url: 'https://www.sarao.ac.za/',
        region: 'africa_oceania',
        countryTag: { pt: 'África do Sul · Karoo', en: 'South Africa · Karoo' },
        roleTag: { pt: '64 antenas · Rádio', en: '64 dishes · Radio' },
        description: {
            pt: 'Autor da imagem em rádio mais nítida já feita do centro da Via Láctea e dos filamentos magnéticos ao redor de Sgr A*. Núcleo africano do futuro megatelescópio SKA',
            en: 'Creator of the sharpest radio image ever taken of the Milky Way’s center and magnetic filaments around Sgr A*. African core of the upcoming SKA megaproject',
        },
    },
    {
        name: 'CSIRO / ATNF · ASKAP & Parkes',
        url: 'https://www.csiro.au/en/about/facilities-collections/atnf',
        region: 'africa_oceania',
        countryTag: { pt: 'Austrália', en: 'Australia' },
        roleTag: { pt: 'RACS · Rádio do Sul', en: 'RACS · Southern Radio' },
        description: {
            pt: 'Rede australiana que mapeia o céu inteiro do hemisfério sul em rádio (levantamento RACS), caça rajadas rápidas de rádio (FRBs) e co-sedia o observatório global SKA',
            en: 'Australian radio network mapping the entire southern sky (RACS survey), hunting fast radio bursts (FRBs), and co-hosting the global SKA observatory',
        },
    },
    {
        name: 'SKAO · Square Kilometre Array Observatory',
        url: 'https://www.skao.int/',
        region: 'africa_oceania',
        countryTag: { pt: 'África do Sul & Austrália', en: 'South Africa & Australia' },
        roleTag: { pt: 'Consórcio intergovernamental', en: 'Intergovernmental array' },
        description: {
            pt: 'O maior projeto de radioastronomia da história, conectando milhares de antenas na Austrália Ocidental e no deserto do Karoo (África do Sul) com mais de 15 países membros',
            en: 'The largest radio-astronomy endeavor in history, uniting thousands of antennas across Western Australia and South Africa’s Karoo with 15+ partner nations',
        },
    },

    // Ásia
    {
        name: 'NAOJ · Telescópio Subaru',
        url: 'https://www.nao.ac.jp/en/',
        region: 'asia',
        countryTag: { pt: 'Japão · NAOJ', en: 'Japan · NAOJ' },
        roleTag: { pt: 'Óptico & IV · 8,2 m', en: 'Optical & IR · 8.2 m' },
        description: {
            pt: 'Observatório Astronômico Nacional do Japão: opera o gigante óptico-infravermelho Subaru (câmera Hyper Suprime-Cam) e co-lidera o consórcio do ALMA no Chile',
            en: 'National Astronomical Observatory of Japan: operates the 8.2 m Subaru Telescope (Hyper Suprime-Cam) and co-leads the ALMA partnership in Chile',
        },
    },
    {
        name: 'JAXA · Ciência Espacial (XRISM & AKARI)',
        url: 'https://www.isas.jaxa.jp/en/',
        region: 'asia',
        countryTag: { pt: 'Japão · ISAS/JAXA', en: 'Japan · ISAS/JAXA' },
        roleTag: { pt: 'Raios-X · Infravermelho', en: 'X-ray · Infrared' },
        description: {
            pt: 'Instituto de Ciência Espacial do Japão, responsável pelo mapeamento infravermelho do céu inteiro (AKARI) e pelo espectrômetro de raios-X XRISM para aglomerados e buracos negros',
            en: 'Japan’s space science institute, behind the AKARI all-sky infrared survey and the XRISM X-ray spectroscopy mission studying galaxy clusters and black holes',
        },
    },
    {
        name: 'ISRO · Aditya-L1 & AstroSat',
        url: 'https://www.isro.gov.in/',
        region: 'asia',
        countryTag: { pt: 'Índia', en: 'India' },
        roleTag: { pt: 'Sol · UV · Raios-X', en: 'Solar · UV · X-ray' },
        description: {
            pt: 'Agência espacial indiana: opera o observatório solar Aditya-L1 no ponto de Lagrange L1 e o telescópio espacial multi-espectro AstroSat (UV até raios-X duros)',
            en: 'Indian Space Research Organisation: operates the Aditya-L1 solar observatory at Lagrange point L1 and the multi-wavelength AstroSat space telescope',
        },
    },
    {
        name: 'NAOC · Radiotelescópio FAST (Tianyan)',
        url: 'https://fast.bao.ac.cn/',
        region: 'asia',
        countryTag: { pt: 'China · Guizhou', en: 'China · Guizhou' },
        roleTag: { pt: '500 m · Prato único', en: '500 m · Single-dish' },
        description: {
            pt: 'Com 500 metros de abertura, o FAST é o maior e mais sensível radiotelescópio de prato único da Terra — já descobriu mais de 900 pulsares e mapeia hidrogênio neutro em galáxias',
            en: 'At 500 meters across, FAST is Earth’s largest and most sensitive single-dish radio telescope — discovering 900+ pulsars and mapping neutral hydrogen across galaxies',
        },
    },

    // Europa
    {
        name: 'CDS Estrasburgo · SIMBAD & Aladin',
        url: 'https://cds.unistra.fr/',
        region: 'europe',
        countryTag: { pt: 'França · Estrasburgo', en: 'France · Strasbourg' },
        roleTag: { pt: 'Motor do Balteus Orionis', en: 'Powering Balteus Orionis' },
        description: {
            pt: 'Centro de Dados Astronômicos de Estrasburgo — base científica mundial de coordenadas, classificações espectrais e recortes HiPS2FITS usados diretamente no nosso pipeline',
            en: 'Strasbourg Astronomical Data Center — global hub for coordinates, spectral types, and HiPS2FITS sky cutouts powering our pipeline directly',
        },
    },
    {
        name: 'ESO · European Southern Observatory',
        url: 'https://www.eso.org/public/',
        region: 'europe',
        countryTag: { pt: 'Europa / Chile', en: 'Europe / Chile' },
        roleTag: { pt: 'VLT · Paranal · ELT', en: 'VLT · Paranal · ELT' },
        description: {
            pt: 'Organização intergovernamental de 16 países operando o VLT no Atacama e construindo o ELT (espelho de 39 metros) — um dos acervos abertos mais impressionantes do hemisfério sul',
            en: '16-nation intergovernmental organization operating the VLT in Chile’s Atacama and building the 39-meter ELT — with a vast open southern-sky archive',
        },
    },
    {
        name: 'ESA · Ciência Espacial (Euclid & Gaia)',
        url: 'https://www.esa.int/Science_Exploration/Space_Science',
        region: 'europe',
        countryTag: { pt: 'Europa · 22 estados', en: 'Europe · 22 states' },
        roleTag: { pt: 'Euclid · Gaia · XMM-Newton', en: 'Euclid · Gaia · XMM-Newton' },
        description: {
            pt: 'Responsável pela missão Gaia (o mapa 3D de quase 2 bilhões de estrelas que fornece paralaxes precisas ao catálogo), pelo telescópio Euclid e pelo observatório de raios-X XMM-Newton',
            en: 'Leads the Gaia mission (the 3D map of nearly 2 billion stars behind modern parallaxes), the Euclid dark-universe telescope, and XMM-Newton',
        },
    },

    // Global & América do Norte
    {
        name: 'IAU · União Astronômica Internacional',
        url: 'https://www.iau.org/',
        region: 'global',
        countryTag: { pt: 'Global · 90+ países', en: 'Global · 90+ nations' },
        roleTag: { pt: 'Constelações & Padrões', en: 'Constellations & Standards' },
        description: {
            pt: 'Entidade científica internacional que define as 88 constelações oficiais, nomes próprios de estrelas (como Alnitak, Alnilam e Mintaka) e padrões de nomenclatura cósmica',
            en: 'Global scientific authority defining the 88 official constellations, proper star names (Alnitak, Alnilam, Mintaka), and cosmic nomenclature standards',
        },
    },
    {
        name: 'NSF NOIRLab & Observatório Vera C. Rubin',
        url: 'https://noirlab.edu/public/',
        region: 'north_america',
        countryTag: { pt: 'EUA / Chile / Internacional', en: 'USA / Chile / International' },
        roleTag: { pt: 'Gemini · CTIO · Rubin LSST', en: 'Gemini · CTIO · Rubin LSST' },
        description: {
            pt: 'Consórcio internacional (com participação brasileira) operando Gemini Norte/Sul, Cerro Tololo e o Observatório Vera C. Rubin para filmar o céu sul a cada poucas noites',
            en: 'International consortium (including Brazil) operating Gemini North/South, Cerro Tololo, and Vera C. Rubin Observatory to survey the southern sky every few nights',
        },
    },
    {
        name: 'NASA Science, SDO & IPAC (NED)',
        url: 'https://science.nasa.gov/universe/',
        region: 'north_america',
        countryTag: { pt: 'EUA · Parcerias globais', en: 'USA · Global partnerships' },
        roleTag: { pt: 'SDO · Chandra · NED · APOD', en: 'SDO · Chandra · NED · APOD' },
        description: {
            pt: 'Agência espacial norte-americana, parceira de ESA, CSA e JAXA em missões como Webb, Hubble, Chandra, SDO (camadas solares do Atlas) e na base extragaláctica NED',
            en: 'US space agency partnering with ESA, CSA, and JAXA on Webb, Hubble, Chandra, SDO (our Atlas solar layers), and the NED extragalactic catalog',
        },
    },
];

const REGIONS: Array<{ value: SourceRegion; label: Record<Locale, string> }> = [
    { value: 'all', label: { pt: 'Mundo todo', en: 'Worldwide' } },
    { value: 'latam', label: { pt: 'Brasil & América Latina', en: 'Brazil & Latin America' } },
    { value: 'africa_oceania', label: { pt: 'África & Oceania', en: 'Africa & Oceania' } },
    { value: 'asia', label: { pt: 'Ásia', en: 'Asia' } },
    { value: 'europe', label: { pt: 'Europa', en: 'Europe' } },
    { value: 'north_america', label: { pt: 'América do Norte', en: 'North America' } },
    { value: 'global', label: { pt: 'Global', en: 'Global' } },
];

export default function LearnSources() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const [selected, setSelected] = useState<SourceRegion>('all');

    const visible =
        selected === 'all' ? SOURCES : SOURCES.filter((item) => item.region === selected);

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Fontes globais & enciclopédia · Caderno'
                        : 'Global sources & encyclopedia · Field Guide'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-cobalt shadow-brutal-sm">
                        <span>
                            03 · {locale === 'pt' ? 'Rede científica mundial' : 'Worldwide science network'}
                        </span>
                    </div>

                    <h1 className="mt-5 text-balance font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt'
                            ? 'Observatórios & agências pelo mundo'
                            : 'Observatories & agencies worldwide'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? 'A astronomia é um esforço coletivo de todos os continentes — do Pico dos Dias e Atacama ao deserto do Karoo na África do Sul, montanhas da China, Índia, Japão, Austrália, Europa e EUA'
                            : 'Astronomy is a collective effort spanning every continent — from Brazil and the Atacama to South Africa’s Karoo, China, India, Japan, Australia, Europe, and North America'}
                    </p>
                </header>

                <div className="mt-8 flex flex-wrap gap-1.5">
                    {REGIONS.map((reg) => {
                        const count =
                            reg.value === 'all'
                                ? SOURCES.length
                                : SOURCES.filter((s) => s.region === reg.value).length;

                        return (
                            <button
                                key={reg.value}
                                type="button"
                                onClick={() => setSelected(reg.value)}
                                className={`cursor-pointer border-2 border-ink px-2.5 py-1 font-mono text-[11px] leading-tight transition-all ${
                                    selected === reg.value
                                        ? 'bg-ink font-semibold text-cream shadow-brutal-sm'
                                        : 'bg-paper text-ink hover:bg-cream'
                                }`}
                            >
                                <span>{reg.label[locale]}</span>
                                <span className="ml-1 opacity-70">({count})</span>
                            </button>
                        );
                    })}
                </div>

                <section className="mt-8 grid gap-5 md:grid-cols-2">
                    {visible.map((source) => (
                        <a
                            key={source.name}
                            href={source.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex flex-col justify-between border-2 border-ink bg-paper p-5 shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                        >
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                                    <div className="flex flex-wrap gap-1.5">
                                        <span className="border border-ink/30 bg-ink px-2 py-0.5 text-cream">
                                            {source.countryTag[locale]}
                                        </span>
                                        <span className="border border-ink/25 bg-cream px-2 py-0.5 text-cobalt">
                                            {source.roleTag[locale]}
                                        </span>
                                    </div>
                                    <span className="text-muted transition-colors group-hover:text-raspberry">
                                        ↗
                                    </span>
                                </div>
                                <h2 className="mt-3 font-editorial text-xl font-bold text-ink group-hover:text-cobalt">
                                    {source.name}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                    {source.description[locale]}
                                </p>
                            </div>
                            <p className="mt-4 truncate font-mono text-[11px] text-ink/60">
                                {source.url}
                            </p>
                        </a>
                    ))}
                </section>
            </main>
        </AppLayout>
    );
}