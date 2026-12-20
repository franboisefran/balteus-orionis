import { useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { OBJECT_TYPE_LABELS, pickLocale, type Locale } from '../../lib/i18n';
import type {
    CelestialObject,
    CelestialObjectType,
    PublicationStatus,
} from '../../types/domain';
import SimbadLookupBar, { type SimbadLookupResult } from './SimbadLookupBar';

interface CelestialObjectFormProps {
    mode: 'create' | 'edit';
    object?: CelestialObject;
    locale: Locale;
}

type ObjectFormData = {
    slug: string;
    catalog_id: string;
    object_type: CelestialObjectType;
    name: { pt: string; en: string };
    tagline: { pt: string; en: string };
    distance_ly: string;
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

const OBJECT_TYPES: CelestialObjectType[] = [
    'solar_body',
    'exoplanet',
    'pulsar',
    'white_dwarf',
    'brown_dwarf',
    'star',
    'star_system',
    'nebula',
    'supernova_remnant',
    'star_cluster',
    'black_hole',
    'quasar',
    'galaxy',
    'galaxy_cluster',
];
const DEPTHS = [
    { key: 'intro', label: { pt: 'Visão geral (Intro)', en: 'Overview (Intro)' } },
    { key: 'conceptual', label: { pt: 'Conceitual', en: 'Conceptual' } },
    { key: 'technical', label: { pt: 'Técnico', en: 'Technical' } },
] as const;

function slugify(value: string): string {
    return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

export default function CelestialObjectForm({
    mode,
    object,
    locale,
}: CelestialObjectFormProps) {
    const [slugTouched, setSlugTouched] = useState(mode === 'edit');

    const { data, setData, post, put, processing, errors, transform } = useForm<ObjectFormData>({
        slug: object?.slug ?? '',
        catalog_id: object?.catalog_id ?? '',
        object_type: object?.object_type ?? 'nebula',
        name: {
            pt: object?.name?.pt ?? '',
            en: object?.name?.en ?? '',
        },
        tagline: {
            pt: object?.tagline?.pt ?? '',
            en: object?.tagline?.en ?? '',
        },
        distance_ly:
            object?.distance_ly !== null && object?.distance_ly !== undefined
                ? String(object.distance_ly)
                : '',
        distance_label: {
            pt: object?.distance_label?.pt ?? '',
            en: object?.distance_label?.en ?? '',
        },
        constellation: object?.constellation ?? '',
        spectral_class: object?.spectral_class ?? '',
        apparent_magnitude:
            object?.apparent_magnitude !== null && object?.apparent_magnitude !== undefined
                ? String(object.apparent_magnitude)
                : '',
        ra_deg: object?.ra_deg !== null && object?.ra_deg !== undefined ? String(object.ra_deg) : '',
        dec_deg:
            object?.dec_deg !== null && object?.dec_deg !== undefined ? String(object.dec_deg) : '',
        status: object?.status ?? 'draft',
        is_featured: object?.is_featured ?? false,
        layers_content: {
            intro: {
                pt: object?.layers_content?.intro?.pt ?? '',
                en: object?.layers_content?.intro?.en ?? '',
            },
            conceptual: {
                pt: object?.layers_content?.conceptual?.pt ?? '',
                en: object?.layers_content?.conceptual?.en ?? '',
            },
            technical: {
                pt: object?.layers_content?.technical?.pt ?? '',
                en: object?.layers_content?.technical?.en ?? '',
            },
        },
    });

    const formErrors = errors as Record<string, string | undefined>;

    const handleSimbadResolved = (result: SimbadLookupResult) => {
        setData((prev) => {
            const nextNamePt = prev.name.pt || result.suggested_name || '';
            const nextNameEn = prev.name.en || result.suggested_name || '';
            const nextSlug =
                mode === 'create' && !slugTouched
                    ? result.suggested_slug ||
                      slugify([result.catalog_id, nextNameEn || nextNamePt].filter(Boolean).join(' '))
                    : prev.slug;

            return {
                ...prev,
                slug: nextSlug,
                catalog_id: result.catalog_id,
                object_type: result.object_type,
                name: {
                    pt: nextNamePt,
                    en: nextNameEn,
                },
                ra_deg: String(result.ra_deg),
                dec_deg: String(result.dec_deg),
                apparent_magnitude:
                    result.apparent_magnitude !== null
                        ? String(result.apparent_magnitude)
                        : prev.apparent_magnitude,
                spectral_class: result.spectral_class ?? prev.spectral_class,
                constellation: result.constellation ?? prev.constellation,
                distance_ly:
                    result.distance_ly !== null ? String(result.distance_ly) : prev.distance_ly,
                distance_label: result.distance_label
                    ? {
                          pt: prev.distance_label.pt || result.distance_label.pt,
                          en: prev.distance_label.en || result.distance_label.en,
                      }
                    : prev.distance_label,
            };
        });
    };

    const updateAutoSlug = (nextCatalog: string, nextNameEn: string, nextNamePt: string) => {
        if (mode !== 'create' || slugTouched) return;
        const base = [nextCatalog, nextNameEn || nextNamePt].filter(Boolean).join(' ');
        setData('slug', slugify(base));
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        transform((form) => ({
            ...form,
            distance_ly: form.distance_ly === '' ? null : Number(form.distance_ly),
            apparent_magnitude:
                form.apparent_magnitude === '' ? null : Number(form.apparent_magnitude),
            ra_deg: form.ra_deg === '' ? null : Number(form.ra_deg),
            dec_deg: form.dec_deg === '' ? null : Number(form.dec_deg),
        }));

        if (mode === 'create') {
            post('/studio/objects');
        } else if (object) {
            put(`/studio/objects/${object.slug}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <SimbadLookupBar
                locale={locale}
                initialQuery={object?.catalog_id ?? ''}
                onResolved={handleSimbadResolved}
            />

            <form onSubmit={handleSubmit} className="mt-6 space-y-8">
                <section className="border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                    <h2 className="font-display text-lg font-bold text-ink">
                        {locale === 'pt' ? 'Identificação e catálogo' : 'Identity & catalog'}
                    </h2>

                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                {locale === 'pt' ? 'Código de catálogo *' : 'Catalog ID *'}
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="M104, NGC 2244, β Ori..."
                                value={data.catalog_id}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setData('catalog_id', val);
                                    updateAutoSlug(val, data.name.en, data.name.pt);
                                }}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                            />
                            {formErrors.catalog_id && (
                                <p className="mt-1 font-mono text-xs text-raspberry">
                                    {formErrors.catalog_id}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                {locale === 'pt' ? 'Tipo de objeto *' : 'Object type *'}
                            </label>
                            <select
                                value={data.object_type}
                                onChange={(e) =>
                                    setData('object_type', e.target.value as CelestialObjectType)
                                }
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                            >
                                {OBJECT_TYPES.map((type) => (
                                    <option key={type} value={type}>
                                        {pickLocale(OBJECT_TYPE_LABELS[type], locale)}
                                    </option>
                                ))}
                            </select>
                            {formErrors.object_type && (
                                <p className="mt-1 font-mono text-xs text-raspberry">
                                    {formErrors.object_type}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                Slug (URL & pasta media) {mode === 'create' ? '*' : ''}
                            </label>
                            <input
                                type="text"
                                required={mode === 'create'}
                                disabled={mode === 'edit'}
                                placeholder="m104-sombrero-galaxy"
                                value={data.slug}
                                onChange={(e) => {
                                    setSlugTouched(true);
                                    setData('slug', slugify(e.target.value));
                                }}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs focus:border-raspberry focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                            />
                            {formErrors.slug && (
                                <p className="mt-1 font-mono text-xs text-raspberry">
                                    {formErrors.slug}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="mt-5 grid gap-5 md:grid-cols-2">
                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                Nome (PT) *
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="Galáxia do Sombreiro"
                                value={data.name.pt}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setData('name', { ...data.name, pt: val });
                                    updateAutoSlug(data.catalog_id, data.name.en, val);
                                }}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 text-sm focus:border-raspberry focus:outline-none"
                            />
                            {formErrors['name.pt'] && (
                                <p className="mt-1 font-mono text-xs text-raspberry">
                                    {formErrors['name.pt']}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                Name (EN) *
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="Sombrero Galaxy"
                                value={data.name.en}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setData('name', { ...data.name, en: val });
                                    updateAutoSlug(data.catalog_id, val, data.name.pt);
                                }}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 text-sm focus:border-raspberry focus:outline-none"
                            />
                            {formErrors['name.en'] && (
                                <p className="mt-1 font-mono text-xs text-raspberry">
                                    {formErrors['name.en']}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                Tagline (PT)
                            </label>
                            <input
                                type="text"
                                value={data.tagline.pt}
                                onChange={(e) =>
                                    setData('tagline', { ...data.tagline, pt: e.target.value })
                                }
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
                                onChange={(e) =>
                                    setData('tagline', { ...data.tagline, en: e.target.value })
                                }
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 text-sm focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                Distância exibida (PT)
                            </label>
                            <input
                                type="text"
                                placeholder="~31 milhões de anos-luz"
                                value={data.distance_label.pt}
                                onChange={(e) =>
                                    setData('distance_label', {
                                        ...data.distance_label,
                                        pt: e.target.value,
                                    })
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
                                placeholder="~31 million light-years"
                                value={data.distance_label.en}
                                onChange={(e) =>
                                    setData('distance_label', {
                                        ...data.distance_label,
                                        en: e.target.value,
                                    })
                                }
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="mt-5 grid gap-4 border-t border-ink/15 pt-5 sm:grid-cols-2 lg:grid-cols-6">
                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                Status
                            </label>
                            <select
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value as PublicationStatus)
                                }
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
                                placeholder="Orion, Virgo..."
                                value={data.constellation}
                                onChange={(e) => setData('constellation', e.target.value)}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                {locale === 'pt' ? 'Distância (ly)' : 'Distance (ly)'}
                            </label>
                            <input
                                type="number"
                                step="any"
                                min="0"
                                placeholder="863"
                                value={data.distance_ly}
                                onChange={(e) => setData('distance_ly', e.target.value)}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                {locale === 'pt' ? 'Classe espectral' : 'Spectral class'}
                            </label>
                            <input
                                type="text"
                                placeholder="B8Ia, SA(s)a..."
                                value={data.spectral_class}
                                onChange={(e) => setData('spectral_class', e.target.value)}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                RA (°)
                            </label>
                            <input
                                type="number"
                                step="any"
                                placeholder="0–360"
                                value={data.ra_deg}
                                onChange={(e) => setData('ra_deg', e.target.value)}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-2.5 py-2 font-mono text-xs focus:border-raspberry focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs font-medium text-ink">
                                DEC (°)
                            </label>
                            <input
                                type="number"
                                step="any"
                                placeholder="-90 a 90"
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
                            <label className="text-muted">Mag (V):</label>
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

                <section className="border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                    <h2 className="font-display text-lg font-bold text-ink">
                        {locale === 'pt'
                            ? 'Camadas de leitura (PT / EN)'
                            : 'Reading layers (PT / EN)'}
                    </h2>

                    <div className="mt-5 space-y-6">
                        {DEPTHS.map(({ key, label }) => (
                            <div
                                key={key}
                                className="border-t border-ink/15 pt-5 first:border-t-0 first:pt-0"
                            >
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
                                ? 'Salvando...'
                                : 'Saving...'
                            : mode === 'create'
                              ? locale === 'pt'
                                  ? 'Criar objeto no catálogo →'
                                  : 'Create catalog object →'
                              : locale === 'pt'
                                ? 'Salvar alterações'
                                : 'Save changes'}
                    </button>
                </div>
            </form>
        </>
    );
}