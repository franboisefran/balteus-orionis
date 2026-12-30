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
import { formatDepartureShort } from '../../lib/lightTime';
import {
    evaluateSkyVisibility,
    formatHourLabel,
    MONTH_LABELS,
} from '../../lib/skyVisibility';
import { useNotebook } from '../../lib/notebook';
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
    const { isSaved, toggleSavedObject } = useNotebook();
    const savedInNotebook = isSaved(object.slug);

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
    const today = useMemo(() => new Date(), []);

    const isSun =
        object.slug === 'sun' ||
        object.slug === 'sol' ||
        object.catalog_id.toLowerCase() === 'sol';

    const tonightSummary = useMemo(() => {
        if (
            isSun ||
            object.ra_deg === null ||
            object.dec_deg === null ||
            !Number.isFinite(Number(object.ra_deg)) ||
            !Number.isFinite(Number(object.dec_deg))
        ) {
            return null;
        }

        return evaluateSkyVisibility(
            Number(object.ra_deg),
            Number(object.dec_deg),
            today,
            -28,
            locale,
        );
    }, [isSun, object.ra_deg, object.dec_deg, today, locale]);

    const lightDeparture = useMemo(() => {
        if (
            object.distance_ly === null ||
            !Number.isFinite(Number(object.distance_ly)) ||
            Number(object.distance_ly) <= 0
        ) {
            return null;
        }

        return formatDepartureShort(Number(object.distance_ly), today.getFullYear(), locale);
    }, [object.distance_ly, today, locale]);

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

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 font-mono text-xs">
                        {tonightSummary && (
                            <Link
                                href="/tonight"
                                className={`inline-flex items-center gap-2 border-2 border-ink px-3 py-1.5 shadow-brutal-sm transition-all hover:-translate-y-0.5 ${
                                    tonightSummary.status === 'prime' ||
                                    tonightSummary.status === 'visible'
                                        ? 'bg-emerald/20 font-semibold text-ink hover:bg-emerald/35'
                                        : 'bg-paper text-ink hover:bg-cream'
                                }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className={`h-2 w-2 rounded-full border border-ink ${
                                        tonightSummary.status === 'prime' ||
                                        tonightSummary.status === 'visible'
                                            ? 'bg-emerald'
                                            : 'bg-amber'
                                    }`}
                                />
                                {tonightSummary.status === 'prime' ||
                                tonightSummary.status === 'visible' ? (
                                    <span>
                                        {locale === 'pt' ? 'No céu hoje · pico' : 'Up tonight · peak'}{' '}
                                        {formatHourLabel(tonightSummary.peakHourTonight)} (
                                        {Math.round(tonightSummary.peakAltitudeTonightDeg)}°{' '}
                                        {tonightSummary.cardinalDirection})
                                    </span>
                                ) : tonightSummary.status === 'out_of_season' ? (
                                    <span>
                                        {locale === 'pt' ? 'Melhor no céu em' : 'Best in the sky in'}{' '}
                                        {MONTH_LABELS[locale][tonightSummary.bestMonthIndex]}
                                    </span>
                                ) : (
                                    <span>
                                        {locale === 'pt'
                                            ? 'Céu do Hemisfério Norte'
                                            : 'Northern Hemisphere sky'}
                                    </span>
                                )}
                            </Link>
                        )}

                        <Link
                            href={`/compare?a=${object.slug}`}
                            className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:border-raspberry hover:text-raspberry"
                        >
                            <span>⇄</span>
                            <span>{locale === 'pt' ? 'Comparar escala' : 'Compare scale'}</span>
                        </Link>

                        {lightDeparture && (
                            <Link
                                href={`/light-time?target=${object.slug}`}
                                className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:border-amber-ink hover:text-amber-ink"
                            >
                                <span className="text-amber-ink">⧗</span>
                                <span>
                                    {locale === 'pt' ? 'Luz partiu' : 'Light left'}{' '}
                                    {lightDeparture}
                                </span>
                            </Link>
                        )}

                        {(object.spectral_layers?.length ?? 0) >= 2 && (
                            <Link
                                href={`/lightbox?target=${object.slug}`}
                                className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt"
                            >
                                <span className="text-cobalt">▥</span>
                                <span>{locale === 'pt' ? 'Mesa de luz' : 'Lightbox'}</span>
                            </Link>
                        )}

                        {!isSun && object.ra_deg !== null && object.dec_deg !== null && (
                            <Link
                                href={`/sky-map?target=${object.slug}`}
                                className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:border-raspberry hover:text-raspberry"
                            >
                                <span className="text-raspberry">⊕</span>
                                <span>{locale === 'pt' ? 'Ver na carta' : 'Sky map'}</span>
                            </Link>
                        )}

                        {object.slug === 'sagittarius-a-star' && (
                            <Link
                                href="/orbits?preset=sgr-a-slingshot"
                                className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:border-amber-ink hover:text-amber-ink"
                            >
                                <span className="text-amber-ink">◎</span>
                                <span>
                                    {locale === 'pt'
                                        ? 'Simular estilingue (RK4)'
                                        : 'Simulate slingshot (RK4)'}
                                </span>
                            </Link>
                        )}

                        <button
                            type="button"
                            onClick={() => toggleSavedObject(object.slug)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink px-3 py-1.5 font-semibold shadow-brutal-sm transition-all hover:-translate-y-0.5 ${
                                savedInNotebook
                                    ? 'bg-ink text-cream'
                                    : 'bg-paper text-ink hover:border-emerald'
                            }`}
                        >
                            <span className={savedInNotebook ? 'text-emerald' : 'text-muted'}>
                                {savedInNotebook ? '★' : '☆'}
                            </span>
                            <span>
                                {savedInNotebook
                                    ? locale === 'pt'
                                        ? 'Salvo no caderno'
                                        : 'Saved in notebook'
                                    : locale === 'pt'
                                      ? 'Salvar no caderno'
                                      : 'Save to notebook'}
                            </span>
                        </button>
                    </div>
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
