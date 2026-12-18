import {
    formatConstellation,
    OBJECT_TYPE_PLURAL_LABELS,
    pickLocale,
    SPECTRAL_BAND_LABELS,
    type Locale,
} from '../../lib/i18n';
import type { CelestialObjectType, SpectralBand } from '../../types/domain';

export type AtlasSortOption =
    | 'featured'
    | 'distance_asc'
    | 'distance_desc'
    | 'magnitude_asc'
    | 'name_asc';

export type AtlasDistanceRange =
    | 'all'
    | 'under_1k'
    | '1k_to_10k'
    | '10k_to_100k'
    | 'over_100k';

export interface SpectralMissionOption {
    mission: string;
    band: SpectralBand;
    count: number;
}

export function matchesDistanceRange(
    distanceLy: number | null | undefined,
    range: AtlasDistanceRange,
): boolean {
    if (range === 'all') return true;
    if (distanceLy === null || distanceLy === undefined) return false;

    switch (range) {
        case 'under_1k':
            return distanceLy < 1_000;
        case '1k_to_10k':
            return distanceLy >= 1_000 && distanceLy < 10_000;
        case '10k_to_100k':
            return distanceLy >= 10_000 && distanceLy < 100_000;
        case 'over_100k':
            return distanceLy >= 100_000;
    }
}

const DISTANCE_OPTIONS: {
    value: Exclude<AtlasDistanceRange, 'all'>;
    label: Record<Locale, string>;
}[] = [
    {
        value: 'under_1k',
        label: { pt: 'Até 1.000 ly', en: 'Under 1,000 ly' },
    },
    {
        value: '1k_to_10k',
        label: { pt: '1k – 10k ly', en: '1k – 10k ly' },
    },
    {
        value: '10k_to_100k',
        label: { pt: '10k – 100k ly', en: '10k – 100k ly' },
    },
    {
        value: 'over_100k',
        label: { pt: '+100k ly', en: '100k+ ly' },
    },
];

interface AtlasFilterControlsProps {
    locale: Locale;
    query: string;
    onQueryChange: (value: string) => void;
    selectedConstellation: string;
    onConstellationChange: (value: string) => void;
    availableConstellations: string[];
    selectedDistance: AtlasDistanceRange;
    onDistanceChange: (value: AtlasDistanceRange) => void;
    distanceCounts: Record<Exclude<AtlasDistanceRange, 'all'>, number>;
    sortBy: AtlasSortOption;
    onSortChange: (value: AtlasSortOption) => void;
}

export function AtlasFilterControls({
    locale,
    query,
    onQueryChange,
    selectedConstellation,
    onConstellationChange,
    availableConstellations,
    selectedDistance,
    onDistanceChange,
    distanceCounts,
    sortBy,
    onSortChange,
}: AtlasFilterControlsProps) {
    const selectClass =
        'w-full cursor-pointer appearance-none truncate border-2 border-ink bg-paper py-1.5 pl-3 pr-7 font-mono text-xs text-ink transition-colors focus:border-raspberry focus:outline-none';

    return (
        <div
            aria-label={locale === 'pt' ? 'Busca e filtros avançados' : 'Search and advanced filters'}
            className="flex w-full flex-col gap-2.5 lg:w-[490px] lg:shrink-0"
        >
            <div>
                <label htmlFor="atlas-search" className="sr-only">
                    {locale === 'pt' ? 'Buscar no Atlas' : 'Search Atlas'}
                </label>
                <input
                    id="atlas-search"
                    type="search"
                    value={query}
                    onChange={(e) => onQueryChange(e.target.value)}
                    placeholder={locale === 'pt' ? 'Buscar objeto...' : 'Search object...'}
                    className="w-full border-2 border-ink bg-paper px-3 py-1.5 font-mono text-xs text-ink placeholder:text-muted/75 transition-colors focus:border-raspberry focus:outline-none"
                />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">

                <div className="relative min-w-0">
                    <label htmlFor="atlas-sort" className="sr-only">
                        {locale === 'pt' ? 'Ordenar por' : 'Sort by'}
                    </label>
                    <select
                        id="atlas-sort"
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value as AtlasSortOption)}
                        className={selectClass}
                    >
                        <option value="featured">
                            {locale === 'pt' ? 'Ordem: Destaque' : 'Sort: Featured'}
                        </option>
                        <option value="distance_asc">
                            {locale === 'pt' ? 'Mais próximos' : 'Closest'}
                        </option>
                        <option value="distance_desc">
                            {locale === 'pt' ? 'Mais distantes' : 'Farthest'}
                        </option>
                        <option value="magnitude_asc">
                            {locale === 'pt' ? 'Mais brilhantes' : 'Brightest'}
                        </option>
                        <option value="name_asc">
                            {locale === 'pt' ? 'Nome: A → Z' : 'Name: A → Z'}
                        </option>
                    </select>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 font-mono text-[10px] text-ink/70"
                    >
                        ▾
                    </span>
                </div>
                
                <div className="relative min-w-0">
                    <label htmlFor="atlas-constellation" className="sr-only">
                        {locale === 'pt' ? 'Constelação' : 'Constellation'}
                    </label>
                    <select
                        id="atlas-constellation"
                        value={selectedConstellation}
                        onChange={(e) => onConstellationChange(e.target.value)}
                        className={selectClass}
                    >
                        <option value="all">
                            {locale === 'pt' ? 'Constelação' : 'Constellation'}
                        </option>
                        {availableConstellations.map((constellation) => (
                            <option key={constellation} value={constellation}>
                                {formatConstellation(constellation, locale)}
                            </option>
                        ))}
                    </select>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 font-mono text-[10px] text-ink/70"
                    >
                        ▾
                    </span>
                </div>

                <div className="relative min-w-0">
                    <label htmlFor="atlas-distance" className="sr-only">
                        {locale === 'pt' ? 'Faixa de distância' : 'Distance range'}
                    </label>
                    <select
                        id="atlas-distance"
                        value={selectedDistance}
                        onChange={(e) => onDistanceChange(e.target.value as AtlasDistanceRange)}
                        className={selectClass}
                    >
                        <option value="all">{locale === 'pt' ? 'Distância' : 'Distance'}</option>
                        {DISTANCE_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label[locale]} ({distanceCounts[option.value]})
                            </option>
                        ))}
                    </select>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 font-mono text-[10px] text-ink/70"
                    >
                        ▾
                    </span>
                </div>

            </div>
        </div>
    );
}

interface AtlasToolbarProps {
    locale: Locale;
    totalCount: number;
    filteredCount: number;
    selectedType: CelestialObjectType | 'all';
    onTypeChange: (value: CelestialObjectType | 'all') => void;
    availableTypes: [CelestialObjectType, number][];
    activeMission: string | 'default';
    onMissionChange: (value: string | 'default') => void;
    availableMissions: SpectralMissionOption[];
    hasActiveFilters: boolean;
    onResetFilters: () => void;
}

export default function AtlasToolbar({
    locale,
    totalCount,
    filteredCount,
    selectedType,
    onTypeChange,
    availableTypes,
    activeMission,
    onMissionChange,
    availableMissions,
    hasActiveFilters,
    onResetFilters,
}: AtlasToolbarProps) {
    return (
        <section
            aria-label={locale === 'pt' ? 'Espectro e categorias do Atlas' : 'Atlas spectrum and categories'}
            className="mt-8 space-y-5"
        >
            {/* Seletor global de banda espectral na Câmara Escura */}
            {availableMissions.length > 0 && (
                <div
                    data-surface="darkroom"
                    className="flex flex-col justify-between gap-3 border-2 border-ink bg-chamber px-5 py-3.5 text-starlight shadow-brutal-sm sm:flex-row sm:items-center"
                >
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-emerald">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald" />
                        <span>
                            {locale === 'pt'
                                ? 'Espectro global dos cards'
                                : 'Global card spectrum'}
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                        <button
                            type="button"
                            onClick={() => onMissionChange('default')}
                            className={`cursor-pointer border px-3 py-1 transition-colors ${
                                activeMission === 'default'
                                    ? 'border-raspberry bg-raspberry font-semibold text-paper'
                                    : 'border-gridline bg-[#06080D] text-starlight/75 hover:border-starlight/50'
                            }`}
                        >
                            {locale === 'pt' ? 'Capa padrão' : 'Default cover'}
                        </button>

                        {availableMissions.map((item) => {
                            const selected = activeMission === item.mission;
                            return (
                                <button
                                    key={item.mission}
                                    type="button"
                                    onClick={() => onMissionChange(item.mission)}
                                    className={`cursor-pointer border px-3 py-1 transition-colors ${
                                        selected
                                            ? 'border-emerald bg-emerald font-semibold text-chamber'
                                            : 'border-gridline bg-[#06080D] text-starlight/80 hover:border-emerald/60'
                                    }`}
                                >
                                    {item.mission} ·{' '}
                                    <span className={selected ? 'text-chamber/80' : 'text-starlight/50'}>
                                        {pickLocale(SPECTRAL_BAND_LABELS[item.band], locale)}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Pílulas de tipo abaixo da barra escura */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                    <button
                        type="button"
                        onClick={() => onTypeChange('all')}
                        className={`cursor-pointer border-2 border-ink px-2.5 py-1 font-mono text-[11px] leading-tight transition-all ${
                            selectedType === 'all'
                                ? 'bg-raspberry font-semibold text-paper shadow-brutal-sm'
                                : 'bg-paper text-ink hover:-translate-y-0.5 hover:shadow-brutal-sm'
                        }`}
                    >
                        <span>{locale === 'pt' ? 'Todos' : 'All'}</span>
                        <span className="ml-1 opacity-75">({totalCount})</span>
                    </button>

                    {availableTypes.map(([type, count]) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => onTypeChange(type)}
                            className={`cursor-pointer border-2 border-ink px-2.5 py-1 font-mono text-[11px] leading-tight transition-all ${
                                selectedType === type
                                    ? 'bg-raspberry font-semibold text-paper shadow-brutal-sm'
                                    : 'bg-paper text-ink hover:-translate-y-0.5 hover:shadow-brutal-sm'
                            }`}
                        >
                            <span>{pickLocale(OBJECT_TYPE_PLURAL_LABELS[type], locale)}</span>
                            <span className="ml-1 opacity-75">({count})</span>
                        </button>
                    ))}
                </div>

                <div className="flex shrink-0 items-center gap-2.5 font-mono text-[11px] text-muted">
                    <span>
                        {filteredCount}{' '}
                        {locale === 'pt'
                            ? filteredCount === 1
                                ? 'objeto'
                                : 'objetos'
                            : filteredCount === 1
                              ? 'object'
                              : 'objects'}
                    </span>

                    {hasActiveFilters && (
                        <button
                            type="button"
                            onClick={onResetFilters}
                            className="cursor-pointer text-raspberry hover:underline"
                        >
                            {locale === 'pt' ? 'Limpar' : 'Reset'}
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}