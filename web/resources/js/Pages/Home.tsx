import { Head } from '@inertiajs/react';

const PILLARS = [
    {
        star: 'ζ ORI · Alnitak',
        title: 'Atlas Multi-espectro',
        desc: 'Nebulosas e remanescentes dissecados em infravermelho, luz visível e raios-X.',
        accent: 'border-raspberry text-raspberry',
    },
    {
        star: 'ε ORI · Alnilam',
        title: 'Fábrica Estelar',
        desc: 'Evolução e colapso de estrelas reais sem precisar resolver uma única integral.',
        accent: 'border-amber text-amber',
    },
    {
        star: 'δ ORI · Mintaka',
        title: 'Expedições Extremas',
        desc: 'Sondas teóricas testando dilatação temporal, espaguetificação e escalas cósmicas.',
        accent: 'border-cobalt text-cobalt',
    },
];

export default function Home() {
    return (
        <>
            <Head title="Observatório" />

            <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
                <div className="mb-8 inline-flex w-fit items-center gap-3 border-2 border-ink bg-paper px-4 py-1.5 font-mono text-xs tracking-[0.14em] text-raspberry shadow-brutal-sm">
                    <span>δ · ε · ζ ORI</span>
                    <span className="text-muted">FASE 0 · ONLINE</span>
                </div>

                <h1 className="font-editorial text-5xl font-bold tracking-tight text-ink sm:text-7xl">
                    Balteus Orionis
                </h1>

                <p className="mt-4 max-w-2xl font-display text-xl font-semibold text-ink/90 sm:text-2xl">
                    Onde o universo faz sentido — e de vez em quando explode.
                </p>

                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                    Um atlas vivo de nebulosas, estrelas e buracos negros. Astrofísica de verdade,
                    construída em camadas de profundidade.
                </p>

                <section
                    data-surface="darkroom"
                    className="mt-10 grid gap-4 border-2 border-ink p-6 shadow-brutal sm:grid-cols-3"
                >
                    {PILLARS.map((pillar) => (
                        <article
                            key={pillar.star}
                            className="border border-gridline bg-chamber p-5"
                        >
                            <p className={`inline-block border px-2 py-0.5 font-mono text-xs ${pillar.accent}`}>
                                {pillar.star}
                            </p>
                            <h2 className="mt-4 font-display text-lg font-bold text-starlight">
                                {pillar.title}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-starlight/75">
                                {pillar.desc}
                            </p>
                        </article>
                    ))}
                </section>
            </main>
        </>
    );
}
