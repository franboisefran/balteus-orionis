import { useEffect, useState } from 'react';
import type { Locale } from '../../lib/i18n';

interface HubbleZoomViewerProps {
    imageUrl: string;
    alt: string;
    locale: Locale;
}

// Coordenadas exatas do centro do rastro no quadro 16:9 oficial do Hubble (release 2023-010)
const FOCUS_X = 47.8;
const FOCUS_Y = 53.5;
const ZOOM_SCALE = 4.5;

export default function HubbleZoomViewer({ imageUrl, alt, locale }: HubbleZoomViewerProps) {
    const [zoomed, setZoomed] = useState(false);
    const [showAnnotations, setShowAnnotations] = useState(true);

    // Entra no campo aberto por 900ms para dar contexto e depois dá zoom suave no rastro
    useEffect(() => {
        const timer = window.setTimeout(() => {
            setZoomed(true);
        }, 900);

        return () => window.clearTimeout(timer);
    }, []);

    return (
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
                            ? 'Voltar para o campo aberto do Hubble'
                            : 'Zoom out to Hubble wide field'
                        : locale === 'pt'
                          ? 'Ampliar no rastro do buraco negro'
                          : 'Zoom into the runaway black hole trail'
                }
                className="group relative aspect-video w-full cursor-zoom-in overflow-hidden border border-gridline bg-[#04060A]"
                style={{ cursor: zoomed ? 'zoom-out' : 'zoom-in' }}
            >
                <img
                    src={imageUrl}
                    alt={alt}
                    className="h-full w-full object-cover transition-transform duration-1800 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:duration-0"
                    style={{
                        transformOrigin: `${FOCUS_X}% ${FOCUS_Y}%`,
                        transform: zoomed ? `scale(${ZOOM_SCALE})` : 'scale(1)',
                    }}
                />

                {/* Mira no campo aberto indicando onde a câmera vai dar zoom */}
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 border border-dashed border-emerald/85 transition-opacity duration-500 ${
                        !zoomed && showAnnotations ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                        left: `${FOCUS_X}%`,
                        top: `${FOCUS_Y}%`,
                        width: '10%',
                        height: '17%',
                    }}
                >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#04060A]/85 px-1.5 py-0.5 font-mono text-[10px] text-emerald">
                        {locale === 'pt' ? 'ALVO · RCP 28' : 'TARGET · RCP 28'}
                    </span>
                </div>

                {/* Marcações que surgem após o zoom de 4.5x */}
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                        zoomed && showAnnotations ? 'opacity-100 delay-700' : 'opacity-0 delay-0'
                    }`}
                >
                    {/* Ponta superior direita: Galáxia hospedeira RCP 28 */}
                    <div
                        className="absolute flex items-center gap-2"
                        style={{ left: '53.5%', top: '34.5%' }}
                    >
                        <span className="h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber bg-amber/15" />
                        <span className="-translate-y-1/2 border border-amber/50 bg-[#04060A]/85 px-2 py-0.5 font-mono text-[10px] text-amber backdrop-blur-xs">
                            {locale === 'pt' ? 'Galáxia hospedeira (RCP 28)' : 'Host galaxy (RCP 28)'}
                        </span>
                    </div>

                    {/* Ponta inferior esquerda: Frente de choque / buraco negro fugitivo */}
                    <div
                        className="absolute flex -translate-x-full items-center gap-2"
                        style={{ left: '39.5%', top: '71.5%' }}
                    >
                        <span className="-translate-y-1/2 border border-sky-400/50 bg-[#04060A]/85 px-2 py-0.5 font-mono text-[10px] text-sky-300 backdrop-blur-xs">
                            {locale === 'pt'
                                ? 'Ponta do rastro (~200 mil anos-luz)'
                                : 'Tip of the wake (~200,000 ly)'}
                        </span>
                        <span className="h-3 w-3 translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400 bg-sky-400/15" />
                    </div>
                </div>

                {/* Badge discreto de instrumento no canto superior esquerdo */}
                <div className="pointer-events-none absolute left-3 top-3 border border-gridline bg-[#06080D]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-starlight/85 backdrop-blur-xs">
                    HUBBLE ACS · F606W / F814W · {zoomed ? `${ZOOM_SCALE.toFixed(1)}×` : '1.0×'}
                </div>
            </div>

            {/* Controles da lupa */}
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setZoomed(false)}
                        className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                            !zoomed
                                ? 'border-emerald bg-emerald font-bold text-chamber'
                                : 'border-gridline text-starlight/70 hover:text-starlight'
                        }`}
                    >
                        {locale === 'pt' ? 'Campo aberto (1×)' : 'Wide field (1×)'}
                    </button>

                    <button
                        type="button"
                        onClick={() => setZoomed(true)}
                        className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                            zoomed
                                ? 'border-emerald bg-emerald font-bold text-chamber'
                                : 'border-gridline text-starlight/70 hover:text-starlight'
                        }`}
                    >
                        {locale === 'pt' ? 'Zoom no rastro (4,5×)' : 'Zoom on trail (4.5×)'}
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => setShowAnnotations((prev) => !prev)}
                    className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                        showAnnotations
                            ? 'border-emerald/70 text-emerald'
                            : 'border-gridline text-starlight/50 hover:text-starlight'
                    }`}
                >
                    {locale === 'pt' ? 'Anotações' : 'Annotations'}
                </button>
            </div>
        </div>
    );
}