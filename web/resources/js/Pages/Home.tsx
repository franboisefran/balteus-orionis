import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import {
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import type { CelestialObjectType, LocalizedText } from '../types/domain';

interface HomeStats {
    objects: number;
    layers: number;
    stellar_models: number;
    expeditions: number;
}

interface FeaturedPreview {
    id: number;
    slug: string;
    catalog_id: string;
    name: LocalizedText;
    object_type: CelestialObjectType;
    distance_label: LocalizedText | null;
    hero_image_path: string | null;
}

interface HomeProps {
    stats?: HomeStats;
    featured?: FeaturedPreview[];
}

const PILLARS = [
    {
        star: 'ζ ORI · Alnitak',
        title: { pt: 'Atlas', en: 'Atlas' },
        desc: {
            pt: '150 astros em 14 categorias — de luas oceânicas e exoplanetas a nebulosas, pulsares e quasares em múltiplas bandas espectrais',
            en: '150 objects across 14 categories — from ocean moons and exoplanets to nebulae, pulsars, and quasars across spectral bands',
        },
        href: '/atlas',
        accent: 'border-raspberry text-raspberry',
        hoverBorder: 'hover:border-raspberry',
    },
    {
        star: 'ε ORI · Alnilam',
        title: { pt: 'Gênese', en: 'Genesis' },
        desc: {
            pt: '12 trilhas reais de evolução estelar, de anãs vermelhas longevas a supernovas por instabilidade de pares — sem resolver uma integral',
            en: '12 real stellar evolution tracks, from long-lived red dwarfs to pair-instability supernovae — without solving a single integral',
        },
        href: '/genesis',
        accent: 'border-amber text-amber',
        hoverBorder: 'hover:border-amber',
    },
    {
        star: 'δ ORI · Mintaka',
        title: { pt: 'Expedições', en: 'Expeditions' },
        desc: {
            pt: '18 travessias guiadas com telemetria real explorando horizontes de eventos, oceanos ocultos, lentes gravitacionais e escalas cósmicas',
            en: '18 guided missions with live telemetry exploring event horizons, hidden oceans, gravitational lenses, and cosmic scales',
        },
        href: '/expeditions',
        accent: 'border-cobalt text-cobalt',
        hoverBorder: 'hover:border-cobalt',
    },
];

const INSTRUMENTS = [
    {
        code: '01',
        href: '/tonight',
        title: { pt: 'No céu esta noite', en: 'In the sky tonight' },
        desc: {
            pt: 'Quais astros do Atlas cruzam o céu hoje no Hemisfério Sul ou Norte',
            en: 'Which Atlas targets cross tonight’s sky in the Southern or Northern Hemisphere',
        },
    },
    {
        code: '02',
        href: '/sky-map',
        title: { pt: 'Carta celeste', en: 'Interactive sky map' },
        desc: {
            pt: 'Mapa equatorial completo com plano galáctico, eclíptica e asterismos',
            en: 'Full equatorial chart with galactic plane, ecliptic, and constellation asterisms',
        },
    },
    {
        code: '03',
        href: '/lightbox',
        title: { pt: 'Mesa de luz', en: 'Spectral lightbox' },
        desc: {
            pt: 'Compare DSS2 óptico, 2MASS, AllWISE infravermelho e rádio NVSS lado a lado',
            en: 'Inspect optical DSS2, 2MASS, AllWISE infrared, and NVSS radio side by side',
        },
    },
    {
        code: '04',
        href: '/compare',
        title: { pt: 'Comparador de escala', en: 'Scale comparator' },
        desc: {
            pt: 'De pulsares de 20 km a buracos negros ultramassivos e aglomerados de galáxias',
            en: 'From 20-km pulsars to ultramassive black holes and galaxy clusters',
        },
    },
    {
        code: '05',
        href: '/light-time',
        title: { pt: 'Máquina do tempo da luz', en: 'Light-time machine' },
        desc: {
            pt: 'Descubra o que acontecia na Terra quando a luz de cada astro partiu',
            en: 'See what was happening on Earth when each object’s starlight began its journey',
        },
    },
    {
        code: '06',
        href: '/notebook',
        title: { pt: 'Caderno & Glossário', en: 'Field notebook & Glossary' },
        desc: {
            pt: 'Salve alvos favoritos, cole carimbos de expedições e consulte 36 termos',
            en: 'Bookmark favorite targets, collect expedition stamps, and browse 36 glossary terms',
        },
    },
];

export default function Home({ stats, featured = [] }: HomeProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const telemetry = [
        {
            value: stats?.objects ?? 150,
            label: locale === 'pt' ? 'Astros catalogados' : 'Cataloged objects',
            accent: 'text-raspberry',
        },
        {
            value: stats?.layers ?? 504,
            label: locale === 'pt' ? 'Camadas espectrais' : 'Spectral layers',
            accent: 'text-emerald',
        },
        {
            value: stats?.expeditions ?? 18,
            label: locale === 'pt' ? 'Expedições guiadas' : 'Guided expeditions',
            accent: 'text-cobalt',
        },
        {
            value: stats?.stellar_models ?? 12,
            label: locale === 'pt' ? 'Trilhas estelares' : 'Stellar tracks',
            accent: 'text-amber',
        },
    ];

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Observatório' : 'Observatory'} />

            <main className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
                {/* Hero editorial */}
                <div className="mb-7 inline-flex w-fit items-center gap-3 border-2 border-ink bg-paper px-4 py-1.5 font-mono text-xs tracking-[0.14em] text-raspberry shadow-brutal-sm">
                    <span>δ · ε · ζ ORI</span>
                    <span className="text-muted">
                        {locale === 'pt'
                            ? 'OBSERVATÓRIO MULTIESPECTRAL · v1.0'
                            : 'MULTISPECTRAL OBSERVATORY · v1.0'}
                    </span>
                </div>

                <h1 className="font-editorial text-5xl font-bold tracking-tight text-ink sm:text-7xl">
                    Balteus Orionis
                </h1>

                <p className="mt-4 max-w-4xl font-display text-xl font-semibold text-ink/90 sm:text-2xl">
                    {locale === 'pt'
                        ? 'Onde o universo faz sentido — e de vez em quando explode'
                        : 'Where the universe makes sense — and occasionally explodes'}
                </p>

                <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
                    {locale === 'pt'
                        ? 'Um observatório web bilíngue reunindo dados científicos reais (FITS/HiPS, NASA/ESA e SIMBAD), instrumentos interativos e astrofísica explicada em três camadas de profundidade.'
                        : 'A bilingual web observatory uniting real scientific imagery (FITS/HiPS, NASA/ESA, and SIMBAD), interactive instruments, and astrophysics explained across three layers of depth.'}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                        href="/atlas"
                        className="inline-flex items-center gap-2 border-2 border-ink bg-raspberry px-5 py-2.5 font-display text-sm font-bold text-paper shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                    >
                        <span>{locale === 'pt' ? 'Explorar o Atlas' : 'Explore the Atlas'}</span>
                        <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                        href="/sky-map"
                        className="inline-flex items-center gap-2 border-2 border-ink bg-emerald px-5 py-2.5 font-display text-sm font-bold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                    >
                        <span>{locale === 'pt' ? 'Abrir Carta Celeste' : 'Open Sky Map'}</span>
                    </Link>
                    <Link
                        href="/expeditions"
                        className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-5 py-2.5 font-display text-sm font-bold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                    >
                        <span>{locale === 'pt' ? 'Iniciar expedição' : 'Start expedition'}</span>
                    </Link>
                </div>

                {/* Barra de telemetria viva */}
                <section
                    aria-label={locale === 'pt' ? 'Números do observatório' : 'Observatory metrics'}
                    className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                    {telemetry.map((item) => (
                        <div
                            key={item.label}
                            className="border-2 border-ink bg-paper px-4 py-3.5 shadow-brutal-sm"
                        >
                            <p className={`font-mono text-2xl font-bold sm:text-3xl ${item.accent}`}>
                                {item.value}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </section>

                {/* Os 3 Pilares · Cinturão de Órion */}
                <section
                    data-surface="darkroom"
                    className="mt-10 grid gap-4 border-2 border-ink p-6 shadow-brutal sm:grid-cols-3"
                >
                    {PILLARS.map((pillar) => (
                        <Link
                            key={pillar.star}
                            href={pillar.href}
                            className={`group block border border-gridline bg-chamber p-5 transition-colors ${pillar.hoverBorder}`}
                        >
                            <p className={`inline-block border px-2 py-0.5 font-mono text-xs ${pillar.accent}`}>
                                {pillar.star}
                            </p>
                            <h2 className="mt-4 flex items-center justify-between font-display text-lg font-bold text-starlight">
                                <span>{pillar.title[locale]}</span>
                                <span
                                    aria-hidden="true"
                                    className="font-mono text-sm text-starlight/50 transition-transform group-hover:translate-x-1 group-hover:text-starlight"
                                >
                                    →
                                </span>
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-starlight/75">
                                {pillar.desc[locale]}
                            </p>
                        </Link>
                    ))}
                </section>

                {/* Vitrine rápida de astros reais */}
                {featured.length > 0 && (
                    <section className="mt-14">
                        <div className="flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-raspberry">
                                    {locale === 'pt'
                                        ? 'Capturas em destaque'
                                        : 'Featured captures'}
                                </p>
                                <h2 className="mt-1 font-editorial text-3xl font-bold text-ink">
                                    {locale === 'pt'
                                        ? 'Da vizinhança solar ao céu profundo'
                                        : 'From our solar backyard to deep space'}
                                </h2>
                            </div>
                            <Link
                                href="/atlas"
                                className="font-mono text-xs font-semibold text-ink underline decoration-raspberry decoration-2 underline-offset-4 hover:text-raspberry"
                            >
                                {locale === 'pt'
                                    ? `Ver todos os ${stats?.objects ?? 150} astros →`
                                    : `Browse all ${stats?.objects ?? 150} objects →`}
                            </Link>
                        </div>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {featured.map((obj) => (
                                <Link
                                    key={obj.slug}
                                    href={`/atlas/${obj.slug}`}
                                    className="group flex flex-col overflow-hidden border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                                >
                                    <div className="relative aspect-4/3 w-full overflow-hidden border-b-2 border-ink bg-chamber">
                                        {obj.hero_image_path && (
                                            <img
                                                src={obj.hero_image_path}
                                                alt={pickLocale(obj.name, locale)}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                loading="lazy"
                                            />
                                        )}
                                        <span className="absolute left-2 top-2 border border-starlight/25 bg-chamber/85 px-2 py-0.5 font-mono text-[10px] text-emerald">
                                            {obj.catalog_id}
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between p-4">
                                        <div>
                                            <p className="font-mono text-[10px] uppercase tracking-0.1em text-muted">
                                                {OBJECT_TYPE_LABELS[obj.object_type][locale]}
                                            </p>
                                            <h3 className="mt-1 font-editorial text-lg font-bold text-ink group-hover:text-raspberry">
                                                {pickLocale(obj.name, locale)}
                                            </h3>
                                        </div>
                                        {obj.distance_label && (
                                            <p className="mt-3 font-mono text-[11px] text-muted">
                                                {pickLocale(obj.distance_label, locale)}
                                            </p>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Estante dos 6 Instrumentos */}
                <section className="mt-14">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald">
                                {locale === 'pt'
                                    ? 'Bancada interativa'
                                    : 'Interactive workbench'}
                            </p>
                            <h2 className="mt-1 font-editorial text-3xl font-bold text-ink">
                                {locale === 'pt'
                                    ? 'Instrumentos do observatório'
                                    : 'Observatory instruments'}
                            </h2>
                        </div>
                        <Link
                            href="/learn/glossary"
                            className="font-mono text-xs font-semibold text-ink underline decoration-emerald decoration-2 underline-offset-4 hover:text-emerald"
                        >
                            {locale === 'pt' ? 'Abrir glossário (36 termos) →' : 'Open glossary (36 terms) →'}
                        </Link>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {INSTRUMENTS.map((inst) => (
                            <Link
                                key={inst.href}
                                href={inst.href}
                                className="group border-2 border-ink bg-paper p-5 shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:border-raspberry hover:shadow-brutal"
                            >
                                <div className="flex items-center justify-between font-mono text-xs">
                                    <span className="border border-ink/25 bg-cream px-2 py-0.5 text-raspberry">
                                        {inst.code}
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-raspberry"
                                    >
                                        →
                                    </span>
                                </div>
                                <h3 className="mt-3 font-display text-base font-bold text-ink">
                                    {inst.title[locale]}
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                                    {inst.desc[locale]}
                                </p>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}