import { Head, Link, usePage } from '@inertiajs/react';
import CelestialObjectForm from '../../../Components/Studio/CelestialObjectForm';
import StudioLayout, { type StudioPageProps } from '../../../Layouts/StudioLayout';
import type { Locale } from '../../../lib/i18n';

export default function StudioObjectCreate() {
    const { props } = usePage<StudioPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    return (
        <StudioLayout>
            <Head title={`${locale === 'pt' ? 'Novo objeto' : 'New object'} · Studio`} />

            <main className="mx-auto max-w-6xl px-6 py-10">
                <Link
                    href="/studio"
                    className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-raspberry"
                >
                    <span>←</span>
                    <span>{locale === 'pt' ? 'Voltar ao Studio' : 'Back to Studio'}</span>
                </Link>

                <header className="mt-5">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-raspberry">
                        {locale === 'pt' ? 'Expandir catálogo do Atlas' : 'Expand Atlas catalog'}
                    </p>
                    <h1 className="mt-1 font-editorial text-4xl font-bold tracking-tight text-ink">
                        {locale === 'pt' ? 'Novo objeto celeste' : 'New celestial object'}
                    </h1>
                    <p className="mt-2 font-mono text-xs text-muted">
                        {locale === 'pt'
                            ? 'Busque no SIMBAD para preencher coordenadas e métricas, escreva a curadoria bilíngue e gere as 4 bandas espectrais'
                            : 'Lookup on SIMBAD to fill coordinates and metrics, write bilingual curation, then generate all 4 spectral bands'}
                    </p>
                </header>

                <CelestialObjectForm mode="create" locale={locale} />
            </main>
        </StudioLayout>
    );
}