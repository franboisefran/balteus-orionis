import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../../lib/i18n';

type SourceCategory = 'all' | 'agency' | 'catalog' | 'observatory' | 'education';

interface SourceEntry {
    name: string;
    url: string;
    category: Exclude<SourceCategory, 'all'>;
    tag: string;
    description: Record<Locale, string>;
}

const SOURCES: SourceEntry[] = [
    {
        name: 'CDS · SIMBAD & Aladin Lite',
        url: 'https://cds.unistra.fr/',
        category: 'catalog',
        tag: 'Estrasburgo · HiPS2FITS',
        description: {
            pt: 'Centro de Dados Astronômicos de Estrasburgo — base oficial de coordenadas, classificações espectrais e recortes FITS/HiPS usados no pipeline do Balteus Orionis.',
            en: 'Strasbourg Astronomical Data Center — authoritative hub for coordinates, spectral types, and HiPS2FITS sky cutouts powering our pipeline.',
        },
    },
    {
        name: 'NASA Science · Universe',
        url: 'https://science.nasa.gov/universe/',
        category: 'agency',
        tag: 'NASA',
        description: {
            pt: 'Portal oficial de astrofísica da NASA com artigos revisados, missões ativas (Webb, Hubble, Chandra, Roman) e visualizações abertas.',
            en: 'NASA’s official astrophysics portal featuring peer-reviewed explainers, active missions (Webb, Hubble, Chandra, Roman), and open visuals.',
        },
    },
    {
        name: 'NASA SDO · Solar Dynamics Observatory',
        url: 'https://sdo.gsfc.nasa.gov/data/',
        category: 'observatory',
        tag: 'Sol em tempo real',
        description: {
            pt: 'Imagens diárias em múltiplas bandas ópticas e ultravioleta extremo do Sol — fonte direta das camadas solares do nosso Atlas.',
            en: 'Daily multi-wavelength optical and extreme-UV imagery of the Sun — direct source of our Atlas solar layers.',
        },
    },
    {
        name: 'ESA / Webb & ESA / Hubble',
        url: 'https://esawebb.org/',
        category: 'observatory',
        tag: 'JWST · HST',
        description: {
            pt: 'Arquivo europeu do Telescópio Espacial James Webb e do Hubble, com imagens em altíssima resolução em domínio aberto e notas científicas.',
            en: 'European Space Agency archives for JWST and Hubble, offering full-resolution open-license imagery and science releases.',
        },
    },
    {
        name: 'ESO · European Southern Observatory',
        url: 'https://www.eso.org/public/',
        category: 'observatory',
        tag: 'Atacama · VLT / ALMA',
        description: {
            pt: 'Observatórios no deserto do Atacama (VLT, ALMA, ELT) com excelente acervo de fotos do céu do hemisfério sul e vídeos explicativos.',
            en: 'Atacama Desert observatories (VLT, ALMA, ELT) featuring outstanding southern-sky imagery and science explainers.',
        },
    },
    {
        name: 'Chandra X-ray Observatory',
        url: 'https://chandra.harvard.edu/',
        category: 'observatory',
        tag: 'Raios-X · Harvard/SAO',
        description: {
            pt: 'Referência mundial em astronomia de raios-X: buracos negros, supernovas, aglomerados de galáxias e composições multi-espectro.',
            en: 'World reference in X-ray astronomy: black holes, supernova remnants, galaxy clusters, and multi-wavelength composites.',
        },
    },
    {
        name: 'NASA/IPAC Extragalactic Database (NED)',
        url: 'https://ned.ipac.caltech.edu/',
        category: 'catalog',
        tag: 'Caltech · Galáxias & Quasares',
        description: {
            pt: 'Base científica de referência para redshifts, distâncias extragalácticas, galáxias e quasares como TON 618 e 3C 273.',
            en: 'Reference scientific database for redshifts, extragalactic distances, galaxies, and quasars such as TON 618 and 3C 273.',
        },
    },
    {
        name: 'IAU · International Astronomical Union',
        url: 'https://www.iau.org/',
        category: 'agency',
        tag: 'Nomenclatura oficial',
        description: {
            pt: 'Entidade responsável pelas 88 constelações oficiais, nomes próprios de estrelas (como Betelgeuse, Rigel e Polaris) e padrões internacionais.',
            en: 'Authority defining the 88 official constellations, proper star names (Betelgeuse, Rigel, Polaris), and international standards.',
        },
    },
    {
        name: 'Observatório Nacional (Brasil)',
        url: 'https://www.gov.br/observatorio/pt-br',
        category: 'education',
        tag: 'PT-BR · Divulgação & Pesquisa',
        description: {
            pt: 'Instituição brasileira de pesquisa em astronomia, astrofísica e geofísica com materiais didáticos e transmissões abertas em português.',
            en: 'Brazil’s national research institution in astronomy and astrophysics, offering public outreach and educational materials in Portuguese.',
        },
    },
    {
        name: 'NASA APOD · Astronomy Picture of the Day',
        url: 'https://apod.nasa.gov/apod/',
        category: 'education',
        tag: 'Diário desde 1995',
        description: {
            pt: 'Uma imagem astronômica diferente por dia explicada por astrônomos profissionais, com arquivo pesquisável de mais de 30 anos.',
            en: 'A different astronomical image every day explained by professional astronomers, backed by a 30+ year searchable archive.',
        },
    },
];

const CATEGORIES: Array<{ value: SourceCategory; label: Record<Locale, string> }> = [
    { value: 'all', label: { pt: 'Todas', en: 'All' } },
    { value: 'observatory', label: { pt: 'Observatórios', en: 'Observatories' } },
    { value: 'catalog', label: { pt: 'Bases científicas', en: 'Scientific catalogs' } },
    { value: 'agency', label: { pt: 'Agências', en: 'Agencies' } },
    { value: 'education', label: { pt: 'Divulgação', en: 'Outreach' } },
];

export default function LearnSources() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const [selected, setSelected] = useState<SourceCategory>('all');

    const visible =
        selected === 'all' ? SOURCES : SOURCES.filter((item) => item.category === selected);

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Fontes & enciclopédia · Caderno' : 'Sources & encyclopedia · Field Guide'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-cobalt shadow-brutal-sm">
                        <span>03 · {locale === 'pt' ? 'Enciclopédia & referências' : 'Encyclopedia & references'}</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt' ? 'Fontes oficiais & canais de pesquisa' : 'Official sources & research hubs'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? 'Diretório curado das agências, observatórios e bases científicas de onde vêm os dados reais da astronomia moderna.'
                            : 'Curated directory of the agencies, observatories, and scientific catalogs behind modern astronomy.'}
                    </p>
                </header>

                <div className="mt-8 flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.value}
                            type="button"
                            onClick={() => setSelected(cat.value)}
                            className={`cursor-pointer border-2 border-ink px-3 py-1.5 font-mono text-xs transition-colors ${
                                selected === cat.value
                                    ? 'bg-ink font-semibold text-cream shadow-brutal-sm'
                                    : 'bg-paper text-ink hover:bg-cream'
                            }`}
                        >
                            {cat.label[locale]}
                        </button>
                    ))}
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
                                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                                    <span className="border border-ink/25 bg-cream px-2 py-0.5 text-cobalt">
                                        {source.tag}
                                    </span>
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