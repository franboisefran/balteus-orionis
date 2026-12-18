import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import {
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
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

interface BodyGuideEntry {
    type: CelestialObjectType;
    accent: string;
    summary: LocalizedText;
    howItForms: LocalizedText;
    bestBand: LocalizedText;
}

const BODY_GUIDES: BodyGuideEntry[] = [
    {
        type: 'nebula',
        accent: 'text-raspberry',
        summary: {
            pt: 'Nuvens gigantes de gás (principalmente hidrogênio e hélio) e poeira cósmica. Podem ser berçários onde estrelas nascem ou cascas ejetadas por estrelas moribundas.',
            en: 'Vast clouds of gas (mostly hydrogen and helium) and cosmic dust. They act either as stellar nurseries or glowing shells shed by dying stars.',
        },
        howItForms: {
            pt: 'Regiões H II brilham ionizadas por estrelas jovens quentes (M42, Carina); nebulosas planetárias surgem quando estrelas como o Sol sopram suas camadas externas (M57, Hélice, Borboleta).',
            en: 'H II regions glow under ionizing light from hot newborn stars (M42, Carina); planetary nebulae form when Sun-like stars shed their outer envelopes (M57, Helix, Butterfly).',
        },
        bestBand: {
            pt: 'Óptico (DSS2) mostra gás ionizado; Infravermelho (AllWISE) acende a poeira aquecida.',
            en: 'Optical (DSS2) reveals ionized gas; Mid-IR (AllWISE) lights up warm dust filaments.',
        },
    },
    {
        type: 'star',
        accent: 'text-amber-ink',
        summary: {
            pt: 'Esferas autogravitantes de plasma que equilibram o peso da gravidade com a energia gerada pela fusão nuclear em seus núcleos.',
            en: 'Self-gravitating spheres of plasma balancing inward gravity against nuclear fusion in their cores.',
        },
        howItForms: {
            pt: 'Nascem do colapso gravitacional de nuvens moleculares frias. Sua massa inicial define tudo: cor, temperatura, tempo de vida e destino final.',
            en: 'Born from the gravitational collapse of cold molecular clouds. Initial mass dictates everything: color, temperature, lifespan, and final remnant.',
        },
        bestBand: {
            pt: 'Óptico para estrelas nuas; 2MASS/AllWISE para hipergigantes vermelhas enterradas em poeira (NML Cygni, Stephenson 2-18); SDO UV para o Sol.',
            en: 'Optical for unobstructed stars; 2MASS/AllWISE for dust-shrouded red hypergiants (NML Cygni, Stephenson 2-18); SDO UV for the Sun.',
        },
    },
    {
        type: 'star_system',
        accent: 'text-amber-ink',
        summary: {
            pt: 'Duas ou mais estrelas ligadas gravitacionalmente orbitando um centro de massa comum — na verdade, a maioria das estrelas massivas nasce em pares ou trios.',
            en: 'Two or more gravitationally bound stars orbiting a common center of mass — in fact, most massive stars form in pairs or multiples.',
        },
        howItForms: {
            pt: 'Fragmentação do mesmo núcleo molecular durante o colapso. Sistemas próximos podem trocar massa, colidir ventos estelares (Eta Carinae) ou abrigar planetas (Alpha Centauri).',
            en: 'Fragmentation of the same collapsing molecular core. Close systems can exchange mass, slam stellar winds together (Eta Carinae), or host planets (Alpha Centauri).',
        },
        bestBand: {
            pt: 'Óptico para separação visual; Infravermelho quando há ejeção de poeira circunestelar.',
            en: 'Optical for visual separation; Infrared when surrounded by freshly ejected dust.',
        },
    },
    {
        type: 'star_cluster',
        accent: 'text-emerald',
        summary: {
            pt: 'Famílias de centenas a milhões de estrelas que nasceram juntas da mesma nuvem e compartilham idade e composição química.',
            en: 'Families of hundreds to millions of stars born together from the same cloud, sharing age and chemical makeup.',
        },
        howItForms: {
            pt: 'Aglomerados abertos (Plêiades) são jovens e se dispersam em centenas de milhões de anos; aglomerados globulares (M13) são esferas densas e antiquíssimas no halo da galáxia.',
            en: 'Open clusters (Pleiades) are young and disperse within hundreds of millions of years; globular clusters (M13) are ancient, tightly packed spheres in the galactic halo.',
        },
        bestBand: {
            pt: 'Óptico (DSS2) e Infravermelho Próximo (2MASS) penetram o núcleo denso sem saturar.',
            en: 'Optical (DSS2) and Near-IR (2MASS) resolve crowded cores cleanly.',
        },
    },
    {
        type: 'supernova_remnant',
        accent: 'text-raspberry',
        summary: {
            pt: 'A onda de choque em expansão deixada pela explosão catastrófica de uma estrela massiva — o principal mecanismo que espalha elementos pesados pelo cosmos.',
            en: 'The expanding shockwave left behind by a massive star’s catastrophic explosion — the primary engine seeding the cosmos with heavy elements.',
        },
        howItForms: {
            pt: 'Quando o núcleo de ferro colapsa, o rebote arremessa as camadas externas a milhares de km/s, varrendo e aquecendo o gás interestelar por milênios (M1, Cas A).',
            en: 'When an iron core collapses, the rebound hurls outer layers outward at thousands of km/s, sweeping and heating interstellar gas for millennia (M1, Cas A).',
        },
        bestBand: {
            pt: 'Rádio (NVSS) capta emissão síncrotron de elétrons acelerados mesmo quando o óptico quase não vê nada.',
            en: 'Radio (NVSS) captures synchrotron emission from accelerated electrons even where optical light is nearly invisible.',
        },
    },
    {
        type: 'galaxy',
        accent: 'text-cobalt',
        summary: {
            pt: 'Ilhas cósmicas contendo bilhões a trilhões de estrelas, gás, poeira e matéria escura mantidos juntos pela gravidade.',
            en: 'Cosmic islands containing billions to trillions of stars, gas, dust, and dark matter bound by gravity.',
        },
        howItForms: {
            pt: 'Crescem hierarquicamente por fusões desde o Universo jovem, assumindo formas espirais (M31, M51, M104), elípticas gigantes (M87) ou radiogaláxias ativas (Cygnus A).',
            en: 'Grow hierarchically through mergers since the early Universe, taking spiral (M31, M51, M104), giant elliptical (M87), or active radio-galaxy (Cygnus A) forms.',
        },
        bestBand: {
            pt: 'Óptico mostra braços estelares; AllWISE destaca anéis de poeira; NVSS revela jatos de rádio.',
            en: 'Optical traces starlight; AllWISE highlights dust rings; NVSS exposes radio jets.',
        },
    },
    {
        type: 'black_hole',
        accent: 'text-cobalt',
        summary: {
            pt: 'Regiões onde a gravidade curva o espaço-tempo tão intensamente que nem a luz consegue escapar além do horizonte de eventos.',
            en: 'Regions where gravity curves spacetime so steeply that not even light can escape past the event horizon.',
        },
        howItForms: {
            pt: 'Buracos negros estelares nascem do colapso de estrelas muito massivas; os supermassivos e ultramassivos (Sgr A*, M87*, Phoenix A) crescem no centro de galáxias por acreção e fusões.',
            en: 'Stellar-mass black holes form from massive star collapse; supermassive and ultramassive ones (Sgr A*, M87*, Phoenix A) grow at galactic cores via accretion and mergers.',
        },
        bestBand: {
            pt: 'Rádio (NVSS/EHT) e Infravermelho atravessam a poeira dos núcleos galácticos e revelam o disco e os jatos.',
            en: 'Radio (NVSS/EHT) and Infrared pierce dusty galactic cores to expose accretion disks and jets.',
        },
    },
    {
        type: 'quasar',
        accent: 'text-raspberry',
        summary: {
            pt: 'Os objetos mais luminosos de forma contínua no Universo: núcleos galácticos ativos alimentados por buracos negros supermassivos devorando gás em ritmo extremo.',
            en: 'The most continuously luminous objects in the Universe: active galactic nuclei powered by supermassive black holes devouring gas at extreme rates.',
        },
        howItForms: {
            pt: 'Fricção intensa no disco de acreção aquece o gás a temperaturas extremas, fazendo o núcleo brilhar centenas de vezes mais que a galáxia inteira ao redor (3C 273, 3C 48, TON 618).',
            en: 'Intense friction in the accretion disk heats infalling gas to extremes, making the core outshine its entire host galaxy hundreds of times over (3C 273, 3C 48, TON 618).',
        },
        bestBand: {
            pt: 'Rádio (NVSS) destaca quasares radio-loud como faróis puros, mesmo quando parecem pontinhos no óptico.',
            en: 'Radio (NVSS) lights up radio-loud quasars as unmistakable beacons even when they look like faint dots optically.',
        },
    },
];

export default function LearnBodies({ catalogByType, totalPublished }: BodiesProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Corpos celestes · Caderno' : 'Celestial bodies · Field Guide'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                        <span>01 · {locale === 'pt' ? 'Caderno de astronomia' : 'Astronomy field guide'}</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt' ? 'Guia dos corpos celestes' : 'Guide to celestial bodies'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? `As 8 categorias que estruturam os ${totalPublished} objetos publicados no Atlas — o que são, como nascem e em qual banda espectral observar cada uma.`
                            : `The 8 categories structuring all ${totalPublished} published objects in the Atlas — what they are, how they form, and which spectral band reveals them best.`}
                    </p>
                </header>

                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    {BODY_GUIDES.map((entry) => {
                        const group = catalogByType[entry.type] ?? { count: 0, samples: [] };

                        return (
                            <article
                                key={entry.type}
                                className="flex flex-col justify-between border-2 border-ink bg-paper p-6 shadow-brutal-sm"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className={`font-editorial text-2xl font-bold ${entry.accent}`}>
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
                                            {locale === 'pt' ? 'Exemplares no Atlas' : 'Examples in the Atlas'}
                                        </p>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {group.samples.map((sample) => (
                                                <Link
                                                    key={sample.id}
                                                    href={`/atlas/${sample.slug}`}
                                                    className="inline-flex items-center gap-1.5 border border-ink/30 bg-cream px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                                                >
                                                    <span className="opacity-65">{sample.catalog_id}</span>
                                                    <span>{pickLocale(sample.name, locale)}</span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </section>
            </main>
        </AppLayout>
    );
}