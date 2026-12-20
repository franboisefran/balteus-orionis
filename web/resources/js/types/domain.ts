export interface LocalizedText {
    pt: string;
    en: string;
}

export type PublicationStatus = 'draft' | 'published' | 'archived';

export type CelestialObjectType =
    | 'nebula'
    | 'supernova_remnant'
    | 'star'
    | 'star_system'
    | 'black_hole'
    | 'quasar'
    | 'galaxy'
    | 'star_cluster'
    | 'pulsar'
    | 'exoplanet'
    | 'galaxy_cluster'
    | 'white_dwarf'
    | 'brown_dwarf'
    | 'solar_body';

export type SpectralBand =
    | 'optical'
    | 'infrared'
    | 'xray'
    | 'radio'
    | 'ultraviolet'
    | 'composite';

export type PipelineRunStatus = 'queued' | 'running' | 'completed' | 'failed';

export type StellarRemnant =
    | 'white_dwarf'
    | 'neutron_star'
    | 'black_hole'
    | 'pair_instability_sn';

export type EvolutionPhase =
    | 'protostar'
    | 'main_sequence'
    | 'subgiant'
    | 'red_giant'
    | 'red_supergiant'
    | 'blue_supergiant'
    | 'planetary_nebula'
    | 'supernova'
    | 'remnant';

export type ExpeditionCategory =
    | 'black_hole'
    | 'cosmic_scale'
    | 'relativistic_time'
    | 'stellar_death'
    | 'planetary_worlds';

export type BrandAccent = 'raspberry' | 'emerald' | 'amber' | 'cobalt';

export interface ObjectReadingLayers {
    intro?: LocalizedText;
    conceptual?: LocalizedText;
    technical?: LocalizedText;
}

export interface SpectralLayer {
    id: number;
    celestial_object_id: number;
    band: SpectralBand;
    mission: string;
    instrument: string | null;
    wavelength_label: string | null;
    title: LocalizedText;
    description: LocalizedText | null;
    image_path: string;
    fits_source_url: string | null;
    credit: string | null;
    captured_at: string | null;
    sort_order: number;
    is_default: boolean;
    created_at: string;
    updated_at: string;
}

export interface CelestialObject {
    id: number;
    slug: string;
    catalog_id: string;
    name: LocalizedText;
    tagline: LocalizedText | null;
    object_type: CelestialObjectType;
    constellation: string | null;
    ra_deg: number | null;
    dec_deg: number | null;
    distance_ly: number | null;
    distance_label: LocalizedText | null;
    apparent_magnitude: number | null;
    spectral_class: string | null;
    physical_metrics: Record<string, unknown> | null;
    layers_content: ObjectReadingLayers | null;
    hero_image_path: string | null;
    is_featured: boolean;
    status: PublicationStatus;
    published_at: string | null;
    spectral_layers?: SpectralLayer[];
    created_at: string;
    updated_at: string;
}

export interface PipelineRun {
    id: number;
    run_uuid: string;
    celestial_object_id: number | null;
    target_query: string;
    pipeline_name: string;
    status: PipelineRunStatus;
    params: Record<string, unknown> | null;
    output_manifest: Record<string, unknown> | null;
    error_message: string | null;
    started_at: string | null;
    finished_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface EvolutionStage {
    id: number;
    stellar_model_id: number;
    stage_order: number;
    phase: EvolutionPhase;
    title: LocalizedText;
    age_myr: number;
    duration_myr: number | null;
    surface_temp_k: number;
    luminosity_solar: number;
    radius_solar: number;
    color_hex: string;
    narrative: LocalizedText | null;
    physics_notes: LocalizedText | null;
    created_at: string;
    updated_at: string;
}

export interface StellarModel {
    id: number;
    slug: string;
    name: LocalizedText;
    summary: LocalizedText | null;
    reference_object_id: number | null;
    initial_mass_solar: number;
    metallicity_z: number;
    lifespan_myr: number;
    final_remnant: StellarRemnant;
    is_preset: boolean;
    status: PublicationStatus;
    published_at: string | null;
    evolution_stages?: EvolutionStage[];
    reference_object?: CelestialObject | null;
    created_at: string;
    updated_at: string;
}

export interface ExpeditionWaypoint {
    id: number;
    expedition_id: number;
    step_order: number;
    title: LocalizedText;
    distance_label: LocalizedText | null;
    telemetry: Record<string, unknown> | null;
    narrative: LocalizedText;
    deep_dive: LocalizedText | null;
    visual_preset: Record<string, unknown> | null;
    created_at: string;
    updated_at: string;
}

export interface Expedition {
    id: number;
    slug: string;
    title: LocalizedText;
    tagline: LocalizedText | null;
    summary: LocalizedText | null;
    category: ExpeditionCategory;
    accent: BrandAccent;
    target_object_id: number | null;
    estimated_minutes: number;
    sort_order: number;
    status: PublicationStatus;
    published_at: string | null;
    waypoints?: ExpeditionWaypoint[];
    target_object?: CelestialObject | null;
    created_at: string;
    updated_at: string;
}