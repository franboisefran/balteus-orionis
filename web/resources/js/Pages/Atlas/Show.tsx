import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import DarkroomViewer, { type PipelineTelemetry } from '../../Components/Atlas/DarkroomViewer';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatConstellation,
    formatNumber,
    METRIC_LABELS,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { CelestialObject, ObjectReadingLayers } from '../../types/domain';

interface AtlasShowProps {
    object: CelestialObject;
    telemetry?: PipelineTelemetry | null;
}

type ReadingDepth = keyof ObjectReadingLayers;

const READING_DEPTH_LABELS: Record<ReadingDepth, Record<Locale, string>> = {
    intro: { pt: 'Visão geral', en: 'Overview' },
    conceptual: { pt: 'Conceitual', en: 'Conceptual' },
    technical: { pt: 'Técnico', en: 'Technical' },
};

export default function AtlasShow({ object, telemetry = null }: AtlasShowProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const availableDepths = useMemo<ReadingDepth[]>(() => {
        const content = object.layers_content;
        if (!content) return [];
        return (['intro', 'conceptual', 'technical'] as ReadingDepth[]).filter((key) =>
            Boolean(content[key]),
        );
    }, [object.layers_content]);

    const [activeDepth, setActiveDepth] = useState<ReadingDepth>(availableDepths[0] ?? 'intro');

    const objectName = pickLocale(object.name, locale);
    const metricsEntries = Object.entries(object.physical_metrics ?? {});

    return (
        <AppLayout>
            <Head title={`${objectName} · Atlas`} />

            <main className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
                <Link
                    href="/atlas"
                    className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-raspberry"
                >
                    <span>←</span>
                    <span>{locale === 'pt' ? 'Voltar ao Atlas' : 'Back to Atlas'}</span>
                </Link>

                <header className="mt-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="border-2 border-ink bg-paper px-2.5 py-0.5 font-medium text-raspberry shadow-brutal-sm">
                            {object.catalog_id}
                        </span>
                        <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-ink">
                            {pickLocale(OBJECT_TYPE_LABELS[object.object_type], locale)}
                        </span>
                        {object.constellation && (
                            <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-muted">
                                {formatConstellation(object.constellation, locale)}
                            </span>
                        )}
                        {object.spectral_class && (
                            <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-muted">
                                {object.spectral_class}
                            </span>
                        )}
                    </div>

                    <h1 className="mt-4 text-balance font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {objectName}
                    </h1>

                    {object.tagline && (
                        <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                            {pickLocale(object.tagline, locale)}
                        </p>
                    )}
                </header>

                <DarkroomViewer object={object} telemetry={telemetry} locale={locale} />

                <div className="mt-10 grid gap-8 lg:grid-cols-12">
                    <section className="border-2 border-ink bg-paper p-6 shadow-brutal-sm lg:col-span-5">
                        <h2 className="font-display text-lg font-bold text-ink">
                            {locale === 'pt' ? 'Dados observacionais' : 'Observational data'}
                        </h2>

                        <dl className="mt-4 divide-y divide-ink/10 font-mono text-xs">
                            <div className="flex justify-between gap-4 py-2.5">
                                <dt className="text-muted">{locale === 'pt' ? 'Distância' : 'Distance'}</dt>
                                <dd className="text-right font-medium text-ink">
                                    {pickLocale(object.distance_label, locale, '—')}
                                </dd>
                            </div>

                            {object.apparent_magnitude !== null && (
                                <div className="flex justify-between gap-4 py-2.5">
                                    <dt className="text-muted">
                                        {locale === 'pt' ? 'Magnitude aparente' : 'Apparent magnitude'}
                                    </dt>
                                    <dd className="text-right font-medium text-ink">
                                        {formatNumber(object.apparent_magnitude, locale)} mag
                                    </dd>
                                </div>
                            )}

                            {object.ra_deg !== null && object.dec_deg !== null && (
                                <div className="flex justify-between gap-4 py-2.5">
                                    <dt className="text-muted">RA / DEC</dt>
                                    <dd className="text-right font-medium text-ink">
                                        {object.ra_deg.toFixed(2)}° · {object.dec_deg.toFixed(2)}°
                                    </dd>
                                </div>
                            )}

                            {metricsEntries.map(([key, value]) => (
                                <div key={key} className="flex justify-between gap-4 py-2.5">
                                    <dt className="text-muted">
                                        {METRIC_LABELS[key] ? pickLocale(METRIC_LABELS[key], locale) : key}
                                    </dt>
                                    <dd className="text-right font-medium text-ink">
                                        {formatNumber(value, locale)}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="border-2 border-ink bg-paper p-6 shadow-brutal-sm lg:col-span-7">
                        <h2 className="font-display text-lg font-bold text-ink">
                            {locale === 'pt' ? 'Camadas de leitura' : 'Reading layers'}
                        </h2>

                        {availableDepths.length > 0 ? (
                            <>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {availableDepths.map((depth) => (
                                        <button
                                            key={depth}
                                            type="button"
                                            onClick={() => setActiveDepth(depth)}
                                            className={`cursor-pointer border-2 border-ink px-3 py-1 font-mono text-xs transition-colors ${
                                                activeDepth === depth
                                                    ? 'bg-ink text-cream'
                                                    : 'bg-cream text-ink hover:bg-paper'
                                            }`}
                                        >
                                            {READING_DEPTH_LABELS[depth][locale]}
                                        </button>
                                    ))}
                                </div>

                                <p className="mt-5 text-base leading-relaxed text-ink/90">
                                    {pickLocale(object.layers_content?.[activeDepth], locale)}
                                </p>
                            </>
                        ) : (
                            <p className="mt-4 text-sm leading-relaxed text-muted">
                                {locale === 'pt'
                                    ? 'Notas editoriais em camadas para este objeto serão curadas em breve'
                                    : 'Layered editorial notes for this object will be curated soon'}
                            </p>
                        )}
                    </section>
                </div>
            </main>
        </AppLayout>
    );
}
