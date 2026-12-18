import { useState, type SyntheticEvent } from 'react';
import type { Locale } from '../../lib/i18n';
import type { CelestialObjectType } from '../../types/domain';

export interface SimbadLookupResult {
    query: string;
    main_id: string;
    catalog_id: string;
    suggested_name: string | null;
    suggested_slug: string;
    object_type: CelestialObjectType;
    simbad_otype: string | null;
    ra_deg: number;
    dec_deg: number;
    apparent_magnitude: number | null;
    spectral_class: string | null;
    constellation: string | null;
    distance_ly: number | null;
    distance_label: { pt: string; en: string } | null;
    parallax_mas: number | null;
}

interface SimbadLookupBarProps {
    locale: Locale;
    initialQuery?: string;
    onResolved: (result: SimbadLookupResult) => void;
}

export default function SimbadLookupBar({
    locale,
    initialQuery = '',
    onResolved,
}: SimbadLookupBarProps) {
    const [query, setQuery] = useState(initialQuery);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastResult, setLastResult] = useState<SimbadLookupResult | null>(null);

    const handleLookup = async (event: SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmed = query.trim();
        if (!trimmed || loading) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `/studio/simbad/lookup?q=${encodeURIComponent(trimmed)}`,
                {
                    headers: {
                        Accept: 'application/json',
                    },
                },
            );

            const payload = await response.json().catch(() => null);

            if (!response.ok) {
                setLastResult(null);
                setError(
                    payload?.message ??
                        (locale === 'pt'
                            ? 'Não foi possível consultar o SIMBAD agora'
                            : 'Could not query SIMBAD right now'),
                );
                return;
            }

            const resolved = payload as SimbadLookupResult;
            setLastResult(resolved);
            onResolved(resolved);
        } catch {
            setLastResult(null);
            setError(
                locale === 'pt'
                    ? 'Erro de rede ao consultar o SIMBAD'
                    : 'Network error while querying SIMBAD',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            data-surface="darkroom"
            className="mt-8 border-2 border-ink bg-chamber p-5 text-starlight shadow-brutal-sm"
        >
            <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald">
                    CDS · SIMBAD / Sesame
                </p>
                <h2 className="mt-1 font-display text-base font-bold text-starlight">
                    {locale === 'pt'
                        ? 'Preencher dados astronômicos automaticamente'
                        : 'Auto-fill astronomical data'}
                </h2>
                <p className="mt-1 font-mono text-xs text-starlight/65">
                    {locale === 'pt'
                        ? 'Digite qualquer código ou nome (Rigel, M104, NGC 2244, α Lyr) para puxar RA, DEC, magnitude, classe e paralaxe'
                        : 'Enter any catalog ID or name (Rigel, M104, NGC 2244, α Lyr) to pull RA, DEC, magnitude, class, and parallax'}
                </p>
            </div>

            <form onSubmit={handleLookup} className="mt-4 flex flex-col gap-2 sm:flex-row">
                <label htmlFor="simbad-query" className="sr-only">
                    {locale === 'pt' ? 'Identificador SIMBAD' : 'SIMBAD identifier'}
                </label>
                <input
                    id="simbad-query"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rigel, M104, NGC 2244, α Lyr..."
                    className="min-w-0 flex-1 border border-gridline bg-[#06080D] px-3 py-2 font-mono text-xs text-starlight placeholder:text-starlight/40 focus:border-emerald focus:outline-none"
                />
                <button
                    type="submit"
                    disabled={loading || query.trim() === ''}
                    className="shrink-0 cursor-pointer border border-emerald bg-emerald px-4 py-2 font-mono text-xs font-bold text-chamber transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? locale === 'pt'
                            ? 'Buscando...'
                            : 'Looking up...'
                        : locale === 'pt'
                          ? 'Buscar no SIMBAD'
                          : 'Lookup SIMBAD'}
                </button>
            </form>

            {error && (
                <p className="mt-3 border border-raspberry/60 bg-raspberry/10 px-3 py-2 font-mono text-xs text-raspberry">
                    {error}
                </p>
            )}

            {lastResult && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border border-emerald/40 bg-[#06080D] px-3 py-2 font-mono text-[11px] text-emerald">
                    <span className="font-semibold">✓ {lastResult.main_id}</span>
                    {lastResult.simbad_otype && (
                        <span className="text-starlight/70">otype: {lastResult.simbad_otype}</span>
                    )}
                    <span className="text-starlight/80">
                        RA {lastResult.ra_deg}° · DEC {lastResult.dec_deg}°
                    </span>
                    {lastResult.apparent_magnitude !== null && (
                        <span className="text-starlight/80">
                            V = {lastResult.apparent_magnitude}
                        </span>
                    )}
                    {lastResult.spectral_class && (
                        <span className="text-starlight/80">{lastResult.spectral_class}</span>
                    )}
                    {lastResult.distance_ly !== null && (
                        <span className="text-starlight/80">
                            {lastResult.distance_label?.[locale]}
                        </span>
                    )}
                </div>
            )}
        </section>
    );
}