import { Head, Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import SpectralLayersManager from '../../../Components/Studio/SpectralLayersManager';
import StudioLayout, { type StudioPageProps } from '../../../Layouts/StudioLayout';
import { pickLocale, type Locale } from '../../../lib/i18n';
import type { CelestialObject, PublicationStatus } from '../../../types/domain';

interface StudioObjectEditProps {
    object: CelestialObject;
}

type ObjectFormData = {
    name: { pt: string; en: string };
    tagline: { pt: string; en: string };
    distance_label: { pt: string; en: string };
    constellation: string;
    spectral_class: string;
    apparent_magnitude: string;
    ra_deg: string;
    dec_deg: string;
    status: PublicationStatus;
    is_featured: boolean;
    layers_content: {
        intro: { pt: string; en: string };
        conceptual: { pt: string; en: string };
        technical: { pt: string; en: string };
    };
};

const DEPTHS = [
    { key: 'intro', label: { pt: 'Visão geral (Intro)', en: 'Overview (Intro)' } },
    { key: 'conceptual', label: { pt: 'Conceitual', en: 'Conceptual' } },
    { key: 'technical', label: { pt: 'Técnico', en: 'Technical' } },
] as const;

export default function StudioObjectEdit({ object }: StudioObjectEditProps) {
    const { props } = usePage<StudioPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const { data, setData, put, processing, errors, transform } = useForm<ObjectFormData>({
        name: {
            pt: object.name?.pt ?? '',
            en: object.name?.en ?? '',
        },
        tagline: {
            pt: object.tagline?.pt ?? '',
            en: object.tagline?.en ?? '',
        },
        distance_label: {
            pt: object.distance_label?.pt ?? '',
            en: object.distance_label?.en ?? '',
        },
        constellation: object.constellation ?? '',
        spectral_class: object.spectral_class ?? '',
        apparent_magnitude: object.apparent_magnitude !== null ? String(object.apparent_magnitude) : '',
        ra_deg: object.ra_deg !== null ? String(object.ra_deg) : '',
        dec_deg: object.dec_deg !== null ? String(object.dec_deg) : '',
        status: object.status,
        is_featured: object.is_featured,
        layers_content: {
            intro: {
                pt: object.layers_content?.intro?.pt ?? '',
                en: object.layers_content?.intro?.en ?? '',
            },
            conceptual: {
                pt: object.layers_content?.conceptual?.pt ?? '',
                en: object.layers_content?.conceptual?.en ?? '',
            },
            technical: {
                pt: object.layers_content?.technical?.pt ?? '',
                en: object.layers_content?.technical?.en ?? '',
            },
        },
    });

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        transform((form) => ({
            ...form,
            apparent_magnitude: form.apparent_magnitude === '' ? null : Number(form.apparent_magnitude),
            ra_deg: form.ra_deg === '' ? null : Number(form.ra_deg),
            dec_deg: form.dec_deg === '' ? null : Number(form.dec_deg),
        }));
        put(`/studio/objects/${object.slug}`, { preserveScroll: true });
    };

    const objectName = pickLocale(object.name, locale);

    return (
        <StudioLayout>
            <Head title={`${objectName} · Studio`} />

            <main className="mx-auto max-w-6xl px-6 py-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                        href="/studio"
                        className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-raspberry"
                    >
                        <span>←</span>
                        <span>{locale === 'pt' ? 'Voltar ao Studio' : 'Back to Studio'}</span>
                    </Link>

                    {object.status === 'published' && (
                        <Link
                            href={`/atlas/${object.slug}`}
                            className="border-2 border-ink bg-paper px-3 py-1 font-mono text-xs text-ink shadow-brutal-sm hover:bg-cream"
                        >
                            {locale === 'pt' ? 'Abrir página pública ↗' : 'Open public page ↗'}
                        </Link>
                    )}
                </div>

                <header className="mt-5">
                    <span className="border-2 border-ink bg-paper px-2.5 py-0.5 font-mono text-xs font-medium text-raspberry shadow-brutal-sm">
                        {object.catalog_id} · /{object.slug}
                    </span>
                    <h1 className="mt-3 font-editorial text-4xl font-bold tracking-tight text-ink">
                        {objectName}
                    </h1>
                </header>

                <form onSubmit={handleSubmit} className="mt-8 space-y-8">
                    {/* Identificação & Publicação */}
                    <section className="border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                        <h2 className="font-display text-lg font-bold text-ink">
                            {locale === 'pt' ? 'Identificação e publicação' : 'Identity & publication'}
                        </h2>

                        <div className="mt-5 grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    Nome (PT)
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.name.pt}
                                    onChange={(e) => setData('name', { ...data.name, pt: e.target.value })}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 text-sm focus:border-raspberry focus:outline-none"
                                />
                                {errors['name.pt'] && (
                                    <p className="mt-1 font-mono text-xs text-raspberry">{errors['name.pt']}</p>
                                )}
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    Name (EN)
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.name.en}
                                    onChange={(e) => setData('name', { ...data.name, en: e.target.value })}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 text-sm focus:border-raspberry focus:outline-none"
                                />
                                {errors['name.en'] && (
                                    <p className="mt-1 font-mono text-xs text-raspberry">{errors['name.en']}</p>
                                )}
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    Tagline (PT)
                                </label>
                                <input
                                    type="text"
                                    value={data.tagline.pt}
                                    onChange={(e) => setData('tagline', { ...data.tagline, pt: e.target.value })}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 text-sm focus:border-raspberry focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    Tagline (EN)
                                </label>
                                <input
                                    type="text"
                                    value={data.tagline.en}
                                    onChange={(e) => setData('tagline', { ...data.tagline, en: e.target.value })}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 text-sm focus:border-raspberry focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    Distância exibida (PT)
                                </label>
                                <input
                                    type="text"
                                    value={data.distance_label.pt}
                                    onChange={(e) =>
                                        setData('distance_label', { ...data.distance_label, pt: e.target.value })
                                    }
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    Display distance (EN)
                                </label>
                                <input
                                    type="text"
                                    value={data.distance_label.en}
                                    onChange={(e) =>
                                        setData('distance_label', { ...data.distance_label, en: e.target.value })
                                    }
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-5 grid gap-4 border-t border-ink/15 pt-5 sm:grid-cols-2 lg:grid-cols-5">
                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">Status</label>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value as PublicationStatus)}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                                >
                                    <option value="published">published</option>
                                    <option value="draft">draft</option>
                                    <option value="archived">archived</option>
                                </select>
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    {locale === 'pt' ? 'Constelação' : 'Constellation'}
                                </label>
                                <input
                                    type="text"
                                    value={data.constellation}
                                    onChange={(e) => setData('constellation', e.target.value)}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">
                                    {locale === 'pt' ? 'Classe espectral' : 'Spectral class'}
                                </label>
                                <input
                                    type="text"
                                    value={data.spectral_class}
                                    onChange={(e) => setData('spectral_class', e.target.value)}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">RA (°)</label>
                                <input
                                    type="number"
                                    step="any"
                                    value={data.ra_deg}
                                    onChange={(e) => setData('ra_deg', e.target.value)}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block font-mono text-xs font-medium text-ink">DEC (°)</label>
                                <input
                                    type="number"
                                    step="any"
                                    value={data.dec_deg}
                                    onChange={(e) => setData('dec_deg', e.target.value)}
                                    className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                            <label className="flex cursor-pointer items-center gap-2 font-mono text-xs text-ink">
                                <input
                                    type="checkbox"
                                    checked={data.is_featured}
                                    onChange={(e) => setData('is_featured', e.target.checked)}
                                    className="h-4 w-4 accent-raspberry"
                                />
                                <span>
                                    {locale === 'pt'
                                        ? 'Destacar no topo do catálogo (★)'
                                        : 'Feature at the top of the catalog (★)'}
                                </span>
                            </label>

                            <div className="flex items-center gap-2 font-mono text-xs">
                                <label className="text-muted">Mag:</label>
                                <input
                                    type="number"
                                    step="any"
                                    value={data.apparent_magnitude}
                                    onChange={(e) => setData('apparent_magnitude', e.target.value)}
                                    className="w-24 border-2 border-ink bg-cream px-2.5 py-1 text-xs focus:border-raspberry focus:outline-none"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Camadas de leitura bilíngues */}
                    <section className="border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                        <h2 className="font-display text-lg font-bold text-ink">
                            {locale === 'pt' ? 'Camadas de leitura (PT / EN)' : 'Reading layers (PT / EN)'}
                        </h2>

                        <div className="mt-5 space-y-6">
                            {DEPTHS.map(({ key, label }) => (
                                <div key={key} className="border-t border-ink/15 pt-5 first:border-t-0 first:pt-0">
                                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-raspberry">
                                        {label[locale]}
                                    </p>

                                    <div className="mt-3 grid gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="block font-mono text-[11px] text-muted">
                                                Português
                                            </label>
                                            <textarea
                                                rows={4}
                                                value={data.layers_content[key].pt}
                                                onChange={(e) =>
                                                    setData('layers_content', {
                                                        ...data.layers_content,
                                                        [key]: {
                                                            ...data.layers_content[key],
                                                            pt: e.target.value,
                                                        },
                                                    })
                                                }
                                                className="mt-1 w-full border-2 border-ink bg-cream px-3 py-2 text-sm leading-relaxed focus:border-raspberry focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-mono text-[11px] text-muted">
                                                English
                                            </label>
                                            <textarea
                                                rows={4}
                                                value={data.layers_content[key].en}
                                                onChange={(e) =>
                                                    setData('layers_content', {
                                                        ...data.layers_content,
                                                        [key]: {
                                                            ...data.layers_content[key],
                                                            en: e.target.value,
                                                        },
                                                    })
                                                }
                                                className="mt-1 w-full border-2 border-ink bg-cream px-3 py-2 text-sm leading-relaxed focus:border-raspberry focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="cursor-pointer border-2 border-ink bg-raspberry px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-paper shadow-brutal-sm transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                        >
                            {processing
                                ? locale === 'pt'
                                    ? 'Salvando alterações...'
                                    : 'Saving changes...'
                                : locale === 'pt'
                                  ? 'Salvar objeto'
                                  : 'Save object'}
                        </button>
                    </div>
                </form>

                <SpectralLayersManager
                    objectSlug={object.slug}
                    layers={object.spectral_layers ?? []}
                    locale={locale}
                />
            </main>
        </StudioLayout>
    );
}