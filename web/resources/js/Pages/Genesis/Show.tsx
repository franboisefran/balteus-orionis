import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import TargetAtlasStrip from '../../Components/Atlas/TargetAtlasStrip';
import HrDiagram from '../../Components/Genesis/HrDiagram';
import AppLayout from '../../Layouts/AppLayout';
import {
    formatNumber,
    pickLocale,
    STELLAR_REMNANT_LABELS,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import type { EvolutionStage, StellarModel } from '../../types/domain';
import { getStageDotStyle } from '../../lib/stellarVisuals';

interface GenesisShowProps {
    model: StellarModel;
    comparisonModels?: StellarModel[];
}

export default function GenesisShow({ model, comparisonModels = [] }: GenesisShowProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const stages: EvolutionStage[] = model.evolution_stages ?? [];
    const [activeStageIndex, setActiveStageIndex] = useState(0);
    const modelName = pickLocale(model.name, locale);

    return (
        <AppLayout>
            <Head title={`${modelName} · ${locale === 'pt' ? 'Gênese' : 'Genesis'}`} />

            <main className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
                <Link
                    href="/genesis"
                    className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-amber-ink"
                >
                    <span>←</span>
                    <span>{locale === 'pt' ? 'Voltar para Gênese' : 'Back to Genesis'}</span>
                </Link>

                <header className="mt-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="border-2 border-ink bg-paper px-2.5 py-0.5 font-medium text-amber-ink shadow-brutal-sm">
                            {formatNumber(model.initial_mass_solar, locale)} M☉
                        </span>
                        <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-ink">
                            {pickLocale(STELLAR_REMNANT_LABELS[model.final_remnant], locale)}
                        </span>
                        <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-muted">
                            Z = {model.metallicity_z}
                        </span>
                        {model.reference_object && (
                            <Link
                                href={`/atlas/${model.reference_object.slug}`}
                                className="border border-raspberry/50 bg-paper px-2.5 py-0.5 text-raspberry transition-colors hover:bg-raspberry hover:text-paper"
                            >
                                {locale === 'pt' ? 'Referência no Atlas' : 'Atlas reference'}:{' '}
                                {pickLocale(model.reference_object.name, locale)} →
                            </Link>
                        )}
                    </div>

                    <h1 className="mt-4 text-balance font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {modelName}
                    </h1>

                    {model.summary && (
                        <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                            {pickLocale(model.summary, locale)}
                        </p>
                    )}
                </header>

                <HrDiagram
                    model={model}
                    comparisonModels={comparisonModels}
                    activeStageIndex={activeStageIndex}
                    onSelectStage={setActiveStageIndex}
                    locale={locale}
                />

                <section className="mt-10 border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                    <h2 className="font-display text-lg font-bold text-ink">
                        {locale === 'pt' ? 'Linha do tempo evolutiva' : 'Evolutionary timeline'}
                    </h2>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {stages.map((stage, idx) => {
                            const selected = idx === activeStageIndex;
                            return (
                                <button
                                    key={stage.id}
                                    type="button"
                                    onClick={() => setActiveStageIndex(idx)}
                                    className={`cursor-pointer border-2 p-4 text-left transition-all ${
                                        selected
                                            ? 'border-ink bg-cream shadow-brutal-sm'
                                            : 'border-ink/20 bg-paper hover:border-ink'
                                    }`}
                                >
                                    <div className="flex items-center justify-between font-mono text-xs">
                                        <span className="text-muted">
                                            {String(stage.stage_order).padStart(2, '0')}
                                        </span>
                                        <span
                                            className="h-3.5 w-3.5 rounded-full border border-ink/40"
                                            style={getStageDotStyle(stage, { withGlow: false })}
                                        />
                                    </div>
                                    <p className="mt-2 font-display text-base font-bold text-ink">
                                        {pickLocale(stage.title, locale)}
                                    </p>
                                    <p className="mt-1 font-mono text-[11px] text-muted">
                                        {formatNumber(stage.surface_temp_k, locale)} K ·{' '}
                                        {formatNumber(stage.radius_solar, locale)} R☉
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {model.reference_object && (
                    <TargetAtlasStrip
                        object={model.reference_object}
                        locale={locale}
                        eyebrow={
                            locale === 'pt'
                                ? 'Estrela de referência observada no Atlas'
                                : 'Reference star observed in the Atlas'
                        }
                    />
                )}
            </main>
        </AppLayout>
    );
}