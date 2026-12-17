import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatLifespan,
    formatNumber,
    lowercaseFirst,
    pickLocale,
    STELLAR_REMNANT_LABELS,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { StellarModel } from '../../types/domain';

interface GenesisIndexProps {
    models: StellarModel[];
}

export default function GenesisIndex({ models }: GenesisIndexProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Gênese' : 'Genesis'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-amber-ink shadow-brutal-sm">
                        <span>ε ORI · Alnilam</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Gênese' : 'Genesis'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Nascimento, fusão e destino final de estrelas reais segundo a massa inicial'
                            : 'Birth, fusion, and final fate of real stars shaped by initial mass'}
                    </p>
                </header>

                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    {models.map((model) => {
                        const stages = model.evolution_stages ?? [];
                        const heroImage = model.reference_object?.hero_image_path ?? null;

                        return (
                            <Link
                                key={model.id}
                                href={`/genesis/${model.slug}`}
                                className="group flex flex-col border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                            >
                                <div
                                    data-surface="darkroom"
                                    className="relative flex h-24 items-center justify-between overflow-hidden border-b-2 border-ink bg-chamber px-6"
                                >
                                    {heroImage && (
                                        <>
                                            <img
                                                src={heroImage}
                                                alt=""
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#0B0E14]/90 via-[#0B0E14]/70 to-[#0B0E14]/55" />
                                        </>
                                    )}

                                    <div className="relative z-10 flex items-center gap-2.5">
                                        {stages.map((stage, idx) => (
                                            <div key={stage.id} className="flex items-center gap-2.5">
                                                <span
                                                    title={pickLocale(stage.title, locale)}
                                                    className="inline-block h-4 w-4 rounded-full"
                                                    style={{
                                                        backgroundColor: stage.color_hex,
                                                        boxShadow: `0 0 12px ${stage.color_hex}70`,
                                                    }}
                                                />
                                                {idx < stages.length - 1 && (
                                                    <span className="h-px w-6 bg-starlight/30" />
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    <span className="relative z-10 border border-amber/70 bg-chamber/90 px-2.5 py-0.5 font-mono text-xs text-amber">
                                        {formatNumber(model.initial_mass_solar, locale)} M☉
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col justify-between p-6">
                                    <div>
                                        <p className="font-mono text-xs text-muted">
                                            {locale === 'pt' ? 'Destino' : 'Remnant'}:{' '}
                                            {lowercaseFirst(
                                                pickLocale(STELLAR_REMNANT_LABELS[model.final_remnant], locale),
                                            )}
                                        </p>

                                        <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-ink group-hover:text-amber-ink sm:text-3xl">
                                            {pickLocale(model.name, locale)}
                                        </h2>

                                        {model.summary && (
                                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                                {pickLocale(model.summary, locale)}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                        <span>
                                            {locale === 'pt' ? 'Vida útil' : 'Lifespan'}:{' '}
                                            {formatLifespan(model.lifespan_myr, locale)}
                                        </span>
                                        <span className="font-medium text-amber-ink transition-transform group-hover:translate-x-0.5">
                                            {locale === 'pt' ? 'Abrir trilha →' : 'Open track →'}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </section>
            </main>
        </AppLayout>
    );
}