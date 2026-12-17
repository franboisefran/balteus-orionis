import { router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { pickLocale, SPECTRAL_BAND_LABELS, type Locale } from '../../lib/i18n';
import type { SpectralLayer } from '../../types/domain';

interface SpectralLayersManagerProps {
    objectSlug: string;
    layers: SpectralLayer[];
    locale: Locale;
}

type LayerFormData = {
    title: { pt: string; en: string };
    description: { pt: string; en: string };
    wavelength_label: string;
    credit: string;
};

function LayerCard({
    objectSlug,
    layer,
    locale,
}: {
    objectSlug: string;
    layer: SpectralLayer;
    locale: Locale;
}) {
    const [editing, setEditing] = useState(false);

    const { data, setData, put, processing, errors } = useForm<LayerFormData>({
        title: {
            pt: layer.title?.pt ?? '',
            en: layer.title?.en ?? '',
        },
        description: {
            pt: layer.description?.pt ?? '',
            en: layer.description?.en ?? '',
        },
        wavelength_label: layer.wavelength_label ?? '',
        credit: layer.credit ?? '',
    });

    const handleSetDefault = () => {
        router.patch(
            `/studio/objects/${objectSlug}/layers/${layer.id}/default`,
            {},
            { preserveScroll: true },
        );
    };

    const handleSave = (event: FormEvent) => {
        event.preventDefault();
        put(`/studio/objects/${objectSlug}/layers/${layer.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditing(false),
        });
    };

    return (
        <div className="border-2 border-ink bg-paper">
            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <div className="h-16 w-24 shrink-0 overflow-hidden border border-ink bg-chamber">
                        <img
                            src={layer.image_path}
                            alt={pickLocale(layer.title, locale)}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                            <span className="border border-ink bg-chamber px-2 py-0.5 text-starlight">
                                {pickLocale(SPECTRAL_BAND_LABELS[layer.band], locale)} · {layer.mission}
                            </span>
                            {layer.is_default && (
                                <span className="border border-ink bg-emerald px-2 py-0.5 font-semibold text-ink">
                                    {locale === 'pt' ? 'Padrão / Capa' : 'Default / Cover'}
                                </span>
                            )}
                            {layer.wavelength_label && (
                                <span className="text-muted">λ {layer.wavelength_label}</span>
                            )}
                        </div>
                        <p className="mt-1.5 font-display text-base font-bold text-ink">
                            {pickLocale(layer.title, locale)}
                        </p>
                        {layer.credit && (
                            <p className="mt-0.5 font-mono text-[11px] text-muted">{layer.credit}</p>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    {!layer.is_default && (
                        <button
                            type="button"
                            onClick={handleSetDefault}
                            className="cursor-pointer border-2 border-ink bg-cream px-3 py-1.5 text-ink transition-colors hover:bg-emerald"
                        >
                            {locale === 'pt' ? 'Definir padrão' : 'Set default'}
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => setEditing((open) => !open)}
                        className="cursor-pointer border-2 border-ink bg-ink px-3 py-1.5 text-cream transition-colors hover:bg-raspberry"
                    >
                        {editing
                            ? locale === 'pt'
                                ? 'Fechar'
                                : 'Close'
                            : locale === 'pt'
                              ? 'Editar camada'
                              : 'Edit layer'}
                    </button>
                </div>
            </div>

            {editing && (
                <form
                    onSubmit={handleSave}
                    className="space-y-4 border-t-2 border-ink bg-cream p-4 font-mono text-xs"
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block font-medium text-ink">Título (PT)</label>
                            <input
                                type="text"
                                value={data.title.pt}
                                onChange={(e) => setData('title', { ...data.title, pt: e.target.value })}
                                className="mt-1 w-full border-2 border-ink bg-paper px-3 py-1.5 text-ink focus:border-raspberry focus:outline-none"
                            />
                            {errors['title.pt'] && (
                                <p className="mt-1 text-raspberry">{errors['title.pt']}</p>
                            )}
                        </div>

                        <div>
                            <label className="block font-medium text-ink">Title (EN)</label>
                            <input
                                type="text"
                                value={data.title.en}
                                onChange={(e) => setData('title', { ...data.title, en: e.target.value })}
                                className="mt-1 w-full border-2 border-ink bg-paper px-3 py-1.5 text-ink focus:border-raspberry focus:outline-none"
                            />
                            {errors['title.en'] && (
                                <p className="mt-1 text-raspberry">{errors['title.en']}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block font-medium text-ink">Descrição (PT)</label>
                            <textarea
                                rows={3}
                                value={data.description.pt}
                                onChange={(e) =>
                                    setData('description', { ...data.description, pt: e.target.value })
                                }
                                className="mt-1 w-full border-2 border-ink bg-paper px-3 py-1.5 font-sans text-sm text-ink focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-medium text-ink">Description (EN)</label>
                            <textarea
                                rows={3}
                                value={data.description.en}
                                onChange={(e) =>
                                    setData('description', { ...data.description, en: e.target.value })
                                }
                                className="mt-1 w-full border-2 border-ink bg-paper px-3 py-1.5 font-sans text-sm text-ink focus:border-raspberry focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block font-medium text-ink">
                                {locale === 'pt' ? 'Comprimento de onda (λ)' : 'Wavelength (λ)'}
                            </label>
                            <input
                                type="text"
                                value={data.wavelength_label}
                                onChange={(e) => setData('wavelength_label', e.target.value)}
                                className="mt-1 w-full border-2 border-ink bg-paper px-3 py-1.5 text-ink focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-medium text-ink">
                                {locale === 'pt' ? 'Crédito científico' : 'Scientific credit'}
                            </label>
                            <input
                                type="text"
                                value={data.credit}
                                onChange={(e) => setData('credit', e.target.value)}
                                className="mt-1 w-full border-2 border-ink bg-paper px-3 py-1.5 text-ink focus:border-raspberry focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="cursor-pointer border-2 border-ink bg-raspberry px-4 py-1.5 font-bold text-paper shadow-brutal-sm disabled:opacity-50"
                        >
                            {processing
                                ? locale === 'pt'
                                    ? 'Salvando...'
                                    : 'Saving...'
                                : locale === 'pt'
                                  ? 'Salvar camada'
                                  : 'Save layer'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

export default function SpectralLayersManager({
    objectSlug,
    layers,
    locale,
}: SpectralLayersManagerProps) {
    return (
        <section className="mt-10">
            <div className="mb-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-raspberry">
                    {locale === 'pt' ? 'Camadas do astro-pipeline' : 'astro-pipeline layers'}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">
                    {locale === 'pt'
                        ? `Camadas espectrais (${layers.length})`
                        : `Spectral layers (${layers.length})`}
                </h2>
            </div>

            {layers.length === 0 ? (
                <div className="border-2 border-ink bg-paper p-6 font-mono text-xs text-muted">
                    {locale === 'pt'
                        ? 'Nenhuma camada espectral importada para este objeto'
                        : 'No spectral layers imported for this object yet'}
                </div>
            ) : (
                <div className="space-y-4">
                    {layers.map((layer) => (
                        <LayerCard key={layer.id} objectSlug={objectSlug} layer={layer} locale={locale} />
                    ))}
                </div>
            )}
        </section>
    );
}