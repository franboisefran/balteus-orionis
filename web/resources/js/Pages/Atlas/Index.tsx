import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    OBJECT_TYPE_PLURAL_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { CelestialObject, CelestialObjectType } from '../../types/domain';

type AtlasObjectSummary = CelestialObject & {
    spectral_layers_count?: number;
};

interface AtlasIndexProps {
    objects: AtlasObjectSummary[];
}

export default function AtlasIndex({ objects }: AtlasIndexProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const [selectedType, setSelectedType] = useState<CelestialObjectType | 'all'>('all');

    const availableTypes = useMemo(() => {
        const counts = new Map<CelestialObjectType, number>();
        for (const obj of objects) {
            counts.set(obj.object_type, (counts.get(obj.object_type) ?? 0) + 1);
        }
        return Array.from(counts.entries());
    }, [objects]);

    const filteredObjects = useMemo(() => {
        if (selectedType === 'all') return objects;
        return objects.filter((obj) => obj.object_type === selectedType);
    }, [objects, selectedType]);

    return (
        <AppLayout>
            <Head title="Atlas" />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-raspberry shadow-brutal-sm">
                        <span>ζ ORI · Alnitak</span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        Atlas
                    </h1>

                    <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Nebulosas, estrelas e buracos negros observados por faixa do espectro'
                            : 'Nebulae, stars, and black holes observed across the spectrum'}
                    </p>
                </header>

                <section aria-label={locale === 'pt' ? 'Filtros' : 'Filters'} className="mt-8 flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={() => setSelectedType('all')}
                        className={`cursor-pointer border-2 border-ink px-3.5 py-1.5 font-mono text-xs transition-all ${
                            selectedType === 'all'
                                ? 'bg-raspberry text-paper shadow-brutal-sm'
                                : 'bg-paper text-ink hover:-translate-y-0.5 hover:shadow-brutal-sm'
                        }`}
                    >
                        {locale === 'pt' ? 'Todos' : 'All'} ({objects.length})
                    </button>

                    {availableTypes.map(([type, count]) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            className={`cursor-pointer border-2 border-ink px-3.5 py-1.5 font-mono text-xs transition-all ${
                                selectedType === type
                                    ? 'bg-raspberry text-paper shadow-brutal-sm'
                                    : 'bg-paper text-ink hover:-translate-y-0.5 hover:shadow-brutal-sm'
                            }`}
                        >
                            {pickLocale(OBJECT_TYPE_PLURAL_LABELS[type], locale)} ({count})
                        </button>
                    ))}
                </section>

                <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredObjects.map((obj) => {
                        const layersCount = obj.spectral_layers_count ?? 0;

                        return (
                            <Link
                                key={obj.id}
                                href={`/atlas/${obj.slug}`}
                                className="group flex flex-col border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                            >
                                {/* Faixa de câmara escura no topo do card */}
                            <div
                                data-surface="darkroom"
                                className="relative flex h-24 items-center justify-between overflow-hidden border-b-2 border-ink bg-chamber px-5"
                            >
                                {obj.hero_image_path && (
                                    <>
                                        <img
                                            src={obj.hero_image_path}
                                            alt=""
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#0B0E14]/90 via-[#0B0E14]/65 to-[#0B0E14]/45" />
                                    </>
                                )}

                                <div className="relative z-10 flex items-center gap-3.5">
                                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-raspberry/50 bg-chamber/60">
                                        <div className="h-5 w-5 rounded-full border border-dashed border-starlight/30" />
                                        <div className="absolute h-1.5 w-1.5 rounded-full bg-raspberry" />
                                    </div>
                                    <div className="font-mono text-[11px] leading-tight text-starlight/75">
                                        <span className="block font-medium text-starlight">
                                            {obj.catalog_id}
                                        </span>
                                        <span className="mt-0.5 block text-starlight/55">
                                            {obj.ra_deg !== null && obj.dec_deg !== null
                                                ? `${obj.ra_deg.toFixed(1)}° · ${obj.dec_deg.toFixed(1)}°`
                                                : obj.spectral_class ?? '—'}
                                        </span>
                                    </div>
                                </div>

                                <div className="relative z-10">
                                    {layersCount > 0 ? (
                                        <span className="border border-emerald/60 bg-chamber/85 px-2 py-0.5 font-mono text-[10px] text-emerald">
                                            {layersCount}{' '}
                                            {locale === 'pt'
                                                ? layersCount === 1
                                                    ? 'camada'
                                                    : 'camadas'
                                                : layersCount === 1
                                                ? 'layer'
                                                : 'layers'}
                                        </span>
                                    ) : (
                                        <span className="font-mono text-[10px] text-starlight/40">
                                            {obj.spectral_class ?? '—'}
                                        </span>
                                    )}
                                </div>
                            </div>

                                <div className="flex flex-1 flex-col justify-between p-6">
                                    <div>
                                        <p className="font-mono text-xs text-muted">
                                            {pickLocale(OBJECT_TYPE_LABELS[obj.object_type], locale)}
                                        </p>

                                        <h2 className="mt-2 font-editorial text-2xl font-bold tracking-tight text-ink group-hover:text-raspberry">
                                            {pickLocale(obj.name, locale)}
                                        </h2>

                                        {obj.tagline && (
                                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                                {pickLocale(obj.tagline, locale)}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                        <span>{formatConstellation(obj.constellation, locale)}</span>
                                        <span>{pickLocale(obj.distance_label, locale, '—')}</span>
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