import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { pickLocale, SPECTRAL_BAND_LABELS, type Locale } from '../../lib/i18n';
import type { CelestialObject, SpectralLayer } from '../../types/domain';

interface TargetAtlasStripProps {
    object: CelestialObject;
    locale: Locale;
    eyebrow: string;
}

export default function TargetAtlasStrip({ object, locale, eyebrow }: TargetAtlasStripProps) {
    const layers: SpectralLayer[] = object.spectral_layers ?? [];
    const defaultLayer = layers.find((layer) => layer.is_default) ?? layers[0] ?? null;
    const [selectedLayerId, setSelectedLayerId] = useState<number | null>(defaultLayer?.id ?? null);

    const activeLayer = layers.find((layer) => layer.id === selectedLayerId) ?? defaultLayer;
    const previewImage = activeLayer?.image_path ?? object.hero_image_path;

    return (
        <section className="mt-10 border-2 border-ink bg-paper p-6 shadow-brutal-sm">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-raspberry">
                        {eyebrow}
                    </p>
                    <h2 className="mt-1 font-editorial text-2xl font-bold tracking-tight text-ink">
                        {pickLocale(object.name, locale)}{' '}
                        <span className="font-mono text-sm font-normal text-muted">
                            ({object.catalog_id})
                        </span>
                    </h2>
                </div>

                <Link
                    href={`/atlas/${object.slug}`}
                    className="inline-flex items-center gap-2 self-start border-2 border-ink bg-raspberry px-3.5 py-1.5 font-mono text-xs font-medium text-paper shadow-brutal-sm transition-transform hover:-translate-y-0.5 sm:self-auto"
                >
                    <span>
                        {locale === 'pt' ? 'Abrir na Câmara Escura' : 'Open in Darkroom'}
                    </span>
                    <span>→</span>
                </Link>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-12">
                <div className="relative aspect-[16/9] overflow-hidden border border-gridline bg-chamber lg:col-span-7">
                    {previewImage ? (
                        <img
                            src={previewImage}
                            alt={
                                activeLayer
                                    ? pickLocale(activeLayer.title, locale)
                                    : pickLocale(object.name, locale)
                            }
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center font-mono text-xs text-starlight/50">
                            {object.catalog_id}
                        </div>
                    )}

                    {activeLayer && (
                        <span className="absolute top-3 left-3 border border-raspberry/70 bg-chamber/85 px-2.5 py-1 font-mono text-[11px] text-starlight">
                            {pickLocale(SPECTRAL_BAND_LABELS[activeLayer.band], locale)} · {activeLayer.mission}
                        </span>
                    )}
                </div>

                <div className="flex flex-col justify-between gap-4 border border-gridline bg-chamber p-5 lg:col-span-5">
                    <div>
                        <p className="font-mono text-xs text-emerald">
                            {layers.length > 0
                                ? locale === 'pt'
                                    ? `${layers.length} faixas processadas pelo astro-pipeline`
                                    : `${layers.length} bands processed by astro-pipeline`
                                : object.catalog_id}
                        </p>

                        {object.tagline && (
                            <p className="mt-3 text-sm leading-relaxed text-starlight/80">
                                {pickLocale(object.tagline, locale)}
                            </p>
                        )}
                    </div>

                    {layers.length > 0 && (
                        <div className="flex flex-wrap gap-2 border-t border-starlight/15 pt-4">
                            {layers.map((layer) => {
                                const selected = layer.id === activeLayer?.id;
                                return (
                                    <button
                                        key={layer.id}
                                        type="button"
                                        onClick={() => setSelectedLayerId(layer.id)}
                                        className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                            selected
                                                ? 'border-raspberry bg-raspberry text-paper'
                                                : 'border-gridline bg-chamber text-starlight/75 hover:border-starlight/50'
                                        }`}
                                    >
                                        {layer.mission}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
