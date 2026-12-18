import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../../lib/i18n';

interface SpectrumBandGuide {
    code: string;
    mission: string;
    wavelength: string;
    accent: string;
    title: Record<Locale, string>;
    whatItSees: Record<Locale, string>;
    whatDisappears: Record<Locale, string>;
    tryWith: Array<{ slug: string; label: string }>;
}

const BANDS: SpectrumBandGuide[] = [
    {
        code: 'EUV',
        mission: 'NASA SDO · AIA',
        wavelength: '94 Å – 304 Å',
        accent: 'text-amber',
        title: { pt: 'Ultravioleta extremo', en: 'Extreme ultraviolet' },
        whatItSees: {
            pt: 'Plasma superaquecido de 50 mil a 6 milhões de Kelvin na cromosfera e corona solar, desenhando arcos magnéticos e flares.',
            en: 'Superheated plasma from 50,000 to 6 million Kelvin in the solar chromosphere and corona, tracing magnetic loops and flares.',
        },
        whatDisappears: {
            pt: 'A fotosfera calma de 5.800 K praticamente some no fundo escuro — só o gás magneticamente aquecido brilha.',
            en: 'The calmer 5,800 K photosphere fades into darkness — only magnetically heated plasma shines.',
        },
        tryWith: [{ slug: 'sun', label: 'O Sol (SDO)' }],
    },
    {
        code: 'OPT',
        mission: 'DSS2 Color',
        wavelength: '400 – 700 nm',
        accent: 'text-starlight',
        title: { pt: 'Luz visível (Óptico)', en: 'Visible light (Optical)' },
        whatItSees: {
            pt: 'Estrelas comuns, braços espirais de galáxias e gás ionizado (hidrogênio Hα avermelhado e oxigênio esverdeado).',
            en: 'Ordinary stars, galaxy spiral arms, and ionized gas (crimson Hα hydrogen and teal oxygen).',
        },
        whatDisappears: {
            pt: 'Poeira densa bloqueia a visão completamente: berçários estelares e o centro da Via Láctea viram manchas pretas.',
            en: 'Dense dust blocks the view completely: stellar nurseries and the Milky Way core turn into dark silhouettes.',
        },
        tryWith: [
            { slug: 'm42-orion-nebula', label: 'M42 · Órion' },
            { slug: 'm104-sombrero-galaxy', label: 'M104 · Sombreiro' },
        ],
    },
    {
        code: 'NIR',
        mission: '2MASS (J / H / K)',
        wavelength: '1,25 – 2,17 µm',
        accent: 'text-emerald',
        title: { pt: 'Infravermelho próximo', en: 'Near-infrared' },
        whatItSees: {
            pt: 'Atravessa cortinas de poeira interestelar como raio-X em neblina, revelando estrelas jovens e gigantes vermelhas escondidas.',
            en: 'Cuts straight through interstellar dust like fog lights, unveiling hidden young stars and red supergiants.',
        },
        whatDisappears: {
            pt: 'O brilho difuso do gás ionizado enfraquece e a poeira opaca fica quase transparente.',
            en: 'Diffuse ionized gas fades while opaque dust curtains turn nearly transparent.',
        },
        tryWith: [
            { slug: 'nml-cygni', label: 'NML Cygni' },
            { slug: 'stephenson-2-18', label: 'Stephenson 2-18' },
        ],
    },
    {
        code: 'MIR',
        mission: 'AllWISE',
        wavelength: '3,4 – 22 µm',
        accent: 'text-raspberry',
        title: { pt: 'Infravermelho médio', en: 'Mid-infrared' },
        whatItSees: {
            pt: 'Não apenas atravessa a poeira — faz a própria poeira aquecida e moléculas orgânicas (PAHs) brilharem intensamente.',
            en: 'Not only pierces dust — it makes warm dust grains and organic PAH molecules glow fiercely themselves.',
        },
        whatDisappears: {
            pt: 'Estrelas comuns de temperatura moderada perdem protagonismo para anéis de poeira, casulos estelares e núcleos ativos.',
            en: 'Ordinary moderate stars step back while dust rings, stellar cocoons, and obscured active cores dominate.',
        },
        tryWith: [
            { slug: 'm104-sombrero-galaxy', label: 'M104 · Sombreiro' },
            { slug: 'ngc-2244-rosette-nebula', label: 'NGC 2244 · Roseta' },
        ],
    },
    {
        code: 'RAD',
        mission: 'NVSS (VLA)',
        wavelength: '21 cm (1,4 GHz)',
        accent: 'text-cobalt',
        title: { pt: 'Ondas de rádio', en: 'Radio waves' },
        whatItSees: {
            pt: 'Elétrons relativísticos espiralando em campos magnéticos (radiação síncrotron): jatos de quasares, radiogaláxias e ondas de choque de supernovas.',
            en: 'Relativistic electrons spiraling in magnetic fields (synchrotron radiation): quasar jets, radio galaxies, and supernova shock shells.',
        },
        whatDisappears: {
            pt: 'Praticamente todas as estrelas normais somem — o céu inteiro fica escuro, exceto pelos eventos mais energéticos.',
            en: 'Virtually all ordinary stars vanish — the entire sky turns dark except for its most energetic engines.',
        },
        tryWith: [
            { slug: 'cygnus-a', label: 'Cygnus A' },
            { slug: '3c-273', label: '3C 273' },
        ],
    },
];

export default function LearnSpectrum() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Leitura do espectro · Caderno' : 'Reading the spectrum · Field Guide'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-emerald shadow-brutal-sm">
                        <span>02 · {locale === 'pt' ? 'Astronomia multi-espectro' : 'Multispectral astronomy'}</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt' ? 'Como ler o espectro eletromagnético' : 'How to read the electromagnetic spectrum'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85">
                        {locale === 'pt'
                            ? 'Nossos olhos enxergam uma fatia minúscula da luz. Trocar de banda no Atlas muda completamente a física que aparece na imagem.'
                            : 'Human eyes see only a tiny sliver of light. Switching bands in the Atlas reveals completely different physics in the same patch of sky.'}
                    </p>
                </header>

                {/* Régua visual do espectro */}
                <section
                    data-surface="darkroom"
                    className="mt-10 border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal"
                >
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald">
                        {locale === 'pt'
                            ? 'Maior energia / ondas curtas  ←  →  Menor energia / ondas longas'
                            : 'Higher energy / short waves  ←  →  Lower energy / long waves'}
                    </p>
                    <div className="mt-4 grid grid-cols-5 gap-2 text-center font-mono text-xs">
                        {BANDS.map((band) => (
                            <div key={band.code} className="border border-gridline bg-[#06080D] p-3">
                                <span className={`block text-sm font-bold ${band.accent}`}>{band.code}</span>
                                <span className="mt-1 block text-[10px] text-starlight/65">{band.wavelength}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-8 space-y-5">
                    {BANDS.map((band) => (
                        <article
                            key={band.code}
                            className="border-2 border-ink bg-paper p-6 shadow-brutal-sm"
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 pb-3">
                                <div className="flex items-baseline gap-3">
                                    <span className="border-2 border-ink bg-chamber px-2 py-0.5 font-mono text-xs font-bold text-starlight">
                                        {band.code}
                                    </span>
                                    <h2 className="font-editorial text-2xl font-bold text-ink">
                                        {band.title[locale]}
                                    </h2>
                                </div>
                                <span className="font-mono text-xs text-muted">
                                    {band.mission} · {band.wavelength}
                                </span>
                            </div>

                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <div>
                                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald">
                                        {locale === 'pt' ? 'O que aparece' : 'What shows up'}
                                    </p>
                                    <p className="mt-1.5 text-sm leading-relaxed text-ink/90">
                                        {band.whatItSees[locale]}
                                    </p>
                                </div>
                                <div>
                                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-raspberry">
                                        {locale === 'pt' ? 'O que some' : 'What fades out'}
                                    </p>
                                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                                        {band.whatDisappears[locale]}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/15 pt-3 font-mono text-xs">
                                <span className="text-muted">
                                    {locale === 'pt' ? 'Compare ao vivo:' : 'Compare live:'}
                                </span>
                                {band.tryWith.map((example) => (
                                    <Link
                                        key={example.slug}
                                        href={`/atlas/${example.slug}`}
                                        className="border border-ink/35 bg-cream px-2.5 py-1 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                                    >
                                        {example.label} →
                                    </Link>
                                ))}
                            </div>
                        </article>
                    ))}
                </section>
            </main>
        </AppLayout>
    );
}