import { Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { pickLocale, type Locale } from '../../lib/i18n';
import {
    evaluateSkyVisibility,
    HEMISPHERE_PRESETS,
    type HemispherePresetId,
} from '../../lib/skyVisibility';
import type { LocalizedText } from '../../types/domain';

interface TonightBannerObject {
    id: number;
    slug: string;
    catalog_id: string;
    name: LocalizedText;
    ra_deg: number | null;
    dec_deg: number | null;
}

interface TonightBannerProps {
    objects: TonightBannerObject[];
    locale: Locale;
}

function isDaytimeSun(object: TonightBannerObject): boolean {
    return (
        object.slug === 'sun' ||
        object.slug === 'sol' ||
        object.catalog_id.toLowerCase() === 'sol'
    );
}

export default function TonightBanner({ objects, locale }: TonightBannerProps) {
    const [hemisphereId, setHemisphereId] = useState<HemispherePresetId>('south');
    const today = useMemo(() => new Date(), []);

    const preset =
        HEMISPHERE_PRESETS.find((item) => item.id === hemisphereId) ??
        HEMISPHERE_PRESETS[0];

    const summary = useMemo(() => {
        const visible: Array<{ object: TonightBannerObject; peakAlt: number; isPrime: boolean }> =
            [];

        for (const object of objects) {
            if (
                isDaytimeSun(object) ||
                object.ra_deg === null ||
                object.dec_deg === null ||
                !Number.isFinite(Number(object.ra_deg)) ||
                !Number.isFinite(Number(object.dec_deg))
            ) {
                continue;
            }

            const result = evaluateSkyVisibility(
                Number(object.ra_deg),
                Number(object.dec_deg),
                today,
                preset.latitudeDeg,
                locale,
            );

            if (result.status === 'prime' || result.status === 'visible') {
                visible.push({
                    object,
                    peakAlt: result.peakAltitudeTonightDeg,
                    isPrime: result.status === 'prime',
                });
            }
        }

        visible.sort((a, b) => b.peakAlt - a.peakAlt);

        return {
            visibleCount: visible.length,
            primeCount: visible.filter((item) => item.isPrime).length,
            highlights: visible.slice(0, 3),
        };
    }, [objects, today, preset.latitudeDeg, locale]);

    return (
        <section
            data-surface="darkroom"
            aria-label={locale === 'pt' ? 'No céu esta noite' : 'In the sky tonight'}
            className="mt-8 flex flex-col gap-4 border-2 border-ink bg-chamber px-5 py-4 text-starlight shadow-brutal-sm lg:flex-row lg:items-center lg:justify-between"
        >
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-emerald">
                        <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rounded-full bg-emerald"
                        />
                        {locale === 'pt' ? 'No céu esta noite' : 'In the sky tonight'}
                    </span>

                    <span aria-hidden="true" className="text-starlight/30">
                        ·
                    </span>

                    <div
                        role="group"
                        aria-label={locale === 'pt' ? 'Hemisfério' : 'Hemisphere'}
                        className="inline-flex border border-gridline bg-[#06080D] text-[10px]"
                    >
                        {(['south', 'north'] as const).map((id) => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => setHemisphereId(id)}
                                className={`cursor-pointer px-2 py-0.5 uppercase transition-colors ${
                                    hemisphereId === id
                                        ? 'bg-emerald font-bold text-chamber'
                                        : 'text-starlight/70 hover:text-starlight'
                                }`}
                            >
                                {id === 'south'
                                    ? locale === 'pt'
                                        ? 'Sul'
                                        : 'South'
                                    : locale === 'pt'
                                      ? 'Norte'
                                      : 'North'}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="mt-2 font-display text-sm font-semibold text-starlight sm:text-base">
                    {locale === 'pt'
                        ? `${summary.visibleCount} astros do Atlas cruzam o céu hoje (${summary.primeCount} acima de 30°)`
                        : `${summary.visibleCount} Atlas objects cross the night sky tonight (${summary.primeCount} above 30°)`}
                </p>

                {summary.highlights.length > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                        <span className="text-starlight/50">
                            {locale === 'pt' ? 'Mais altos:' : 'Highest:'}
                        </span>
                        {summary.highlights.map(({ object, peakAlt }) => (
                            <Link
                                key={object.id}
                                href={`/atlas/${object.slug}`}
                                className="inline-flex items-center gap-1 border border-gridline bg-[#06080D] px-2 py-0.5 text-starlight/90 transition-colors hover:border-emerald hover:text-emerald"
                            >
                                <span>{pickLocale(object.name, locale)}</span>
                                <span className="text-starlight/50">
                                    {Math.round(peakAlt)}°
                                </span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <Link
                href="/tonight"
                className="shrink-0 self-start border border-emerald bg-emerald px-4 py-2 font-mono text-xs font-bold text-chamber transition-opacity hover:opacity-90 lg:self-center"
            >
                {locale === 'pt' ? 'Ver boletim do céu →' : 'Open sky bulletin →'}
            </Link>
        </section>
    );
}