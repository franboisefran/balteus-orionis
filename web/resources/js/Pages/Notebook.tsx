import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import AppLayout from '../Layouts/AppLayout';
import {
    EXPEDITION_CATEGORY_LABELS,
    formatConstellation,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import { formatStampDate, useNotebook } from '../lib/notebook';
import type { BrandAccent, CelestialObject, Expedition, SpectralLayer } from '../types/domain';

type NotebookLayer = Pick<
    SpectralLayer,
    'id' | 'band' | 'mission' | 'image_path' | 'is_default' | 'sort_order'
>;

type NotebookObject = Omit<CelestialObject, 'spectral_layers'> & {
    spectral_layers?: NotebookLayer[];
};

interface NotebookProps {
    objects: NotebookObject[];
    expeditions: Expedition[];
}

type NotebookTab = 'all' | 'objects' | 'passport';

const STARTER_SLUGS = ['m42-orion-nebula', 'alnitak', 'm87-virgo-a'];

const ACCENT_STYLES: Record<BrandAccent, { text: string; border: string; stamp: string }> = {
    cobalt: {
        text: 'text-cobalt',
        border: 'border-cobalt',
        stamp: 'border-cobalt bg-cobalt/15 text-cobalt',
    },
    emerald: {
        text: 'text-emerald',
        border: 'border-emerald',
        stamp: 'border-emerald bg-emerald/15 text-ink',
    },
    raspberry: {
        text: 'text-raspberry',
        border: 'border-raspberry',
        stamp: 'border-raspberry bg-raspberry/15 text-raspberry',
    },
    amber: {
        text: 'text-amber-ink',
        border: 'border-amber-ink',
        stamp: 'border-amber-ink bg-amber/20 text-amber-ink',
    },
};

function resolveObjectImage(object: NotebookObject): string | null {
    if (object.hero_image_path) return object.hero_image_path;
    const defaultLayer = object.spectral_layers?.find((layer) => layer.is_default);
    return defaultLayer?.image_path ?? object.spectral_layers?.[0]?.image_path ?? null;
}

export default function Notebook({ objects, expeditions }: NotebookProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const {
        state,
        savedCount,
        stampsCount,
        totalCount,
        toggleSavedObject,
        updateObjectNote,
        toggleExpeditionStamp,
        exportJson,
        importJson,
        clearAll,
    } = useNotebook();

    const [activeTab, setActiveTab] = useState<NotebookTab>('all');
    const [confirmClear, setConfirmClear] = useState(false);
    const [importFeedback, setImportFeedback] = useState<'ok' | 'error' | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const savedItems = useMemo(() => {
        const bySlug = new Map(objects.map((o) => [o.slug, o]));
        return Object.values(state.savedObjects)
            .map((entry) => {
                const object = bySlug.get(entry.slug);
                return object ? { entry, object } : null;
            })
            .filter((item): item is { entry: typeof state.savedObjects[string]; object: NotebookObject } =>
                Boolean(item),
            )
            .sort(
                (a, b) =>
                    new Date(b.entry.savedAt).getTime() - new Date(a.entry.savedAt).getTime(),
            );
    }, [objects, state.savedObjects]);

    const starterObjects = useMemo(
        () =>
            STARTER_SLUGS.map((slug) => objects.find((o) => o.slug === slug)).filter(
                (item): item is NotebookObject => Boolean(item),
            ),
        [objects],
    );

    const objectsProgressPct =
        objects.length > 0 ? Math.min(100, Math.round((savedItems.length / objects.length) * 100)) : 0;

    const validStampsCount = useMemo(
        () => expeditions.filter((exp) => Boolean(state.expeditionStamps[exp.slug])).length,
        [expeditions, state.expeditionStamps],
    );

    const stampsProgressPct =
        expeditions.length > 0
            ? Math.min(100, Math.round((validStampsCount / expeditions.length) * 100))
            : 0;

    const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            const text = await file.text();
            const ok = importJson(text);
            setImportFeedback(ok ? 'ok' : 'error');
        } catch {
            setImportFeedback('error');
        } finally {
            e.target.value = '';
            window.setTimeout(() => setImportFeedback(null), 3500);
        }
    };

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Caderno · Balteus Orionis'
                        : 'My Notebook · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                {/* Cabeçalho */}
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-emerald shadow-brutal-sm">
                        <span>
                            {locale === 'pt'
                                ? 'CADERNO DE CAMPO · ARMAZENAMENTO LOCAL'
                                : 'FIELD NOTEBOOK · LOCAL STORAGE'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt' ? 'Caderno' : 'My Notebook'}
                    </h1>

                    <p className="mt-3 text-pretty font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Seus astros favoritos, anotações de observação e carimbos de Expedições — salvos no navegador, sem precisar de conta'
                            : 'Your bookmarked objects, observing notes, and Expedition stamps — saved right in your browser, no account needed'}
                    </p>
                </header>

                {/* Painel darkroom de progresso + backup */}
                <section
                    data-surface="darkroom"
                    aria-label={locale === 'pt' ? 'Resumo do caderno' : 'Notebook summary'}
                    className="mt-8 border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal-sm"
                >
                    <div className="grid gap-5 md:grid-cols-2">
                        {/* Barra 1: Astros salvos */}
                        <div className="border border-gridline bg-[#06080D] p-4">
                            <div className="flex items-baseline justify-between gap-2 font-mono">
                                <span className="text-[10px] uppercase tracking-[0.14em] text-emerald">
                                    {locale === 'pt' ? 'Astros salvos' : 'Saved objects'}
                                </span>
                                <span className="text-xs text-starlight/75">
                                    <strong className="text-base text-starlight">
                                        {savedItems.length}
                                    </strong>{' '}
                                    / {objects.length}
                                </span>
                            </div>
                            <div className="mt-2.5 h-2 w-full bg-gridline">
                                <div
                                    className="h-full bg-emerald transition-all duration-300"
                                    style={{ width: `${objectsProgressPct}%` }}
                                />
                            </div>
                            <p className="mt-2 font-mono text-[11px] text-starlight/60">
                                {locale === 'pt'
                                    ? `${objectsProgressPct}% do catálogo guardado no seu caderno`
                                    : `${objectsProgressPct}% of the catalog bookmarked in your notebook`}
                            </p>
                        </div>

                        {/* Barra 2: Passaporte de expedições */}
                        <div className="border border-gridline bg-[#06080D] p-4">
                            <div className="flex items-baseline justify-between gap-2 font-mono">
                                <span className="text-[10px] uppercase tracking-[0.14em] text-raspberry">
                                    {locale === 'pt'
                                        ? 'Passaporte de expedições'
                                        : 'Expedition passport'}
                                </span>
                                <span className="text-xs text-starlight/75">
                                    <strong className="text-base text-starlight">
                                        {validStampsCount}
                                    </strong>{' '}
                                    / {expeditions.length}
                                </span>
                            </div>
                            <div className="mt-2.5 h-2 w-full bg-gridline">
                                <div
                                    className="h-full bg-raspberry transition-all duration-300"
                                    style={{ width: `${stampsProgressPct}%` }}
                                />
                            </div>
                            <p className="mt-2 font-mono text-[11px] text-starlight/60">
                                {locale === 'pt'
                                    ? `${stampsProgressPct}% dos carimbos de campo conquistados`
                                    : `${stampsProgressPct}% of field stamps earned`}
                            </p>
                        </div>
                    </div>

                    {/* Ações de backup JSON e limpeza */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gridline pt-4 font-mono text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={exportJson}
                                disabled={totalCount === 0}
                                className="cursor-pointer border border-emerald bg-emerald px-3 py-1.5 font-bold text-chamber transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {locale === 'pt' ? 'Exportar backup (.json)' : 'Export backup (.json)'}
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="application/json,.json"
                                onChange={handleImportFile}
                                className="hidden"
                            />
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="cursor-pointer border border-gridline bg-[#06080D] px-3 py-1.5 text-starlight transition-colors hover:border-starlight"
                            >
                                {locale === 'pt' ? 'Importar backup' : 'Import backup'}
                            </button>

                            {importFeedback === 'ok' && (
                                <span className="text-emerald">
                                    {locale === 'pt' ? 'Backup restaurado ✓' : 'Backup restored ✓'}
                                </span>
                            )}
                            {importFeedback === 'error' && (
                                <span className="text-raspberry">
                                    {locale === 'pt'
                                        ? 'Arquivo JSON inválido'
                                        : 'Invalid JSON file'}
                                </span>
                            )}
                        </div>

                        {totalCount > 0 && (
                            <div className="flex items-center gap-2">
                                {confirmClear ? (
                                    <>
                                        <span className="text-[11px] text-starlight/75">
                                            {locale === 'pt' ? 'Apagar tudo?' : 'Clear everything?'}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                clearAll();
                                                setConfirmClear(false);
                                            }}
                                            className="cursor-pointer border border-raspberry bg-raspberry px-2.5 py-1 text-[11px] font-bold text-paper"
                                        >
                                            {locale === 'pt' ? 'Confirmar' : 'Confirm'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setConfirmClear(false)}
                                            className="cursor-pointer border border-gridline px-2.5 py-1 text-[11px] text-starlight/80 hover:border-starlight"
                                        >
                                            {locale === 'pt' ? 'Cancelar' : 'Cancel'}
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setConfirmClear(true)}
                                        className="cursor-pointer text-[11px] text-starlight/55 transition-colors hover:text-raspberry"
                                    >
                                        {locale === 'pt' ? 'Limpar caderno' : 'Clear notebook'}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* Abas de filtro */}
                <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-xs">
                    {(
                        [
                            {
                                id: 'all',
                                label: { pt: 'Tudo', en: 'Everything' },
                                count: savedCount + stampsCount,
                            },
                            {
                                id: 'objects',
                                label: { pt: 'Astros salvos', en: 'Saved objects' },
                                count: savedItems.length,
                            },
                            {
                                id: 'passport',
                                label: { pt: 'Passaporte de expedições', en: 'Expedition passport' },
                                count: validStampsCount,
                            },
                        ] as const
                    ).map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`cursor-pointer border-2 px-3.5 py-1.5 transition-all ${
                                activeTab === tab.id
                                    ? 'border-ink bg-ink font-bold text-cream shadow-brutal-sm'
                                    : 'border-ink/35 bg-paper text-ink hover:border-ink'
                            }`}
                        >
                            {tab.label[locale]} ({tab.count})
                        </button>
                    ))}
                </div>

                {/* Seção 1: Astros salvos & notas de campo */}
                {(activeTab === 'all' || activeTab === 'objects') && (
                    <section className="mt-8">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h2 className="font-editorial text-2xl font-bold text-ink sm:text-3xl">
                                {locale === 'pt'
                                    ? 'Astros salvos & notas de campo'
                                    : 'Saved objects & field notes'}
                            </h2>
                            <Link
                                href="/atlas"
                                className="font-mono text-xs font-semibold text-raspberry hover:underline"
                            >
                                {locale === 'pt' ? 'Explorar Atlas →' : 'Explore Atlas →'}
                            </Link>
                        </div>

                        {savedItems.length === 0 ? (
                            <div className="mt-4 border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                                <p className="font-display text-base font-semibold text-ink">
                                    {locale === 'pt'
                                        ? 'Nenhum astro salvo ainda.'
                                        : 'No objects bookmarked yet.'}
                                </p>
                                <p className="mt-1 font-mono text-xs text-muted">
                                    {locale === 'pt'
                                        ? 'Clique em "Salvar no caderno" em qualquer ficha do Atlas — ou comece agora por um clássico:'
                                        : 'Click "Save to notebook" on any Atlas profile — or start with a classic right now:'}
                                </p>

                                {starterObjects.length > 0 && (
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {starterObjects.map((obj) => (
                                            <button
                                                key={obj.id}
                                                type="button"
                                                onClick={() => toggleSavedObject(obj.slug)}
                                                className="cursor-pointer border-2 border-ink bg-cream px-3 py-1.5 font-mono text-xs font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:bg-emerald/25"
                                            >
                                                + {pickLocale(obj.name, locale)} ({obj.catalog_id})
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="mt-5 grid gap-5 md:grid-cols-2">
                                {savedItems.map(({ entry, object }) => {
                                    const imagePath = resolveObjectImage(object);
                                    const objectName = pickLocale(object.name, locale);

                                    return (
                                        <article
                                            key={object.id}
                                            className="flex flex-col justify-between border-2 border-ink bg-paper shadow-brutal-sm"
                                        >
                                            <div>
                                                <div
                                                    data-surface="darkroom"
                                                    className="relative flex h-28 items-end justify-between overflow-hidden border-b-2 border-ink bg-chamber p-3.5"
                                                >
                                                    {imagePath && (
                                                        <img
                                                            src={imagePath}
                                                            alt={objectName}
                                                            loading="lazy"
                                                            className="absolute inset-0 h-full w-full object-cover opacity-60"
                                                        />
                                                    )}
                                                    <div
                                                        aria-hidden="true"
                                                        className="absolute inset-0 bg-linear-to-t from-[#06080D] via-[#06080D]/45 to-transparent"
                                                    />

                                                    <span className="relative z-10 border border-starlight/30 bg-[#06080D]/80 px-2 py-0.5 font-mono text-[11px] font-bold text-starlight">
                                                        {object.catalog_id}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() => toggleSavedObject(object.slug)}
                                                        title={
                                                            locale === 'pt'
                                                                ? 'Remover do caderno'
                                                                : 'Remove from notebook'
                                                        }
                                                        className="relative z-10 cursor-pointer border border-starlight/35 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-starlight/85 transition-colors hover:border-raspberry hover:text-raspberry"
                                                    >
                                                        ★ {locale === 'pt' ? 'Remover' : 'Remove'}
                                                    </button>
                                                </div>

                                                <div className="p-4">
                                                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
                                                        <span>
                                                            {pickLocale(
                                                                OBJECT_TYPE_LABELS[object.object_type],
                                                                locale,
                                                            )}
                                                            {object.constellation
                                                                ? ` · ${formatConstellation(object.constellation, locale)}`
                                                                : ''}
                                                        </span>
                                                        <span>
                                                            {formatStampDate(entry.savedAt, locale)}
                                                        </span>
                                                    </div>

                                                    <Link
                                                        href={`/atlas/${object.slug}`}
                                                        className="mt-1.5 block font-editorial text-2xl font-bold text-ink transition-colors hover:text-raspberry"
                                                    >
                                                        {objectName}
                                                    </Link>

                                                    <div className="mt-3">
                                                        <label
                                                            htmlFor={`note-${object.slug}`}
                                                            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                                                        >
                                                            {locale === 'pt'
                                                                ? 'Anotação de campo (salva automaticamente)'
                                                                : 'Field note (auto-saved)'}
                                                        </label>
                                                        <textarea
                                                            id={`note-${object.slug}`}
                                                            rows={2}
                                                            value={entry.note}
                                                            onChange={(e) =>
                                                                updateObjectNote(
                                                                    object.slug,
                                                                    e.target.value,
                                                                )
                                                            }
                                                            placeholder={
                                                                locale === 'pt'
                                                                    ? 'Ex.: observado de binóculo 10×50, brilho azulado no núcleo...'
                                                                    : 'E.g., spotted with 10×50 binoculars, faint core glow...'
                                                            }
                                                            className="mt-1.5 w-full resize-y border border-ink/35 bg-cream px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/65 focus:border-ink focus:outline-none"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3 border-t border-ink/15 bg-cream/60 px-4 py-2.5 font-mono text-[11px]">
                                                <Link
                                                    href={`/atlas/${object.slug}`}
                                                    className="font-bold text-ink hover:text-raspberry"
                                                >
                                                    {locale === 'pt' ? 'Ficha →' : 'Profile →'}
                                                </Link>
                                                <Link
                                                    href={`/compare?a=${object.slug}`}
                                                    className="text-muted hover:text-ink"
                                                >
                                                    {locale === 'pt' ? 'Comparar' : 'Compare'}
                                                </Link>
                                                {object.distance_ly && (
                                                    <Link
                                                        href={`/light-time?target=${object.slug}`}
                                                        className="text-muted hover:text-ink"
                                                    >
                                                        {locale === 'pt'
                                                            ? 'Tempo da luz'
                                                            : 'Light-time'}
                                                    </Link>
                                                )}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                )}

                {/* Seção 2: Passaporte de Expedições */}
                {(activeTab === 'all' || activeTab === 'passport') && (
                    <section className="mt-12">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h2 className="font-editorial text-2xl font-bold text-ink sm:text-3xl">
                                {locale === 'pt'
                                    ? 'Passaporte de Expedições'
                                    : 'Expedition Passport'}
                            </h2>
                            <Link
                                href="/expeditions"
                                className="font-mono text-xs font-semibold text-cobalt hover:underline"
                            >
                                {locale === 'pt' ? 'Ver todas as expedições →' : 'All expeditions →'}
                            </Link>
                        </div>

                        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {expeditions.map((exp) => {
                                const stamp = state.expeditionStamps[exp.slug] ?? null;
                                const accent = ACCENT_STYLES[exp.accent] ?? ACCENT_STYLES.cobalt;

                                return (
                                    <article
                                        key={exp.id}
                                        className={`relative flex flex-col justify-between p-5 transition-all ${
                                            stamp
                                                ? 'border-2 border-ink bg-paper shadow-brutal-sm'
                                                : 'border-2 border-dashed border-ink/40 bg-paper/60'
                                        }`}
                                    >
                                        <div>
                                            <div className="flex items-start justify-between gap-2">
                                                <span
                                                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${accent.text}`}
                                                >
                                                    {pickLocale(
                                                        EXPEDITION_CATEGORY_LABELS[exp.category],
                                                        locale,
                                                    )}{' '}
                                                    · ~{exp.estimated_minutes} min
                                                </span>

                                                {stamp ? (
                                                    <span
                                                        className={`-rotate-3 border-2 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.stamp}`}
                                                    >
                                                        {locale === 'pt'
                                                            ? 'Carimbada ✓'
                                                            : 'Stamped ✓'}
                                                    </span>
                                                ) : (
                                                    <span className="border border-dashed border-ink/35 px-2 py-0.5 font-mono text-[10px] uppercase text-muted">
                                                        {locale === 'pt' ? 'Pendente' : 'Pending'}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="mt-3 font-editorial text-xl font-bold text-ink">
                                                {pickLocale(exp.title, locale)}
                                            </h3>

                                            {exp.tagline && (
                                                <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
                                                    {pickLocale(exp.tagline, locale)}
                                                </p>
                                            )}

                                            {stamp && (
                                                <p className="mt-3 font-mono text-[11px] text-muted">
                                                    {locale === 'pt'
                                                        ? 'Concluída em '
                                                        : 'Completed on '}
                                                    <strong className="text-ink">
                                                        {formatStampDate(stamp.completedAt, locale)}
                                                    </strong>
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-ink/15 pt-3 font-mono text-[11px]">
                                            <Link
                                                href={`/expeditions/${exp.slug}`}
                                                className="font-bold text-ink hover:text-raspberry"
                                            >
                                                {stamp
                                                    ? locale === 'pt'
                                                        ? 'Revisitar →'
                                                        : 'Revisit →'
                                                    : locale === 'pt'
                                                      ? 'Iniciar expedição →'
                                                      : 'Start expedition →'}
                                            </Link>

                                            <button
                                                type="button"
                                                onClick={() => toggleExpeditionStamp(exp.slug)}
                                                className="cursor-pointer text-muted transition-colors hover:text-ink"
                                            >
                                                {stamp
                                                    ? locale === 'pt'
                                                        ? 'Remover carimbo'
                                                        : 'Remove stamp'
                                                    : locale === 'pt'
                                                      ? 'Marcar feita'
                                                      : 'Mark done'}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                )}
            </main>
        </AppLayout>
    );
}