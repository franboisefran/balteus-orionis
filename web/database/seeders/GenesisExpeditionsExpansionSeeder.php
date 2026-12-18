<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\BrandAccent;
use App\Enums\EvolutionPhase;
use App\Enums\ExpeditionCategory;
use App\Enums\PublicationStatus;
use App\Enums\StellarRemnant;
use App\Models\CelestialObject;
use App\Models\EvolutionStage;
use App\Models\Expedition;
use App\Models\ExpeditionWaypoint;
use App\Models\StellarModel;
use Illuminate\Database\Seeder;

class GenesisExpeditionsExpansionSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $findObjectId = static function (array $slugs, array $catalogIds = []): ?int {
            return CelestialObject::query()
                ->whereIn('slug', $slugs)
                ->when(
                    $catalogIds !== [],
                    fn ($query) => $query->orWhereIn('catalog_id', $catalogIds),
                )
                ->value('id');
        };

        $sunId = $findObjectId(['sun'], ['Sol']);
        $alphaCenId = $findObjectId(['alpha-centauri'], ['α Cen']);
        $vegaId = $findObjectId(['vega'], ['α Lyr']);
        $etaCarId = $findObjectId(['eta-carinae'], ['η Car']);
        $andromedaId = $findObjectId(['m31-andromeda-galaxy'], ['M31']);
        $eagleId = $findObjectId(['m16-eagle-nebula', 'eagle-nebula'], ['M16']);
        $casAId = $findObjectId(['cassiopeia-a', 'cas-a', 'm1-crab-nebula'], ['Cas A', '3C 461', 'M1']);
        $ton618Id = $findObjectId(['ton-618'], ['TON 618']);

        // Vincula a trilha solar existente ao novo objeto "O Sol"
        if ($sunId !== null) {
            StellarModel::query()
                ->where('slug', 'solar-mass-1m')
                ->update(['reference_object_id' => $sunId]);
        }

        // ── 1. GÊNESE (+4 trilhas de evolução estelar) ───────────────────

        $redDwarf = StellarModel::updateOrCreate(
            ['slug' => 'red-dwarf-025m'],
            [
                'name' => ['pt' => 'Anã vermelha ultralongeva', 'en' => 'Long-lived red dwarf'],
                'summary' => [
                    'pt' => 'Pequena, totalmente convectiva e econômica: queima hidrogênio devagar por centenas de bilhões de anos',
                    'en' => 'Small, fully convective, and frugal: burns hydrogen slowly for hundreds of billions of years',
                ],
                'reference_object_id' => $alphaCenId,
                'initial_mass_solar' => 0.25,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 450000.0,
                'final_remnant' => StellarRemnant::WhiteDwarf,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($redDwarf, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Contração lenta', 'en' => 'Slow contraction'],
                'age_myr' => 1.0,
                'duration_myr' => 150.0,
                'surface_temp_k' => 3000.0,
                'luminosity_solar' => 0.15,
                'radius_solar' => 1.2,
                'color_hex' => '#E07A5F',
                'narrative' => [
                    'pt' => 'Com pouca massa para comprimir o núcleo rapidamente, a protoestrela leva mais de 100 milhões de anos para estabilizar a fusão',
                    'en' => 'With little mass to compress its core quickly, the protostar takes over 100 million years to settle into steady fusion',
                ],
                'physics_notes' => [
                    'pt' => 'Abaixo de ~0,35 M☉, o transporte de energia é 100% convectivo do núcleo até a fotosfera',
                    'en' => 'Below ~0.35 M☉, energy transport is fully convective from core to photosphere',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal (Tipo M)', 'en' => 'Main sequence (M-type)'],
                'age_myr' => 200000.0,
                'duration_myr' => 440000.0,
                'surface_temp_k' => 3250.0,
                'luminosity_solar' => 0.008,
                'radius_solar' => 0.26,
                'color_hex' => '#D94B38',
                'narrative' => [
                    'pt' => 'A convecção mistura continuamente hidrogênio fresco das camadas externas para o centro — aproveitando quase 100% do combustível da estrela',
                    'en' => 'Convection continuously dredges fresh hydrogen from the outer layers into the core — using nearly 100% of the star’s fuel',
                ],
                'physics_notes' => [
                    'pt' => 'Nenhuma anã vermelha nascida desde o Big Bang ainda saiu desta fase',
                    'en' => 'No red dwarf born since the Big Bang has left this phase yet',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::Subgiant,
                'title' => ['pt' => 'Anã azul', 'en' => 'Blue dwarf'],
                'age_myr' => 440000.0,
                'duration_myr' => 20000.0,
                'surface_temp_k' => 5800.0,
                'luminosity_solar' => 0.06,
                'radius_solar' => 0.18,
                'color_hex' => '#7CC4FF',
                'narrative' => [
                    'pt' => 'Em vez de inflar em gigante vermelha como o Sol, ela se contrai e aquece à medida que o hélio acumula, ficando azulada antes de apagar',
                    'en' => 'Instead of swelling into a red giant like the Sun, it contracts and heats up as helium builds, turning bluish before fading',
                ],
                'physics_notes' => [
                    'pt' => 'Fase puramente prevista por modelos estelares: só ocorrerá quando o Universo tiver dezenas de vezes a idade atual',
                    'en' => 'A phase predicted purely by stellar models: it will only appear when the Universe is dozens of times its current age',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Anã branca de hélio', 'en' => 'Helium white dwarf'],
                'age_myr' => 470000.0,
                'duration_myr' => null,
                'surface_temp_k' => 18000.0,
                'luminosity_solar' => 0.004,
                'radius_solar' => 0.015,
                'color_hex' => '#DCEBFF',
                'narrative' => [
                    'pt' => 'Sem massa suficiente para atingir os 100 milhões de Kelvin necessários à fusão do hélio, ela termina como uma brasa densa de hélio puro',
                    'en' => 'Lacking the mass to reach the 100 million Kelvin needed to fuse helium, it settles as a dense ember of pure helium',
                ],
                'physics_notes' => null,
            ],
        ]);

        $intermediateStar = StellarModel::updateOrCreate(
            ['slug' => 'intermediate-star-3m'],
            [
                'name' => ['pt' => 'Estrela intermediária', 'en' => 'Intermediate-mass star'],
                'summary' => [
                    'pt' => 'Estrela branca-azulada tipo A que vive rápido, infla em gigante brilhante e esculpe uma nebulosa planetária',
                    'en' => 'A blue-white A-type star that burns briskly, swells into a bright giant, and carves a glowing planetary nebula',
                ],
                'reference_object_id' => $vegaId,
                'initial_mass_solar' => 3.0,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 380.0,
                'final_remnant' => StellarRemnant::WhiteDwarf,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($intermediateStar, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Estrela branca-azulada (Tipo A/B)', 'en' => 'Blue-white star (A/B-type)'],
                'age_myr' => 120.0,
                'duration_myr' => 320.0,
                'surface_temp_k' => 11500.0,
                'luminosity_solar' => 85.0,
                'radius_solar' => 2.3,
                'color_hex' => '#CBE4FF',
                'narrative' => [
                    'pt' => 'Três vezes mais massiva que o Sol, ela funde hidrogênio pelo ciclo CNO e consome seu estoque 25 vezes mais depressa',
                    'en' => 'Three times as massive as the Sun, it fuses hydrogen via the CNO cycle and burns through its fuel 25 times faster',
                ],
                'physics_notes' => [
                    'pt' => 'O ciclo CNO domina acima de ~1,3 M☉ e concentra a geração de energia num núcleo convectivo quente',
                    'en' => 'The CNO cycle dominates above ~1.3 M☉, concentrating energy output in a hot convective core',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::RedGiant,
                'title' => ['pt' => 'Ramo assintótico das gigantes', 'en' => 'Asymptotic giant branch'],
                'age_myr' => 365.0,
                'duration_myr' => 15.0,
                'surface_temp_k' => 3800.0,
                'luminosity_solar' => 3500.0,
                'radius_solar' => 180.0,
                'color_hex' => '#E85D3F',
                'narrative' => [
                    'pt' => 'Pulsos térmicos violentos dragam carbono e oxigênio recém-forjados até a superfície, enquanto ventos densos sopram a atmosfera para o espaço',
                    'en' => 'Violent thermal pulses dredge freshly forged carbon and oxygen to the surface as dense winds blow the atmosphere away',
                ],
                'physics_notes' => null,
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::PlanetaryNebula,
                'title' => ['pt' => 'Nebulosa planetária luminosa', 'en' => 'Luminous planetary nebula'],
                'age_myr' => 380.0,
                'duration_myr' => 0.03,
                'surface_temp_k' => 150000.0,
                'luminosity_solar' => 6000.0,
                'radius_solar' => 0.08,
                'color_hex' => '#2AD1A3',
                'narrative' => [
                    'pt' => 'O núcleo exposto ultrapassa 150.000 K e ioniza as cascas ejetadas em anéis e asas brilhantes como as nebulosas do Anel e da Borboleta',
                    'en' => 'The exposed core climbs past 150,000 K, ionizing its shed shells into glowing rings and wings like the Ring and Butterfly nebulae',
                ],
                'physics_notes' => null,
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Anã branca massiva', 'en' => 'Massive white dwarf'],
                'age_myr' => 385.0,
                'duration_myr' => null,
                'surface_temp_k' => 35000.0,
                'luminosity_solar' => 0.02,
                'radius_solar' => 0.009,
                'color_hex' => '#DCEBFF',
                'narrative' => [
                    'pt' => 'Sobra um núcleo ultradenso de ~0,75 M☉ rico em carbono e oxigênio, sustentado apenas pela pressão de degenerescência eletrônica',
                    'en' => 'What remains is an ultradense ~0.75 M☉ carbon-oxygen core supported solely by electron degeneracy pressure',
                ],
                'physics_notes' => null,
            ],
        ]);

        $hypergiant = StellarModel::updateOrCreate(
            ['slug' => 'blue-hypergiant-40m'],
            [
                'name' => ['pt' => 'Hipergigante extrema', 'en' => 'Extreme hypergiant'],
                'summary' => [
                    'pt' => 'Ventos violentos de fase Wolf-Rayet, vida relâmpago de menos de 5 milhões de anos e colapso em buraco negro',
                    'en' => 'Fierce Wolf-Rayet winds, a lightning-brief life under 5 million years, and collapse into a black hole',
                ],
                'reference_object_id' => $etaCarId,
                'initial_mass_solar' => 40.0,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 4.8,
                'final_remnant' => StellarRemnant::BlackHole,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($hypergiant, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Estrela tipo O extrema', 'en' => 'Extreme O-type star'],
                'age_myr' => 2.0,
                'duration_myr' => 4.1,
                'surface_temp_k' => 42000.0,
                'luminosity_solar' => 250000.0,
                'radius_solar' => 11.0,
                'color_hex' => '#60A5FA',
                'narrative' => [
                    'pt' => 'Brilha um quarto de milhão de vezes mais que o Sol e esculpe cavidades de dezenas de anos-luz nas nebulosas ao redor',
                    'en' => 'Shines a quarter-million times brighter than the Sun, carving cavities dozens of light-years wide into nearby nebulae',
                ],
                'physics_notes' => null,
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::BlueSupergiant,
                'title' => ['pt' => 'Fase LBV / Wolf-Rayet', 'en' => 'LBV / Wolf-Rayet phase'],
                'age_myr' => 4.4,
                'duration_myr' => 0.6,
                'surface_temp_k' => 30000.0,
                'luminosity_solar' => 1200000.0,
                'radius_solar' => 60.0,
                'color_hex' => '#38BDF8',
                'narrative' => [
                    'pt' => 'A pressão de radiação beira o limite de Eddington e arranca metade da massa da estrela em erupções violentas como as de Eta Carinae',
                    'en' => 'Radiation pressure brushes the Eddington limit, stripping half the star’s mass in violent outbursts like Eta Carinae’s',
                ],
                'physics_notes' => [
                    'pt' => 'Sem o envelope de hidrogênio, o núcleo nu de hélio e carbono fica exposto em ventos acima de 2.000 km/s',
                    'en' => 'With its hydrogen envelope stripped away, the bare helium-carbon core drives winds above 2,000 km/s',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::Supernova,
                'title' => ['pt' => 'Hipernova / Colapso de núcleo', 'en' => 'Hypernova / Core collapse'],
                'age_myr' => 4.8,
                'duration_myr' => 0.0001,
                'surface_temp_k' => 120000.0,
                'luminosity_solar' => 1000000000.0,
                'radius_solar' => 400.0,
                'color_hex' => '#FF5C9E',
                'narrative' => [
                    'pt' => 'Nem a pressão de degenerescência de nêutrons consegue frear o núcleo de ferro: a implosão lança jatos relativísticos que podem gerar um surto de raios gama',
                    'en' => 'Not even neutron degeneracy pressure can halt the iron core: implosion launches relativistic jets capable of firing a gamma-ray burst',
                ],
                'physics_notes' => null,
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Buraco negro estelar', 'en' => 'Stellar-mass black hole'],
                'age_myr' => 4.81,
                'duration_myr' => null,
                'surface_temp_k' => 1000.0,
                'luminosity_solar' => 0.001,
                'radius_solar' => 0.00005,
                'color_hex' => '#111827',
                'narrative' => [
                    'pt' => 'Cerca de 10 a 15 massas solares desaparecem atrás de um horizonte de eventos de apenas ~40 km de raio',
                    'en' => 'Roughly 10 to 15 solar masses vanish behind an event horizon only ~40 km in radius',
                ],
                'physics_notes' => null,
            ],
        ]);

        $pairInstability = StellarModel::updateOrCreate(
            ['slug' => 'pair-instability-150m'],
            [
                'name' => ['pt' => 'Titã primordial (Instabilidade de pares)', 'en' => 'Primordial titan (Pair-instability)'],
                'summary' => [
                    'pt' => 'Estrela rara e pobre em metais cuja morte termonuclear desintegra a estrela inteira sem deixar buraco negro nem estrela de nêutrons',
                    'en' => 'A rare metal-poor behemoth whose runaway thermonuclear blast obliterates the entire star, leaving no remnant behind',
                ],
                'reference_object_id' => null,
                'initial_mass_solar' => 150.0,
                'metallicity_z' => 0.0005,
                'lifespan_myr' => 2.6,
                'final_remnant' => StellarRemnant::PairInstabilitySn,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($pairInstability, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Colapso em gás primordial', 'en' => 'Collapse in primordial gas'],
                'age_myr' => 0.05,
                'duration_myr' => 0.1,
                'surface_temp_k' => 8500.0,
                'luminosity_solar' => 50000.0,
                'radius_solar' => 30.0,
                'color_hex' => '#FBBF24',
                'narrative' => [
                    'pt' => 'Em nuvens quase puras de hidrogênio e hélio, o gás esfria pouco e forma estrelas colossais com mais de cem vezes a massa do Sol',
                    'en' => 'In nearly pristine hydrogen-helium clouds, poor cooling allows monstrous stars over a hundred times the Sun’s mass to assemble',
                ],
                'physics_notes' => null,
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::BlueSupergiant,
                'title' => ['pt' => 'Supergigante azul supermassiva', 'en' => 'Supermassive blue supergiant'],
                'age_myr' => 1.8,
                'duration_myr' => 2.5,
                'surface_temp_k' => 55000.0,
                'luminosity_solar' => 2500000.0,
                'radius_solar' => 18.0,
                'color_hex' => '#93C5FD',
                'narrative' => [
                    'pt' => 'Quase sem elementos pesados para frear a luz e impulsionar ventos, a estrela retém quase toda sua massa até o fim',
                    'en' => 'With scarcely any heavy elements to drive mass-shedding winds, the star keeps nearly all of its colossal mass to the end',
                ],
                'physics_notes' => null,
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::Supernova,
                'title' => ['pt' => 'Supernova por instabilidade de pares', 'en' => 'Pair-instability supernova'],
                'age_myr' => 2.6,
                'duration_myr' => 0.0001,
                'surface_temp_k' => 150000.0,
                'luminosity_solar' => 1000000000.0,
                'radius_solar' => 1200.0,
                'color_hex' => '#F43F5E',
                'narrative' => [
                    'pt' => 'Os fótons gama no núcleo se convertem em pares elétron–pósitron, derrubam a pressão interna e detonam o núcleo inteiro de oxigênio de uma só vez',
                    'en' => 'Core gamma rays convert into electron–positron pairs, sapping pressure support and detonating the entire oxygen core in one thermonuclear blast',
                ],
                'physics_notes' => [
                    'pt' => 'A energia liberada supera a energia de ligação gravitacional inteira da estrela, impedindo a formação de um buraco negro',
                    'en' => 'The energy released exceeds the star’s entire gravitational binding energy, preventing any black hole from forming',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Dispersão total (sem núcleo)', 'en' => 'Total dispersal (no remnant)'],
                'age_myr' => 2.65,
                'duration_myr' => null,
                'surface_temp_k' => 10000.0,
                'luminosity_solar' => 0.01,
                'radius_solar' => 0.01,
                'color_hex' => '#34D399',
                'narrative' => [
                    'pt' => 'Não sobra nada no centro — apenas uma nuvem gigantesca enriquecida com dezenas de massas solares de elementos novos para semear gerações futuras de planetas',
                    'en' => 'Nothing remains at the center — only a vast cloud enriched with dozens of solar masses of fresh elements to seed future worlds',
                ],
                'physics_notes' => null,
            ],
        ]);

        // ── 2. EXPEDIÇÕES (+4 jornadas guiadas) ──────────────────────────

        $lightTime = Expedition::updateOrCreate(
            ['slug' => 'light-time-to-andromeda'],
            [
                'title' => ['pt' => 'Viagem na luz até Andrômeda', 'en' => 'Riding Light to Andromeda'],
                'tagline' => [
                    'pt' => 'Por que todo telescópio é uma máquina do tempo — de 8 minutos até 2,5 milhões de anos atrás',
                    'en' => 'Why every telescope is a time machine — from 8 minutes to 2.5 million years into the past',
                ],
                'summary' => [
                    'pt' => 'Salte em velocidade da luz da nossa estrela até a galáxia vizinha e veja como distância e passado são a mesma coisa no cosmos',
                    'en' => 'Leap at light speed from our Sun to our neighboring galaxy and see why distance and past time are inseparable in the cosmos',
                ],
                'category' => ExpeditionCategory::RelativisticTime,
                'accent' => BrandAccent::Raspberry,
                'target_object_id' => $andromedaId,
                'estimated_minutes' => 6,
                'sort_order' => 3,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($lightTime, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'O Sol há 8 minutos', 'en' => 'The Sun 8 minutes ago'],
                'distance_label' => ['pt' => '1 UA (~150 milhões de km)', 'en' => '1 AU (~150 million km)'],
                'telemetry' => [
                    'lookback_time' => ['pt' => '8 min 20 s', 'en' => '8 min 20 s'],
                    'speed_c' => '1,0 c',
                    'scale_ratio' => '1 UA',
                ],
                'narrative' => [
                    'pt' => 'A velocidade da luz (299.792 km/s) parece instantânea na Terra, mas até a luz do nosso próprio Sol chega atrasada: se ele apagasse agora, só notaríamos daqui a oito minutos',
                    'en' => 'The speed of light (299,792 km/s) feels instant on Earth, yet even sunlight arrives delayed: if the Sun vanished now, we wouldn’t notice for over eight minutes',
                ],
                'deep_dive' => [
                    'pt' => 'Os sensores do satélite SDO nos mostram a cromosfera solar sempre com esse pequeno atraso inevitável imposto pela relatividade',
                    'en' => 'NASA’s SDO spacecraft always captures the solar chromosphere with this small, inescapable relativistic delay',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Alpha Centauri', 'en' => 'Alpha Centauri'],
                'distance_label' => ['pt' => '4,37 anos-luz', 'en' => '4.37 light-years'],
                'telemetry' => [
                    'lookback_time' => ['pt' => '4,37 anos', 'en' => '4.37 years'],
                    'speed_c' => '1,0 c',
                    'scale_ratio' => '276.000 UA',
                ],
                'narrative' => [
                    'pt' => 'Mesmo na estrela vizinha mais próxima, o abismo interestelar multiplica o atraso por quase 300 mil vezes: a luz que entra no seu olho hoje partiu de lá há mais de quatro anos',
                    'en' => 'Even at the nearest neighboring star system, interstellar emptiness multiplies the delay nearly 300,000-fold: the light reaching your eye tonight left over four years ago',
                ],
                'deep_dive' => [
                    'pt' => 'Uma mensagem de rádio enviada para Proxima b levaria quase nove anos só para ir e voltar uma resposta',
                    'en' => 'A radio message beamed to Proxima b would take nearly nine years for a single round-trip reply',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Nebulosa de Órion (M42)', 'en' => 'Orion Nebula (M42)'],
                'distance_label' => ['pt' => '~1.344 anos-luz', 'en' => '~1,344 light-years'],
                'telemetry' => [
                    'lookback_time' => ['pt' => '~1.344 anos', 'en' => '~1,344 years'],
                    'speed_c' => '1,0 c',
                    'scale_ratio' => 'Via Láctea local',
                ],
                'narrative' => [
                    'pt' => 'Os fótons captados hoje pelo telescópio em M42 saíram daquele berçário estelar por volta do século VII na Terra — antes da imprensa, dos telescópios e de qualquer cidade moderna',
                    'en' => 'Photons collected from M42 tonight departed that stellar nursery around the 7th century on Earth — long before printing presses or telescopes existed',
                ],
                'deep_dive' => [
                    'pt' => 'Ainda estamos praticamente no quintal da Via Láctea: o disco inteiro da nossa galáxia tem cerca de 100.000 anos-luz de ponta a ponta',
                    'en' => 'We are still in the Milky Way’s backyard: our galaxy’s disk spans roughly 100,000 light-years across',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Galáxia de Andrômeda (M31)', 'en' => 'Andromeda Galaxy (M31)'],
                'distance_label' => ['pt' => '~2,54 milhões de anos-luz', 'en' => '~2.54 million light-years'],
                'telemetry' => [
                    'lookback_time' => ['pt' => '2,54 Ma', 'en' => '2.54 Myr'],
                    'speed_c' => '1,0 c',
                    'scale_ratio' => 'Grupo Local',
                ],
                'narrative' => [
                    'pt' => 'A luz que forma a imagem de Andrômeda no Atlas partiu de lá quando nossos ancestrais ainda lascavam as primeiras pedras na África. Enquanto ela viajava até nós, M31 se aproximou quase 300 anos-luz',
                    'en' => 'The light forming Andromeda’s portrait in our Atlas set out when early hominins were shaping the first stone tools. During that journey alone, M31 moved nearly 300 light-years closer',
                ],
                'deep_dive' => [
                    'pt' => 'Em ~4,5 bilhões de anos, Andrômeda e Via Láctea vão se fundir em uma grande galáxia elíptica apelidada de “Milkomeda” — quase sem colisões diretas entre estrelas individuais',
                    'en' => 'In ~4.5 billion years, Andromeda and the Milky Way will merge into a giant elliptical galaxy nicknamed “Milkomeda” — with almost zero direct collisions between individual stars',
                ],
            ],
        ]);

        $eaglePillars = Expedition::updateOrCreate(
            ['slug' => 'inside-eagle-pillars'],
            [
                'title' => ['pt' => 'Por dentro dos Pilares da Águia', 'en' => 'Inside the Pillars of Creation'],
                'tagline' => [
                    'pt' => 'O que a luz visível esconde — e o infravermelho revela — dentro das torres de poeira de M16',
                    'en' => 'What visible light hides — and infrared unveils — inside the towering dust columns of M16',
                ],
                'summary' => [
                    'pt' => 'Atravesse as nuvens moleculares da Nebulosa da Águia para ver como estrelas jovens esculpem e destroem seu próprio berço',
                    'en' => 'Cut through the molecular clouds of the Eagle Nebula to see how newborn stars sculpt and erode their own cradle',
                ],
                'category' => ExpeditionCategory::CosmicScale,
                'accent' => BrandAccent::Amber,
                'target_object_id' => $eagleId,
                'estimated_minutes' => 5,
                'sort_order' => 4,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($eaglePillars, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Escala de uma única ponta', 'en' => 'Scale of a single fingertip'],
                'distance_label' => ['pt' => '~0,1 ano-luz (~6.300 UA)', 'en' => '~0.1 light-year (~6,300 AU)'],
                'telemetry' => [
                    'scale_ratio' => '200× Sistema Solar',
                    'band_focus' => ['pt' => 'Óptico (DSS2)', 'en' => 'Optical (DSS2)'],
                ],
                'narrative' => [
                    'pt' => 'Cada pequeno “dedo” saliente no topo dos pilares é maior do que todo o nosso Sistema Solar até além da órbita de Netuno — e abriga glóbulos densos onde protoestrelas estão nascendo',
                    'en' => 'Each tiny “finger” jutting from the top of the pillars is larger than our entire Solar System past Neptune — sheltering dense globules where protostars are forming',
                ],
                'deep_dive' => [
                    'pt' => 'Esses nódulos são chamados de EGGs (Evaporating Gaseous Globules): núcleos densos que resistem à erosão enquanto o gás mais fino ao redor evapora',
                    'en' => 'These knots are called EGGs (Evaporating Gaseous Globules): dense cores resisting erosion as thinner surrounding gas boils away',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'A torre inteira sob fogo ultravioleta', 'en' => 'The entire tower under UV fire'],
                'distance_label' => ['pt' => '~4 a 5 anos-luz de altura', 'en' => '~4 to 5 light-years tall'],
                'telemetry' => [
                    'scale_ratio' => 'Sol → Alpha Centauri',
                    'band_focus' => ['pt' => 'Fotoevaporação', 'en' => 'Photoevaporation'],
                ],
                'narrative' => [
                    'pt' => 'O pilar maior tem altura comparável à distância inteira entre o Sol e Alpha Centauri. Acima dele, estrelas jovens massivas bombardeiam o topo com radiação ultravioleta, esculpindo as colunas como chuva em falésias',
                    'en' => 'The tallest pillar matches the entire distance from our Sun to Alpha Centauri. Above it, massive newborn stars blast the peaks with ultraviolet light, carving the columns like rain on desert mesas',
                ],
                'deep_dive' => [
                    'pt' => 'Esse processo de fotoevaporação vai dissipar completamente os pilares em alguns milhões de anos — revelando o aglomerado aberto que nasceu dentro deles',
                    'en' => 'Photoevaporation will completely erode the pillars over a few million years — leaving bare the open star cluster born inside them',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'A virada para o infravermelho', 'en' => 'Switching to infrared'],
                'distance_label' => ['pt' => '1,25–22 µm (2MASS / AllWISE)', 'en' => '1.25–22 µm (2MASS / AllWISE)'],
                'telemetry' => [
                    'scale_ratio' => 'Poeira transparente',
                    'band_focus' => ['pt' => 'Infravermelho', 'en' => 'Infrared'],
                ],
                'narrative' => [
                    'pt' => 'Na luz visível, a poeira bloqueia tudo como fumaça preta. No infravermelho próximo, os comprimentos de onda maiores contornam os grãos de poeira — e centenas de estrelas escondidas acendem de repente',
                    'en' => 'In visible light, dust blocks the view like thick black smoke. In near-infrared, longer wavelengths slip right past dust grains — and hundreds of hidden stars suddenly switch on',
                ],
                'deep_dive' => [
                    'pt' => 'Abra M16 no Atlas e deslize o comparador Split A/B entre DSS2 e 2MASS/AllWISE para ver exatamente essa cortina se abrir ao vivo',
                    'en' => 'Open M16 in the Atlas and drag the Split A/B slider between DSS2 and 2MASS/AllWISE to watch that dust curtain open live',
                ],
            ],
        ]);

        $supernovaForge = Expedition::updateOrCreate(
            ['slug' => 'core-collapse-forge'],
            [
                'title' => ['pt' => 'A forja de uma supernova', 'en' => 'Forge of a Supernova'],
                'tagline' => [
                    'pt' => 'O último dia de vida de uma estrela massiva — de núcleo de silício a onda de choque em frações de segundo',
                    'en' => 'The final day of a massive star — from silicon core to shockwave in fractions of a second',
                ],
                'summary' => [
                    'pt' => 'Acompanhe o relógio acelerado da morte estelar que fabrica o oxigênio que respiramos e o ferro do nosso sangue',
                    'en' => 'Follow the accelerating clock of stellar death that forges the oxygen we breathe and the iron in our blood',
                ],
                'category' => ExpeditionCategory::StellarDeath,
                'accent' => BrandAccent::Raspberry,
                'target_object_id' => $casAId,
                'estimated_minutes' => 6,
                'sort_order' => 5,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($supernovaForge, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Último dia: queima de silício', 'en' => 'Final day: silicon burning'],
                'distance_label' => ['pt' => 'T − 24 horas', 'en' => 'T − 24 hours'],
                'telemetry' => [
                    'core_temp' => '~3 bilhões K',
                    'fuel_left' => ['pt' => '~1 dia', 'en' => '~1 day'],
                ],
                'narrative' => [
                    'pt' => 'Depois de milhões de anos fundindo hidrogênio e centenas de milhares em hélio, a estrela entra em pânico energético: queima todo o silício do núcleo em ferro em menos de um único dia',
                    'en' => 'After millions of years fusing hydrogen and hundreds of thousands on helium, the star hits an energy crunch: it burns its entire silicon core into iron in less than a single day',
                ],
                'deep_dive' => [
                    'pt' => 'No interior, a estrela lembra uma cebola de camadas concêntricas: hidrogênio por fora, depois hélio, carbono, neônio, oxigênio, silício e, no centro, uma esfera de ferro do tamanho da Terra',
                    'en' => 'Inside, the star resembles an onion of concentric shells: hydrogen outside, then helium, carbon, neon, oxygen, silicon, and an Earth-sized iron sphere at the center',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'O colapso em 0,25 segundo', 'en' => 'Collapse in 0.25 seconds'],
                'distance_label' => ['pt' => 'T = 0,0 s', 'en' => 'T = 0.0 s'],
                'telemetry' => [
                    'core_temp' => '~100 bilhões K',
                    'infall_speed' => '70.000 km/s (~0,23 c)',
                ],
                'narrative' => [
                    'pt' => 'Fundir ferro consome energia em vez de liberar. Sem pressão para segurar o peso de dezenas de Sóis, o núcleo desaba sobre si mesmo a quase um quarto da velocidade da luz',
                    'en' => 'Fusing iron absorbs energy instead of releasing it. With nothing left to hold up dozens of solar masses, the core plunges inward at nearly a quarter the speed of light',
                ],
                'deep_dive' => [
                    'pt' => 'A densidade atinge a de um núcleo atômico: prótons e elétrons se esmagam formando nêutrons e liberando um flash colossal de neutrinos',
                    'en' => 'Density slams into nuclear levels: protons and electrons crush together into neutrons, unleashing a colossal burst of neutrinos',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'O rebote e o choque', 'en' => 'Bounce and shock breakout'],
                'distance_label' => ['pt' => 'T + horas', 'en' => 'T + hours'],
                'telemetry' => [
                    'neutrino_share' => '99% da energia',
                    'expansion' => '~10.000 km/s',
                ],
                'narrative' => [
                    'pt' => 'Cerca de 99% da energia escapa em neutrinos, mas o 1% que empurra a onda de choque já basta para fazer a estrela brilhar temporariamente mais do que uma galáxia inteira',
                    'en' => 'Roughly 99% of the energy escapes as neutrinos, yet the 1% that drives the shockwave is enough to briefly outshine an entire galaxy',
                ],
                'deep_dive' => [
                    'pt' => 'Sob o calor extremo do choque, reações nucleares rápidas sintetizam ouro, titânio, cálcio e outros elementos pesados e os arremessam pelo espaço interestelar',
                    'en' => 'In the searing heat of the blast wave, rapid nuclear reactions forge titanium, calcium, and heavier elements and fling them across interstellar space',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Séculos depois: Cassiopeia A', 'en' => 'Centuries later: Cassiopeia A'],
                'distance_label' => ['pt' => 'T + ~340 anos (~10 ly de largura)', 'en' => 'T + ~340 years (~10 ly wide)'],
                'telemetry' => [
                    'radio_beacon' => 'NVSS · Síncrotron',
                    'remnant' => ['pt' => 'Estrela de nêutrons', 'en' => 'Neutron star'],
                ],
                'narrative' => [
                    'pt' => 'Séculos após o estouro, o remanescente ainda se expande a milhares de km/s. Quase invisível no óptico, ele brilha como um anel intenso em rádio (NVSS) enquanto mistura novos elementos às nuvens vizinhas',
                    'en' => 'Centuries after detonation, the remnant still races outward at thousands of km/s. Nearly ghost-like in optical light, it blazes as a crisp ring in radio (NVSS) while seeding nearby clouds',
                ],
                'deep_dive' => [
                    'pt' => 'Praticamente todo o oxigênio, cálcio e ferro presentes no Sistema Solar foram forjados em explosões como esta antes de o Sol existir',
                    'en' => 'Virtually all the oxygen, calcium, and iron in our Solar System were forged in explosions like this before the Sun even formed',
                ],
            ],
        ]);

        $ultramassive = Expedition::updateOrCreate(
            ['slug' => 'ultramassive-horizons'],
            [
                'title' => ['pt' => 'Os horizontes ultramassivos', 'en' => 'Ultramassive Horizons'],
                'tagline' => [
                    'pt' => 'De Sagittarius A* a TON 618 e Phoenix A — quando um único buraco negro supera o tamanho do Sistema Solar',
                    'en' => 'From Sagittarius A* to TON 618 and Phoenix A — when a single black hole dwarfs the Solar System',
                ],
                'summary' => [
                    'pt' => 'Compare o raio de Schwarzschild dos maiores buracos negros conhecidos e entenda como quasares iluminam o Universo jovem',
                    'en' => 'Compare the Schwarzschild radii of the largest known black holes and see how quasars light up the early Universe',
                ],
                'category' => ExpeditionCategory::BlackHole,
                'accent' => BrandAccent::Cobalt,
                'target_object_id' => $ton618Id,
                'estimated_minutes' => 5,
                'sort_order' => 6,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($ultramassive, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Sagittarius A* (nossa referência)', 'en' => 'Sagittarius A* (our baseline)'],
                'distance_label' => ['pt' => 'rₛ ≈ 12,7 milhões de km (0,085 UA)', 'en' => 'rₛ ≈ 12.7 million km (0.085 AU)'],
                'telemetry' => [
                    'rs_multiplier' => 1,
                    'mass_solar' => '4,3 × 10⁶ M☉',
                    'scale_ratio' => '1×',
                ],
                'narrative' => [
                    'pt' => 'O buraco negro central da Via Láctea pesa mais de 4 milhões de Sóis — e ainda assim seu horizonte de eventos caberia com folga dentro da órbita de Mercúrio',
                    'en' => 'The Milky Way’s central black hole weighs over 4 million Suns — yet its event horizon would still fit comfortably inside Mercury’s orbit',
                ],
                'deep_dive' => [
                    'pt' => 'Na escala dos núcleos galácticos do Universo, Sgr A* é relativamente modesto e está atualmente em um regime calmo, engolindo muito pouca matéria',
                    'en' => 'On the scale of galactic nuclei across the cosmos, Sgr A* is relatively modest and currently quiet, sipping very little gas',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'M87* (o gigante de Virgem)', 'en' => 'M87* (the Virgo giant)'],
                'distance_label' => ['pt' => 'rₛ ≈ 19 bilhões de km (~128 UA)', 'en' => 'rₛ ≈ 19 billion km (~128 AU)'],
                'telemetry' => [
                    'rs_multiplier' => 1500,
                    'mass_solar' => '6,5 × 10⁹ M☉',
                    'scale_ratio' => '~1.500×',
                ],
                'narrative' => [
                    'pt' => 'O primeiro buraco negro fotografado pelo Event Horizon Telescope é 1.500 vezes mais massivo que Sgr A*: seu horizonte de eventos engoliria todo o Sistema Solar até três vezes além de Plutão',
                    'en' => 'The first black hole ever imaged by the Event Horizon Telescope is 1,500 times heavier than Sgr A*: its horizon would swallow our entire Solar System out to three times Pluto’s orbit',
                ],
                'deep_dive' => [
                    'pt' => 'Mesmo com essa massa extrema, o gás magnetizado girando ao redor dele dispara um jato relativístico de plasma de 5.000 anos-luz de extensão',
                    'en' => 'Even at that extreme scale, magnetized plasma swirling around it launches a relativistic jet stretching 5,000 light-years',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'TON 618 e Phoenix A', 'en' => 'TON 618 & Phoenix A'],
                'distance_label' => ['pt' => 'rₛ ≈ 1.300 a 2.000 UA', 'en' => 'rₛ ≈ 1,300 to 2,000 AU'],
                'telemetry' => [
                    'rs_multiplier' => 15000,
                    'mass_solar' => '40–100 × 10⁹ M☉',
                    'scale_ratio' => '~15.000×',
                ],
                'narrative' => [
                    'pt' => 'No topo conhecido da física cósmica estão colossos como TON 618 e Phoenix A: a luz leva semanas inteiras apenas para atravessar o diâmetro do horizonte de eventos de um único buraco negro',
                    'en' => 'At the upper frontier of cosmic physics sit colossi like TON 618 and Phoenix A: light itself takes weeks just to cross the event horizon diameter of a single black hole',
                ],
                'deep_dive' => [
                    'pt' => 'Paradoxalmente, a densidade média dentro de um horizonte desse tamanho é menor que a do ar que respiramos — porque o volume cresce com o cubo do raio enquanto a massa cresce linearmente com ele',
                    'en' => 'Paradoxically, the average density inside a horizon this vast is lower than the air we breathe — because volume grows as radius cubed while mass scales linearly with radius',
                ],
            ],
        ]);
    }

    /** @param list<array<string, mixed>> $stages */
    private function seedStages(StellarModel $model, array $stages): void
    {
        foreach ($stages as $stage) {
            EvolutionStage::updateOrCreate(
                ['stellar_model_id' => $model->id, 'stage_order' => $stage['stage_order']],
                $stage,
            );
        }
    }

    /** @param list<array<string, mixed>> $waypoints */
    private function seedWaypoints(Expedition $expedition, array $waypoints): void
    {
        foreach ($waypoints as $waypoint) {
            ExpeditionWaypoint::updateOrCreate(
                ['expedition_id' => $expedition->id, 'step_order' => $waypoint['step_order']],
                $waypoint,
            );
        }
    }
}
