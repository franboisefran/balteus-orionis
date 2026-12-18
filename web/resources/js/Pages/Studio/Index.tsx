import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import StudioLayout, { type StudioPageProps } from '../../Layouts/StudioLayout';
import { OBJECT_TYPE_LABELS, pickLocale, type Locale } from '../../lib/i18n';
import type {
    CelestialObject,
    PipelineRun,
    PipelineRunStatus,
    PublicationStatus,
} from '../../types/domain';

type StudioObjectRow = CelestialObject & {
    spectral_layers_count: number;
    pipeline_runs_count: number;
};

type StudioPipelineRun = PipelineRun & {
    celestial_object?: Pick<CelestialObject, 'id' | 'slug' | 'name' | 'catalog_id'> | null;
};

interface StudioStats {
    objects_total: number;
    objects_published: number;
    objects_draft: number;
    spectral_layers: number;
    pipeline_completed: number;
    pipeline_failed: number;
    stellar_models: number;
    expeditions: number;
}

interface StudioIndexProps {
    stats: StudioStats;
    objects: StudioObjectRow[];
    runs: StudioPipelineRun[];
}

const STATUS_BADGE: Record<PublicationStatus, string> = {
    published: 'border-ink bg-emerald text-ink',
    draft: 'border-ink bg-amber text-ink',
    archived: 'border-ink/40 bg-cream text-muted',
};

const RUN_BADGE: Record<PipelineRunStatus, string> = {
    completed: 'border-emerald/60 text-emerald',
    running: 'border-cobalt/60 text-cobalt',
    queued: 'border-amber/60 text-amber',
    failed: 'border-raspberry/70 text-raspberry',
};

function formatDuration(startedAt: string | null, finishedAt: string | null): string {
    if (!startedAt || !finishedAt) return '—';
    const seconds = Math.max(
        0,
        Math.round((new Date(finishedAt).getTime() - new Date(startedAt).getTime()) / 1000),
    );
    return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

function formatDate(iso: string | null, locale: Locale): string {
    if (!iso) return '—';
    return new Date(iso).toLocaleString(locale === 'pt' ? 'pt-BR' : 'en-US', {
        dateStyle: 'short',
        timeStyle: 'short',
    });
}

export default function StudioIndex({ stats, objects, runs }: StudioIndexProps) {
    const { props } = usePage<StudioPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | PublicationStatus>('all');
    const [expandedRunId, setExpandedRunId] = useState<number | null>(null);

    const filteredObjects = useMemo(() => {
        const needle = query.trim().toLowerCase();
        return objects.filter((obj) => {
            if (statusFilter !== 'all' && obj.status !== statusFilter) return false;
            if (!needle) return true;
            return (
                obj.name.pt.toLowerCase().includes(needle) ||
                obj.name.en.toLowerCase().includes(needle) ||
                obj.catalog_id.toLowerCase().includes(needle) ||
                obj.slug.toLowerCase().includes(needle)
            );
        });
    }, [objects, query, statusFilter]);

    return (
        <StudioLayout>
            <Head title="Studio · Balteus Orionis" />

            <main className="mx-auto max-w-6xl px-6 py-10">
                <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-raspberry">
                            {locale === 'pt' ? 'Visão geral do observatório' : 'Observatory overview'}
                        </p>
                        <h1 className="mt-1 font-editorial text-4xl font-bold tracking-tight text-ink">
                            Studio
                        </h1>
                    </div>

                    <Link
                        href="/studio/objects/create"
                        className="inline-flex items-center gap-2 self-start border-2 border-ink bg-raspberry px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-paper shadow-brutal-sm transition-transform hover:-translate-y-0.5 sm:self-auto"
                    >
                        <span>+</span>
                        <span>{locale === 'pt' ? 'Novo objeto' : 'New object'}</span>
                    </Link>
                </header>

                {/* KPIs */}
                <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="border-2 border-ink bg-paper p-5 shadow-brutal-sm">
                        <p className="font-mono text-xs text-muted">
                            {locale === 'pt' ? 'Objetos no Atlas' : 'Atlas objects'}
                        </p>
                        <p className="mt-2 font-editorial text-3xl font-bold text-ink">
                            {stats.objects_published}
                            <span className="ml-1.5 font-mono text-xs font-normal text-muted">
                                / {stats.objects_total} {locale === 'pt' ? 'publicados' : 'published'}
                            </span>
                        </p>
                    </div>

                    <div className="border-2 border-ink bg-paper p-5 shadow-brutal-sm">
                        <p className="font-mono text-xs text-muted">
                            {locale === 'pt' ? 'Camadas espectrais' : 'Spectral layers'}
                        </p>
                        <p className="mt-2 font-editorial text-3xl font-bold text-raspberry">
                            {stats.spectral_layers}
                        </p>
                    </div>

                    <div className="border-2 border-ink bg-paper p-5 shadow-brutal-sm">
                        <p className="font-mono text-xs text-muted">
                            {locale === 'pt' ? 'Execuções do pipeline' : 'Pipeline runs'}
                        </p>
                        <p className="mt-2 font-editorial text-3xl font-bold text-emerald">
                            {stats.pipeline_completed}
                            {stats.pipeline_failed > 0 && (
                                <span className="ml-2 font-mono text-xs text-raspberry">
                                    ({stats.pipeline_failed} {locale === 'pt' ? 'falhas' : 'failed'})
                                </span>
                            )}
                        </p>
                    </div>

                    <div className="border-2 border-ink bg-paper p-5 shadow-brutal-sm">
                        <p className="font-mono text-xs text-muted">
                            {locale === 'pt' ? 'Gênese & Expedições' : 'Genesis & Expeditions'}
                        </p>
                        <p className="mt-2 font-editorial text-3xl font-bold text-ink">
                            {stats.stellar_models} · {stats.expeditions}
                        </p>
                    </div>
                </section>

                {/* Catálogo de objetos celestes */}
                <section className="mt-10 border-2 border-ink bg-paper shadow-brutal-sm">
                    <div className="flex flex-col justify-between gap-4 border-b-2 border-ink p-5 md:flex-row md:items-center">
                        <div>
                            <h2 className="font-display text-lg font-bold text-ink">
                                {locale === 'pt' ? 'Curadoria do Atlas' : 'Atlas curation'}
                            </h2>
                            <p className="font-mono text-xs text-muted">
                                {locale === 'pt'
                                    ? 'Edite textos PT/EN, status de publicação e camadas espectrais'
                                    : 'Edit PT/EN copy, publication status, and spectral layers'}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={locale === 'pt' ? 'Buscar objeto ou catálogo...' : 'Search object or catalog...'}
                                className="border-2 border-ink bg-cream px-3 py-1.5 font-mono text-xs text-ink focus:border-raspberry focus:outline-none"
                            />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value as 'all' | PublicationStatus)}
                                className="border-2 border-ink bg-cream px-2.5 py-1.5 font-mono text-xs text-ink focus:border-raspberry focus:outline-none"
                            >
                                <option value="all">{locale === 'pt' ? 'Todos' : 'All'}</option>
                                <option value="published">{locale === 'pt' ? 'Publicados' : 'Published'}</option>
                                <option value="draft">{locale === 'pt' ? 'Rascunho' : 'Draft'}</option>
                                <option value="archived">{locale === 'pt' ? 'Arquivados' : 'Archived'}</option>
                            </select>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left font-mono text-xs">
                            <thead className="border-b border-ink/20 bg-cream text-[11px] uppercase tracking-wider text-muted">
                                <tr>
                                    <th className="px-5 py-3">{locale === 'pt' ? 'Objeto' : 'Object'}</th>
                                    <th className="px-4 py-3">{locale === 'pt' ? 'Tipo' : 'Type'}</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">{locale === 'pt' ? 'Camadas' : 'Layers'}</th>
                                    <th className="px-4 py-3 text-right">{locale === 'pt' ? 'Ações' : 'Actions'}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-ink/10">
                                {filteredObjects.map((obj) => (
                                    <tr key={obj.id} className="hover:bg-cream/60">
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-12 shrink-0 overflow-hidden border border-ink/30 bg-chamber">
                                                    {obj.hero_image_path && (
                                                        <img
                                                            src={obj.hero_image_path}
                                                            alt=""
                                                            className="h-full w-full object-cover"
                                                        />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-display text-sm font-bold text-ink">
                                                        {obj.is_featured && (
                                                            <span className="mr-1.5 text-raspberry" title="Destaque">
                                                                ★
                                                            </span>
                                                        )}
                                                        {pickLocale(obj.name, locale)}
                                                    </p>
                                                    <p className="text-[11px] text-muted">
                                                        {obj.catalog_id} · /{obj.slug}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 text-muted">
                                            {pickLocale(OBJECT_TYPE_LABELS[obj.object_type], locale)}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className={`border px-2 py-0.5 text-[11px] ${STATUS_BADGE[obj.status]}`}>
                                                {obj.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-ink">
                                            {obj.spectral_layers_count}{' '}
                                            <span className="text-muted">
                                                ({obj.pipeline_runs_count} runs)
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <Link
                                                    href={`/studio/objects/${obj.slug}/edit`}
                                                    className="border-2 border-ink bg-ink px-3 py-1 text-cream transition-colors hover:bg-raspberry hover:text-paper"
                                                >
                                                    {locale === 'pt' ? 'Editar' : 'Edit'}
                                                </Link>
                                                {obj.status === 'published' && (
                                                    <Link
                                                        href={`/atlas/${obj.slug}`}
                                                        className="border border-ink/30 px-2.5 py-1 text-muted hover:border-ink hover:text-ink"
                                                    >
                                                        ↗
                                                    </Link>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Histórico do astro-pipeline */}
                <section className="mt-10 border-2 border-ink bg-chamber text-starlight shadow-brutal">
                    <div className="border-b border-gridline px-6 py-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald">
                            astro-pipeline · Postgres log
                        </p>
                        <h2 className="mt-1 font-display text-lg font-bold text-starlight">
                            {locale === 'pt' ? 'Execuções recentes do pipeline' : 'Recent pipeline runs'}
                        </h2>
                    </div>

                    {runs.length === 0 ? (
                        <p className="px-6 py-8 font-mono text-xs text-starlight/60">
                            {locale === 'pt'
                                ? 'Nenhuma execução registrada ainda.'
                                : 'No pipeline runs recorded yet.'}
                        </p>
                    ) : (
                        <div className="divide-y divide-gridline">
                            {runs.map((run) => {
                                const isExpanded = expandedRunId === run.id;
                                const manifest = run.output_manifest;
                                const layersCount = Array.isArray(manifest?.layers)
                                    ? manifest.layers.length
                                    : null;
                                const fov = typeof manifest?.fov_deg === 'number' ? manifest.fov_deg : null;

                                return (
                                    <div key={run.id} className="px-6 py-4">
                                        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <span className={`border px-2 py-0.5 text-[11px] ${RUN_BADGE[run.status]}`}>
                                                    {run.status}
                                                </span>
                                                <span className="font-semibold text-starlight">
                                                    {run.celestial_object
                                                        ? pickLocale(run.celestial_object.name, locale)
                                                        : run.target_query}
                                                </span>
                                                <span className="text-starlight/50">{run.pipeline_name}</span>
                                                {layersCount !== null && (
                                                    <span className="text-emerald">
                                                        {layersCount} {locale === 'pt' ? 'camadas' : 'layers'}
                                                    </span>
                                                )}
                                                {fov !== null && (
                                                    <span className="text-starlight/60">FOV {fov}°</span>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-4 text-[11px] text-starlight/60">
                                                <span>{formatDuration(run.started_at, run.finished_at)}</span>
                                                <span>{formatDate(run.finished_at ?? run.created_at, locale)}</span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setExpandedRunId(isExpanded ? null : run.id)
                                                    }
                                                    className="cursor-pointer border border-gridline px-2 py-0.5 text-starlight/80 hover:border-emerald hover:text-emerald"
                                                >
                                                    {isExpanded ? '−' : 'JSON'}
                                                </button>
                                            </div>
                                        </div>

                                        {run.error_message && (
                                            <p className="mt-2 border-l-2 border-raspberry pl-3 font-mono text-xs text-raspberry">
                                                {run.error_message}
                                            </p>
                                        )}

                                        {isExpanded && (
                                            <pre className="mt-3 max-h-64 overflow-auto border border-gridline bg-[#06080D] p-3 font-mono text-[11px] text-starlight/80">
                                                {JSON.stringify(
                                                    {
                                                        run_uuid: run.run_uuid,
                                                        params: run.params,
                                                        output_manifest: run.output_manifest,
                                                    },
                                                    null,
                                                    2,
                                                )}
                                            </pre>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>
        </StudioLayout>
    );
}