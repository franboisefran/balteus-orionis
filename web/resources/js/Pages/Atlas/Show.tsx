import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatNumber,
    METRIC_LABELS,
    OBJECT_TYPE_LABELS,
    pickLocale,
    SPECTRAL_BAND_LABELS,
    formatConstellation,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { CelestialObject, ObjectReadingLayers, SpectralLayer } from '../../types/domain';

interface AtlasShowProps {
    object: CelestialObject;
}

type ReadingDepth = keyof ObjectReadingLayers;

const READING_DEPTH_LABELS: Record<ReadingDepth, Record<Locale, string>> = {
    intro: { pt: 'Visão geral', en: 'Overview' },
    conceptual: { pt: 'Conceitual', en: 'Conceptual' },
    technical: { pt: 'Técnico', en: 'Technical' },
};

export default function AtlasShow({ object }: AtlasShowProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const layers: SpectralLayer[] = object.spectral_layers ?? [];
    const defaultLayer = layers.find((layer) => layer.is_default) ?? layers[0] ?? null;

    const [activeLayerId, setActiveLayerId] = useState<number | null>(defaultLayer?.id ?? null);
    const [imageFailed, setImageFailed] = useState(false);

    const activeLayer = useMemo(
        () => layers.find((layer) => layer.id === activeLayerId) ?? defaultLayer,
        [layers, activeLayerId, defaultLayer],
    );

    useEffect(() => {
        setImageFailed(false);
    }, [activeLayer?.id]);

    const availableDepths = useMemo<ReadingDepth[]>(() => {
        const content = object.layers_content;
        if (!content) return [];
        return (['intro', 'conceptual', 'technical'] as ReadingDepth[]).filter(
            (key) => Boolean(content[key]),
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

                    <h1 className="mt-4 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {objectName}
                    </h1>

                    {object.tagline && (
                        <p className="mt-3 max-w-3xl font-display text-lg font-semibold text-ink/85 sm:text-xl">
                            {pickLocale(object.tagline, locale)}
                        </p>
                    )}
                </header>

                {/* Câmara escura multi-espectro */}
                <section
                    data-surface="darkroom"
                    className="mt-10 border-2 border-ink p-6 shadow-brutal sm:p-8"
                >
                    <div className="flex flex-col justify-between gap-4 border-b border-gridline pb-5 sm:flex-row sm:items-center">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.14em] text-raspberry">
                                {locale === 'pt' ? 'Câmara escura' : 'Darkroom'}
                            </p>
                            <h2 className="mt-1 font-display text-xl font-bold text-ink">
                                {activeLayer
                                    ? pickLocale(activeLayer.title, locale)
                                    : locale === 'pt'
                                    ? 'Placa de coordenadas'
                                    : 'Coordinate plate'}
                            </h2>
                        </div>

                        {layers.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {layers.map((layer) => {
                                    const selected = layer.id === activeLayer?.id;
                                    return (
                                        <button
                                            key={layer.id}
                                            type="button"
                                            onClick={() => setActiveLayerId(layer.id)}
                                            className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                                                selected
                                                    ? 'border-raspberry bg-raspberry text-paper'
                                                    : 'border-gridline bg-chamber text-starlight/80 hover:border-starlight/50'
                                            }`}
                                        >
                                            {pickLocale(SPECTRAL_BAND_LABELS[layer.band], locale)} ·{' '}
                                            {layer.mission}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="mt-6 grid gap-6 lg:grid-cols-12">
                        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden border border-gridline bg-chamber lg:col-span-8">
                            {activeLayer && !imageFailed ? (
                                <img
                                    src={activeLayer.image_path}
                                    alt={pickLocale(activeLayer.title, locale)}
                                    onError={() => setImageFailed(true)}
                                    className="h-full max-h-[480px] w-full object-contain"
                                />
                            ) : (
                                <div className="flex flex-col items-center px-6 py-12 text-center">
                                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-raspberry/40">
                                        <div className="h-20 w-20 rounded-full border border-dashed border-starlight/25" />
                                        <div className="absolute h-2.5 w-2.5 rounded-full bg-raspberry" />
                                    </div>
                                    <p className="mt-6 font-mono text-xs text-starlight/85">
                                        {object.ra_deg !== null && object.dec_deg !== null
                                            ? `RA ${object.ra_deg.toFixed(4)}° · DEC ${object.dec_deg.toFixed(4)}°`
                                            : object.catalog_id}
                                    </p>
                                    <p className="mt-2 max-w-sm text-xs text-starlight/60">
                                        {activeLayer
                                            ? locale === 'pt'
                                                ? 'Camada cadastrada aguardando geração pelo astro-pipeline'
                                                : 'Registered layer awaiting rendering from astro-pipeline'
                                            : locale === 'pt'
                                              ? 'Nenhuma camada espectral processada para este objeto ainda'
                                              : 'No spectral layers processed for this object yet'}
                                    </p>
                                </div>
                            )}
                        </div>

                        <aside className="flex flex-col justify-between border border-gridline bg-chamber p-5 lg:col-span-4">
                            {activeLayer ? (
                                <>
                                    <div>
                                        <p className="font-mono text-xs text-emerald">
                                            {activeLayer.mission}
                                            {activeLayer.instrument ? ` · ${activeLayer.instrument}` : ''}
                                        </p>

                                        {activeLayer.wavelength_label && (
                                            <p className="mt-1 font-mono text-xs text-starlight/60">
                                                λ {activeLayer.wavelength_label}
                                            </p>
                                        )}

                                        {activeLayer.description && (
                                            <p className="mt-4 text-sm leading-relaxed text-starlight/80">
                                                {pickLocale(activeLayer.description, locale)}
                                            </p>
                                        )}
                                    </div>

                                    {activeLayer.credit && (
                                        <p className="mt-auto border-t border-starlight/15 pt-3 font-mono text-[11px] leading-relaxed text-starlight/70">
                                            {locale === 'pt' ? 'Crédito: ' : 'Credit: '}
                                            {activeLayer.credit}
                                        </p>
                                    )}
                                </>
                            ) : (
                                <div className="space-y-3 text-sm text-starlight/75">
                                    <p className="font-mono text-xs text-amber">
                                        {locale === 'pt' ? 'Status do pipeline' : 'Pipeline status'}
                                    </p>
                                    <p>
                                        {locale === 'pt'
                                            ? 'Os dados fotométricos e camadas FITS deste objeto serão integrados na próxima etapa via Astropy e Astroquery'
                                            : 'Photometric data and FITS layers for this object will be integrated next via Astropy and Astroquery'}
                                    </p>
                                </div>
                            )}
                        </aside>
                    </div>
                </section>

                {/* Dados observacionais + Camadas de leitura */}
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