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