import { useState } from 'react';
import type { Locale } from '../../lib/i18n';
import type { CelestialObject, CelestialObjectType } from '../../types/domain';

interface PipelineCommandCardProps {
    object: CelestialObject;
    locale: Locale;
}

const DEFAULT_FOV: Record<CelestialObjectType, string> = {
    nebula: '0.6',
    supernova_remnant: '0.25',
    star: '0.35',
    star_system: '0.35',
    black_hole: '0.25',
    quasar: '0.15',
    galaxy: '0.6',
    star_cluster: '0.8',
    pulsar: '0.25',
    exoplanet: '0.35',
    galaxy_cluster: '0.8',
    white_dwarf: '0.35',
    brown_dwarf: '0.35',
    solar_body: '0.5',
};

function shellQuote(value: string): string {
    return `'${value.replace(/'/g, "'\\''")}'`;
}

export default function PipelineCommandCard({ object, locale }: PipelineCommandCardProps) {
    const [fov, setFov] = useState(DEFAULT_FOV[object.object_type] ?? '0.5');
    const [copied, setCopied] = useState(false);

    const hasCoords = object.ra_deg !== null && object.dec_deg !== null;

    const pipelineArgs = [
        `--slug ${shellQuote(object.slug)}`,
        `--query ${shellQuote(object.catalog_id)}`,
        `--fov ${fov || '0.5'}`,
        ...(hasCoords
            ? [`--ra ${object.ra_deg}`, `--dec ${object.dec_deg}`, '--skip-simbad']
            : []),
    ].join(' ');

    const fullCommand = [
        `docker compose --profile pipeline run --rm pipeline python run.py ${pipelineArgs}`,
        `docker compose exec app php artisan balteus:import-pipeline ${object.slug}`,
    ].join('\n');

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(fullCommand);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section
            data-surface="darkroom"
            className="mt-10 border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal"
        >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald">
                        astro-pipeline ·{' '}
                        {locale === 'pt'
                            ? 'Gerar camadas FITS/HiPS'
                            : 'Generate FITS/HiPS layers'}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-starlight">
                        {locale === 'pt'
                            ? 'Comando pronto para processar este objeto'
                            : 'Ready-to-run command for this object'}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-starlight/65">
                        {hasCoords
                            ? locale === 'pt'
                                ? 'Usando RA/DEC cadastrados (pula consulta lenta no SIMBAD)'
                                : 'Using saved RA/DEC (skips slow SIMBAD lookup)'
                            : locale === 'pt'
                              ? 'Sem RA/DEC cadastrados — o pipeline vai resolver via SIMBAD'
                              : 'No RA/DEC saved — pipeline will resolve via SIMBAD'}
                    </p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                    <label htmlFor="pipeline-fov" className="text-starlight/70">
                        FOV (°):
                    </label>
                    <input
                        id="pipeline-fov"
                        type="number"
                        step="0.05"
                        min="0.05"
                        max="10"
                        value={fov}
                        onChange={(e) => setFov(e.target.value)}
                        className="w-20 border border-gridline bg-[#06080D] px-2 py-1 text-starlight focus:border-emerald focus:outline-none"
                    />
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="cursor-pointer border border-emerald bg-emerald px-3 py-1 font-semibold text-chamber transition-opacity hover:opacity-90"
                    >
                        {copied
                            ? locale === 'pt'
                                ? '✓ Copiado'
                                : '✓ Copied'
                            : locale === 'pt'
                              ? 'Copiar'
                              : 'Copy'}
                    </button>
                </div>
            </div>

            <pre className="mt-4 overflow-x-auto border border-gridline bg-[#06080D] p-4 font-mono text-xs leading-relaxed text-emerald/95">
                {fullCommand}
            </pre>
        </section>
    );
}