import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import AppLayout from '../Layouts/AppLayout';
import {
    formatConstellation,
    OBJECT_TYPE_LABELS,
    pickLocale,
    type Locale,
    type SharedPageProps,
} from '../lib/i18n';
import {
    formatLayerLabel,
    getMissionInsight,
    LIGHTBOX_PRESETS,
    SPECTRAL_BAND_META,
} from '../lib/spectralGuide';
import type { CelestialObject, CelestialObjectType, SpectralLayer } from '../types/domain';

interface LightboxProps {
    objects: CelestialObject[];
    initialTarget: string | null;
}

type LightboxMode = 'curtain' | 'grid' | 'blend';
type BlendComposite = 'normal' | 'screen' | 'lighten' | 'difference';

const TYPE_ORDER: CelestialObjectType[] = [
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

const BLEND_MODES: Array<{ id: BlendComposite; label: Record<Locale, string> }> = [
    { id: 'screen', label: { pt: 'Soma luminosa (Screen)', en: 'Screen blend' } },
    { id: 'normal', label: { pt: 'Opacidade normal', en: 'Normal opacity' } },
    { id: 'lighten', label: { pt: 'Máximo (Lighten)', en: 'Lighten' } },
    { id: 'difference', label: { pt: 'Diferença espectral', en: 'Spectral difference' } },
];

function pickDefaultPair(layers: SpectralLayer[]): [number, number] {
    if (layers.length === 0) return [0, 0];
    if (layers.length === 1) return [layers[0].id, layers[0].id];

    const optical = layers.find((l) => l.band === 'optical');
    const nonOptical =
        layers.find((l) => l.mission.toUpperCase().includes('WISE')) ??
        layers.find((l) => l.band === 'radio') ??
        layers.find((l) => l.band === 'infrared') ??
        layers.find((l) => l.id !== (optical?.id ?? layers[0].id));

    const first = optical ?? layers[0];
    const second = nonOptical ?? layers[1];

    return [first.id, second.id];
}

export default function Lightbox({ objects, initialTarget }: LightboxProps) {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const multiBandObjects = useMemo(
        () => objects.filter((obj) => (obj.spectral_layers?.length ?? 0) >= 2),
        [objects],
    );

    const defaultSlug = useMemo(() => {
        if (initialTarget && multiBandObjects.some((o) => o.slug === initialTarget)) {
            return initialTarget;
        }
        if (multiBandObjects.some((o) => o.slug === 'm42-orion-nebula')) {
            return 'm42-orion-nebula';
        }
        return multiBandObjects[0]?.slug ?? '';
    }, [multiBandObjects, initialTarget]);

    const [selectedSlug, setSelectedSlug] = useState<string>(defaultSlug);
    const [mode, setMode] = useState<LightboxMode>('curtain');
    const [splitPct, setSplitPct] = useState<number>(50);
    const [blendOpacity, setBlendOpacity] = useState<number>(60);
    const [blendMode, setBlendMode] = useState<BlendComposite>('screen');

    // Controles de placa de laboratório (CSS filters)
    const [inverted, setInverted] = useState<boolean>(false);
    const [contrast, setContrast] = useState<number>(100);
    const [brightness, setBrightness] = useState<number>(100);

    // Mira sincronizada no modo Grade
    const [crosshair, setCrosshair] = useState<{ x: number; y: number } | null>(null);

    const [draggingCurtain, setDraggingCurtain] = useState<boolean>(false);
    const curtainStageRef = useRef<HTMLDivElement | null>(null);

    const selectedObject = useMemo(
        () =>
            multiBandObjects.find((o) => o.slug === selectedSlug) ??
            multiBandObjects[0] ??
            null,
        [multiBandObjects, selectedSlug],
    );

    const layers = useMemo<SpectralLayer[]>(() => {
        if (!selectedObject?.spectral_layers) return [];
        return [...selectedObject.spectral_layers].sort(
            (a, b) => a.sort_order - b.sort_order || a.id - b.id,
        );
    }, [selectedObject]);

    const [layerAId, setLayerAId] = useState<number>(() => pickDefaultPair(layers)[0]);
    const [layerBId, setLayerBId] = useState<number>(() => pickDefaultPair(layers)[1]);

    // Sincroniza URL (?target=slug)
    useEffect(() => {
        if (!selectedSlug) return;
        const url = new URL(window.location.href);
        url.searchParams.set('target', selectedSlug);
        window.history.replaceState({}, '', url.toString());
    }, [selectedSlug]);

    const handleSelectObject = (slug: string) => {
        setSelectedSlug(slug);
        const nextObj = multiBandObjects.find((o) => o.slug === slug);
        const nextLayers = [...(nextObj?.spectral_layers ?? [])].sort(
            (a, b) => a.sort_order - b.sort_order || a.id - b.id,
        );
        const [a, b] = pickDefaultPair(nextLayers);
        setLayerAId(a);
        setLayerBId(b);
        setCrosshair(null);
    };

    const layerA = useMemo(
        () => layers.find((l) => l.id === layerAId) ?? layers[0] ?? null,
        [layers, layerAId],
    );

    const layerB = useMemo(
        () => layers.find((l) => l.id === layerBId) ?? layers[1] ?? layers[0] ?? null,
        [layers, layerBId],
    );

    const groupedObjects = useMemo(() => {
        const groups = new Map<CelestialObjectType, CelestialObject[]>();
        for (const obj of multiBandObjects) {
            const list = groups.get(obj.object_type) ?? [];
            list.push(obj);
            groups.set(obj.object_type, list);
        }
        return TYPE_ORDER.filter((type) => (groups.get(type)?.length ?? 0) > 0).map((type) => ({
            type,
            items: (groups.get(type) ?? []).sort((a, b) =>
                pickLocale(a.name, locale).localeCompare(
                    pickLocale(b.name, locale),
                    locale === 'pt' ? 'pt-BR' : 'en-US',
                ),
            ),
        }));
    }, [multiBandObjects, locale]);

    const availablePresets = useMemo(
        () =>
            LIGHTBOX_PRESETS.filter((preset) =>
                multiBandObjects.some((o) => o.slug === preset.slug),
            ),
        [multiBandObjects],
    );

    const imageFilter = useMemo(() => {
        const parts: string[] = [];
        if (inverted) parts.push('invert(1)');
        if (contrast !== 100) parts.push(`contrast(${contrast}%)`);
        if (brightness !== 100) parts.push(`brightness(${brightness}%)`);
        return parts.length > 0 ? parts.join(' ') : undefined;
    }, [inverted, contrast, brightness]);

    const hasLabAdjustments = inverted || contrast !== 100 || brightness !== 100;

    const resetLabAdjustments = () => {
        setInverted(false);
        setContrast(100);
        setBrightness(100);
    };

    const updateSplitFromClientX = (clientX: number) => {
        const el = curtainStageRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSplitPct(Math.max(2, Math.min(98, Math.round(pct * 10) / 10)));
    };

    const handleCurtainPointerDown = (e: PointerEvent<HTMLDivElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDraggingCurtain(true);
        updateSplitFromClientX(e.clientX);
    };

    const handleCurtainPointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!draggingCurtain) return;
        updateSplitFromClientX(e.clientX);
    };

    const handleCurtainPointerUp = (e: PointerEvent<HTMLDivElement>) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
        }
        setDraggingCurtain(false);
    };

    const handleTilePointerMove = (e: PointerEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        setCrosshair({ x, y });
    };

    const swapBands = () => {
        if (!layerA || !layerB) return;
        setLayerAId(layerB.id);
        setLayerBId(layerA.id);
    };

    if (!selectedObject || !layerA || !layerB) {
        return (
            <AppLayout>
                <Head
                    title={
                        locale === 'pt'
                            ? 'Mesa de luz multiespectral · Balteus Orionis'
                            : 'Multispectral Lightbox · Balteus Orionis'
                    }
                />
                <main className="mx-auto max-w-6xl px-6 py-16">
                    <div className="border-2 border-ink bg-paper p-8 text-center font-mono text-xs text-muted shadow-brutal-sm">
                        {locale === 'pt'
                            ? 'Nenhum objeto com 2 ou mais camadas espectrais publicado ainda'
                            : 'No objects with 2 or more spectral layers published yet'}
                    </div>
                </main>
            </AppLayout>
        );
    }

    const objectName = pickLocale(selectedObject.name, locale);

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Mesa de luz multiespectral · Balteus Orionis'
                        : 'Multispectral Lightbox · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                {/* Cabeçalho */}
                <header>
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.12em] text-cobalt shadow-brutal-sm">
                        <span>
                            {locale === 'pt'
                                ? 'INSTRUMENTO · MESA DE LUZ MULTIESPECTRAL'
                                : 'INSTRUMENT · MULTISPECTRAL LIGHTBOX'}
                        </span>
                    </div>

                    <h1 className="mt-5 font-editorial text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        {locale === 'pt'
                            ? 'Mesa de luz multiespectral'
                            : 'Multispectral Lightbox'}
                    </h1>

                    <p className="mt-3 text-pretty font-display text-lg font-semibold text-ink/85 sm:text-xl">
                        {locale === 'pt'
                            ? 'Compare o mesmo astro em óptico, infravermelho e rádio com cortina deslizante, mira sincronizada e fusão'
                            : 'Inspect the same target across optical, infrared, and radio using a split curtain, synced crosshair, and blend lab'}
                    </p>
                </header>

                {/* Seletor de astro + presets */}
                <section
                    aria-label={locale === 'pt' ? 'Alvo e atalhos' : 'Target and presets'}
                    className="mt-8 border-2 border-ink bg-paper p-5 shadow-brutal-sm"
                >
                    <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-5">
                            <label
                                htmlFor="lightbox-target"
                                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                            >
                                {locale === 'pt'
                                    ? `Alvo multiespectral (${multiBandObjects.length} disponíveis)`
                                    : `Multi-band target (${multiBandObjects.length} available)`}
                            </label>
                            <select
                                id="lightbox-target"
                                value={selectedObject.slug}
                                onChange={(e) => handleSelectObject(e.target.value)}
                                className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs font-semibold text-ink focus:border-cobalt focus:outline-none"
                            >
                                {groupedObjects.map((group) => (
                                    <optgroup
                                        key={group.type}
                                        label={pickLocale(OBJECT_TYPE_LABELS[group.type], locale)}
                                    >
                                        {group.items.map((item) => (
                                            <option key={item.slug} value={item.slug}>
                                                {pickLocale(item.name, locale)} ({item.catalog_id}) ·{' '}
                                                {item.spectral_layers?.length ?? 0}{' '}
                                                {locale === 'pt' ? 'bandas' : 'bands'}
                                            </option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>
                        </div>

                        <div className="lg:col-span-7">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                {locale === 'pt'
                                    ? 'Contrastes recomendados'
                                    : 'Recommended contrasts'}
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-2">
                                {availablePresets.map((preset) => {
                                    const active = selectedObject.slug === preset.slug;
                                    return (
                                        <button
                                            key={preset.slug}
                                            type="button"
                                            onClick={() => handleSelectObject(preset.slug)}
                                            title={preset.hint[locale]}
                                            className={`cursor-pointer border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                                                active
                                                    ? 'border-ink bg-ink font-semibold text-cream'
                                                    : 'border-ink/35 bg-cream text-ink hover:border-ink'
                                            }`}
                                        >
                                            {preset.label[locale]}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bancada Darkroom */}
                <section
                    data-surface="darkroom"
                    className="mt-8 border-2 border-ink bg-chamber p-5 text-starlight shadow-brutal-sm sm:p-6"
                >
                    {/* Topo da bancada: título do alvo + seletor de modo */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gridline pb-4">
                        <div>
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                <span className="border border-starlight/30 bg-[#06080D] px-2 py-0.5 font-bold text-starlight">
                                    {selectedObject.catalog_id}
                                </span>
                                <span className="text-emerald">
                                    {layers.length}{' '}
                                    {locale === 'pt' ? 'camadas registradas' : 'registered bands'}
                                </span>
                                {selectedObject.constellation && (
                                    <>
                                        <span className="text-starlight/35">·</span>
                                        <span className="text-starlight/70">
                                            {formatConstellation(
                                                selectedObject.constellation,
                                                locale,
                                            )}
                                        </span>
                                    </>
                                )}
                            </div>
                            <h2 className="mt-1.5 font-editorial text-2xl font-bold text-starlight sm:text-3xl">
                                {objectName}
                            </h2>
                        </div>

                        <div
                            role="group"
                            aria-label={locale === 'pt' ? 'Modo de visualização' : 'Inspection mode'}
                            className="inline-flex border border-gridline bg-[#06080D] font-mono text-xs"
                        >
                            {(
                                [
                                    { id: 'curtain', label: { pt: 'Cortina', en: 'Curtain' } },
                                    { id: 'grid', label: { pt: 'Grade + Mira', en: 'Synced Grid' } },
                                    { id: 'blend', label: { pt: 'Fusão', en: 'Blend' } },
                                ] as const
                            ).map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setMode(tab.id)}
                                    className={`cursor-pointer px-3 py-1.5 transition-colors ${
                                        mode === tab.id
                                            ? 'bg-emerald font-bold text-chamber'
                                            : 'text-starlight/75 hover:text-starlight'
                                    }`}
                                >
                                    {tab.label[locale]}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Seletores de Banda A e Banda B (para Cortina e Fusão) */}
                    {mode !== 'grid' && (
                        <div className="mt-5 grid items-end gap-3 md:grid-cols-[1fr_auto_1fr]">
                            <div>
                                <label
                                    htmlFor="band-a-select"
                                    className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-raspberry"
                                >
                                    <span className="inline-block h-2 w-2 rounded-full bg-raspberry" />
                                    {mode === 'curtain'
                                        ? locale === 'pt'
                                            ? 'Banda A (esquerda)'
                                            : 'Band A (left)'
                                        : locale === 'pt'
                                          ? 'Banda A (base)'
                                          : 'Band A (base)'}
                                </label>
                                <select
                                    id="band-a-select"
                                    value={layerA.id}
                                    onChange={(e) => setLayerAId(Number(e.target.value))}
                                    className="mt-1.5 w-full border border-gridline bg-[#06080D] px-3 py-2 font-mono text-xs text-starlight focus:border-raspberry focus:outline-none"
                                >
                                    {layers.map((layer) => (
                                        <option key={layer.id} value={layer.id}>
                                            {formatLayerLabel(layer, locale)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button
                                type="button"
                                onClick={swapBands}
                                title={locale === 'pt' ? 'Inverter bandas' : 'Swap bands'}
                                className="cursor-pointer self-end border border-gridline bg-[#06080D] px-3 py-2 font-mono text-xs font-bold text-starlight transition-colors hover:border-emerald hover:text-emerald"
                            >
                                ⇄
                            </button>

                            <div>
                                <label
                                    htmlFor="band-b-select"
                                    className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald"
                                >
                                    <span className="inline-block h-2 w-2 rounded-full bg-emerald" />
                                    {mode === 'curtain'
                                        ? locale === 'pt'
                                            ? 'Banda B (direita)'
                                            : 'Band B (right)'
                                        : locale === 'pt'
                                          ? 'Banda B (sobreposta)'
                                          : 'Band B (overlay)'}
                                </label>
                                <select
                                    id="band-b-select"
                                    value={layerB.id}
                                    onChange={(e) => setLayerBId(Number(e.target.value))}
                                    className="mt-1.5 w-full border border-gridline bg-[#06080D] px-3 py-2 font-mono text-xs text-starlight focus:border-emerald focus:outline-none"
                                >
                                    {layers.map((layer) => (
                                        <option key={layer.id} value={layer.id}>
                                            {formatLayerLabel(layer, locale)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Palco visual conforme o modo */}
                    <div className="mt-6">
                        {mode === 'curtain' && (
                            <div>
                                <div
                                    ref={curtainStageRef}
                                    onPointerDown={handleCurtainPointerDown}
                                    onPointerMove={handleCurtainPointerMove}
                                    onPointerUp={handleCurtainPointerUp}
                                    onPointerCancel={handleCurtainPointerUp}
                                    className="relative mx-auto aspect-square w-full max-w-135 cursor-ew-resize touch-none overflow-hidden border border-gridline bg-[#06080D] select-none"
                                >
                                    {/* Camada B (direita / fundo) */}
                                    <img
                                        src={layerB.image_path}
                                        alt={`${objectName} — ${formatLayerLabel(layerB, locale)}`}
                                        draggable={false}
                                        style={{ filter: imageFilter }}
                                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                                    />

                                    {/* Camada A (esquerda / recortada pela cortina) */}
                                    <img
                                        src={layerA.image_path}
                                        alt={`${objectName} — ${formatLayerLabel(layerA, locale)}`}
                                        draggable={false}
                                        style={{
                                            filter: imageFilter,
                                            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                                        }}
                                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                                    />

                                    {/* Etiquetas flutuantes */}
                                    <span className="pointer-events-none absolute top-3 left-3 border border-raspberry/70 bg-[#06080D]/85 px-2.5 py-1 font-mono text-[11px] font-bold text-starlight">
                                        A · {layerA.mission} ·{' '}
                                        {SPECTRAL_BAND_META[layerA.band].label[locale]}
                                    </span>
                                    <span className="pointer-events-none absolute top-3 right-3 border border-emerald/70 bg-[#06080D]/85 px-2.5 py-1 font-mono text-[11px] font-bold text-starlight">
                                        B · {layerB.mission} ·{' '}
                                        {SPECTRAL_BAND_META[layerB.band].label[locale]}
                                    </span>

                                    {/* Linha e alça da cortina */}
                                    <div
                                        aria-hidden="true"
                                        style={{ left: `${splitPct}%` }}
                                        className="pointer-events-none absolute top-0 bottom-0 w-0.5 -translate-x-1/2 bg-starlight shadow-[0_0_12px_rgba(255,255,255,0.65)]"
                                    >
                                        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-starlight bg-[#06080D] font-mono text-xs font-bold text-emerald">
                                            ⇄
                                        </div>
                                    </div>
                                </div>

                                {/* Slider acessível de precisão */}
                                <div className="mx-auto mt-4 flex max-w-135 items-center gap-3 font-mono text-[11px] text-starlight/75">
                                    <span className="text-raspberry">A</span>
                                    <input
                                        type="range"
                                        min={2}
                                        max={98}
                                        step={0.5}
                                        value={splitPct}
                                        onChange={(e) => setSplitPct(Number(e.target.value))}
                                        aria-label={
                                            locale === 'pt'
                                                ? 'Posição da cortina espectral'
                                                : 'Spectral curtain position'
                                        }
                                        className="flex-1 accent-emerald"
                                    />
                                    <span className="text-emerald">B</span>
                                    <span className="w-10 text-right text-starlight/55">
                                        {Math.round(splitPct)}%
                                    </span>
                                </div>
                            </div>
                        )}

                        {mode === 'grid' && (
                            <div>
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-starlight/65">
                                    <span>
                                        {locale === 'pt'
                                            ? 'Passe o cursor sobre qualquer quadro para projetar a mira sincronizada em todas as bandas'
                                            : 'Hover any frame to project a synchronized crosshair across every spectral band'}
                                    </span>
                                    <span className="text-emerald">
                                        {crosshair
                                            ? `X ${crosshair.x.toFixed(1)}% · Y ${crosshair.y.toFixed(1)}%`
                                            : locale === 'pt'
                                              ? 'Mira em espera'
                                              : 'Crosshair idle'}
                                    </span>
                                </div>

                                <div
                                    className={`grid gap-4 ${
                                        layers.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'
                                    }`}
                                >
                                    {layers.map((layer) => {
                                        const meta = SPECTRAL_BAND_META[layer.band];
                                        return (
                                            <div
                                                key={layer.id}
                                                className="border border-gridline bg-[#06080D]"
                                            >
                                                <div className="flex items-center justify-between gap-2 border-b border-gridline px-3 py-2 font-mono text-[11px]">
                                                    <span className="font-bold text-starlight">
                                                        {layer.mission}
                                                    </span>
                                                    <span
                                                        className="font-semibold"
                                                        style={{ color: meta.colorHex }}
                                                    >
                                                        {meta.label[locale]}
                                                        {layer.wavelength_label
                                                            ? ` · ${layer.wavelength_label}`
                                                            : ''}
                                                    </span>
                                                </div>

                                                <div
                                                    onPointerMove={handleTilePointerMove}
                                                    onPointerLeave={() => setCrosshair(null)}
                                                    className="relative aspect-square w-full cursor-crosshair overflow-hidden bg-black select-none"
                                                >
                                                    <img
                                                        src={layer.image_path}
                                                        alt={`${objectName} — ${formatLayerLabel(layer, locale)}`}
                                                        draggable={false}
                                                        style={{ filter: imageFilter }}
                                                        className="h-full w-full object-cover"
                                                    />

                                                    {crosshair && (
                                                        <>
                                                            <div
                                                                aria-hidden="true"
                                                                style={{ left: `${crosshair.x}%` }}
                                                                className="pointer-events-none absolute top-0 bottom-0 w-px bg-emerald/75"
                                                            />
                                                            <div
                                                                aria-hidden="true"
                                                                style={{ top: `${crosshair.y}%` }}
                                                                className="pointer-events-none absolute right-0 left-0 h-px bg-emerald/75"
                                                            />
                                                            <div
                                                                aria-hidden="true"
                                                                style={{
                                                                    left: `${crosshair.x}%`,
                                                                    top: `${crosshair.y}%`,
                                                                }}
                                                                className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald"
                                                            />
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {mode === 'blend' && (
                            <div>
                                <div className="relative mx-auto aspect-square w-full max-w-135 overflow-hidden border border-gridline bg-[#06080D] select-none">
                                    {/* Base: Banda A */}
                                    <img
                                        src={layerA.image_path}
                                        alt={`${objectName} — ${formatLayerLabel(layerA, locale)}`}
                                        draggable={false}
                                        style={{ filter: imageFilter }}
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />

                                    {/* Sobreposição: Banda B */}
                                    <img
                                        src={layerB.image_path}
                                        alt={`${objectName} — ${formatLayerLabel(layerB, locale)}`}
                                        draggable={false}
                                        style={{
                                            filter: imageFilter,
                                            opacity: blendOpacity / 100,
                                            mixBlendMode: blendMode,
                                        }}
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />

                                    <span className="pointer-events-none absolute bottom-3 left-3 border border-gridline bg-[#06080D]/85 px-2.5 py-1 font-mono text-[11px] text-starlight">
                                        {layerA.mission} + {blendOpacity}% {layerB.mission} (
                                        {blendMode})
                                    </span>
                                </div>

                                <div className="mx-auto mt-4 grid max-w-135 gap-3 sm:grid-cols-2">
                                    <div className="border border-gridline bg-[#06080D] px-3 py-2.5 font-mono text-[11px]">
                                        <div className="flex items-center justify-between text-starlight/80">
                                            <span>
                                                {locale === 'pt'
                                                    ? `Peso de ${layerB.mission}`
                                                    : `${layerB.mission} weight`}
                                            </span>
                                            <span className="font-bold text-emerald">
                                                {blendOpacity}%
                                            </span>
                                        </div>
                                        <input
                                            type="range"
                                            min={0}
                                            max={100}
                                            value={blendOpacity}
                                            onChange={(e) =>
                                                setBlendOpacity(Number(e.target.value))
                                            }
                                            className="mt-2 w-full accent-emerald"
                                        />
                                    </div>

                                    <div className="border border-gridline bg-[#06080D] px-3 py-2.5 font-mono text-[11px]">
                                        <label
                                            htmlFor="blend-composite-mode"
                                            className="block text-starlight/80"
                                        >
                                            {locale === 'pt' ? 'Modo de fusão' : 'Blend mode'}
                                        </label>
                                        <select
                                            id="blend-composite-mode"
                                            value={blendMode}
                                            onChange={(e) =>
                                                setBlendMode(e.target.value as BlendComposite)
                                            }
                                            className="mt-1.5 w-full border border-gridline bg-chamber px-2 py-1 text-xs text-starlight focus:border-emerald focus:outline-none"
                                        >
                                            {BLEND_MODES.map((m) => (
                                                <option key={m.id} value={m.id}>
                                                    {m.label[locale]}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Controles de placa fotográfica / laboratório */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gridline pt-4 font-mono text-xs">
                        <div className="flex flex-wrap items-center gap-4">
                            <label className="inline-flex cursor-pointer items-center gap-2 border border-gridline bg-[#06080D] px-3 py-1.5 text-[11px] text-starlight hover:border-starlight/60">
                                <input
                                    type="checkbox"
                                    checked={inverted}
                                    onChange={(e) => setInverted(e.target.checked)}
                                    className="accent-emerald"
                                />
                                <span>
                                    {locale === 'pt'
                                        ? 'Placa negativa (inverter)'
                                        : 'Negative plate (invert)'}
                                </span>
                            </label>

                            <label className="inline-flex items-center gap-2 text-[11px] text-starlight/80">
                                <span>{locale === 'pt' ? 'Contraste' : 'Contrast'}</span>
                                <input
                                    type="range"
                                    min={75}
                                    max={200}
                                    value={contrast}
                                    onChange={(e) => setContrast(Number(e.target.value))}
                                    className="w-24 accent-emerald"
                                />
                                <span className="w-9 text-right text-starlight/55">
                                    {contrast}%
                                </span>
                            </label>

                            <label className="inline-flex items-center gap-2 text-[11px] text-starlight/80">
                                <span>{locale === 'pt' ? 'Brilho' : 'Brightness'}</span>
                                <input
                                    type="range"
                                    min={70}
                                    max={160}
                                    value={brightness}
                                    onChange={(e) => setBrightness(Number(e.target.value))}
                                    className="w-24 accent-emerald"
                                />
                                <span className="w-9 text-right text-starlight/55">
                                    {brightness}%
                                </span>
                            </label>
                        </div>

                        <div className="flex items-center gap-2">
                            {hasLabAdjustments && (
                                <button
                                    type="button"
                                    onClick={resetLabAdjustments}
                                    className="cursor-pointer border border-gridline px-2.5 py-1 text-[11px] text-starlight/80 hover:border-starlight hover:text-starlight"
                                >
                                    {locale === 'pt' ? 'Resetar placa' : 'Reset plate'}
                                </button>
                            )}

                            <Link
                                href={`/atlas/${selectedObject.slug}`}
                                className="border border-emerald bg-emerald px-3 py-1.5 text-[11px] font-bold text-chamber transition-opacity hover:opacity-90"
                            >
                                {locale === 'pt' ? 'Abrir ficha completa →' : 'Open full profile →'}
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Leitura científica das bandas em comparação */}
                <section
                    aria-label={
                        locale === 'pt' ? 'O que cada banda revela' : 'What each band reveals'
                    }
                    className="mt-8 grid gap-5 md:grid-cols-2"
                >
                    {[
                        { tag: 'A', layer: layerA, accent: 'text-raspberry' },
                        { tag: 'B', layer: layerB, accent: 'text-emerald' },
                    ].map(({ tag, layer, accent }) => {
                        const meta = SPECTRAL_BAND_META[layer.band];
                        return (
                            <article
                                key={`${tag}-${layer.id}`}
                                className="border-2 border-ink bg-paper p-5 shadow-brutal-sm"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span
                                        className={`font-mono text-xs font-bold uppercase tracking-wider ${accent}`}
                                    >
                                        {locale === 'pt' ? `Banda ${tag}` : `Band ${tag}`} ·{' '}
                                        {layer.mission}
                                    </span>
                                    <span
                                        className={`border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${meta.badgeClass}`}
                                    >
                                        {meta.label[locale]}
                                    </span>
                                </div>

                                <h3 className="mt-2 font-editorial text-xl font-bold text-ink">
                                    {pickLocale(layer.title, locale)}
                                </h3>

                                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                                    {getMissionInsight(layer, locale)}
                                </p>

                                <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/15 pt-3 font-mono text-[11px] text-muted">
                                    {layer.wavelength_label && (
                                        <div>
                                            <dt className="inline text-muted/75">
                                                {locale === 'pt' ? 'Comprimento: ' : 'Wavelength: '}
                                            </dt>
                                            <dd className="inline font-semibold text-ink">
                                                {layer.wavelength_label}
                                            </dd>
                                        </div>
                                    )}
                                    {layer.instrument && (
                                        <div>
                                            <dt className="inline text-muted/75">
                                                {locale === 'pt' ? 'Instrumento: ' : 'Instrument: '}
                                            </dt>
                                            <dd className="inline font-semibold text-ink">
                                                {layer.instrument}
                                            </dd>
                                        </div>
                                    )}
                                    {layer.credit && (
                                        <div>
                                            <dt className="inline text-muted/75">
                                                {locale === 'pt' ? 'Crédito: ' : 'Credit: '}
                                            </dt>
                                            <dd className="inline text-ink">{layer.credit}</dd>
                                        </div>
                                    )}
                                </dl>
                            </article>
                        );
                    })}
                </section>
            </main>
        </AppLayout>
    );
}