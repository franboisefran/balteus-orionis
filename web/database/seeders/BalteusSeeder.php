<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\BrandAccent;
use App\Enums\CelestialObjectType;
use App\Enums\EvolutionPhase;
use App\Enums\ExpeditionCategory;
use App\Enums\PublicationStatus;
use App\Enums\SpectralBand;
use App\Enums\StellarRemnant;
use App\Models\CelestialObject;
use App\Models\EvolutionStage;
use App\Models\Expedition;
use App\Models\ExpeditionWaypoint;
use App\Models\SpectralLayer;
use App\Models\StellarModel;
use Illuminate\Database\Seeder;

class BalteusSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        // 1. Atlas — objetos celestes
        $objectsData = [
            [
                'slug' => 'm42-orion-nebula',
                'catalog_id' => 'M42',
                'name' => ['pt' => 'Nebulosa de Órion', 'en' => 'Orion Nebula'],
                'tagline' => [
                    'pt' => 'O berçário estelar mais próximo capaz de fabricar estrelas massivas',
                    'en' => 'The closest stellar nursery capable of forging massive stars',
                ],
                'object_type' => CelestialObjectType::Nebula,
                'constellation' => 'Orion',
                'ra_deg' => 83.8221,
                'dec_deg' => -5.3911,
                'distance_ly' => 1344.0,
                'distance_label' => ['pt' => '~1.344 anos-luz', 'en' => '~1,344 light-years'],
                'apparent_magnitude' => 4.0,
                'spectral_class' => 'H II',
                'physical_metrics' => ['diameter_ly' => 24, 'mass_solar' => 2000, 'age_myr' => 3],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Visível a olho nu como a "estrela" embaçada na espada de Órion, M42 é uma caverna de gás iluminada pelo aglomerado do Trapézio',
                        'en' => 'Visible to the naked eye as the fuzzy "star" in Orion\'s sword, M42 is a glowing cavity sculpted by the Trapezium cluster',
                    ],
                    'conceptual' => [
                        'pt' => 'Na luz visível vemos nuvens opacas de poeira; no infravermelho do James Webb, a poeira fica transparente e revela centenas de protoestrelas e discos planetários',
                        'en' => 'In visible light we see opaque dust walls; in JWST infrared, that dust turns transparent, exposing hundreds of protostars and protoplanetary disks',
                    ],
                    'technical' => [
                        'pt' => 'Região H II ionizada sobretudo por θ¹ Orionis C (O6 Vp), com frentes de fotodissociação (PDRs) marcadas, como a barra de Órion',
                        'en' => 'H II region ionized primarily by θ¹ Orionis C (O6 Vp), featuring sharp photodissociation regions (PDRs) such as the Orion Bar',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'betelgeuse',
                'catalog_id' => 'α Ori',
                'name' => ['pt' => 'Betelgeuse', 'en' => 'Betelgeuse'],
                'tagline' => [
                    'pt' => 'Uma supergigante vermelha instável na reta final antes da supernova',
                    'en' => 'An unstable red supergiant in its final act before supernova',
                ],
                'object_type' => CelestialObjectType::Star,
                'constellation' => 'Orion',
                'ra_deg' => 88.7929,
                'dec_deg' => 7.4071,
                'distance_ly' => 548.0,
                'distance_label' => ['pt' => '~548 anos-luz', 'en' => '~548 light-years'],
                'apparent_magnitude' => 0.5,
                'spectral_class' => 'M1-2 Ia-ab',
                'physical_metrics' => ['mass_solar' => 18, 'radius_solar' => 764, 'surface_temp_k' => 3600],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Se Betelgeuse estivesse no centro do sistema solar, sua superfície engoliria Mercúrio, Vênus, Terra, Marte e chegaria perto de Júpiter',
                        'en' => 'Placed at the center of our solar system, Betelgeuse would engulf Mercury, Venus, Earth, Mars, and reach toward Jupiter',
                    ],
                    'conceptual' => [
                        'pt' => 'Em 2019–2020, o "grande escurecimento" fez o mundo achar que ela ia explodir — na prática, foi um espirro colossal de poeira bloqueando nossa linha de visão',
                        'en' => 'During the 2019–2020 "great dimming", many wondered if detonation was imminent — it turned out to be a colossal dust ejection blocking our line of sight',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'alnitak',
                'catalog_id' => 'ζ Ori',
                'name' => ['pt' => 'Alnitak', 'en' => 'Alnitak'],
                'tagline' => [
                    'pt' => 'A âncora leste do Cinturão de Órion, ao lado das nebulosas da Chama e Cabeça de Cavalo',
                    'en' => 'The eastern anchor of Orion\'s Belt, right beside the Flame and Horsehead nebulae',
                ],
                'object_type' => CelestialObjectType::Star,
                'constellation' => 'Orion',
                'ra_deg' => 85.1897,
                'dec_deg' => -1.9426,
                'distance_ly' => 1260.0,
                'distance_label' => ['pt' => '~1.260 anos-luz', 'en' => '~1,260 light-years'],
                'apparent_magnitude' => 1.77,
                'spectral_class' => 'O9.7 Ib',
                'physical_metrics' => ['mass_solar' => 33, 'luminosity_solar' => 250000, 'surface_temp_k' => 29500],
                'is_featured' => true,
            ],
            [
                'slug' => 'alnilam',
                'catalog_id' => 'ε Ori',
                'name' => ['pt' => 'Alnilam', 'en' => 'Alnilam'],
                'tagline' => [
                    'pt' => 'A joia central do cinturão: uma supergigante azul absurdamente luminosa',
                    'en' => 'The central jewel of the belt: an extraordinarily luminous blue supergiant',
                ],
                'object_type' => CelestialObjectType::Star,
                'constellation' => 'Orion',
                'ra_deg' => 84.0534,
                'dec_deg' => -1.2019,
                'distance_ly' => 2000.0,
                'distance_label' => ['pt' => '~2.000 anos-luz', 'en' => '~2,000 light-years'],
                'apparent_magnitude' => 1.69,
                'spectral_class' => 'B0 Ia',
                'physical_metrics' => ['mass_solar' => 40, 'luminosity_solar' => 537000, 'surface_temp_k' => 27000],
                'is_featured' => true,
            ],
            [
                'slug' => 'mintaka',
                'catalog_id' => 'δ Ori',
                'name' => ['pt' => 'Mintaka', 'en' => 'Mintaka'],
                'tagline' => [
                    'pt' => 'Um sistema múltiplo colado ao equador celeste, na ponta oeste do cinturão',
                    'en' => 'A multiple star system straddling the celestial equator at the western end of the belt',
                ],
                'object_type' => CelestialObjectType::Star,
                'constellation' => 'Orion',
                'ra_deg' => 83.0017,
                'dec_deg' => -0.2991,
                'distance_ly' => 1200.0,
                'distance_label' => ['pt' => '~1.200 anos-luz', 'en' => '~1,200 light-years'],
                'apparent_magnitude' => 2.23,
                'spectral_class' => 'O9.5 II',
                'physical_metrics' => ['mass_solar' => 24, 'luminosity_solar' => 190000, 'surface_temp_k' => 29500],
                'is_featured' => true,
            ],
            [
                'slug' => 'vy-canis-majoris',
                'catalog_id' => 'VY CMa',
                'name' => ['pt' => 'VY Canis Majoris', 'en' => 'VY Canis Majoris'],
                'tagline' => [
                    'pt' => 'Uma hipergigante vermelha tão vasta que a luz leva horas para contorná-la',
                    'en' => 'A red hypergiant so vast that light takes hours to circle its equator',
                ],
                'object_type' => CelestialObjectType::Star,
                'constellation' => 'Canis Major',
                'ra_deg' => 110.7430,
                'dec_deg' => -25.7675,
                'distance_ly' => 3900.0,
                'distance_label' => ['pt' => '~3.900 anos-luz', 'en' => '~3,900 light-years'],
                'apparent_magnitude' => 7.96,
                'spectral_class' => 'M3-4 Ia+',
                'physical_metrics' => ['mass_solar' => 17, 'radius_solar' => 1420, 'surface_temp_k' => 3490],
                'is_featured' => false,
            ],
            [
                'slug' => 'sagittarius-a-star',
                'catalog_id' => 'Sgr A*',
                'name' => ['pt' => 'Sagittarius A*', 'en' => 'Sagittarius A*'],
                'tagline' => [
                    'pt' => 'O buraco negro supermassivo de 4,3 milhões de sóis no coração da Via Láctea',
                    'en' => 'The 4.3-million-solar-mass supermassive black hole at the heart of the Milky Way',
                ],
                'object_type' => CelestialObjectType::BlackHole,
                'constellation' => 'Sagittarius',
                'ra_deg' => 266.4168,
                'dec_deg' => -29.0078,
                'distance_ly' => 26670.0,
                'distance_label' => ['pt' => '~26.670 anos-luz', 'en' => '~26,670 light-years'],
                'apparent_magnitude' => null,
                'spectral_class' => 'SMBH',
                'physical_metrics' => ['mass_solar' => 4300000, 'schwarzschild_radius_km' => 12700000],
                'is_featured' => true,
            ],
            [
                'slug' => 'ic434-horsehead-nebula',
                'catalog_id' => 'IC 434',
                'name' => ['pt' => 'Nebulosa Cabeça de Cavalo', 'en' => 'Horsehead Nebula'],
                'tagline' => [
                    'pt' => 'Uma torre densa de poeira recortada contra o brilho rosado do hidrogênio em Órion',
                    'en' => 'A dense tower of dark dust silhouetted against glowing hydrogen in Orion',
                ],
                'object_type' => CelestialObjectType::Nebula,
                'constellation' => 'Orion',
                'ra_deg' => 85.2458,
                'dec_deg' => -2.4583,
                'distance_ly' => 1375.0,
                'distance_label' => ['pt' => '~1.375 anos-luz', 'en' => '~1,375 light-years'],
                'apparent_magnitude' => null,
                'spectral_class' => 'H II · B33',
                'physical_metrics' => ['diameter_ly' => 3.5, 'mass_solar' => 27],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Logo abaixo de Alnitak, uma coluna escura de gás frio e poeira se ergue em silhueta contra a cortina brilhante da nebulosa IC 434',
                        'en' => 'Just south of Alnitak, a dark column of cold gas and dust rises in silhouette against the glowing curtain of nebula IC 434',
                    ],
                    'conceptual' => [
                        'pt' => 'A forma de cavalo é na verdade a nebulosa escura Barnard 33 bloqueando a luz que vem de trás. A radiação ultravioleta de estrelas vizinhas vai erodindo esse pilar aos poucos, até dissipá-lo em alguns milhões de anos',
                        'en' => 'The horsehead silhouette is actually the dark nebula Barnard 33 blocking light from behind. Ultraviolet radiation from neighboring stars is slowly eroding the pillar, which should dissipate within a few million years',
                    ],
                    'technical' => [
                        'pt' => 'Nuvem molecular densa (Barnard 33) na borda da nuvem Orion B, fotoevaporada sobretudo pelo sistema múltiplo σ Orionis e marcada por uma região de fotodissociação (PDR) nítida no infravermelho',
                        'en' => 'Dense molecular cloud (Barnard 33) along the edge of the Orion B complex, photoevaporated primarily by the σ Orionis multiple system and edged by a sharp infrared photodissociation region (PDR)',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'm1-crab-nebula',
                'catalog_id' => 'M1',
                'name' => ['pt' => 'Nebulosa do Caranguejo', 'en' => 'Crab Nebula'],
                'tagline' => [
                    'pt' => 'Os destroços em expansão de uma supernova registrada no céu em 1054',
                    'en' => 'The expanding wreckage of a supernova recorded in the sky in 1054',
                ],
                'object_type' => CelestialObjectType::SupernovaRemnant,
                'constellation' => 'Taurus',
                'ra_deg' => 83.6331,
                'dec_deg' => 22.0145,
                'distance_ly' => 6500.0,
                'distance_label' => ['pt' => '~6.500 anos-luz', 'en' => '~6,500 light-years'],
                'apparent_magnitude' => 8.4,
                'spectral_class' => 'SNR · PSR',
                'physical_metrics' => ['diameter_ly' => 11, 'mass_solar' => 4.6, 'expansion_km_s' => 1500],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em julho de 1054, astrônomos chineses registraram uma "estrela convidada" tão brilhante que podia ser vista de dia. Hoje observamos a teia de gás lançada por aquela explosão',
                        'en' => 'In July 1054, Chinese astronomers recorded a "guest star" bright enough to be seen in daylight. Today we observe the expanding web of gas cast off by that detonation',
                    ],
                    'conceptual' => [
                        'pt' => 'No centro da nuvem gira o pulsar do Caranguejo, uma estrela de nêutrons que completa 30 rotações por segundo e injeta vento relativístico suficiente para iluminar a nebulosa do rádio aos raios gama',
                        'en' => 'At the heart of the cloud spins the Crab pulsar, a neutron star rotating 30 times per second and driving a relativistic wind that powers the nebula from radio waves to gamma rays',
                    ],
                    'technical' => [
                        'pt' => 'Remanescente da supernova SN 1054 alimentado por uma nebulosa de vento de pulsar (PSR B0531+21), combinando emissão síncrotron no interior e filamentos térmicos ricos em hélio, oxigênio e enxofre',
                        'en' => 'Supernova remnant of SN 1054 powered by a pulsar wind nebula (PSR B0531+21), combining interior synchrotron emission with thermal filaments rich in helium, oxygen, and sulfur',
                    ],
                ],
                'is_featured' => false,
            ],
        ];

        $objects = [];

        foreach ($objectsData as $data) {
            $objects[$data['slug']] = CelestialObject::updateOrCreate(
                ['slug' => $data['slug']],
                [
                    ...$data,
                    'status' => PublicationStatus::Published,
                    'published_at' => $now,
                ],
            );
        }

        // Camadas espectrais iniciais de M42 (serão alimentadas pelo astro-pipeline)
        $m42 = $objects['m42-orion-nebula'];

        SpectralLayer::updateOrCreate(
            ['celestial_object_id' => $m42->id, 'band' => SpectralBand::Optical, 'mission' => 'Hubble'],
            [
                'instrument' => 'ACS',
                'wavelength_label' => '435–850 nm',
                'title' => ['pt' => 'Luz visível (Hubble)', 'en' => 'Visible light (Hubble)'],
                'description' => [
                    'pt' => 'Filamentos de gás ionizado e paredes densas de poeira esculpidas por ventos estelares',
                    'en' => 'Ionized gas filaments and dense dust walls carved by fierce stellar winds',
                ],
                'image_path' => '/atlas/m42/optical-placeholder.webp',
                'credit' => 'NASA, ESA, M. Robberto (STScI/ESA)',
                'sort_order' => 1,
                'is_default' => true,
            ],
        );

        SpectralLayer::updateOrCreate(
            ['celestial_object_id' => $m42->id, 'band' => SpectralBand::Infrared, 'mission' => 'JWST'],
            [
                'instrument' => 'NIRCam',
                'wavelength_label' => '0.9–4.7 μm',
                'title' => ['pt' => 'Infravermelho próximo (JWST)', 'en' => 'Near-infrared (JWST)'],
                'description' => [
                    'pt' => 'Atravessa a poeira fria revelando protoestrelas, objetos de massa planetária e a barra de Órion em detalhe extremo',
                    'en' => 'Pierces cold dust to expose protostars, planetary-mass objects, and the Orion Bar in crisp detail',
                ],
                'image_path' => '/atlas/m42/infrared-placeholder.webp',
                'credit' => 'NASA, ESA, CSA, PDRs4All ERS Team',
                'sort_order' => 2,
                'is_default' => false,
            ],
        );

        // 2. Gênese — modelos de evolução estelar
        $solarModel = StellarModel::updateOrCreate(
            ['slug' => 'solar-mass-1m'],
            [
                'name' => ['pt' => 'Estrela tipo solar', 'en' => 'Sun-like star'],
                'summary' => [
                    'pt' => 'Dez bilhões de anos de queima calma até inflar em gigante vermelha e deixar uma anã branca',
                    'en' => 'Ten billion years of steady fusion before swelling into a red giant and leaving a white dwarf',
                ],
                'initial_mass_solar' => 1.0,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 10000.0,
                'final_remnant' => StellarRemnant::WhiteDwarf,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $solarStages = [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal', 'en' => 'Main sequence'],
                'age_myr' => 4600.0,
                'duration_myr' => 10000.0,
                'surface_temp_k' => 5778.0,
                'luminosity_solar' => 1.0,
                'radius_solar' => 1.0,
                'color_hex' => '#FFF3D6',
                'narrative' => [
                    'pt' => 'Equilíbrio hidrostático: a gravidade tenta esmagar a estrela enquanto a fusão de hidrogênio em hélio empurra de volta',
                    'en' => 'Hydrostatic equilibrium: gravity pulls inward while hydrogen-to-helium fusion pushes outward',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::RedGiant,
                'title' => ['pt' => 'Gigante vermelha', 'en' => 'Red giant'],
                'age_myr' => 11500.0,
                'duration_myr' => 1000.0,
                'surface_temp_k' => 3500.0,
                'luminosity_solar' => 2000.0,
                'radius_solar' => 150.0,
                'color_hex' => '#E85D3F',
                'narrative' => [
                    'pt' => 'Sem hidrogênio no núcleo, a casca externa se expande drasticamente e esfria, tingindo a estrela de vermelho',
                    'en' => 'With core hydrogen depleted, the outer envelope expands dramatically and cools to a deep red',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::PlanetaryNebula,
                'title' => ['pt' => 'Nebulosa planetária', 'en' => 'Planetary nebula'],
                'age_myr' => 12300.0,
                'duration_myr' => 0.05,
                'surface_temp_k' => 100000.0,
                'luminosity_solar' => 3500.0,
                'radius_solar' => 0.1,
                'color_hex' => '#2AD1A3',
                'narrative' => [
                    'pt' => 'As camadas externas são sopradas para o espaço e brilham sob a radiação ultravioleta do núcleo exposto',
                    'en' => 'Outer shells drift into space, glowing under intense ultraviolet radiation from the exposed core',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Anã branca', 'en' => 'White dwarf'],
                'age_myr' => 12400.0,
                'duration_myr' => null,
                'surface_temp_k' => 25000.0,
                'luminosity_solar' => 0.01,
                'radius_solar' => 0.01,
                'color_hex' => '#DCEBFF',
                'narrative' => [
                    'pt' => 'Um diamante cósmico de carbono e oxigênio do tamanho da Terra que vai esfriar por trilhões de anos',
                    'en' => 'An Earth-sized carbon-oxygen ember that will slowly cool over trillions of years',
                ],
            ],
        ];

        foreach ($solarStages as $stage) {
            EvolutionStage::updateOrCreate(
                ['stellar_model_id' => $solarModel->id, 'stage_order' => $stage['stage_order']],
                $stage,
            );
        }

        $massiveModel = StellarModel::updateOrCreate(
            ['slug' => 'red-supergiant-18m'],
            [
                'name' => ['pt' => 'Supergigante massiva', 'en' => 'Massive supergiant'],
                'summary' => [
                    'pt' => 'Vida curta e intensa no ritmo de Betelgeuse: queima de elementos até o ferro e colapso em supernova',
                    'en' => 'A brief, fierce life like Betelgeuse: fusing heavier shells up to iron before core-collapse supernova',
                ],
                'reference_object_id' => $objects['betelgeuse']->id,
                'initial_mass_solar' => 18.0,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 10.0,
                'final_remnant' => StellarRemnant::NeutronStar,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $massiveStages = [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Estrela azul tipo O', 'en' => 'O-type blue star'],
                'age_myr' => 4.0,
                'duration_myr' => 8.5,
                'surface_temp_k' => 33000.0,
                'luminosity_solar' => 45000.0,
                'radius_solar' => 7.5,
                'color_hex' => '#7CC4FF',
                'narrative' => [
                    'pt' => 'Nasce escaldante e devora combustível milhares de vezes mais depressa do que o Sol',
                    'en' => 'Born scorching hot, burning through its fuel thousands of times faster than the Sun',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::RedSupergiant,
                'title' => ['pt' => 'Supergigante vermelha', 'en' => 'Red supergiant'],
                'age_myr' => 9.6,
                'duration_myr' => 1.0,
                'surface_temp_k' => 3600.0,
                'luminosity_solar' => 120000.0,
                'radius_solar' => 760.0,
                'color_hex' => '#D94B38',
                'narrative' => [
                    'pt' => 'O núcleo empilha camadas concêntricas de hélio, carbono, neônio, oxigênio e silício até formar ferro',
                    'en' => 'The core builds onion-like shells of helium, carbon, neon, oxygen, and silicon until iron forms',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::Supernova,
                'title' => ['pt' => 'Supernova tipo II', 'en' => 'Type II supernova'],
                'age_myr' => 10.0,
                'duration_myr' => 0.0001,
                'surface_temp_k' => 100000.0,
                'luminosity_solar' => 1000000000.0,
                'radius_solar' => 1000.0,
                'color_hex' => '#FF5C9E',
                'narrative' => [
                    'pt' => 'Ferro não gera energia na fusão: em frações de segundo o núcleo colapsa e a onda de choque despedaça a estrela',
                    'en' => 'Iron yields no fusion energy: in fractions of a second the core collapses and a shockwave tears the star apart',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Estrela de nêutrons', 'en' => 'Neutron star'],
                'age_myr' => 10.01,
                'duration_myr' => null,
                'surface_temp_k' => 600000.0,
                'luminosity_solar' => 0.5,
                'radius_solar' => 0.00002,
                'color_hex' => '#38BDF8',
                'narrative' => [
                    'pt' => 'Mais massa que o Sol comprimida numa esfera de ~20 km de diâmetro, girando como um farol cósmico',
                    'en' => 'More than a Sun\'s worth of mass crushed into a ~20 km sphere spinning like a cosmic lighthouse',
                ],
            ],
        ];

        foreach ($massiveStages as $stage) {
            EvolutionStage::updateOrCreate(
                ['stellar_model_id' => $massiveModel->id, 'stage_order' => $stage['stage_order']],
                $stage,
            );
        }

        // 3. Expedições — queda em Sagittarius A*
        $expedition = Expedition::updateOrCreate(
            ['slug' => 'falling-into-sgr-a'],
            [
                'title' => ['pt' => 'Queda em Sagittarius A*', 'en' => 'Falling into Sagittarius A*'],
                'tagline' => [
                    'pt' => 'O que acontece com seu relógio e com o céu quando você mergulha no centro da Via Láctea',
                    'en' => 'What happens to your clock and the sky as you plunge into the center of the Milky Way',
                ],
                'summary' => [
                    'pt' => 'Uma sonda teórica atravessando a esfera de fótons até o horizonte de eventos de um buraco negro supermassivo',
                    'en' => 'A theoretical probe crossing the photon sphere down to the event horizon of a supermassive black hole',
                ],
                'category' => ExpeditionCategory::BlackHole,
                'accent' => BrandAccent::Cobalt,
                'target_object_id' => $objects['sagittarius-a-star']->id,
                'estimated_minutes' => 6,
                'sort_order' => 1,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $waypoints = [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Órbita segura', 'en' => 'Safe orbit'],
                'distance_label' => ['pt' => '100 rₛ (~1,27 bilhão de km)', 'en' => '100 rₛ (~1.27 billion km)'],
                'telemetry' => ['rs_multiplier' => 100, 'time_dilation_factor' => 1.005, 'tidal_g' => 0.0001],
                'narrative' => [
                    'pt' => 'A esta distância, a gravidade de Sgr A* se comporta quase como a de qualquer massa comum — só o disco de plasma ao fundo denuncia o monstro',
                    'en' => 'At this distance, Sgr A*\'s gravity behaves almost like any ordinary mass — only the glowing plasma ring gives the monster away',
                ],
                'deep_dive' => [
                    'pt' => 'O raio de Schwarzschild (rₛ) de Sgr A* mede cerca de 12,7 milhões de km — menor que a órbita de Mercúrio',
                    'en' => 'Sgr A*\'s Schwarzschild radius (rₛ) spans roughly 12.7 million km — smaller than Mercury\'s orbit',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Esfera de fótons', 'en' => 'Photon sphere'],
                'distance_label' => ['pt' => '1,5 rₛ (~19 milhões de km)', 'en' => '1.5 rₛ (~19 million km)'],
                'telemetry' => ['rs_multiplier' => 1.5, 'time_dilation_factor' => 1.732, 'tidal_g' => 0.03],
                'narrative' => [
                    'pt' => 'A luz pode orbitar o buraco negro em círculos instáveis. Olhando para o lado, você teoricamente veria a luz que deu a volta completa na sua própria nuca',
                    'en' => 'Light can orbit the black hole in unstable loops. Looking sideways, you could theoretically catch light that circled back from behind your own head',
                ],
                'deep_dive' => [
                    'pt' => 'Para um observador distante, cada segundo do seu relógio aqui já dura cerca de 1,73 segundo',
                    'en' => 'For a distant observer, each second on your clock here already stretches to about 1.73 seconds',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Horizonte de eventos', 'en' => 'Event horizon'],
                'distance_label' => ['pt' => '1,0 rₛ (~12,7 milhões de km)', 'en' => '1.0 rₛ (~12.7 million km)'],
                'telemetry' => ['rs_multiplier' => 1.0, 'time_dilation_factor' => null, 'tidal_g' => 0.1],
                'narrative' => [
                    'pt' => 'Surpresa dos buracos negros supermassivos: você cruza o ponto sem retorno inteiro, sem ser espaguetificado ainda — as forças de maré aqui são suaves',
                    'en' => 'A quirk of supermassive black holes: you cross the point of no return intact — tidal forces at this horizon are surprisingly gentle',
                ],
                'deep_dive' => [
                    'pt' => 'A espaguetificação só se torna fatal bem lá dentro, à medida que você se aproxima da singularidade. Para quem ficou fora, sua imagem congela e desvanece para o vermelho',
                    'en' => 'Spaghettification only becomes lethal deeper inside, near the singularity. To outsiders, your image freezes and fades into deep redshift',
                ],
            ],
        ];

        foreach ($waypoints as $waypoint) {
            ExpeditionWaypoint::updateOrCreate(
                ['expedition_id' => $expedition->id, 'step_order' => $waypoint['step_order']],
                $waypoint,
            );
        }

        // 4. Expedições — escala de VY Canis Majoris
        $scaleExpedition = Expedition::updateOrCreate(
            ['slug' => 'scale-of-vy-cma'],
            [
                'title' => ['pt' => 'A escala de VY Canis Majoris', 'en' => 'The scale of VY Canis Majoris'],
                'tagline' => [
                    'pt' => 'O que acontece quando você troca o Sol por uma das maiores estrelas conhecidas',
                    'en' => 'What happens when you swap the Sun for one of the largest known stars',
                ],
                'summary' => [
                    'pt' => 'Uma comparação de escala partindo do Sol até a fotosfera colossal de uma hipergigante vermelha',
                    'en' => 'A scale comparison from the Sun out to the colossal photosphere of a red hypergiant',
                ],
                'category' => ExpeditionCategory::CosmicScale,
                'accent' => BrandAccent::Emerald,
                'target_object_id' => $objects['vy-canis-majoris']->id,
                'estimated_minutes' => 5,
                'sort_order' => 2,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $scaleWaypoints = [
            [
                'step_order' => 1,
                'title' => ['pt' => 'O Sol como referência', 'en' => 'The Sun as baseline'],
                'distance_label' => ['pt' => '1 R☉ (~696 mil km)', 'en' => '1 R☉ (~696 thousand km)'],
                'telemetry' => [
                    'radius_solar' => 1,
                    'light_orbit_label' => ['pt' => '14,6 segundos', 'en' => '14.6 seconds'],
                    'scale_ratio' => '1×',
                ],
                'narrative' => [
                    'pt' => 'Nosso ponto de partida já é gigantesco para padrões humanos: caberiam cerca de 1,3 milhão de Terras dentro do Sol, mas a luz dá a volta em seu equador em menos de 15 segundos',
                    'en' => 'Our baseline is already huge by human standards: roughly 1.3 million Earths fit inside the Sun, yet light circles its equator in under 15 seconds',
                ],
                'deep_dive' => [
                    'pt' => 'Mesmo concentrando 99,86% de toda a massa do sistema solar, o Sol vira um grão quase invisível ao lado das hipergigantes vermelhas',
                    'en' => 'Even while holding 99.86% of the solar system\'s mass, the Sun shrinks to a near-invisible speck beside red hypergiants',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Órbita da Terra', 'en' => 'Earth\'s orbit'],
                'distance_label' => ['pt' => '215 R☉ (~150 milhões de km)', 'en' => '215 R☉ (~150 million km)'],
                'telemetry' => [
                    'radius_solar' => 215,
                    'light_orbit_label' => ['pt' => '52 minutos', 'en' => '52 minutes'],
                    'scale_ratio' => '215×',
                ],
                'narrative' => [
                    'pt' => 'A 1 unidade astronômica do centro, já estamos onde a Terra orbita — e ainda assim estamos profundamente enterrados dentro do envelope gasoso de VY Canis Majoris',
                    'en' => 'At 1 astronomical unit from the center, we reach Earth\'s orbit — yet we are still buried deep inside VY Canis Majoris\'s gaseous envelope',
                ],
                'deep_dive' => [
                    'pt' => 'Mercúrio, Vênus, Terra e Marte ficariam completamente submersos em plasma quente se a hipergigante ocupasse o centro do sistema solar',
                    'en' => 'Mercury, Venus, Earth, and Mars would all sit completely submerged in hot plasma if the hypergiant replaced the Sun',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Fotosfera da hipergigante', 'en' => 'Hypergiant photosphere'],
                'distance_label' => ['pt' => '~1.420 R☉ (~6,6 UA)', 'en' => '~1,420 R☉ (~6.6 AU)'],
                'telemetry' => [
                    'radius_solar' => 1420,
                    'light_orbit_label' => ['pt' => '~5,7 horas', 'en' => '~5.7 hours'],
                    'scale_ratio' => '1.420×',
                ],
                'narrative' => [
                    'pt' => 'A superfície externa ultrapassa a órbita de Júpiter. Um avião comercial voando sem parar a 900 km/h levaria quase 790 anos para dar uma única volta completa ao redor dela',
                    'en' => 'Its outer surface reaches beyond Jupiter\'s orbit. A commercial jet flying nonstop at 900 km/h would take nearly 790 years to complete a single lap',
                ],
                'deep_dive' => [
                    'pt' => 'Apesar do volume quase 3 bilhões de vezes maior que o do Sol, a estrela tem apenas ~17 massas solares — suas camadas externas são mais rarefeitas que o vácuo de muitos laboratórios na Terra',
                    'en' => 'Despite holding nearly 3 billion times the Sun\'s volume, it weighs only ~17 solar masses — its outer layers are far more tenuous than Earth-bound lab vacuums',
                ],
            ],
        ];

        foreach ($scaleWaypoints as $waypoint) {
            ExpeditionWaypoint::updateOrCreate(
                ['expedition_id' => $scaleExpedition->id, 'step_order' => $waypoint['step_order']],
                $waypoint,
            );
        }
    }
}
