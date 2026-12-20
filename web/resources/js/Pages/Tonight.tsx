import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import AppLayout from '../Layouts/AppLayout';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import { normalizeSearchText } from '../lib/search';
import {
    evaluateSkyVisibility,
    formatHourLabel,
    getEquipmentHint,
    HEMISPHERE_PRESETS,
    MONTH_LABELS,
    type HemispherePresetId,
    type SkyVisibilityResult,
    type VisibilityStatus,
} from '../lib/skyVisibility';
import type { CelestialObject, SpectralLayer } from '../types/domain';

type TonightLayer = Pick<
    SpectralLayer,
    'id' | 'band' | 'mission' | 'image_path' | 'is_default' | 'sort_order'
>;

type TonightObject = Omit<CelestialObject, 'spectral_layers'> & {
    spectral_layers?: TonightLayer[];
};

interface TonightProps {
    objects: TonightObject[];
}

interface EvaluatedObject {
    object: TonightObject;
    visibility: SkyVisibilityResult;
    magnitude: number | null;
    imagePath: string | null;
}

type StatusFilter = 'tonight' | 'prime' | 'out_of_season' | 'never_rises' | 'all';

const CURVE_COLORS = ['#3CE8B5', '#E84A7F', '#F59E0B', '#60A5FA', '#C084FC'];

function toDateInputValue(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function parseDateInput(value: string): Date {
    const [y, m, d] = value.split('-').map(Number);
    if (!y || !m || !d) return new Date();
    return new Date(y, m - 1, d, 12, 0, 0);
}

function isDaytimeSun(object: TonightObject): boolean {
    return (
        object.slug === 'sun' ||
        object.slug === 'sol' ||
        object.catalog_id.toLowerCase() === 'sol'
    );
}

function resolveObjectImage(object: TonightObject): string | null {
    if (object.hero_image_path) return object.hero_image_path;
    const defaultLayer = object.spectral_layers?.find((layer) => layer.is_default);
    return defaultLayer?.image_path ?? object.spectral_layers?.[0]?.image_path ?? null;
}

const STATUS_BADGE_STYLES: Record<VisibilityStatus, string> = {
    prime: 'border-emerald bg-emerald/15 text-ink',
    visible: 'border-cobalt bg-cobalt/15 text-cobalt',
    out_of_season: 'border-amber-ink/60 bg-amber/15 text-amber-ink',
    never_rises: 'border-ink/30 bg-cream text-muted',
};

const STATUS_LABELS: Record<VisibilityStatus, Record<Locale, string>> = {
    prime: { pt: 'No auge hoje', en: 'Prime tonight' },
    visible: { pt: 'Visível (baixo)', en: 'Visible (low)' },
    out_of_season: { pt: 'Fora de época', en: 'Out of season' },
    never_rises: { pt: 'Abaixo do horizonte', en: 'Below horizon' },
};

export default function Tonight({ objects }: TonightProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const todayStr = useMemo(() => toDateInputValue(new Date()), []);
    const currentYear = useMemo(() => new Date().getFullYear(), []);

    const [hemisphereId, setHemisphereId] = useState<HemispherePresetId>('south');
    const [dateStr, setDateStr] = useState<string>(todayStr);
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('tonight');
    const [nakedEyeOnly, setNakedEyeOnly] = useState(false);
    const [query, setQuery] = useState('');
    const [highlightedId, setHighlightedId] = useState<number | null>(null);

    const activePreset =
        HEMISPHERE_PRESETS.find((preset) => preset.id === hemisphereId) ??
        HEMISPHERE_PRESETS[0];

    const selectedDate = useMemo(() => parseDateInput(dateStr), [dateStr]);

    const formattedDate = useMemo(
        () =>
            new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
            }).format(selectedDate),
        [selectedDate, locale],
    );

    const { evaluated, excludedCount } = useMemo(() => {
        const list: EvaluatedObject[] = [];
        let skipped = 0;

        for (const object of objects) {
            if (
                isDaytimeSun(object) ||
                object.ra_deg === null ||
                object.dec_deg === null ||
                !Number.isFinite(Number(object.ra_deg)) ||
                !Number.isFinite(Number(object.dec_deg))
            ) {
                skipped += 1;
                continue;
            }

            const visibility = evaluateSkyVisibility(
                Number(object.ra_deg),
                Number(object.dec_deg),
                selectedDate,
                activePreset.latitudeDeg,
                locale,
            );

            list.push({
                object,
                visibility,
                magnitude:
                    object.apparent_magnitude !== null &&
                    Number.isFinite(Number(object.apparent_magnitude))
                        ? Number(object.apparent_magnitude)
                        : null,
                imagePath: resolveObjectImage(object),
            });
        }

        // Ordena do mais alto/melhor esta noite para o mais baixo
        list.sort(
            (a, b) =>
                b.visibility.peakAltitudeTonightDeg - a.visibility.peakAltitudeTonightDeg,
        );

        return { evaluated: list, excludedCount: skipped };
    }, [objects, selectedDate, activePreset.latitudeDeg, locale]);

    const counts = useMemo(() => {
        const summary = {
            prime: 0,
            visible: 0,
            out_of_season: 0,
            never_rises: 0,
        };
        for (const item of evaluated) {
            summary[item.visibility.status] += 1;
        }
        return summary;
    }, [evaluated]);

    const chartHighlights = useMemo(() => {
        const visibleTonight = evaluated.filter(
            (item) =>
                item.visibility.status === 'prime' || item.visibility.status === 'visible',
        );
        // Prioriza destaques variados e brilhantes no gráfico
        return visibleTonight.slice(0, 5);
    }, [evaluated]);

    const filteredItems = useMemo(() => {
        const q = normalizeSearchText(query.trim());

        return evaluated.filter((item) => {
            if (
                statusFilter === 'tonight' &&
                item.visibility.status !== 'prime' &&
                item.visibility.status !== 'visible'
            ) {
                return false;
            }
            if (statusFilter === 'prime' && item.visibility.status !== 'prime') {
                return false;
            }
            if (
                statusFilter === 'out_of_season' &&
                item.visibility.status !== 'out_of_season'
            ) {
                return false;
            }
            if (
                statusFilter === 'never_rises' &&
                item.visibility.status !== 'never_rises'
            ) {
                return false;
            }

            if (nakedEyeOnly && (item.magnitude === null || item.magnitude > 5.5)) {
                return false;
            }

            if (q !== '') {
                const typeLabels = OBJECT_TYPE_LABELS[item.object.object_type];
                const constellationName = item.object.constellation
                    ? formatConstellation(item.object.constellation, locale)
                    : '';
                const haystack = normalizeSearchText(
                    [
                        item.object.catalog_id,
                        item.object.slug,
                        item.object.name.pt,
                        item.object.name.en,
                        item.object.constellation ?? '',
                        constellationName,
                        typeLabels?.pt ?? '',
                        typeLabels?.en ?? '',
                    ].join(' '),
                );
                if (!haystack.includes(q)) return false;
            }

            return true;
        });
    }, [evaluated, statusFilter, nakedEyeOnly, query, locale]);

    // Helpers de geometria do gráfico SVG (horas 19..29 -> x: 52..728, altitude 0°..90° -> y: 200..24)
    const mapX = (hour: number) => 52 + ((hour - 19) / 10) * 676;
    const mapY = (altDeg: number) => 200 - (Math.max(0, Math.min(90, altDeg)) / 90) * 176;

    const buildPath = (item: EvaluatedObject) =>
        item.visibility.curve
            .map((sample, idx) => {
                const x = mapX(sample.hour).toFixed(1);
                const y = mapY(sample.altitudeDeg).toFixed(1);
                return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
            })
            .join(' ');

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'No céu esta noite · Balteus Orionis'
                        : 'In the sky tonight · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                {/* Cabeçalho */}
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-emerald shadow-brutal-sm">
                        <span>
                            {locale === 'pt'
                                ? 'BOLETIM DO CÉU · RA / DEC AO VIVO'
                                : 'SKY BULLETIN · LIVE RA / DEC'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'No céu esta noite' : 'In the sky tonight'}
                    </h1>

                    <p className="mt-3 text-pretty font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Quais objetos do Atlas cruzam o seu céu entre 20h e 04h, por coordenadas e hemisfério'
                            : 'Atlas objects crossing your sky between 20:00 and 04:00, by coordinates and hemisphere'}
                    </p>
                </header>

                {/* Painel de controle: Hemisfério + Data */}
                <section
                    aria-label={locale === 'pt' ? 'Localização e data' : 'Location and date'}
                    className="mt-8 grid gap-4 border-2 border-ink bg-paper p-5 shadow-brutal-sm lg:grid-cols-12"
                >
                    <div className="lg:col-span-7">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            {locale === 'pt' ? 'Hemisfério de observação' : 'Observing hemisphere'}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {HEMISPHERE_PRESETS.map((preset) => (
                                <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => setHemisphereId(preset.id)}
                                    className={`cursor-pointer border-2 px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                                        hemisphereId === preset.id
                                            ? 'border-ink bg-ink text-cream shadow-brutal-sm'
                                            : 'border-ink/40 bg-cream text-ink hover:border-ink'
                                    }`}
                                >
                                    {preset.shortLabel[locale]}
                                </button>
                            ))}
                        </div>
                        <p className="mt-2 font-mono text-[11px] text-muted">
                            {activePreset.reference[locale]}
                        </p>
                    </div>

                    <div className="border-t border-ink/15 pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                        <div className="flex items-center justify-between gap-2">
                            <label
                                htmlFor="tonight-date"
                                className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                            >
                                {locale === 'pt' ? 'Noite observada' : 'Observing night'}
                            </label>
                            <span className="font-mono text-[11px] font-semibold text-raspberry">
                                {formattedDate}
                            </span>
                        </div>

                        <div className="mt-2 space-y-2">
                            {/* Linha 1: seletor de data + botão Hoje */}
                            <div className="flex items-center gap-2">
                                <input
                                    id="tonight-date"
                                    type="date"
                                    value={dateStr}
                                    onChange={(e) => {
                                        if (e.target.value) setDateStr(e.target.value);
                                    }}
                                    className="min-w-0 flex-1 border-2 border-ink bg-cream px-2.5 py-1.5 font-mono text-xs text-ink focus:border-raspberry focus:outline-none"
                                />

                                <button
                                    type="button"
                                    onClick={() => setDateStr(todayStr)}
                                    className={`shrink-0 cursor-pointer border-2 px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                                        dateStr === todayStr
                                            ? 'border-ink bg-ink text-cream'
                                            : 'border-ink/40 bg-cream text-ink hover:border-ink hover:bg-ink hover:text-cream'
                                    }`}
                                >
                                    {locale === 'pt' ? 'Hoje' : 'Today'}
                                </button>
                            </div>

                            {/* Linha 2: atalhos sazonais */}
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setDateStr(`${currentYear}-01-06`)}
                                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                        dateStr === `${currentYear}-01-06`
                                            ? 'border-ink bg-ink font-semibold text-cream'
                                            : 'border-ink/40 bg-cream text-ink hover:border-ink hover:bg-ink hover:text-cream'
                                    }`}
                                >
                                    {locale === 'pt' ? '06 Jan · Órion' : 'Jan 6 · Orion'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDateStr(`${currentYear}-07-15`)}
                                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                        dateStr === `${currentYear}-07-15`
                                            ? 'border-ink bg-ink font-semibold text-cream'
                                            : 'border-ink/40 bg-cream text-ink hover:border-ink hover:bg-ink hover:text-cream'
                                    }`}
                                >
                                    {locale === 'pt' ? '15 Jul · Via Láctea' : 'Jul 15 · Milky Way'}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Gráfico darkroom de curvas de altitude */}
                <section
                    data-surface="darkroom"
                    className="mt-8 border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal-sm"
                >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald">
                                {locale === 'pt'
                                    ? 'Trajetória de altitude · 19h às 05h'
                                    : 'Altitude tracks · 19:00 to 05:00'}
                            </p>
                            <h2 className="mt-1 font-editorial text-2xl font-bold text-starlight">
                                {locale === 'pt'
                                    ? `Destaques mais altos no céu (${activePreset.shortLabel.pt})`
                                    : `Highest targets in the sky (${activePreset.shortLabel.en})`}
                            </h2>
                        </div>

                        <div className="flex flex-wrap gap-3 font-mono text-xs">
                            <span className="border border-emerald/60 bg-emerald/10 px-2.5 py-1 text-emerald">
                                {counts.prime}{' '}
                                {locale === 'pt' ? 'no auge (≥30°)' : 'prime (≥30°)'}
                            </span>
                            <span className="border border-cobalt/60 bg-cobalt/10 px-2.5 py-1 text-cobalt">
                                {counts.visible}{' '}
                                {locale === 'pt' ? 'baixos (10–29°)' : 'low (10–29°)'}
                            </span>
                        </div>
                    </div>

                    {chartHighlights.length > 0 ? (
                        <>
                            <div className="mt-5 overflow-x-auto border border-gridline bg-[#06080D] p-3">
                                <svg
                                    viewBox="0 0 760 236"
                                    role="img"
                                    aria-label={
                                        locale === 'pt'
                                            ? 'Gráfico de altitude dos principais objetos visíveis esta noite'
                                            : 'Altitude chart for the top objects visible tonight'
                                    }
                                    className="h-auto min-w-540px w-full"
                                >
                                    {/* Linhas horizontais de altitude */}
                                    {[0, 30, 60, 90].map((alt) => {
                                        const y = mapY(alt);
                                        return (
                                            <g key={alt}>
                                                <line
                                                    x1="52"
                                                    y1={y}
                                                    x2="728"
                                                    y2={y}
                                                    stroke={alt === 30 ? '#3CE8B5' : '#1E293B'}
                                                    strokeWidth={alt === 0 ? '1.5' : '1'}
                                                    strokeDasharray={alt === 30 ? '4 4' : undefined}
                                                    opacity={alt === 30 ? 0.45 : 0.9}
                                                />
                                                <text
                                                    x="42"
                                                    y={y + 4}
                                                    textAnchor="end"
                                                    fill={alt === 30 ? '#3CE8B5' : '#64748B'}
                                                    fontSize="10"
                                                    fontFamily="monospace"
                                                >
                                                    {alt}°
                                                </text>
                                            </g>
                                        );
                                    })}

                                    {/* Eixo das horas (19h .. 05h) */}
                                    {[19, 21, 23, 25, 27, 29].map((h) => {
                                        const x = mapX(h);
                                        const label = `${String(h % 24).padStart(2, '0')}h`;
                                        return (
                                            <g key={h}>
                                                <line
                                                    x1={x}
                                                    y1="24"
                                                    x2={x}
                                                    y2="200"
                                                    stroke="#1E293B"
                                                    strokeWidth="1"
                                                    opacity="0.6"
                                                />
                                                <text
                                                    x={x}
                                                    y="222"
                                                    textAnchor="middle"
                                                    fill="#94A3B8"
                                                    fontSize="10"
                                                    fontFamily="monospace"
                                                >
                                                    {label}
                                                </text>
                                            </g>
                                        );
                                    })}

                                    {/* Curvas dos 5 destaques */}
                                    {chartHighlights.map((item, idx) => {
                                        const color = CURVE_COLORS[idx % CURVE_COLORS.length];
                                        const isDimmed =
                                            highlightedId !== null &&
                                            highlightedId !== item.object.id;
                                        const peakX = mapX(item.visibility.peakHourTonight);
                                        const peakY = mapY(
                                            item.visibility.peakAltitudeTonightDeg,
                                        );

                                        return (
                                            <g
                                                key={item.object.id}
                                                opacity={isDimmed ? 0.2 : 1}
                                                className="transition-opacity duration-150"
                                            >
                                                <path
                                                    d={buildPath(item)}
                                                    fill="none"
                                                    stroke={color}
                                                    strokeWidth={
                                                        highlightedId === item.object.id ? 3 : 2
                                                    }
                                                    strokeLinejoin="round"
                                                />
                                                <circle
                                                    cx={peakX}
                                                    cy={peakY}
                                                    r="4.5"
                                                    fill={color}
                                                />
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            {/* Legenda interativa */}
                            <div className="mt-4 flex flex-wrap gap-2">
                                {chartHighlights.map((item, idx) => {
                                    const color = CURVE_COLORS[idx % CURVE_COLORS.length];
                                    const active = highlightedId === item.object.id;

                                    return (
                                        <button
                                            key={item.object.id}
                                            type="button"
                                            onMouseEnter={() => setHighlightedId(item.object.id)}
                                            onMouseLeave={() => setHighlightedId(null)}
                                            onClick={() =>
                                                setHighlightedId(active ? null : item.object.id)
                                            }
                                            className={`inline-flex cursor-pointer items-center gap-2 border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                                active
                                                    ? 'border-starlight bg-white/10 text-starlight'
                                                    : 'border-gridline bg-[#06080D] text-starlight/80 hover:border-starlight/60'
                                            }`}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="h-2.5 w-2.5 rounded-full"
                                                style={{ backgroundColor: color }}
                                            />
                                            <span>{pickLocale(item.object.name, locale)}</span>
                                            <span className="text-starlight/50">
                                                {Math.round(
                                                    item.visibility.peakAltitudeTonightDeg,
                                                )}
                                                ° ·{' '}
                                                {formatHourLabel(item.visibility.peakHourTonight)}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    ) : (
                        <p className="mt-4 font-mono text-xs text-starlight/70">
                            {locale === 'pt'
                                ? 'Nenhum objeto acima de 10° nesta janela'
                                : 'No objects rise above 10° in this observing window'}
                        </p>
                    )}
                </section>

                {/* Filtros da lista */}
                <section
                    aria-label={locale === 'pt' ? 'Filtros de visibilidade' : 'Visibility filters'}
                    className="mt-8 space-y-4 border-2 border-ink bg-paper p-4 shadow-brutal-sm sm:p-5"
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 sm:max-w-md">
                            <label htmlFor="tonight-search" className="sr-only">
                                {locale === 'pt' ? 'Filtrar objeto' : 'Filter object'}
                            </label>
                            <input
                                id="tonight-search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={
                                    locale === 'pt'
                                        ? 'Nome, catálogo ou constelação (ex.: M42)...'
                                        : 'Name, catalog ID, or constellation (e.g. M42)...'
                                }
                                className="w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/75 focus:border-emerald focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                            <label className="inline-flex cursor-pointer items-center gap-2 border border-ink/30 bg-cream px-2.5 py-1.5 text-[11px] text-ink">
                                <input
                                    type="checkbox"
                                    checked={nakedEyeOnly}
                                    onChange={(e) => setNakedEyeOnly(e.target.checked)}
                                    className="accent-ink"
                                />
                                <span>
                                    {locale === 'pt'
                                        ? 'Só olho nu (mag ≤ 5,5)'
                                        : 'Naked eye only (mag ≤ 5.5)'}
                                </span>
                            </label>

                            <span>
                                {locale === 'pt'
                                    ? `${filteredItems.length} de ${evaluated.length} astros`
                                    : `${filteredItems.length} of ${evaluated.length} objects`}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-ink/15 pt-3">
                        {(
                            [
                                {
                                    id: 'tonight',
                                    label: { pt: 'Visíveis hoje', en: 'Visible tonight' },
                                    count: counts.prime + counts.visible,
                                },
                                {
                                    id: 'prime',
                                    label: { pt: 'No auge (≥30°)', en: 'Prime (≥30°)' },
                                    count: counts.prime,
                                },
                                {
                                    id: 'out_of_season',
                                    label: { pt: 'Fora de época', en: 'Out of season' },
                                    count: counts.out_of_season,
                                },
                                {
                                    id: 'never_rises',
                                    label: { pt: 'Outro hemisfério', en: 'Other hemisphere' },
                                    count: counts.never_rises,
                                },
                                {
                                    id: 'all',
                                    label: { pt: 'Todos', en: 'All' },
                                    count: evaluated.length,
                                },
                            ] as const
                        ).map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setStatusFilter(tab.id)}
                                className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                    statusFilter === tab.id
                                        ? 'border-ink bg-ink font-semibold text-cream'
                                        : 'border-ink/30 bg-cream text-ink hover:border-ink'
                                }`}
                            >
                                {tab.label[locale]} ({tab.count})
                            </button>
                        ))}
                    </div>
                </section>

                {/* Grade de objetos */}
                {filteredItems.length === 0 ? (
                    <div className="mt-8 border-2 border-ink bg-paper p-8 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        <p>
                            {locale === 'pt'
                                ? 'Nenhum astro encontrado com esses filtros para a noite selecionada'
                                : 'No objects matched those filters for the selected night'}
                        </p>
                    </div>
                ) : (
                    <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {filteredItems.map(({ object, visibility, magnitude, imagePath }) => {
                            const equipment = getEquipmentHint(magnitude, locale);
                            const bestMonth = MONTH_LABELS[locale][visibility.bestMonthIndex];
                            const constellationLabel = object.constellation
                                ? formatConstellation(object.constellation, locale)
                                : null;

                            return (
                                <Link
                                    key={object.id}
                                    href={`/atlas/${object.slug}`}
                                    className="group flex flex-col justify-between border-2 border-ink bg-paper shadow-brutal-sm transition-all hover:-translate-y-1 hover:shadow-brutal"
                                >
                                    <div>
                                        {/* Faixa darkroom com miniatura + status */}
                                        <div
                                            data-surface="darkroom"
                                            className="relative flex h-28 items-end justify-between overflow-hidden border-b-2 border-ink bg-chamber p-3.5"
                                        >
                                            {imagePath && (
                                                <img
                                                    src={imagePath}
                                                    alt={pickLocale(object.name, locale)}
                                                    loading="lazy"
                                                    className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-300 group-hover:scale-105"
                                                />
                                            )}
                                            <div
                                                aria-hidden="true"
                                                className="absolute inset-0 bg-linear-to-t from-[#06080D] via-[#06080D]/45 to-transparent"
                                            />

                                            <div className="relative z-10 flex items-center gap-2 font-mono text-[11px] text-starlight">
                                                <span className="border border-starlight/30 bg-[#06080D]/80 px-2 py-0.5 font-semibold">
                                                    {object.catalog_id}
                                                </span>
                                                {visibility.isCircumpolar && (
                                                    <span className="border border-emerald/70 bg-emerald/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald">
                                                        {locale === 'pt'
                                                            ? 'Circumpolar'
                                                            : 'Circumpolar'}
                                                    </span>
                                                )}
                                            </div>

                                            <span className="relative z-10 font-mono text-xs font-bold text-emerald">
                                                {visibility.status === 'never_rises'
                                                    ? '—'
                                                    : `${Math.max(0, Math.round(visibility.peakAltitudeTonightDeg))}° ${visibility.cardinalDirection}`}
                                            </span>
                                        </div>

                                        <div className="p-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span
                                                    className={`border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${STATUS_BADGE_STYLES[visibility.status]}`}
                                                >
                                                    {STATUS_LABELS[visibility.status][locale]}
                                                </span>
                                                <span className="font-mono text-[11px] text-muted">
                                                    {pickLocale(
                                                        OBJECT_TYPE_LABELS[object.object_type],
                                                        locale,
                                                    )}
                                                </span>
                                            </div>

                                            <h3 className="mt-2.5 font-editorial text-xl font-bold text-ink transition-colors group-hover:text-raspberry">
                                                {pickLocale(object.name, locale)}
                                            </h3>

                                            {constellationLabel && (
                                                <p className="mt-0.5 font-mono text-[11px] text-muted">
                                                    {constellationLabel}
                                                </p>
                                            )}

                                            <dl className="mt-3.5 grid grid-cols-2 gap-2 border-t border-ink/15 pt-3 font-mono text-[11px]">
                                                <div>
                                                    <dt className="text-[10px] uppercase text-muted">
                                                        {visibility.status === 'prime' ||
                                                        visibility.status === 'visible'
                                                            ? locale === 'pt'
                                                                ? 'Pico hoje'
                                                                : 'Peak tonight'
                                                            : locale === 'pt'
                                                              ? 'Melhor época'
                                                              : 'Best season'}
                                                    </dt>
                                                    <dd className="mt-0.5 font-semibold text-ink">
                                                        {visibility.status === 'prime' ||
                                                        visibility.status === 'visible'
                                                            ? `${formatHourLabel(visibility.peakHourTonight)} · ${visibility.cardinalDirection}`
                                                            : visibility.status === 'never_rises'
                                                              ? locale === 'pt'
                                                                  ? 'Invisível aqui'
                                                                  : 'Not visible here'
                                                              : bestMonth}
                                                    </dd>
                                                </div>

                                                <div>
                                                    <dt className="text-[10px] uppercase text-muted">
                                                        {locale === 'pt'
                                                            ? 'Observação'
                                                            : 'Equipment'}
                                                    </dt>
                                                    <dd className="mt-0.5 font-semibold text-ink">
                                                        {equipment.label}
                                                    </dd>
                                                </div>
                                            </dl>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </section>
                )}

                {excludedCount > 0 && (
                    <p className="mt-8 font-mono text-[11px] text-muted">
                        {locale === 'pt'
                            ? `* ${excludedCount} objeto(s) do catálogo ficam fora do boletim noturno (como o Sol, que é justamente o motivo de esperarmos anoitecer)`
                            : `* ${excludedCount} catalog object(s) are omitted from the night bulletin (such as the Sun, which is precisely why we wait for nightfall)`}
                    </p>
                )}
            </main>
        </AppLayout>
    );
}