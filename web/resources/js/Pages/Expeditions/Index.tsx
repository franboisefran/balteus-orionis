import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import {
    EXPEDITION_CATEGORY_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { BrandAccent, Expedition } from '../../types/domain';

type ExpeditionSummary = Expedition & {
    waypoints_count?: number;
};

interface ExpeditionsIndexProps {
    expeditions: ExpeditionSummary[];
}

const ACCENT_BADGE: Record<BrandAccent, string> = {
    raspberry: 'border-raspberry text-raspberry',
    emerald: 'border-emerald text-emerald',
    amber: 'border-amber text-amber',
    cobalt: 'border-cobalt text-cobalt',
};

export default function ExpeditionsIndex({ expeditions }: ExpeditionsIndexProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    return (
        <AppLayout>
            <Head title={locale === 'pt' ? 'Expedições' : 'Expeditions'} />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-cobalt shadow-brutal-sm">
                        <span>δ ORI · Mintaka</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Expedições' : 'Expeditions'}
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Jornadas guiadas por regimes extremos de gravidade, tempo e escala cósmica'
                            : 'Guided journeys through extreme gravity, time dilation, and cosmic scale'}
                    </p>
                </header>

                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    {expeditions.map((expedition) => (
                        <Link
                            key={expedition.id}
                            href={`/expeditions/${expedition.slug}`}
                            className="group flex flex-col justify-between border-2 border-ink bg-paper p-6 shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                        >
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                    <span
                                        className={`border px-2 py-0.5 font-medium ${ACCENT_BADGE[expedition.accent]}`}
                                    >
                                        {pickLocale(EXPEDITION_CATEGORY_LABELS[expedition.category], locale)}
                                    </span>
                                    <span className="text-muted">
                                        ~{expedition.estimated_minutes} min
                                    </span>
                                </div>

                                <h2 className="mt-4 font-editorial text-2xl font-bold tracking-tight text-ink group-hover:text-cobalt sm:text-3xl">
                                    {pickLocale(expedition.title, locale)}
                                </h2>

                                {expedition.tagline && (
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {pickLocale(expedition.tagline, locale)}
                                    </p>
                                )}
                            </div>

                            <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                <span>
                                    {expedition.waypoints_count ?? 0}{' '}
                                    {locale === 'pt' ? 'paradas' : 'waypoints'}
                                    {expedition.target_object
                                        ? ` · ${pickLocale(expedition.target_object.name, locale)}`
                                        : ''}
                                </span>
                                <span className="text-cobalt transition-transform group-hover:translate-x-0.5">
                                    {locale === 'pt' ? 'Embarcar →' : 'Launch →'}
                                </span>
                            </div>
                        </Link>
                    ))}
                </section>
            </main>
        </AppLayout>
    );
}