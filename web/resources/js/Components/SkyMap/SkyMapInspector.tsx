import { Link } from '@inertiajs/react';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
} from '../../lib/i18n';
import { formatDepartureShort } from '../../lib/lightTime';
import { useNotebook } from '../../lib/notebook';
import { formatDistanceLy } from '../../lib/scaleCompare';
import { formatDecDms, formatRaHms, OBJECT_TYPE_COLORS } from '../../lib/skyMap';
import { formatHourLabel, HEMISPHERE_PRESETS, MONTH_LABELS } from '../../lib/skyVisibility';
import type { CelestialObjectType } from '../../types/domain';
import type { PlottedObject } from './SkyMapCanvas';

interface SkyMapInspectorProps {
    locale: Locale;
    today: Date;
    activePreset: (typeof HEMISPHERE_PRESETS)[number];
    selectedItem: PlottedObject | null;
    filteredPlotted: PlottedObject[];
    totalPlottedCount: number;
    query: string;
    onQueryChange: (value: string) => void;
    tonightOnly: boolean;
    onTonightOnlyChange: (value: boolean) => void;
    typeFilter: CelestialObjectType | 'all';
    onClearTypeFilter: () => void;
    onSelectSlug: (slug: string) => void;
    onFocusCoords: (raDeg: number, decDeg: number) => void;
}

export default function SkyMapInspector({
    locale,
    today,
    activePreset,
    selectedItem,
    filteredPlotted,
    totalPlottedCount,
    query,
    onQueryChange,
    tonightOnly,
    onTonightOnlyChange,
    typeFilter,
    onClearTypeFilter,
    onSelectSlug,
    onFocusCoords,
}: SkyMapInspectorProps) {
    const { isSaved, toggleSavedObject } = useNotebook();

    return (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Coluna esquerda: Inspetor do astro */}
            <section
                aria-label={locale === 'pt' ? 'Astro selecionado' : 'Selected object'}
                className="border-2 border-ink bg-paper shadow-brutal-sm lg:col-span-7"
            >
                {selectedItem &&
                    (() => {
                        const { object, raDeg, decDeg, visibility, magnitude, imagePath } =
                            selectedItem;
                        const objectName = pickLocale(object.name, locale);
                        const saved = isSaved(object.slug);
                        const departure =
                            object.distance_ly && Number(object.distance_ly) > 0
                                ? formatDepartureShort(
                                      Number(object.distance_ly),
                                      today.getFullYear(),
                                      locale,
                                  )
                                : null;

                        return (
                            <div className="flex h-full flex-col justify-between">
                                <div>
                                    <div
                                        data-surface="darkroom"
                                        className="relative flex h-44 items-end justify-between overflow-hidden border-b-2 border-ink bg-chamber p-4"
                                    >
                                        {imagePath && (
                                            <img
                                                src={imagePath}
                                                alt={objectName}
                                                className="absolute inset-0 h-full w-full object-cover opacity-65"
                                            />
                                        )}
                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0 bg-linear-to-t from-[#06080D] via-[#06080D]/40 to-transparent"
                                        />

                                        <div className="relative z-10 flex flex-wrap items-center gap-2 font-mono text-xs text-starlight">
                                            <span className="border border-starlight/35 bg-[#06080D]/85 px-2.5 py-0.5 font-bold">
                                                {object.catalog_id}
                                            </span>
                                            <span className="border border-emerald/60 bg-[#06080D]/85 px-2.5 py-0.5 text-emerald">
                                                {pickLocale(
                                                    OBJECT_TYPE_LABELS[object.object_type],
                                                    locale,
                                                )}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => toggleSavedObject(object.slug)}
                                            className={`relative z-10 cursor-pointer border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                                                saved
                                                    ? 'border-emerald bg-emerald text-chamber'
                                                    : 'border-starlight/40 bg-[#06080D]/85 text-starlight hover:border-emerald'
                                            }`}
                                        >
                                            {saved
                                                ? locale === 'pt'
                                                    ? '★ Salvo'
                                                    : '★ Saved'
                                                : locale === 'pt'
                                                  ? '☆ Salvar'
                                                  : '☆ Save'}
                                        </button>
                                    </div>

                                    <div className="p-5">
                                        <h2 className="font-editorial text-3xl font-bold text-ink">
                                            {objectName}
                                        </h2>
                                        {object.tagline && (
                                            <p className="mt-1.5 text-sm text-ink/80">
                                                {pickLocale(object.tagline, locale)}
                                            </p>
                                        )}

                                        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-ink/15 pt-4 font-mono text-xs sm:grid-cols-3">
                                            <div>
                                                <dt className="text-[10px] uppercase text-muted">
                                                    RA (J2000)
                                                </dt>
                                                <dd className="mt-0.5 font-semibold text-ink">
                                                    {formatRaHms(raDeg)}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-[10px] uppercase text-muted">
                                                    Dec (J2000)
                                                </dt>
                                                <dd className="mt-0.5 font-semibold text-ink">
                                                    {formatDecDms(decDeg)}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-[10px] uppercase text-muted">
                                                    {locale === 'pt'
                                                        ? 'Constelação'
                                                        : 'Constellation'}
                                                </dt>
                                                <dd className="mt-0.5 font-semibold text-ink">
                                                    {object.constellation
                                                        ? formatConstellation(
                                                              object.constellation,
                                                              locale,
                                                          )
                                                        : '—'}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-[10px] uppercase text-muted">
                                                    {locale === 'pt' ? 'Distância' : 'Distance'}
                                                </dt>
                                                <dd className="mt-0.5 font-semibold text-ink">
                                                    {object.distance_ly
                                                        ? formatDistanceLy(
                                                              Number(object.distance_ly),
                                                              locale,
                                                          )
                                                        : '—'}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-[10px] uppercase text-muted">
                                                    {locale === 'pt' ? 'Magnitude' : 'Magnitude'}
                                                </dt>
                                                <dd className="mt-0.5 font-semibold text-ink">
                                                    {magnitude !== null ? `${magnitude} mag` : '—'}
                                                </dd>
                                            </div>
                                            <div>
                                                <dt className="text-[10px] uppercase text-muted">
                                                    {activePreset.shortLabel[locale]}
                                                </dt>
                                                <dd className="mt-0.5 font-semibold text-ink">
                                                    {visibility.status === 'prime' ||
                                                    visibility.status === 'visible'
                                                        ? `${formatHourLabel(visibility.peakHourTonight)} · ${Math.round(visibility.peakAltitudeTonightDeg)}°`
                                                        : visibility.status === 'never_rises'
                                                          ? locale === 'pt'
                                                              ? 'Invisível'
                                                              : 'Below horizon'
                                                          : `${locale === 'pt' ? 'Melhor' : 'Best'}: ${MONTH_LABELS[locale][visibility.bestMonthIndex]}`}
                                                </dd>
                                            </div>
                                        </dl>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2.5 border-t-2 border-ink bg-cream px-5 py-3.5 font-mono text-xs">
                                    <Link
                                        href={`/atlas/${object.slug}`}
                                        className="border-2 border-ink bg-ink px-3 py-1.5 font-bold text-cream transition-colors hover:bg-raspberry"
                                    >
                                        {locale === 'pt' ? 'Abrir ficha →' : 'Open profile →'}
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => onFocusCoords(raDeg, decDeg)}
                                        className="cursor-pointer border border-ink/40 bg-paper px-2.5 py-1.5 font-semibold text-ink hover:border-ink"
                                    >
                                        ⊕ {locale === 'pt' ? 'Zoom aqui' : 'Zoom here'}
                                    </button>
                                    <Link
                                        href={`/compare?a=${object.slug}`}
                                        className="border border-ink/40 bg-paper px-2.5 py-1.5 font-semibold text-ink hover:border-ink"
                                    >
                                        {locale === 'pt' ? 'Comparar' : 'Compare'}
                                    </Link>
                                    {departure && (
                                        <Link
                                            href={`/light-time?target=${object.slug}`}
                                            className="border border-ink/40 bg-paper px-2.5 py-1.5 font-semibold text-ink hover:border-ink"
                                        >
                                            {locale === 'pt' ? 'Tempo da luz' : 'Light-time'}
                                        </Link>
                                    )}
                                    {(object.spectral_layers?.length ?? 0) >= 2 && (
                                        <Link
                                            href={`/lightbox?target=${object.slug}`}
                                            className="border border-ink/40 bg-paper px-2.5 py-1.5 font-semibold text-ink hover:border-ink"
                                        >
                                            {locale === 'pt' ? 'Mesa de luz' : 'Lightbox'}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        );
                    })()}
            </section>

            {/* Coluna direita: Busca + lista rápida clicável */}
            <section
                aria-label={locale === 'pt' ? 'Localizar na carta' : 'Locate on chart'}
                className="flex flex-col border-2 border-ink bg-paper p-5 shadow-brutal-sm lg:col-span-5"
            >
                <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                        {locale === 'pt' ? 'Localizar na carta' : 'Locate on chart'}
                    </p>
                    <span className="font-mono text-[11px] text-muted">
                        {filteredPlotted.length} / {totalPlottedCount}
                    </span>
                </div>

                <input
                    type="search"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder={
                        locale === 'pt'
                            ? 'Buscar astro, catálogo ou constelação...'
                            : 'Search object, catalog ID, or constellation...'
                    }
                    className="mt-2.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-raspberry focus:outline-none"
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-ink">
                        <input
                            type="checkbox"
                            checked={tonightOnly}
                            onChange={(e) => onTonightOnlyChange(e.target.checked)}
                            className="accent-ink"
                        />
                        <span>
                            {locale === 'pt'
                                ? `Só visíveis hoje (${activePreset.shortLabel.pt})`
                                : `Visible tonight only (${activePreset.shortLabel.en})`}
                        </span>
                    </label>

                    {typeFilter !== 'all' && (
                        <button
                            type="button"
                            onClick={onClearTypeFilter}
                            className="cursor-pointer font-semibold text-raspberry hover:underline"
                        >
                            {locale === 'pt' ? 'Limpar tipo ✕' : 'Clear class ✕'}
                        </button>
                    )}
                </div>

                <ul className="mt-3 max-h-80 divide-y divide-ink/10 overflow-y-auto border-t border-ink/15 font-mono text-xs">
                    {filteredPlotted.map((item) => {
                        const active = selectedItem?.object.slug === item.object.slug;
                        const color = OBJECT_TYPE_COLORS[item.object.object_type];

                        return (
                            <li key={item.object.id}>
                                <button
                                    type="button"
                                    onClick={() => onSelectSlug(item.object.slug)}
                                    onDoubleClick={() => {
                                        onSelectSlug(item.object.slug);
                                        onFocusCoords(item.raDeg, item.decDeg);
                                    }}
                                    className={`flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left transition-colors ${
                                        active
                                            ? 'bg-ink font-bold text-cream'
                                            : 'text-ink hover:bg-cream'
                                    }`}
                                >
                                    <span className="flex min-w-0 items-center gap-2">
                                        <span
                                            className="h-2 w-2 shrink-0 rounded-full"
                                            style={{ backgroundColor: color }}
                                        />
                                        <span className="truncate">
                                            {pickLocale(item.object.name, locale)}
                                        </span>
                                    </span>
                                    <span
                                        className={`shrink-0 text-[10px] ${
                                            active ? 'text-emerald' : 'text-muted'
                                        }`}
                                    >
                                        {item.object.catalog_id}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}