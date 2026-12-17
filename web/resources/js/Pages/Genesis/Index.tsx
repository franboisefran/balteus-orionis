import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatLifespan,
    formatNumber,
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
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-amber shadow-brutal-sm">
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

                        return (
                            <Link
                                key={model.id}
                                href={`/genesis/${model.slug}`}
                                className="group flex flex-col justify-between border-2 border-ink bg-paper p-6 shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                            >
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                        <span className="border border-amber px-2 py-0.5 font-medium text-amber">
                                            {formatNumber(model.initial_mass_solar, locale)} M☉
                                        </span>
                                        <span className="text-muted">
                                            {locale === 'pt' ? 'Destino' : 'Remnant'}:{' '}
                                            {pickLocale(STELLAR_REMNANT_LABELS[model.final_remnant], locale)}
                                        </span>
                                    </div>

                                    <h2 className="mt-4 font-editorial text-2xl font-bold tracking-tight text-ink group-hover:text-amber sm:text-3xl">
                                        {pickLocale(model.name, locale)}
                                    </h2>

                                    {model.summary && (
                                        <p className="mt-2 text-sm leading-relaxed text-muted">
                                            {pickLocale(model.summary, locale)}
                                        </p>
                                    )}

                                    {stages.length > 0 && (
                                        <div className="mt-6 flex items-center gap-2">
                                            {stages.map((stage, idx) => (
                                                <div key={stage.id} className="flex items-center gap-2">
                                                    <span
                                                        title={pickLocale(stage.title, locale)}
                                                        className="inline-block h-4 w-4 rounded-full border border-ink/40"
                                                        style={{ backgroundColor: stage.color_hex }}
                                                    />
                                                    {idx < stages.length - 1 && (
                                                        <span className="h-px w-5 bg-ink/25" />
                                                    )}
                                                </div>
                                            ))}
                                            <span className="ml-2 font-mono text-[11px] text-muted">
                                                {stages.length}{' '}
                                                {locale === 'pt' ? 'estágios' : 'stages'}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                    <span>
                                        {locale === 'pt' ? 'Vida útil' : 'Lifespan'}:{' '}
                                        {formatLifespan(model.lifespan_myr, locale)}
                                    </span>
                                    <span className="text-amber group-hover:translate-x-0.5 transition-transform">
                                        {locale === 'pt' ? 'Abrir trilha →' : 'Open track →'}
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </section>
            </main>
        </AppLayout>
    );
}