import { Head, Link, usePage } from '@inertiajs/react';
import TargetAtlasStrip from '../../Components/Atlas/TargetAtlasStrip';
import ExpeditionConsole from '../../Components/Expeditions/ExpeditionConsole';
import AppLayout from '../../Layouts/AppLayout';
import {
    EXPEDITION_CATEGORY_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../../lib/i18n';
import { formatStampDate, useNotebook } from '../../lib/notebook';
import type { BrandAccent, Expedition } from '../../types/domain';

interface ExpeditionShowProps {
    expedition: Expedition;
}

const ACCENT_TEXT: Record<BrandAccent, string> = {
    cobalt: 'text-cobalt',
    emerald: 'text-emerald',
    raspberry: 'text-raspberry',
    amber: 'text-amber-ink',
};

export default function ExpeditionShow({ expedition }: ExpeditionShowProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const expeditionTitle = pickLocale(expedition.title, locale);
    const { getStamp, toggleExpeditionStamp } = useNotebook();
    const stamp = getStamp(expedition.slug);

    return (
        <AppLayout>
            <Head title={`${expeditionTitle} · ${locale === 'pt' ? 'Expedições' : 'Expeditions'}`} />

            <main className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
                <Link
                    href="/expeditions"
                    className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-cobalt"
                >
                    <span>←</span>
                    <span>{locale === 'pt' ? 'Voltar para Expedições' : 'Back to Expeditions'}</span>
                </Link>

                <header className="mt-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span
                            className={`border-2 border-ink bg-paper px-2.5 py-0.5 font-medium shadow-brutal-sm ${
                                ACCENT_TEXT[expedition.accent]
                            }`}
                        >
                            {pickLocale(EXPEDITION_CATEGORY_LABELS[expedition.category], locale)}
                        </span>
                        <span className="border border-ink/25 bg-paper px-2.5 py-0.5 text-muted">
                            ~{expedition.estimated_minutes} min
                        </span>
                        {expedition.target_object && (
                            <Link
                                href={`/atlas/${expedition.target_object.slug}`}
                                className="border border-raspberry/50 bg-paper px-2.5 py-0.5 text-raspberry transition-colors hover:bg-raspberry hover:text-paper"
                            >
                                {locale === 'pt' ? 'Alvo no Atlas' : 'Atlas target'}:{' '}
                                {pickLocale(expedition.target_object.name, locale)} →
                            </Link>
                        )}
                        {stamp && (
                            <span className="border-2 border-ink bg-emerald/20 px-2.5 py-0.5 font-bold text-ink">
                                ✓ {locale === 'pt' ? 'Carimbada no caderno' : 'Stamped in notebook'}
                            </span>
                        )}
                    </div>

                    <h1 className="mt-4 text-balance font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {expeditionTitle}
                    </h1>

                    {expedition.tagline && (
                        <p className="mt-3 font-display text-lg font-semibold text-ink/85 sm:text-xl">
                            {pickLocale(expedition.tagline, locale)}
                        </p>
                    )}
                </header>

                <ExpeditionConsole expedition={expedition} locale={locale} />

                <section
                    aria-label={
                        locale === 'pt' ? 'Carimbo de conclusão' : 'Completion stamp'
                    }
                    className="mt-8 flex flex-col gap-4 border-2 border-ink bg-paper p-5 shadow-brutal-sm sm:flex-row sm:items-center sm:justify-between"
                >
                    <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-emerald">
                            {locale === 'pt'
                                ? 'Passaporte do observatório'
                                : 'Observatory passport'}
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-ink">
                            {stamp
                                ? locale === 'pt'
                                    ? `Expedição carimbada em ${formatStampDate(stamp.completedAt, locale)}`
                                    : `Expedition stamped on ${formatStampDate(stamp.completedAt, locale)}`
                                : locale === 'pt'
                                  ? 'Concluiu esta jornada? Registre o carimbo no seu caderno.'
                                  : 'Finished this journey? Stamp it in your field notebook.'}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                        <button
                            type="button"
                            onClick={() => toggleExpeditionStamp(expedition.slug)}
                            className={`cursor-pointer border-2 border-ink px-4 py-2 font-bold shadow-brutal-sm transition-all hover:-translate-y-0.5 ${
                                stamp
                                    ? 'bg-cream text-ink hover:border-raspberry hover:text-raspberry'
                                    : 'bg-emerald text-ink'
                            }`}
                        >
                            {stamp
                                ? locale === 'pt'
                                    ? 'Remover carimbo'
                                    : 'Remove stamp'
                                : locale === 'pt'
                                  ? 'Carimbar expedição ✓'
                                  : 'Stamp expedition ✓'}
                        </button>

                        <Link
                            href="/notebook"
                            className="border-2 border-ink bg-paper px-3.5 py-2 font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
                        >
                            {locale === 'pt' ? 'Abrir caderno →' : 'Open Notebook →'}
                        </Link>
                    </div>
                </section>

                {expedition.target_object && (
                    <TargetAtlasStrip
                        object={expedition.target_object}
                        locale={locale}
                        eyebrow={
                            locale === 'pt'
                                ? 'Destino observado no Atlas multi-espectro'
                                : 'Destination observed in the multispectral Atlas'
                        }
                    />
                )}
            </main>
        </AppLayout>
    );
}