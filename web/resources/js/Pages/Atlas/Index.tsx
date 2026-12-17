import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../../Layouts/AppLayout';
import {
    OBJECT_TYPE_LABELS,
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
                                ? 'bg-ink text-cream shadow-brutal-sm'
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
                            {pickLocale(OBJECT_TYPE_LABELS[type], locale)} ({count})
                        </button>
                    ))}
                </section>

                <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredObjects.map((obj) => (
                        <Link
                            key={obj.id}
                            href={`/atlas/${obj.slug}`}
                            className="group flex flex-col justify-between border-2 border-ink bg-paper p-6 shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                                    <span className="border border-raspberry px-2 py-0.5 font-medium text-raspberry">
                                        {obj.catalog_id}
                                    </span>
                                    <span className="text-muted">
                                        {pickLocale(OBJECT_TYPE_LABELS[obj.object_type], locale)}
                                    </span>
                                </div>

                                <h2 className="mt-4 font-editorial text-2xl font-bold tracking-tight text-ink group-hover:text-raspberry">
                                    {pickLocale(obj.name, locale)}
                                </h2>

                                {obj.tagline && (
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {pickLocale(obj.tagline, locale)}
                                    </p>
                                )}
                            </div>

                            <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-xs text-ink/75">
                                <span>{obj.constellation ?? '—'}</span>
                                <span>{pickLocale(obj.distance_label, locale, '—')}</span>
                            </div>

                            {(obj.spectral_layers_count ?? 0) > 0 && (
                                <p className="mt-2 font-mono text-[11px] text-emerald">
                                    {obj.spectral_layers_count}{' '}
                                    {locale === 'pt'
                                        ? obj.spectral_layers_count === 1
                                            ? 'camada espectral'
                                            : 'camadas espectrais'
                                        : obj.spectral_layers_count === 1
                                          ? 'spectral layer'
                                          : 'spectral layers'}
                                </p>
                            )}
                        </Link>
                    ))}
                </section>
            </main>
        </AppLayout>
    );
}