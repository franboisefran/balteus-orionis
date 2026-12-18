<?php

declare(strict_types=1);

namespace App\Services;

use App\Enums\CelestialObjectType;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use RuntimeException;

class SimbadLookupService
{
    private const MIRRORS = [
        'https://simbad.cds.unistra.fr',
        'https://simbad.harvard.edu',
    ];

    private const MIRROR_CACHE_KEY = 'balteus:simbad:preferred_mirror';

    private const BAYER_GREEK = [
        'alf' => 'α',
        'bet' => 'β',
        'gam' => 'γ',
        'del' => 'δ',
        'eps' => 'ε',
        'zet' => 'ζ',
        'eta' => 'η',
        'tet' => 'θ',
        'iot' => 'ι',
        'kap' => 'κ',
        'lam' => 'λ',
        'mu.' => 'μ',
        'nu.' => 'ν',
        'ksi' => 'ξ',
        'omi' => 'ο',
        'pi.' => 'π',
        'rho' => 'ρ',
        'sig' => 'σ',
        'tau' => 'τ',
        'ups' => 'υ',
        'phi' => 'φ',
        'chi' => 'χ',
        'psi' => 'ψ',
        'ome' => 'ω',
    ];

    private const GREEK_TO_SIMBAD = [
        'α' => 'alf', 'alpha' => 'alf',
        'β' => 'bet', 'beta' => 'bet',
        'γ' => 'gam', 'gamma' => 'gam',
        'δ' => 'del', 'delta' => 'del',
        'ε' => 'eps', 'epsilon' => 'eps',
        'ζ' => 'zet', 'zeta' => 'zet',
        'η' => 'eta', 'eta' => 'eta',
        'θ' => 'tet', 'theta' => 'tet',
        'ι' => 'iot', 'iota' => 'iot',
        'κ' => 'kap', 'kappa' => 'kap',
        'λ' => 'lam', 'lambda' => 'lam',
        'μ' => 'mu.', 'mu' => 'mu.',
        'ν' => 'nu.', 'nu' => 'nu.',
        'ξ' => 'ksi', 'xi' => 'ksi',
        'ο' => 'omi', 'omicron' => 'omi',
        'π' => 'pi.', 'pi' => 'pi.',
        'ρ' => 'rho', 'rho' => 'rho',
        'σ' => 'sig', 'sigma' => 'sig',
        'τ' => 'tau', 'tau' => 'tau',
        'υ' => 'ups', 'upsilon' => 'ups',
        'φ' => 'phi', 'phi' => 'phi',
        'χ' => 'chi', 'chi' => 'chi',
        'ψ' => 'psi', 'psi' => 'psi',
        'ω' => 'ome', 'omega' => 'ome',
    ];

    private const CONSTELLATION_ABBR = [
        'And' => 'Andromeda',
        'Ant' => 'Antlia',
        'Aps' => 'Apus',
        'Aqr' => 'Aquarius',
        'Aql' => 'Aquila',
        'Ara' => 'Ara',
        'Ari' => 'Aries',
        'Aur' => 'Auriga',
        'Boo' => 'Boötes',
        'Cae' => 'Caelum',
        'Cam' => 'Camelopardalis',
        'Cnc' => 'Cancer',
        'CVn' => 'Canes Venatici',
        'CMa' => 'Canis Major',
        'CMi' => 'Canis Minor',
        'Cap' => 'Capricornus',
        'Car' => 'Carina',
        'Cas' => 'Cassiopeia',
        'Cen' => 'Centaurus',
        'Cep' => 'Cepheus',
        'Cet' => 'Cetus',
        'Cha' => 'Chamaeleon',
        'Cir' => 'Circinus',
        'Col' => 'Columba',
        'Com' => 'Coma Berenices',
        'CrA' => 'Corona Australis',
        'CrB' => 'Corona Borealis',
        'Crv' => 'Corvus',
        'Crt' => 'Crater',
        'Cru' => 'Crux',
        'Cyg' => 'Cygnus',
        'Del' => 'Delphinus',
        'Dor' => 'Dorado',
        'Dra' => 'Draco',
        'Equ' => 'Equuleus',
        'Eri' => 'Eridanus',
        'For' => 'Fornax',
        'Gem' => 'Gemini',
        'Gru' => 'Grus',
        'Her' => 'Hercules',
        'Hor' => 'Horologium',
        'Hya' => 'Hydra',
        'Hyi' => 'Hydrus',
        'Ind' => 'Indus',
        'Lac' => 'Lacerta',
        'Leo' => 'Leo',
        'LMi' => 'Leo Minor',
        'Lep' => 'Lepus',
        'Lib' => 'Libra',
        'Lup' => 'Lupus',
        'Lyn' => 'Lynx',
        'Lyr' => 'Lyra',
        'Men' => 'Mensa',
        'Mic' => 'Microscopium',
        'Mon' => 'Monoceros',
        'Mus' => 'Musca',
        'Nor' => 'Norma',
        'Oct' => 'Octans',
        'Oph' => 'Ophiuchus',
        'Ori' => 'Orion',
        'Pav' => 'Pavo',
        'Peg' => 'Pegasus',
        'Per' => 'Perseus',
        'Phe' => 'Phoenix',
        'Pic' => 'Pictor',
        'Psc' => 'Pisces',
        'PsA' => 'Piscis Austrinus',
        'Pup' => 'Puppis',
        'Pyx' => 'Pyxis',
        'Ret' => 'Reticulum',
        'Sge' => 'Sagitta',
        'Sgr' => 'Sagittarius',
        'Sco' => 'Scorpius',
        'Scl' => 'Sculptor',
        'Sct' => 'Scutum',
        'Ser' => 'Serpens',
        'Sex' => 'Sextans',
        'Tau' => 'Taurus',
        'Tel' => 'Telescopium',
        'Tri' => 'Triangulum',
        'TrA' => 'Triangulum Australe',
        'Tuc' => 'Tucana',
        'UMa' => 'Ursa Major',
        'UMi' => 'Ursa Minor',
        'Vel' => 'Vela',
        'Vir' => 'Virgo',
        'Vol' => 'Volans',
        'Vul' => 'Vulpecula',
    ];

    /**
     * @return array{
     *     query: string,
     *     main_id: string,
     *     catalog_id: string,
     *     suggested_name: string|null,
     *     suggested_slug: string,
     *     object_type: string,
     *     simbad_otype: string|null,
     *     ra_deg: float,
     *     dec_deg: float,
     *     apparent_magnitude: float|null,
     *     spectral_class: string|null,
     *     constellation: string|null,
     *     distance_ly: float|null,
     *     distance_label: array{pt: string, en: string}|null,
     *     parallax_mas: float|null
     * }|null
     */
    public function lookup(string $rawQuery): ?array
    {
        $query = trim((string) preg_replace('/\s+/', ' ', $rawQuery));
        if ($query === '') {
            return null;
        }

        $record = $this->lookupViaTap($query) ?? $this->lookupViaSimScript($query);
        if ($record === null || $record['ra_deg'] === null || $record['dec_deg'] === null) {
            return null;
        }

        $mainId = $record['main_id'] ?? $query;
        $simbadOtype = $record['otype'];
        $objectType = $this->mapObjectType($simbadOtype);
        $spectralClass = $record['spectral_class'];
        $magnitude = $record['mag_v'];
        $parallax = $record['plx_value'];
        $parallaxErr = $record['plx_err'];

        $distanceLy = $this->parallaxToLightYears($parallax, $parallaxErr, $objectType);
        $catalogId = $this->formatCatalogId($mainId, $query);
        $suggestedName = $this->suggestName($mainId, $query);
        $constellation = $this->extractConstellation($mainId);

        $startsWithGreek = preg_match('/^[α-ω]/u', $catalogId) === 1;
        $slugSeed = match (true) {
            $startsWithGreek && $suggestedName !== null => $suggestedName,
            $suggestedName !== null && strcasecmp($suggestedName, $catalogId) !== 0 => "{$catalogId} {$suggestedName}",
            default => $catalogId,
        };

        return [
            'query' => $query,
            'main_id' => $mainId,
            'catalog_id' => $catalogId,
            'suggested_name' => $suggestedName,
            'suggested_slug' => Str::slug($slugSeed),
            'object_type' => $objectType->value,
            'simbad_otype' => $simbadOtype,
            'ra_deg' => round($record['ra_deg'], 4),
            'dec_deg' => round($record['dec_deg'], 4),
            'apparent_magnitude' => $magnitude !== null ? round($magnitude, 2) : null,
            'spectral_class' => $spectralClass !== null && trim($spectralClass) !== ''
                ? trim($spectralClass)
                : null,
            'constellation' => $constellation,
            'distance_ly' => $distanceLy,
            'distance_label' => $distanceLy !== null ? $this->formatDistanceLabel($distanceLy) : null,
            'parallax_mas' => $parallax !== null ? round($parallax, 3) : null,
        ];
    }

    /**
     * @return array{
     *     main_id: string|null,
     *     ra_deg: float|null,
     *     dec_deg: float|null,
     *     otype: string|null,
     *     spectral_class: string|null,
     *     plx_value: float|null,
     *     plx_err: float|null,
     *     mag_v: float|null
     * }|null
     */
    private function lookupViaTap(string $query): ?array
    {
        $candidates = $this->buildIdentifierCandidates($query);
        $inList = implode(', ', array_map(
            static fn (string $id): string => "'".str_replace("'", "''", $id)."'",
            $candidates,
        ));

        $adql = 'SELECT TOP 1 b.main_id, b.ra, b.dec, b.otype, b.sp_type, b.morph_type, b.plx_value, b.plx_err, af.V AS mag_v '
            .'FROM ident AS i '
            .'JOIN basic AS b ON b.oid = i.oidref '
            .'LEFT JOIN allfluxes AS af ON af.oidref = b.oid '
            ."WHERE i.id IN ({$inList})";

        $json = $this->postTapQuery($adql);
        if ($json === null || empty($json['data'][0]) || empty($json['metadata'])) {
            return null;
        }

        $columns = [];
        foreach ($json['metadata'] as $index => $meta) {
            if (is_array($meta) && isset($meta['name'])) {
                $columns[strtolower((string) $meta['name'])] = $index;
            }
        }

        $row = $json['data'][0];
        $pick = static fn (string $col): mixed => isset($columns[$col]) ? ($row[$columns[$col]] ?? null) : null;

        $spType = $pick('sp_type');
        $morphType = $pick('morph_type');
        $spectralClass = is_string($spType) && trim($spType) !== ''
            ? trim($spType)
            : (is_string($morphType) && trim($morphType) !== '' ? trim($morphType) : null);

        return [
            'main_id' => is_string($pick('main_id')) ? trim($pick('main_id')) : null,
            'ra_deg' => is_numeric($pick('ra')) ? (float) $pick('ra') : null,
            'dec_deg' => is_numeric($pick('dec')) ? (float) $pick('dec') : null,
            'otype' => is_string($pick('otype')) ? trim($pick('otype')) : null,
            'spectral_class' => $spectralClass,
            'plx_value' => is_numeric($pick('plx_value')) ? (float) $pick('plx_value') : null,
            'plx_err' => is_numeric($pick('plx_err')) ? (float) $pick('plx_err') : null,
            'mag_v' => is_numeric($pick('mag_v')) ? (float) $pick('mag_v') : null,
        ];
    }

    /**
     * Fallback nativo via SIMBAD sim-script para apelidos que não bateram na lista de candidatos do TAP.
     *
     * @return array{
     *     main_id: string|null,
     *     ra_deg: float|null,
     *     dec_deg: float|null,
     *     otype: string|null,
     *     spectral_class: string|null,
     *     plx_value: float|null,
     *     plx_err: float|null,
     *     mag_v: float|null
     * }|null
     */
    private function lookupViaSimScript(string $query): ?array
    {
        $safeQuery = trim((string) preg_replace('/[\r\n"\';]/', ' ', $query));
        if ($safeQuery === '') {
            return null;
        }

        $script = implode("\n", [
            'output console=off script=off',
            'format object "%IDLIST(1)|%COO(d;A)|%COO(d;D)|%OTYPE(S)|%SP(S)|%MT(M)|%FLUXLIST(V;F)|%PLX(V)|%PLX(E)"',
            "query id {$safeQuery}",
        ]);

        foreach ($this->orderedMirrors() as $mirror) {
            try {
                $response = Http::timeout(10)
                    ->asForm()
                    ->withHeaders(['User-Agent' => 'BalteusOrionis/1.0'])
                    ->post("{$mirror}/simbad/sim-script", ['script' => $script]);
            } catch (\Throwable) {
                continue;
            }

            if (! $response->successful()) {
                continue;
            }

            $body = $response->body();
            if (! str_contains($body, '::data::')) {
                return null;
            }

            $dataSection = trim((string) Str::after($body, '::data::'));
            $firstLine = trim(strtok($dataSection, "\r\n") ?: '');
            if ($firstLine === '' || ! str_contains($firstLine, '|')) {
                return null;
            }

            $parts = array_map('trim', explode('|', $firstLine));
            if (count($parts) < 9 || ! is_numeric($parts[1]) || ! is_numeric($parts[2])) {
                return null;
            }

            $clean = static fn (string $v): ?string => ($v === '' || $v === '~') ? null : $v;
            $toFloat = static fn (string $v): ?float => is_numeric($v) ? (float) $v : null;

            return [
                'main_id' => $clean($parts[0]),
                'ra_deg' => (float) $parts[1],
                'dec_deg' => (float) $parts[2],
                'otype' => $clean($parts[3]),
                'spectral_class' => $clean($parts[4]) ?? $clean($parts[5]),
                'mag_v' => $toFloat($parts[6]),
                'plx_value' => $toFloat($parts[7]),
                'plx_err' => $toFloat($parts[8]),
            ];
        }

        return null;
    }

    /** @return array<string, mixed>|null */
    private function postTapQuery(string $adql): ?array
    {
        $anyResponded = false;
        $lastError = null;

        foreach ($this->orderedMirrors() as $mirror) {
            try {
                $response = Http::timeout(10)
                    ->asForm()
                    ->withHeaders([
                        'User-Agent' => 'BalteusOrionis/1.0',
                        'Accept' => 'application/json',
                    ])
                    ->post("{$mirror}/simbad/sim-tap/sync", [
                        'request' => 'doQuery',
                        'lang' => 'adql',
                        'format' => 'json',
                        'query' => $adql,
                    ]);
            } catch (\Throwable $e) {
                $lastError = $e;

                continue;
            }

            if (! $response->successful()) {
                continue;
            }

            $json = $response->json();
            if (! is_array($json) || ! array_key_exists('data', $json)) {
                continue;
            }

            $anyResponded = true;
            Cache::put(self::MIRROR_CACHE_KEY, $mirror, now()->addMinutes(10));

            return $json;
        }

        if (! $anyResponded) {
            throw new RuntimeException(
                'Os servidores do SIMBAD (CDS e Harvard) estão indisponíveis no momento.',
                0,
                $lastError,
            );
        }

        return null;
    }

    /** @return list<string> */
    private function orderedMirrors(): array
    {
        $preferred = Cache::get(self::MIRROR_CACHE_KEY);
        if (! is_string($preferred) || ! in_array($preferred, self::MIRRORS, true)) {
            return self::MIRRORS;
        }

        return [
            $preferred,
            ...array_values(array_filter(self::MIRRORS, static fn (string $m): bool => $m !== $preferred)),
        ];
    }

    /** @return list<string> */
    private function buildIdentifierCandidates(string $query): array
    {
        $candidates = [$query];
        $title = Str::title($query);

        $candidates[] = "NAME {$query}";
        if ($title !== $query) {
            $candidates[] = $title;
            $candidates[] = "NAME {$title}";
        }

        $candidates[] = "* {$query}";
        $candidates[] = "** {$query}";
        $candidates[] = "V* {$query}";

        // Messier: M1 / M42 / M104 -> "M   1", "M  42", "M 104", "M 42"
        if (preg_match('/^M\s*(\d+)([A-Za-z]?)$/i', $query, $m) === 1) {
            $num = $m[1];
            $suffix = strtoupper($m[2]);
            $candidates[] = "M {$num}{$suffix}";
            $candidates[] = "M  {$num}{$suffix}";
            $candidates[] = "M   {$num}{$suffix}";
        }

        // NGC / IC / HD / HIP / HR / Barnard
        if (preg_match('/^(NGC|IC|HD|HIP|HR|Barnard)\s*(\d+[A-Za-z]?)$/i', $query, $m) === 1) {
            $prefix = strcasecmp($m[1], 'Barnard') === 0 ? 'Barnard' : strtoupper($m[1]);
            $num = $m[2];
            $candidates[] = "{$prefix} {$num}";
            $candidates[] = "{$prefix}  {$num}";
            $candidates[] = "{$prefix}   {$num}";
        }

        // Designações de Bayer: "α Lyr", "alpha Ori", "β Ori", "alf Lyr"
        if (preg_match('/^([α-ω]|[A-Za-z]{2,7}\.?)\s*(\d*)\s+([A-Za-z]{3})$/u', $query, $m) === 1) {
            $letterKey = mb_strtolower($m[1]);
            $simbadGreek = self::GREEK_TO_SIMBAD[$letterKey]
                ?? (isset(self::BAYER_GREEK[$letterKey]) ? $letterKey : null);

            if ($simbadGreek !== null) {
                $num = $m[2];
                $const = $this->normalizeConstellationAbbr($m[3]);
                $base = "{$simbadGreek}{$num} {$const}";
                $candidates[] = "* {$base}";
                $candidates[] = "** {$base}";
                $candidates[] = "V* {$base}";
                $candidates[] = $base;
            }
        }

        return array_values(array_unique($candidates));
    }

    private function normalizeConstellationAbbr(string $abbr): string
    {
        foreach (array_keys(self::CONSTELLATION_ABBR) as $canonical) {
            if (strcasecmp($canonical, $abbr) === 0) {
                return $canonical;
            }
        }

        return ucfirst(strtolower($abbr));
    }

    private function mapObjectType(?string $otype): CelestialObjectType
    {
        if ($otype === null || trim($otype) === '') {
            return CelestialObjectType::Star;
        }

        $code = trim($otype);
        $lower = strtolower($code);

        if (in_array($code, ['SNR', 'SNR?'], true) || str_contains($lower, 'supernovaremnant')) {
            return CelestialObjectType::SupernovaRemnant;
        }

        if (in_array($code, ['BH', 'BH?'], true) || str_contains($lower, 'blackhole')) {
            return CelestialObjectType::BlackHole;
        }

        if (in_array($code, ['QSO', 'QSO?', 'Bla', 'BLL'], true) || str_contains($lower, 'quasar')) {
            return CelestialObjectType::Quasar;
        }

        $galaxyCodes = [
            'G', 'GiC', 'GiG', 'GiP', 'BiC', 'IG', 'PaG', 'rG', 'H2G', 'LSB',
            'AGN', 'AG?', 'Sy1', 'Sy2', 'SyG', 'LIN', 'BCl', 'EmG', 'SBG',
        ];
        if (in_array($code, $galaxyCodes, true) || str_contains($lower, 'galaxy')) {
            return CelestialObjectType::Galaxy;
        }

        $clusterCodes = ['OpC', 'GlC', 'Cl*', 'As*', 'St*', 'MGr'];
        if (in_array($code, $clusterCodes, true) || str_contains($lower, 'cluster')) {
            return CelestialObjectType::StarCluster;
        }

        $nebulaCodes = ['Neb', 'HII', 'PN', 'PN?', 'RNe', 'DNe', 'Cld', 'MoC', 'SFR', 'HH', 'ISM', 'GNe', 'BNe'];
        if (in_array($code, $nebulaCodes, true) || str_contains($lower, 'nebula') || str_contains($lower, 'cloud')) {
            return CelestialObjectType::Nebula;
        }

        $systemCodes = ['**', 'SB*', 'EB*', 'Sy*', 'Al*', 'bL*', 'WU*'];
        if (in_array($code, $systemCodes, true) || str_contains($lower, 'binary') || str_contains($lower, 'double')) {
            return CelestialObjectType::StarSystem;
        }

        return CelestialObjectType::Star;
    }

    private function parallaxToLightYears(
        ?float $plxMas,
        ?float $plxErr,
        CelestialObjectType $type,
    ): ?float {
        if ($type === CelestialObjectType::Galaxy || $plxMas === null || $plxMas < 0.2) {
            return null;
        }

        if ($plxErr !== null && $plxErr > 0 && ($plxMas / $plxErr) < 3.0) {
            return null;
        }

        $distanceLy = (1000.0 / $plxMas) * 3.26156;

        return $distanceLy < 100
            ? round($distanceLy, 1)
            : round($distanceLy);
    }

    /** @return array{pt: string, en: string} */
    private function formatDistanceLabel(float $distanceLy): array
    {
        $decimals = $distanceLy < 100 && fmod($distanceLy, 1.0) !== 0.0 ? 1 : 0;

        return [
            'pt' => '~'.number_format($distanceLy, $decimals, ',', '.').' anos-luz',
            'en' => '~'.number_format($distanceLy, $decimals, '.', ',').' light-years',
        ];
    }

    private function formatCatalogId(string $mainId, string $fallbackQuery): string
    {
        $clean = trim((string) preg_replace('/\s+/', ' ', $mainId));
        if ($clean === '') {
            return $fallbackQuery;
        }

        if (preg_match('/^M\s+(\d+[A-Z]?)$/i', $clean, $m) === 1) {
            return 'M'.strtoupper($m[1]);
        }

        if (preg_match('/^(?:\*+|V\*)\s+([a-z]{2,3}\.?)\s*(\d*)\s+([A-Za-z]{3})$/', $clean, $m) === 1) {
            $greek = self::BAYER_GREEK[strtolower($m[1])] ?? null;
            if ($greek !== null) {
                return trim("{$greek}{$m[2]} {$m[3]}");
            }
        }

        $clean = (string) preg_replace('/^(?:NAME|\*\*|\*|V\*)\s+/', '', $clean);

        return trim($clean) !== '' ? trim($clean) : $fallbackQuery;
    }

    private function suggestName(string $mainId, string $query): ?string
    {
        if (str_starts_with($mainId, 'NAME ')) {
            return trim(substr($mainId, 5));
        }

        $isCatalogCode = preg_match('/^(?:M|NGC|IC|HD|HIP|HR|Sh2|BD|CD|TYC|2MASS|PSR|Sgr)\s*[-+]?\d/i', $query) === 1
            || preg_match('/^[α-ω]\s+[A-Za-z]{3}$/u', $query) === 1;

        if (! $isCatalogCode && mb_strlen($query) >= 3) {
            return $query;
        }

        return null;
    }

    private function extractConstellation(string $mainId): ?string
    {
        if (preg_match('/\b([A-Za-z]{3})$/', trim($mainId), $m) !== 1) {
            return null;
        }

        return self::CONSTELLATION_ABBR[$m[1]] ?? null;
    }
}
