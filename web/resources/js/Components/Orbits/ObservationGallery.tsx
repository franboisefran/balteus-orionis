import { useEffect, useState } from 'react';
import type { Locale } from '../../lib/i18n';
import type { EvidenceAnnotation, EvidencePhoto } from '../../lib/nbody';

interface ObservationGalleryProps {
    photos: readonly EvidencePhoto[];
    locale: Locale;
}

const COLOR_STYLES: Record<
    EvidenceAnnotation['color'],
    { dot: string; tag: string }
> = {
    amber: {
        dot: 'border-amber bg-amber/20',
        tag: 'border-amber/60 text-amber',
    },
    sky: {
        dot: 'border-sky-400 bg-sky-400/20',
        tag: 'border-sky-400/60 text-sky-300',
    },
    emerald: {
        dot: 'border-emerald bg-emerald/20',
        tag: 'border-emerald/60 text-emerald',
    },
    raspberry: {
        dot: 'border-rose-400 bg-rose-400/25',
        tag: 'border-rose-400/65 text-rose-300',
    },
};

function ObservationPhotoCard({
    photo,
    locale,
    delayMs,
}: {
    photo: EvidencePhoto;
    locale: Locale;
    delayMs: number;
}) {
    const [zoomed, setZoomed] = useState(false);
    const [showAnnotations, setShowAnnotations] = useState(true);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setZoomed(true);
        }, delayMs);

        return () => window.clearTimeout(timer);
    }, [delayMs]);

    const zoomText = `${photo.zoomScale.toFixed(1).replace('.', locale === 'pt' ? ',' : '.')}×`;

    return (
        <figure className="flex flex-col justify-between space-y-2.5 border border-gridline bg-[#04060A] p-3">
            <div className="space-y-2.5">
                <div
                    onClick={() => setZoomed((prev) => !prev)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setZoomed((prev) => !prev);
                        }
                    }}
                    aria-label={
                        zoomed
                            ? locale === 'pt'
                                ? `Voltar ao campo aberto: ${photo.alt[locale]}`
                                : `Zoom out: ${photo.alt[locale]}`
                            : locale === 'pt'
                              ? `Ampliar: ${photo.alt[locale]}`
                              : `Zoom in: ${photo.alt[locale]}`
                    }
                    className="relative aspect-16/10 w-full overflow-hidden border border-gridline bg-black"
                    style={{ cursor: zoomed ? 'zoom-out' : 'zoom-in' }}
                >
                    <img
                        src={photo.imageUrl}
                        alt={photo.alt[locale]}
                        className="h-full w-full object-contain transition-transform duration-1700ms ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:duration-0"
                        style={{
                            transformOrigin: `${photo.focusX}% ${photo.focusY}%`,
                            transform: zoomed ? `scale(${photo.zoomScale})` : 'scale(1)',
                        }}
                    />

                    {/* Mira de alvo antes do zoom */}
                    {photo.targetLabel && (
                        <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 border border-dashed border-emerald/85 transition-opacity duration-500 ${
                                !zoomed && showAnnotations ? 'opacity-100' : 'opacity-0'
                            }`}
                            style={{
                                left: `${photo.focusX}%`,
                                top: `${photo.focusY}%`,
                                width: '24%',
                                height: '32%',
                            }}
                        >
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#04060A]/90 px-1.5 py-0.5 font-mono text-[10px] text-emerald">
                                {photo.targetLabel[locale]}
                            </span>
                        </div>
                    )}

                    {/* Anotações após o zoom */}
                    {photo.annotations && photo.annotations.length > 0 && (
                        <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                                zoomed && showAnnotations ? 'opacity-100 delay-700' : 'opacity-0 delay-0'
                            }`}
                        >
                            {photo.annotations.map((ann) => {
                                const palette = COLOR_STYLES[ann.color];
                                const alignLeft = ann.align === 'left';

                                return (
                                    <div
                                        key={`${ann.x}-${ann.y}-${ann.label.en}`}
                                        className={`absolute flex items-center gap-2 -translate-y-1/2 ${
                                            alignLeft ? 'translate-x-[calc(-100%+5px)]' : '-translate-x-5px'
                                        }`}
                                        style={{ left: `${ann.x}%`, top: `${ann.y}%` }}
                                    >
                                        
                                        {alignLeft ? (
                                            <>
                                                <span
                                                    className={`whitespace-nowrap border bg-[#04060A]/85 px-2 py-0.5 font-mono text-[10px] backdrop-blur-xs ${palette.tag}`}
                                                >
                                                    {ann.label[locale]}
                                                </span>
                                                <span
                                                    className={`h-2.5 w-2.5 shrink-0 rounded-full border shadow-[0_0_0_1.5px_rgba(0,0,0,0.85)] ${palette.dot}`}
                                                />
                                            </>
                                        ) : (
                                            <>
                                                <span
                                                    className={`h-2.5 w-2.5 shrink-0 rounded-full border shadow-[0_0_0_1.5px_rgba(0,0,0,0.85)] ${palette.dot}`}
                                                />
                                                <span
                                                    className={`whitespace-nowrap border bg-[#04060A]/85 px-2 py-0.5 font-mono text-[10px] backdrop-blur-xs ${palette.tag}`}
                                                >
                                                    {ann.label[locale]}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Badge do instrumento */}
                    <div className="pointer-events-none absolute left-2.5 top-2.5 border border-gridline bg-[#06080D]/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.11em] text-starlight/85 backdrop-blur-xs">
                        {photo.instrumentBadge} · {zoomed ? zoomText : '1.0×'}
                    </div>
                </div>

                <figcaption className="text-xs leading-relaxed text-starlight/75">
                    {photo.caption[locale]}
                </figcaption>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gridline/70 pt-2.5 font-mono text-[10px]">
                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={() => setZoomed(false)}
                        className={`cursor-pointer border px-2 py-0.5 transition-colors ${
                            !zoomed
                                ? 'border-emerald bg-emerald font-bold text-chamber'
                                : 'border-gridline text-starlight/70 hover:text-starlight'
                        }`}
                    >
                        {photo.wideLabel
                            ? photo.wideLabel[locale]
                            : locale === 'pt'
                              ? 'Campo (1×)'
                              : 'Wide (1×)'}
                    </button>

                    <button
                        type="button"
                        onClick={() => setZoomed(true)}
                        className={`cursor-pointer border px-2 py-0.5 transition-colors ${
                            zoomed
                                ? 'border-emerald bg-emerald font-bold text-chamber'
                                : 'border-gridline text-starlight/70 hover:text-starlight'
                        }`}
                    >
                        {photo.zoomLabel
                            ? photo.zoomLabel[locale]
                            : locale === 'pt'
                              ? `Zoom (${zoomText})`
                              : `Zoom (${zoomText})`}
                    </button>
                </div>

                {photo.annotations && photo.annotations.length > 0 && (
                    <button
                        type="button"
                        onClick={() => setShowAnnotations((prev) => !prev)}
                        className={`cursor-pointer border px-2 py-0.5 transition-colors ${
                            showAnnotations
                                ? 'border-emerald/70 text-emerald'
                                : 'border-gridline text-starlight/50 hover:text-starlight'
                        }`}
                    >
                        {locale === 'pt' ? 'Anotações' : 'Labels'}
                    </button>
                )}
            </div>
        </figure>
    );
}

export default function ObservationGallery({ photos, locale }: ObservationGalleryProps) {
    return (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {photos.map((photo, index) => (
                <ObservationPhotoCard
                    key={photo.id}
                    photo={photo}
                    locale={locale}
                    delayMs={850 + index * 450}
                />
            ))}
        </div>
    );
}