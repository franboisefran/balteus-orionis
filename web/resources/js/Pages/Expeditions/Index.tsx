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

const ACCENT_DARK_BADGE: Record<BrandAccent, string> = {
    raspberry: 'border-raspberry/70 text-raspberry',
    emerald: 'border-emerald/70 text-emerald',
    amber: 'border-amber/70 text-amber',
    cobalt: 'border-cobalt/70 text-cobalt',
};

const ACCENT_LINK: Record<BrandAccent, string> = {
    raspberry: 'text-raspberry',
    emerald: 'text-emerald',
    amber: 'text-amber-ink',
    cobalt: 'text-cobalt',
};

const ACCENT_HOVER_TITLE: Record<BrandAccent, string> = {
    raspberry: 'group-hover:text-raspberry',
    emerald: 'group-hover:text-emerald',
    amber: 'group-hover:text-amber-ink',
    cobalt: 'group-hover:text-cobalt',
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
                            className="group flex flex-col border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                        >
                            {/* Faixa escura com mini diagrama temático */}
                            <div
                                data-surface="darkroom"
                                className="flex h-24 items-center justify-between border-b-2 border-ink px-6"
                            >
                                <div className="flex items-center gap-4">
                                    {expedition.category === 'black_hole' ? (
                                        <svg viewBox="0 0 64 40" className="h-10 w-16 shrink-0" aria-hidden="true">
                                            <circle cx="20" cy="20" r="16" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="3 3" />
                                            <circle cx="20" cy="20" r="10" fill="#05070B" stroke="#D93878" strokeWidth="1.5" />
                                            <line x1="30" y1="20" x2="58" y2="20" stroke="rgba(232,236,244,0.25)" strokeDasharray="2 3" />
                                            <circle cx="52" cy="20" r="3" fill="#38BDF8" />
                                        </svg>
                                    ) : (
                                        <svg viewBox="0 0 64 40" className="h-10 w-16 shrink-0" aria-hidden="true">
                                            <circle cx="32" cy="20" r="17" fill="none" stroke="#2AD1A3" strokeOpacity="0.55" strokeWidth="1.5" />
                                            <circle cx="32" cy="20" r="9" fill="none" stroke="rgba(232,236,244,0.3)" strokeDasharray="2 3" />
                                            <circle cx="32" cy="20" r="2.5" fill="#FFF3D6" />
                                        </svg>
                                    )}

                                    <span
                                        className={`border bg-chamber px-2.5 py-0.5 font-mono text-xs ${ACCENT_DARK_BADGE[expedition.accent]}`}
                                    >
                                        {pickLocale(EXPEDITION_CATEGORY_LABELS[expedition.category], locale)}
                                    </span>
                                </div>

                                <span className="font-mono text-xs text-starlight/60">
                                    ~{expedition.estimated_minutes} min
                                </span>
                            </div>

                            <div className="flex flex-1 flex-col justify-between p-6">
                                <div>
                                    <h2
                                        className={`font-editorial text-2xl font-bold tracking-tight text-ink sm:text-3xl ${ACCENT_HOVER_TITLE[expedition.accent]}`}
                                    >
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
                                    <span
                                        className={`font-medium transition-transform group-hover:translate-x-0.5 ${ACCENT_LINK[expedition.accent]}`}
                                    >
                                        {locale === 'pt' ? 'Embarcar →' : 'Launch →'}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </section>
            </main>
        </AppLayout>
    );
}