import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../lib/i18n';

const PILLARS = [
    {
        star: 'ζ ORI · Alnitak',
        title: { pt: 'Atlas', en: 'Atlas' },
        desc: {
            pt: 'Nebulosas e remanescentes dissecados em infravermelho, luz visível e raios-X',
            en: 'Nebulae and remnants dissected across infrared, visible light, and X-rays',
        },
        href: '/atlas',
        accent: 'border-raspberry text-raspberry',
        hoverBorder: 'hover:border-raspberry',
    },
    {
        star: 'ε ORI · Alnilam',
        title: { pt: 'Gênese', en: 'Genesis' },
        desc: {
            pt: 'Evolução e colapso de estrelas reais sem precisar resolver uma única integral',
            en: 'Evolution and collapse of real stars without solving a single integral',
        },
        href: '/genesis',
        accent: 'border-amber text-amber',
        hoverBorder: 'hover:border-amber',
    },
    {
        star: 'δ ORI · Mintaka',
        title: { pt: 'Expedições', en: 'Expeditions' },
        desc: {
            pt: 'Sondas teóricas testando dilatação temporal, espaguetificação e escalas cósmicas',
            en: 'Theoretical probes testing time dilation, spaghettification, and cosmic scales',
        },
        href: '/expeditions',
        accent: 'border-cobalt text-cobalt',
        hoverBorder: 'hover:border-cobalt',
    },
];

export default function Home() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Observatório' : 'Observatory'} />

            <main className="mx-auto flex max-w-6xl flex-col justify-center px-6 py-16 sm:py-24">
                <div className="mb-8 inline-flex w-fit items-center gap-3 border-2 border-ink bg-paper px-4 py-1.5 font-mono text-xs tracking-[0.14em] text-raspberry shadow-brutal-sm">
                    <span>δ · ε · ζ ORI</span>
                    <span className="text-muted">
                        {locale === 'pt' ? 'OBSERVATÓRIO ONLINE' : 'OBSERVATORY ONLINE'}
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
                        ? 'Um atlas vivo de nebulosas, estrelas e buracos negros. Astrofísica de verdade, construída em camadas de profundidade.'
                        : 'A living atlas of nebulae, stars, and black holes. Real astrophysics, built in layers of depth.'}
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
                        href="/genesis"
                        className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-5 py-2.5 font-display text-sm font-bold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                    >
                        <span>{locale === 'pt' ? 'Abrir Gênese' : 'Open Genesis'}</span>
                    </Link>
                    <Link
                        href="/expeditions"
                        className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-5 py-2.5 font-display text-sm font-bold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
                    >
                        <span>{locale === 'pt' ? 'Iniciar expedição' : 'Start expedition'}</span>
                    </Link>
                </div>

                <section
                    data-surface="darkroom"
                    className="mt-12 grid gap-4 border-2 border-ink p-6 shadow-brutal sm:grid-cols-3"
                >
                    {PILLARS.map((pillar) => (
                        <Link
                            key={pillar.star}
                            href={pillar.href}
                            className={`block border border-gridline bg-chamber p-5 transition-colors ${pillar.hoverBorder}`}
                        >
                            <p className={`inline-block border px-2 py-0.5 font-mono text-xs ${pillar.accent}`}>
                                {pillar.star}
                            </p>
                            <h2 className="mt-4 font-display text-lg font-bold text-starlight">
                                {pillar.title[locale]}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-starlight/75">
                                {pillar.desc[locale]}
                            </p>
                        </Link>
                    ))}
                </section>
            </main>
        </AppLayout>
    );
}