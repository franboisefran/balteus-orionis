import { pickLocale, type Locale } from '../../lib/i18n';
import type { SpectralLayer } from '../../types/domain';

export interface LayerFitsStats {
    mode?: string;
    width?: number;
    height?: number;
    pixel_scale_arcsec?: number | null;
    valid_fraction?: number;
    flux_min?: number;
    flux_median?: number;
    flux_max?: number;
    stretch_vmin?: number;
    stretch_vmax?: number;
}

export interface LayerTelemetry {
    key: string | null;
    fits_source_url: string | null;
    fits_stats: LayerFitsStats | null;
}

export interface PipelineTelemetry {
    pipeline_name: string;
    fov_deg: number | null;
    finished_at: string | null;
    layers: Record<string, LayerTelemetry>;
}

interface DarkroomTelemetryProps {
    activeLayer: SpectralLayer | null;
    telemetry: PipelineTelemetry | null;
    locale: Locale;
}

function formatFlux(value: number, locale: Locale): string {
    const abs = Math.abs(value);
    if (abs !== 0 && (abs < 0.001 || abs >= 1000)) {
        return value.toExponential(2);
    }
    return value.toLocaleString(locale === 'pt' ? 'pt-BR' : 'en-US', {
        maximumFractionDigits: 4,
    });
}

function formatProcessingMode(mode: string | undefined, locale: Locale): string {
    if (mode === 'scientific_2d_asinh') {
        return locale === 'pt' ? 'FITS 2D · Stretch Asinh' : '2D FITS · Asinh stretch';
    }
    if (mode === 'hips_color_png') {
        return locale === 'pt' ? 'HiPS RGB calibrado' : 'Calibrated HiPS RGB';
    }
    if (mode === 'rgb_cube') {
        return locale === 'pt' ? 'Cubo FITS RGB' : 'RGB FITS cube';
    }
    return mode ?? '—';
}

export default function DarkroomTelemetry({
    activeLayer,
    telemetry,
    locale,
}: DarkroomTelemetryProps) {
    const activeTelemetry = activeLayer ? (telemetry?.layers?.[activeLayer.image_path] ?? null) : null;
    const activeStats = activeTelemetry?.fits_stats ?? null;
    const numberLocale = locale === 'pt' ? 'pt-BR' : 'en-US';

    return (
        <aside className="flex flex-col justify-between gap-6 border border-gridline bg-chamber p-5 lg:col-span-4">
            {activeLayer ? (
                <>
                    <div>
                        <p className="font-mono text-xs text-emerald">
                            {activeLayer.mission}
                            {activeLayer.instrument ? ` · ${activeLayer.instrument}` : ''}
                        </p>

                        {activeLayer.wavelength_label && (
                            <p className="mt-1 font-mono text-xs text-starlight/60">
                                λ {activeLayer.wavelength_label}
                            </p>
                        )}

                        {activeLayer.description && (
                            <p className="mt-4 text-sm leading-relaxed text-starlight/80">
                                {pickLocale(activeLayer.description, locale)}
                            </p>
                        )}

                        {(telemetry || activeStats) && (
                            <div className="mt-5 border-t border-starlight/15 pt-4">
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-raspberry">
                                    {locale === 'pt' ? 'Telemetria FITS / HiPS' : 'FITS / HiPS Telemetry'}
                                </p>

                                <dl className="mt-3 space-y-2 font-mono text-[11px]">
                                    {activeStats?.mode && (
                                        <div className="flex justify-between gap-2">
                                            <dt className="text-starlight/50">Pipeline</dt>
                                            <dd className="text-right text-starlight/85">
                                                {formatProcessingMode(activeStats.mode, locale)}
                                            </dd>
                                        </div>
                                    )}

                                    {telemetry?.fov_deg !== null && telemetry?.fov_deg !== undefined && (
                                        <div className="flex justify-between gap-2">
                                            <dt className="text-starlight/50">
                                                {locale === 'pt' ? 'Campo (FOV)' : 'Field (FOV)'}
                                            </dt>
                                            <dd className="text-right text-starlight/85">
                                                {telemetry.fov_deg.toLocaleString(numberLocale)}°
                                            </dd>
                                        </div>
                                    )}

                                    {activeStats?.width && activeStats?.height && (
                                        <div className="flex justify-between gap-2">
                                            <dt className="text-starlight/50">
                                                {locale === 'pt' ? 'Matriz' : 'Matrix'}
                                            </dt>
                                            <dd className="text-right text-starlight/85">
                                                {activeStats.width}×{activeStats.height} px
                                            </dd>
                                        </div>
                                    )}

                                    {activeStats?.pixel_scale_arcsec !== null &&
                                        activeStats?.pixel_scale_arcsec !== undefined && (
                                            <div className="flex justify-between gap-2">
                                                <dt className="text-starlight/50">
                                                    {locale === 'pt' ? 'Escala' : 'Pixel scale'}
                                                </dt>
                                                <dd className="text-right text-emerald">
                                                    {activeStats.pixel_scale_arcsec.toLocaleString(numberLocale)}″/px
                                                </dd>
                                            </div>
                                        )}

                                    {activeStats?.flux_median !== undefined &&
                                        activeStats?.flux_max !== undefined && (
                                            <div className="flex justify-between gap-2">
                                                <dt className="text-starlight/50">
                                                    {locale === 'pt' ? 'Fluxo med / máx' : 'Flux med / max'}
                                                </dt>
                                                <dd className="text-right text-starlight/85">
                                                    {formatFlux(activeStats.flux_median, locale)} /{' '}
                                                    {formatFlux(activeStats.flux_max, locale)}
                                                </dd>
                                            </div>
                                        )}

                                    {activeStats?.valid_fraction !== undefined && (
                                        <div className="flex justify-between gap-2">
                                            <dt className="text-starlight/50">
                                                {locale === 'pt' ? 'Cobertura' : 'Coverage'}
                                            </dt>
                                            <dd className="text-right text-starlight/85">
                                                {Math.round(activeStats.valid_fraction * 100)}%
                                            </dd>
                                        </div>
                                    )}
                                </dl>

                                {activeTelemetry?.fits_source_url && (
                                    <a
                                        href={activeTelemetry.fits_source_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald underline decoration-emerald/40 underline-offset-4 hover:text-starlight"
                                    >
                                        <span>
                                            {locale === 'pt'
                                                ? 'Fonte científica CDS / hips2fits'
                                                : 'CDS / hips2fits scientific source'}
                                        </span>
                                        <span>↗</span>
                                    </a>
                                )}
                            </div>
                        )}
                    </div>

                    {activeLayer.credit && (
                        <p className="mt-auto border-t border-starlight/15 pt-3 font-mono text-[11px] leading-relaxed text-starlight/70">
                            {locale === 'pt' ? 'Crédito: ' : 'Credit: '}
                            {activeLayer.credit}
                        </p>
                    )}
                </>
            ) : (
                <div className="space-y-3 text-sm text-starlight/75">
                    <p className="font-mono text-xs text-amber">
                        {locale === 'pt' ? 'Status do pipeline' : 'Pipeline status'}
                    </p>
                    <p>
                        {locale === 'pt'
                            ? 'Os dados fotométricos e camadas FITS deste objeto serão integrados na próxima etapa via Astropy e Astroquery'
                            : 'Photometric data and FITS layers for this object will be integrated next via Astropy and Astroquery'}
                    </p>
                </div>
            )}
        </aside>
    );
}
