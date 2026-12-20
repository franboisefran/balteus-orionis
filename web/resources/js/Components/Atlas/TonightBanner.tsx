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
            aria-label={locale === 'pt' ? 'No céu esta noite' : 'In the sky tonight'}
            className="mt-8 flex flex-col gap-4 border-2 border-ink bg-paper px-5 py-4 text-ink shadow-brutal-sm lg:flex-row lg:items-center lg:justify-between"
        >
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-ink">
                        <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rounded-full border border-ink bg-emerald"
                        />
                        {locale === 'pt' ? 'No céu esta noite' : 'In the sky tonight'}
                    </span>

                    <span aria-hidden="true" className="text-ink/30">
                        ·
                    </span>

                    <div
                        role="group"
                        aria-label={locale === 'pt' ? 'Hemisfério' : 'Hemisphere'}
                        className="inline-flex border border-ink bg-cream text-[10px]"
                    >
                        {(['south', 'north'] as const).map((id) => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => setHemisphereId(id)}
                                className={`cursor-pointer px-2 py-0.5 uppercase transition-colors ${
                                    hemisphereId === id
                                        ? 'bg-ink font-bold text-cream'
                                        : 'text-ink/70 hover:text-ink'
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

                <p className="mt-2 font-display text-sm font-semibold text-ink sm:text-base">
                    {locale === 'pt'
                        ? `${summary.visibleCount} astros do Atlas cruzam o céu hoje (${summary.primeCount} acima de 30°)`
                        : `${summary.visibleCount} Atlas objects cross the night sky tonight (${summary.primeCount} above 30°)`}
                </p>

                {summary.highlights.length > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                        <span className="text-muted">
                            {locale === 'pt' ? 'Mais altos:' : 'Highest:'}
                        </span>
                        {summary.highlights.map(({ object, peakAlt }) => (
                            <Link
                                key={object.id}
                                href={`/atlas/${object.slug}`}
                                className="inline-flex items-center gap-1 border border-ink/30 bg-cream px-2 py-0.5 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                            >
                                <span>{pickLocale(object.name, locale)}</span>
                                <span className="opacity-65">{Math.round(peakAlt)}°</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <Link
                href="/tonight"
                className="shrink-0 self-start border-2 border-ink bg-emerald px-4 py-2 font-mono text-xs font-bold text-ink shadow-brutal-sm transition-transform hover:-translate-y-0.5 lg:self-center"
            >
                {locale === 'pt' ? 'Ver boletim do céu →' : 'Open sky bulletin →'}
            </Link>
        </section>
    );
}