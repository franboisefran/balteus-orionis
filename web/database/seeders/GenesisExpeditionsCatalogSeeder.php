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

class GenesisExpeditionsCatalogSeeder extends Seeder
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

        $alphaCenId = $findObjectId(['alpha-centauri'], ['α Cen']);
        $arcturusId = $findObjectId(['arcturus'], ['α Boo']);
        $polarisId = $findObjectId(['polaris'], ['α UMi']);
        $crabId = $findObjectId(['m1-crab-nebula'], ['M1']);
        $rigelId = $findObjectId(['rigel'], ['β Ori']);
        $alnilamId = $findObjectId(['alnilam'], ['ε Ori']);
        $m87Id = $findObjectId(['m87-virgo-a'], ['M87']);
        $quasar3c273Id = $findObjectId(['3c-273'], ['3C 273']);
        $helixId = $findObjectId(['ngc-7293-helix-nebula'], ['NGC 7293']);
        $veilId = $findObjectId(['ngc-6960-western-veil'], ['NGC 6960']);

        // ══════════════════════════════════════════════════════════════════
        // 1. GÊNESE
        // ══════════════════════════════════════════════════════════════════

        // 7) Anã laranja (Tipo K, 0.75 M☉)
        $orangeDwarf = StellarModel::updateOrCreate(
            ['slug' => 'orange-dwarf-075m'],
            [
                'name' => ['pt' => 'Anã laranja estável (Tipo K)', 'en' => 'Stable orange dwarf (K-type)'],
                'summary' => [
                    'pt' => 'Mais calma que uma anã vermelha e quase três vezes mais longeva que o Sol — o ponto doce para mundos habitáveis de longa duração',
                    'en' => 'Calmer than a red dwarf and nearly three times longer-lived than the Sun — the sweet spot for long-lived habitable worlds',
                ],
                'reference_object_id' => $alphaCenId,
                'initial_mass_solar' => 0.75,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 28000.0,
                'final_remnant' => StellarRemnant::WhiteDwarf,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($orangeDwarf, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Contração protostelar', 'en' => 'Protostellar contraction'],
                'age_myr' => 0.5,
                'duration_myr' => 65.0,
                'surface_temp_k' => 3900.0,
                'luminosity_solar' => 0.9,
                'radius_solar' => 2.1,
                'color_hex' => '#F4A261',
                'narrative' => [
                    'pt' => 'A nuvem colapsa mais devagar do que em uma estrela solar, mantendo um disco protoplanetário duradouro antes de acender a cadeia próton-próton',
                    'en' => 'The collapsing cloud settles more slowly than a solar-mass star, sustaining a long-lived protoplanetary disk before igniting steady proton-proton fusion',
                ],
                'physics_notes' => [
                    'pt' => 'Estrelas de ~0,75 M☉ demoram ~65 Ma na fase pré-sequência principal (trilha de Hayashi)',
                    'en' => 'Stars of ~0.75 M☉ spend ~65 Myr on the pre-main-sequence Hayashi track',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal (Tipo K)', 'en' => 'Main sequence (K-type)'],
                'age_myr' => 8000.0,
                'duration_myr' => 24000.0,
                'surface_temp_k' => 4850.0,
                'luminosity_solar' => 0.28,
                'radius_solar' => 0.74,
                'color_hex' => '#F7B267',
                'narrative' => [
                    'pt' => 'Por cerca de 24 bilhões de anos — quase duas vezes a idade atual do Universo — a estrela brilha em tom âmbar com raras supererupções',
                    'en' => 'For roughly 24 billion years — nearly twice the current age of the Universe — the star shines in steady amber light with rare superflares',
                ],
                'physics_notes' => [
                    'pt' => 'Menor emissão ultravioleta extrema preserva atmosferas planetárias na zona habitável por eras',
                    'en' => 'Lower extreme-UV flux preserves planetary atmospheres in the habitable zone across eons',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::RedGiant,
                'title' => ['pt' => 'Ramo das gigantes vermelhas', 'en' => 'Red giant branch'],
                'age_myr' => 25500.0,
                'duration_myr' => 2200.0,
                'surface_temp_k' => 3600.0,
                'luminosity_solar' => 420.0,
                'radius_solar' => 52.0,
                'color_hex' => '#E76F51',
                'narrative' => [
                    'pt' => 'Quando o hidrogênio central enfim se esgota, o envelope se expande em dezenas de raios solares até o flash de hélio reacender o núcleo',
                    'en' => 'Once core hydrogen finally runs out, the outer envelope swells to dozens of solar radii until a helium flash reignites the core',
                ],
                'physics_notes' => [
                    'pt' => 'A queima em casca de hidrogênio ao redor do caroço degenerado de hélio impulsiona a expansão',
                    'en' => 'Hydrogen-shell burning around a degenerate helium core drives the giant expansion',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::PlanetaryNebula,
                'title' => ['pt' => 'Nebulosa planetária discreta', 'en' => 'Faint planetary nebula'],
                'age_myr' => 27950.0,
                'duration_myr' => 0.05,
                'surface_temp_k' => 75000.0,
                'luminosity_solar' => 1800.0,
                'radius_solar' => 0.25,
                'color_hex' => '#64DFDF',
                'narrative' => [
                    'pt' => 'Pulsações térmicas desprendem o envelope tênue em uma casca ionizada pela radiação ultravioleta do núcleo recém-exposto',
                    'en' => 'Thermal pulses peel away the tenuous envelope into a glowing shell ionized by ultraviolet light from the newly exposed core',
                ],
                'physics_notes' => [
                    'pt' => 'Por ter pouca massa inicial, o envelope ejetado é mais leve e difuso do que em estrelas de 2–3 M☉',
                    'en' => 'Because of the lower initial mass, the ejected shell is lighter and more diffuse than in 2–3 M☉ stars',
                ],
            ],
            [
                'stage_order' => 5,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Anã branca de carbono-oxigênio', 'en' => 'Carbon-oxygen white dwarf'],
                'age_myr' => 28000.0,
                'duration_myr' => null,
                'surface_temp_k' => 18000.0,
                'luminosity_solar' => 0.008,
                'radius_solar' => 0.014,
                'color_hex' => '#DCEBFF',
                'narrative' => [
                    'pt' => 'Resta uma brasa do tamanho da Terra com cerca de metade da massa solar, sustentada pela pressão de degenerescência eletrônica',
                    'en' => 'An Earth-sized ember with roughly half a solar mass remains, held up against gravity by electron degeneracy pressure',
                ],
                'physics_notes' => [
                    'pt' => 'Massa final típica de ~0,52 M☉; levará trilhões de anos para esfriar até uma anã negra',
                    'en' => 'Typical final mass ~0.52 M☉; cooling to a black dwarf will take trillions of years',
                ],
            ],
        ]);

        // 8) Gigante antiga pobre em metais (Halo, 1.1 M☉, Z=0.004)
        $metalPoorGiant = StellarModel::updateOrCreate(
            ['slug' => 'metal-poor-giant-11m'],
            [
                'name' => ['pt' => 'Gigante antiga pobre em metais (Halo)', 'en' => 'Metal-poor halo giant'],
                'summary' => [
                    'pt' => 'Com um terço dos elementos pesados do Sol, estrelas antigas do halo galáctico — como Arcturus — queimam mais quente e evoluem bem mais rápido',
                    'en' => 'With a third of the Sun’s heavy elements, ancient galactic halo stars — like Arcturus — burn hotter and evolve markedly faster',
                ],
                'reference_object_id' => $arcturusId,
                'initial_mass_solar' => 1.1,
                'metallicity_z' => 0.004,
                'lifespan_myr' => 7400.0,
                'final_remnant' => StellarRemnant::WhiteDwarf,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($metalPoorGiant, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Colapso em gás primordial enriquecido', 'en' => 'Collapse in early-enriched gas'],
                'age_myr' => 0.2,
                'duration_myr' => 28.0,
                'surface_temp_k' => 4600.0,
                'luminosity_solar' => 3.4,
                'radius_solar' => 2.9,
                'color_hex' => '#F9C784',
                'narrative' => [
                    'pt' => 'Nascida há mais de 7 bilhões de anos em uma galáxia ainda jovem, esta estrela herdou poucos átomos de ferro e carbono de gerações anteriores',
                    'en' => 'Born over 7 billion years ago in a younger galaxy, this star inherited few iron and carbon atoms from earlier stellar generations',
                ],
                'physics_notes' => [
                    'pt' => 'Metalicidade Z ≈ 0,004 (~[Fe/H] = −0,5 dex), típica do disco espesso e do halo da Via Láctea',
                    'en' => 'Metallicity Z ≈ 0.004 (~[Fe/H] = −0.5 dex), typical of the Milky Way’s thick disk and halo',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal mais transparente', 'en' => 'More transparent main sequence'],
                'age_myr' => 3200.0,
                'duration_myr' => 6100.0,
                'surface_temp_k' => 6450.0,
                'luminosity_solar' => 2.2,
                'radius_solar' => 1.18,
                'color_hex' => '#FFF3D6',
                'narrative' => [
                    'pt' => 'Com menos elementos pesados bloqueando a saída de radiação, o gás fica mais transparente: a estrela brilha mais quente e consome seu combustível antes de uma gêmea solar',
                    'en' => 'With fewer heavy elements blocking escaping radiation, the plasma is more transparent: the star shines hotter and exhausts its fuel faster than a metal-rich twin',
                ],
                'physics_notes' => [
                    'pt' => 'Menor opacidade radiativa desloca a estrela para a esquerda (mais azul) no diagrama H-R',
                    'en' => 'Lower radiative opacity shifts the star leftward (bluer) on the H-R diagram',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::Subgiant,
                'title' => ['pt' => 'Subgigante em transição', 'en' => 'Subgiant transition'],
                'age_myr' => 6300.0,
                'duration_myr' => 550.0,
                'surface_temp_k' => 5400.0,
                'luminosity_solar' => 4.8,
                'radius_solar' => 2.5,
                'color_hex' => '#FFE099',
                'narrative' => [
                    'pt' => 'O núcleo inerte de hélio contrai enquanto a fotosfera esfria e se alarga, levando a estrela em direção ao ramo das gigantes',
                    'en' => 'The inert helium core contracts while the photosphere cools and expands, steering the star onto the giant branch',
                ],
                'physics_notes' => [
                    'pt' => 'Em aglomerados globulares como M13, o ponto de saída (turnoff) dessa fase mede a idade do aglomerado',
                    'en' => 'In globular clusters like M13, the turnoff point into this phase serves as a cosmic clock',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::RedGiant,
                'title' => ['pt' => 'Gigante laranja (Fase Arcturus)', 'en' => 'Orange giant (Arcturus phase)'],
                'age_myr' => 7050.0,
                'duration_myr' => 330.0,
                'surface_temp_k' => 4290.0,
                'luminosity_solar' => 170.0,
                'radius_solar' => 25.4,
                'color_hex' => '#FF9F43',
                'narrative' => [
                    'pt' => 'Com 25 vezes o diâmetro do Sol e quase 170 vezes sua luminosidade, a estrela domina o céu noturno com brilho alaranjado intenso — exatamente o estágio atual de Arcturus',
                    'en' => 'At 25 times the Sun’s diameter and nearly 170 times its luminosity, the star dominates the night sky with rich orange light — matching Arcturus today',
                ],
                'physics_notes' => [
                    'pt' => 'A baixa metalicidade mantém a gigante ligeiramente mais quente (laranja) do que uma gigante rica em metais de mesma massa',
                    'en' => 'Low metallicity keeps the giant slightly warmer (orange) than a metal-rich giant of equal mass',
                ],
            ],
            [
                'stage_order' => 5,
                'phase' => EvolutionPhase::PlanetaryNebula,
                'title' => ['pt' => 'Ejeção do envelope', 'en' => 'Envelope ejection'],
                'age_myr' => 7395.0,
                'duration_myr' => 0.03,
                'surface_temp_k' => 95000.0,
                'luminosity_solar' => 4200.0,
                'radius_solar' => 0.24,
                'color_hex' => '#56CFE1',
                'narrative' => [
                    'pt' => 'Ventos estelares do ramo assintótico varrem as camadas externas ricas em carbono recém-sintetizado de volta ao meio interestelar',
                    'en' => 'Asymptotic giant winds sweep the outer layers — newly enriched with dredged-up carbon — back into the interstellar medium',
                ],
                'physics_notes' => [
                    'pt' => 'Estrelas antigas de baixa massa são uma das principais fontes de carbono e nitrogênio da galáxia',
                    'en' => 'Old low-mass stars are major suppliers of galactic carbon and nitrogen',
                ],
            ],
            [
                'stage_order' => 6,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Anã branca antiga', 'en' => 'Ancient white dwarf'],
                'age_myr' => 7400.0,
                'duration_myr' => null,
                'surface_temp_k' => 24000.0,
                'luminosity_solar' => 0.02,
                'radius_solar' => 0.013,
                'color_hex' => '#E2F1FF',
                'narrative' => [
                    'pt' => 'O núcleo cristaliza lentamente em carbono e oxigênio, encerrando a trajetória de uma sobrevivente da juventude da Via Láctea',
                    'en' => 'The core slowly crystallizes into carbon and oxygen, closing the story of a survivor from the Milky Way’s youth',
                ],
                'physics_notes' => [
                    'pt' => 'Massa remanescente de ~0,56 M☉; a cristalização libera calor latente que retarda o resfriamento',
                    'en' => 'Remnant mass ~0.56 M☉; core crystallization releases latent heat that slows cooling',
                ],
            ],
        ]);

        // 9) Cefeida pulsante (5.5 M☉)
        $cepheid = StellarModel::updateOrCreate(
            ['slug' => 'cepheid-pulsator-55m'],
            [
                'name' => ['pt' => 'Cefeida pulsante (5,5 M☉)', 'en' => 'Pulsating Cepheid variable (5.5 M☉)'],
                'summary' => [
                    'pt' => 'Durante a queima de hélio, estrelas intermediárias cruzam a faixa de instabilidade e pulsam com ritmo preciso — o farol que permitiu medir o tamanho do Universo',
                    'en' => 'During core helium burning, intermediate-mass stars cross the instability strip and pulse like clockwork — the standard candles that revealed the scale of the Universe',
                ],
                'reference_object_id' => $polarisId,
                'initial_mass_solar' => 5.5,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 88.0,
                'final_remnant' => StellarRemnant::WhiteDwarf,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($cepheid, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Ignição rápida', 'en' => 'Rapid ignition'],
                'age_myr' => 0.05,
                'duration_myr' => 0.8,
                'surface_temp_k' => 7500.0,
                'luminosity_solar' => 280.0,
                'radius_solar' => 9.5,
                'color_hex' => '#D8E8FF',
                'narrative' => [
                    'pt' => 'Com mais de cinco massas solares, a gravidade esmaga o núcleo em menos de um milhão de anos, disparando o ciclo CNO',
                    'en' => 'With over five solar masses, gravity crushes the core in under a million years, switching on the CNO cycle',
                ],
                'physics_notes' => [
                    'pt' => 'Acima de ~1,3 M☉, o ciclo carbono-nitrogênio-oxigênio domina a fusão de hidrogênio em núcleo convectivo',
                    'en' => 'Above ~1.3 M☉, the CNO cycle dominates hydrogen fusion inside a convective core',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal (Tipo B)', 'en' => 'Main sequence (B-type)'],
                'age_myr' => 38.0,
                'duration_myr' => 74.0,
                'surface_temp_k' => 17200.0,
                'luminosity_solar' => 850.0,
                'radius_solar' => 3.3,
                'color_hex' => '#9BC5FF',
                'narrative' => [
                    'pt' => 'Brilha em azul-branco intenso com quase mil vezes a potência do Sol, queimando seu hidrogênio em poucas dezenas de milhões de anos',
                    'en' => 'Shines brilliant blue-white at nearly a thousand solar luminosities, burning through its core hydrogen in tens of millions of years',
                ],
                'physics_notes' => [
                    'pt' => 'A relação massa-luminosidade (L ∝ M^3,5) encurta drasticamente o tempo de vida na sequência principal',
                    'en' => 'The mass-luminosity relation (L ∝ M^3.5) sharply shortens main-sequence longevity',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::RedGiant,
                'title' => ['pt' => 'Primeira ascensão gigante', 'en' => 'First giant ascent'],
                'age_myr' => 76.0,
                'duration_myr' => 2.5,
                'surface_temp_k' => 4100.0,
                'luminosity_solar' => 1500.0,
                'radius_solar' => 76.0,
                'color_hex' => '#F2845C',
                'narrative' => [
                    'pt' => 'Sem precisar de flash degenerado, o núcleo quente inicia a fusão de hélio em carbono de forma contínua e começa a contrair o envelope',
                    'en' => 'Without a degenerate flash, the hot core smoothly ignites helium fusion into carbon and begins drawing the envelope back in',
                ],
                'physics_notes' => [
                    'pt' => 'Estrelas acima de ~2,2 M☉ acendem o hélio em regime não degenerado',
                    'en' => 'Stars above ~2.2 M☉ ignite core helium under non-degenerate conditions',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::BlueSupergiant,
                'title' => ['pt' => 'Laço azul · Cefeida pulsante (Fase Polaris)', 'en' => 'Blue loop · Pulsating Cepheid (Polaris phase)'],
                'age_myr' => 81.5,
                'duration_myr' => 8.5,
                'surface_temp_k' => 6000.0,
                'luminosity_solar' => 2200.0,
                'radius_solar' => 43.0,
                'color_hex' => '#FFF2B2',
                'narrative' => [
                    'pt' => 'A estrela cruza a faixa de instabilidade e passa a expandir e contrair ritmicamente em dias — o mecanismo que Henrietta Leavitt traduziu na Lei Período-Luminosidade',
                    'en' => 'The star crosses the instability strip and pulsates rhythmically over days — the engine behind Henrietta Leavitt’s Period-Luminosity Law',
                ],
                'physics_notes' => [
                    'pt' => 'O mecanismo κ (ionização parcial de hélio II) aprisiona e libera radiação como uma válvula térmica',
                    'en' => 'The κ-mechanism (partial He II ionization) traps and releases heat like a thermal valve',
                ],
            ],
            [
                'stage_order' => 5,
                'phase' => EvolutionPhase::PlanetaryNebula,
                'title' => ['pt' => 'Nebulosa planetária bipolar', 'en' => 'Bipolar planetary nebula'],
                'age_myr' => 87.95,
                'duration_myr' => 0.02,
                'surface_temp_k' => 160000.0,
                'luminosity_solar' => 12000.0,
                'radius_solar' => 0.14,
                'color_hex' => '#FF5C8A',
                'narrative' => [
                    'pt' => 'Um núcleo ardente de mais de 150 mil kelvin esculpe jatos e asas de gás ionizado semelhantes à Nebulosa da Borboleta (NGC 6302)',
                    'en' => 'A scorching core above 150,000 K carves ionized wings and jets reminiscent of the Butterfly Nebula (NGC 6302)',
                ],
                'physics_notes' => [
                    'pt' => 'A evolução pós-AGB em 5–6 M☉ é tão rápida que a nebulosa brilha intensamente por apenas alguns milhares de anos',
                    'en' => 'Post-AGB evolution at 5–6 M☉ is so rapid that the nebula blazes brightly for only a few millennia',
                ],
            ],
            [
                'stage_order' => 6,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Anã branca massiva', 'en' => 'Massive white dwarf'],
                'age_myr' => 88.0,
                'duration_myr' => null,
                'surface_temp_k' => 45000.0,
                'luminosity_solar' => 0.12,
                'radius_solar' => 0.0085,
                'color_hex' => '#CBE4FF',
                'narrative' => [
                    'pt' => 'Fica para trás uma anã branca compacta e ultradensa com quase 1 massa solar — próxima do teto permitido antes de virar supernova',
                    'en' => 'Left behind is a compact, ultradense white dwarf near 1 solar mass — close to the upper mass ceiling before supernova territory',
                ],
                'physics_notes' => [
                    'pt' => 'Quanto mais massiva a anã branca, menor seu raio (relação inversa da matéria degenerada)',
                    'en' => 'The more massive a white dwarf, the smaller its radius (the inverse relation of degenerate matter)',
                ],
            ],
        ]);

        // 10) Fronteira de supernova por captura eletrônica (9 M☉ -> Caranguejo)
        $ecsnStar = StellarModel::updateOrCreate(
            ['slug' => 'electron-capture-9m'],
            [
                'name' => ['pt' => 'Fronteira de supernova (9 M☉)', 'en' => 'Supernova threshold star (9 M☉)'],
                'summary' => [
                    'pt' => 'No limite exato entre anã branca e estrela de nêutrons: um núcleo de oxigênio-neônio-magnésio colapsa por captura de elétrons — o cenário clássico da Nebulosa do Caranguejo',
                    'en' => 'Right on the knife-edge between white dwarf and neutron star: an oxygen-neon-magnesium core collapses via electron capture — the leading model for the Crab Nebula',
                ],
                'reference_object_id' => $crabId,
                'initial_mass_solar' => 9.0,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 31.0,
                'final_remnant' => StellarRemnant::NeutronStar,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($ecsnStar, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Berço molecular denso', 'en' => 'Dense molecular cradle'],
                'age_myr' => 0.02,
                'duration_myr' => 0.25,
                'surface_temp_k' => 11000.0,
                'luminosity_solar' => 1200.0,
                'radius_solar' => 9.5,
                'color_hex' => '#B7D7FF',
                'narrative' => [
                    'pt' => 'A estrela acende em apenas algumas centenas de milhares de anos, soprando ventos ultravioletas que escavam uma cavidade na nuvem mãe',
                    'en' => 'The star ignites within a few hundred thousand years, blasting ultraviolet winds that carve a cavity in its parent cloud',
                ],
                'physics_notes' => [
                    'pt' => 'Estrelas entre 8 e 10 M☉ formam a população mais numerosa de progenitoras de supernovas de colapso',
                    'en' => 'Stars between 8 and 10 M☉ represent the most numerous class of core-collapse supernova progenitors',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal (Tipo B1)', 'en' => 'Main sequence (B1-type)'],
                'age_myr' => 14.0,
                'duration_myr' => 27.5,
                'surface_temp_k' => 23500.0,
                'luminosity_solar' => 4600.0,
                'radius_solar' => 4.1,
                'color_hex' => '#7FB3FF',
                'narrative' => [
                    'pt' => 'Quase cinco mil vezes mais luminosa que o Sol, ela funde hidrogênio em ritmo frenético por menos de 30 milhões de anos',
                    'en' => 'Nearly five thousand times more luminous than the Sun, it fuses hydrogen furiously for under 30 million years',
                ],
                'physics_notes' => [
                    'pt' => 'Núcleo convectivo robusto mistura carbono e nitrogênio em altas temperaturas centrais (~30 MK)',
                    'en' => 'A vigorous convective core burns hydrogen via the CNO cycle at ~30 MK',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::RedSupergiant,
                'title' => ['pt' => 'Super-AGB com núcleo de O-Ne-Mg', 'en' => 'Super-AGB with O-Ne-Mg core'],
                'age_myr' => 30.8,
                'duration_myr' => 3.4,
                'surface_temp_k' => 3400.0,
                'luminosity_solar' => 38000.0,
                'radius_solar' => 560.0,
                'color_hex' => '#E6533C',
                'narrative' => [
                    'pt' => 'Após queimar carbono fora do centro, o núcleo degenerado de oxigênio, neônio e magnésio cresce até encostar no limite de Chandrasekhar (~1,37 M☉)',
                    'en' => 'After off-center carbon burning, a degenerate oxygen-neon-magnesium core grows right up to the Chandrasekhar edge (~1.37 M☉)',
                ],
                'physics_notes' => [
                    'pt' => 'Em vez de formar ferro, a densidade extrema força prótons de Mg-24 e Ne-20 a capturarem elétrons livres',
                    'en' => 'Instead of forging iron, extreme density forces Mg-24 and Ne-20 nuclei to capture free electrons',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Supernova,
                'title' => ['pt' => 'Supernova por captura eletrônica', 'en' => 'Electron-capture supernova'],
                'age_myr' => 31.0,
                'duration_myr' => 0.0001,
                'surface_temp_k' => 28000.0,
                'luminosity_solar' => 350000000.0,
                'radius_solar' => 9000.0,
                'color_hex' => '#FFFFFF',
                'narrative' => [
                    'pt' => 'Sem os elétrons que sustentavam a pressão, o núcleo despenca em frações de segundo e rebota — gerando uma explosão limpa e de baixa velocidade como a SN 1054',
                    'en' => 'Robbed of electron degeneracy support, the core plunges in fractions of a second and rebounds — producing a clean, lower-energy blast like SN 1054',
                ],
                'physics_notes' => [
                    'pt' => 'A baixa abundância de ferro e a velocidade moderada dos filamentos da Nebulosa do Caranguejo reforçam esse canal',
                    'en' => 'The Crab Nebula’s low iron yield and moderate filament speeds closely match this channel',
                ],
            ],
            [
                'stage_order' => 5,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Pulsar jovem (Tipo Caranguejo)', 'en' => 'Young pulsar (Crab-like)'],
                'age_myr' => 31.001,
                'duration_myr' => null,
                'surface_temp_k' => 600000.0,
                'luminosity_solar' => 0.5,
                'radius_solar' => 0.000017,
                'color_hex' => '#3CE8B5',
                'narrative' => [
                    'pt' => 'Uma esfera de nêutrons de ~20 km de diâmetro gira dezenas de vezes por segundo, energizando uma nebulosa de vento de pulsar em rádio, óptico e raios X',
                    'en' => 'A ~20 km neutron sphere spins dozens of times per second, powering a pulsar wind nebula across radio, optical, and X-rays',
                ],
                'physics_notes' => [
                    'pt' => 'Conservação do momento angular e do fluxo magnético amplifica a rotação e o campo a ~10¹² gauss',
                    'en' => 'Conservation of angular momentum and magnetic flux spins the core up and amplifies fields to ~10¹² gauss',
                ],
            ],
        ]);

        // 11) Supergigante azul (22 M☉ -> Rigel)
        $blueSupergiant = StellarModel::updateOrCreate(
            ['slug' => 'blue-supergiant-22m'],
            [
                'name' => ['pt' => 'Supergigante azul (22 M☉ · Rigel)', 'en' => 'Blue supergiant (22 M☉ · Rigel)'],
                'summary' => [
                    'pt' => 'Um farol azul-branco de cem mil sóis no pé de Órion: queima rápido, sopra ventos supersônicos e pode explodir tanto como supergigante vermelha quanto azul',
                    'en' => 'A hundred-thousand-sun blue-white beacon at Orion’s foot: burns fast, drives supersonic winds, and ends in violent iron-core collapse',
                ],
                'reference_object_id' => $rigelId,
                'initial_mass_solar' => 22.0,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 8.6,
                'final_remnant' => StellarRemnant::NeutronStar,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($blueSupergiant, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Acreção massiva em associação OB', 'en' => 'Massive accretion in an OB association'],
                'age_myr' => 0.01,
                'duration_myr' => 0.08,
                'surface_temp_k' => 22000.0,
                'luminosity_solar' => 18000.0,
                'radius_solar' => 9.0,
                'color_hex' => '#9EC8FF',
                'narrative' => [
                    'pt' => 'Em menos de 100 mil anos a estrela já atinge a sequência principal enquanto ainda devora os restos do casulo molecular ao redor',
                    'en' => 'In under 100,000 years the star reaches the main sequence while still accreting the remnants of its surrounding molecular cocoon',
                ],
                'physics_notes' => [
                    'pt' => 'A pressão de radiação em estrelas de >20 M☉ compete diretamente com a gravidade durante a formação',
                    'en' => 'Radiation pressure in >20 M☉ stars directly competes against gravity during formation',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal (Tipo O8)', 'en' => 'Main sequence (O8-type)'],
                'age_myr' => 3.5,
                'duration_myr' => 7.2,
                'surface_temp_k' => 35500.0,
                'luminosity_solar' => 68000.0,
                'radius_solar' => 6.8,
                'color_hex' => '#66A3FF',
                'narrative' => [
                    'pt' => 'Radiação ultravioleta feroz ioniza nuvens a dezenas de anos-luz de distância — é assim que estrelas O iluminam complexos inteiros como Órion',
                    'en' => 'Fierce ultraviolet radiation ionizes clouds dozens of light-years away — powering entire nebular complexes like Orion',
                ],
                'physics_notes' => [
                    'pt' => 'Ventos estelares guiados por linhas espectrais metálicas já removem frações significativas da massa',
                    'en' => 'Line-driven stellar winds steadily strip away substantial fractions of the star’s mass',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::BlueSupergiant,
                'title' => ['pt' => 'Supergigante azul (Fase Rigel)', 'en' => 'Blue supergiant (Rigel phase)'],
                'age_myr' => 7.7,
                'duration_myr' => 0.65,
                'surface_temp_k' => 12100.0,
                'luminosity_solar' => 120000.0,
                'radius_solar' => 79.0,
                'color_hex' => '#A8D0FF',
                'narrative' => [
                    'pt' => 'Com quase 80 raios solares e 120 mil vezes o brilho do Sol, a estrela ilumina a distante Nebulosa Cabeça de Bruxa apenas com luz refletida — o retrato atual de Rigel',
                    'en' => 'At nearly 80 solar radii and 120,000 solar luminosities, the star lights up the distant Witch Head Nebula by reflection alone — Rigel’s current portrait',
                ],
                'physics_notes' => [
                    'pt' => 'Supergigantes azuis também podem explodir diretamente nessa fase (como ocorreu na famosa SN 1987A)',
                    'en' => 'Blue supergiants can even explode directly from this stage (as seen in the famous SN 1987A)',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::RedSupergiant,
                'title' => ['pt' => 'Supergigante vermelha & camadas concêntricas', 'en' => 'Red supergiant & onion-shell burning'],
                'age_myr' => 8.45,
                'duration_myr' => 0.25,
                'surface_temp_k' => 3600.0,
                'luminosity_solar' => 160000.0,
                'radius_solar' => 1020.0,
                'color_hex' => '#D94330',
                'narrative' => [
                    'pt' => 'No interior, carbono, neônio, oxigênio e silício queimam em cascas cada vez mais rápidas — o último dia de silício produz um núcleo de ferro condenado',
                    'en' => 'Deep inside, carbon, neon, oxygen, and silicon burn in ever-faster concentric shells — the final day of silicon forging a doomed iron core',
                ],
                'physics_notes' => [
                    'pt' => 'A fusão de silício em ferro dura cerca de 24 horas; o ferro não libera energia ao se fundir',
                    'en' => 'Silicon burning into iron lasts roughly 24 hours; iron yields no energy upon fusion',
                ],
            ],
            [
                'stage_order' => 5,
                'phase' => EvolutionPhase::Supernova,
                'title' => ['pt' => 'Supernova Tipo II de colapso de núcleo', 'en' => 'Core-collapse Type II supernova'],
                'age_myr' => 8.6,
                'duration_myr' => 0.0001,
                'surface_temp_k' => 35000.0,
                'luminosity_solar' => 2200000000.0,
                'radius_solar' => 14000.0,
                'color_hex' => '#FFFDF7',
                'narrative' => [
                    'pt' => '99% da energia da explosão escapa primeiro em um pulso silencioso de neutrinos; a onda de choque rasga o envelope e brilha mais que uma galáxia inteira',
                    'en' => '99% of the blast’s energy escapes first as a silent burst of neutrinos; the shockwave tears through the envelope and outshines an entire galaxy',
                ],
                'physics_notes' => [
                    'pt' => 'A nucleossíntese explosiva sintetiza níquel-56 radioativo, cujo decaimento alimenta o brilho por meses',
                    'en' => 'Explosive nucleosynthesis forges radioactive nickel-56, whose decay powers the light curve for months',
                ],
            ],
            [
                'stage_order' => 6,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Estrela de nêutrons / Magnetar', 'en' => 'Neutron star / Magnetar'],
                'age_myr' => 8.601,
                'duration_myr' => null,
                'surface_temp_k' => 900000.0,
                'luminosity_solar' => 0.8,
                'radius_solar' => 0.000018,
                'color_hex' => '#4CC9F0',
                'narrative' => [
                    'pt' => 'O núcleo colapsado sobrevive como uma estrela de nêutrons massiva (~1,7 M☉), cercada por uma casca em expansão rica em oxigênio e silício',
                    'en' => 'The collapsed core survives as a heavy neutron star (~1.7 M☉), ringed by an expanding shell rich in oxygen and silicon',
                ],
                'physics_notes' => [
                    'pt' => 'Se o recuo de matéria (fallback) for alto o suficiente, estrelas na faixa de 20–25 M☉ podem cruzar o limite TOV e virar buraco negro',
                    'en' => 'With sufficient fallback accretion, 20–25 M☉ stars can cross the TOV limit and collapse into a black hole',
                ],
            ],
        ]);

        // 12) Estrela Wolf-Rayet desnudada (65 M☉ -> Alnilam)
        $wolfRayet = StellarModel::updateOrCreate(
            ['slug' => 'wolf-rayet-65m'],
            [
                'name' => ['pt' => 'Estrela Wolf-Rayet desnudada (65 M☉)', 'en' => 'Stripped Wolf-Rayet star (65 M☉)'],
                'summary' => [
                    'pt' => 'Ventos supersônicos arrancam toda a pele de hidrogênio e expõem um núcleo nu a 70.000 K — antes do colapso direto em um buraco negro estelar',
                    'en' => 'Supersonic winds strip away the entire hydrogen skin and bare a 70,000 K core — right before direct collapse into a stellar-mass black hole',
                ],
                'reference_object_id' => $alnilamId,
                'initial_mass_solar' => 65.0,
                'metallicity_z' => 0.014,
                'lifespan_myr' => 3.9,
                'final_remnant' => StellarRemnant::BlackHole,
                'is_preset' => true,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedStages($wolfRayet, [
            [
                'stage_order' => 1,
                'phase' => EvolutionPhase::Protostar,
                'title' => ['pt' => 'Nascimento explosivo no berçário OB', 'en' => 'Violent birth in an OB nursery'],
                'age_myr' => 0.005,
                'duration_myr' => 0.04,
                'surface_temp_k' => 30000.0,
                'luminosity_solar' => 150000.0,
                'radius_solar' => 14.0,
                'color_hex' => '#84B6FF',
                'narrative' => [
                    'pt' => 'A estrela atinge meio milhão de sóis ainda dentro da nuvem molecular, fotoevaporando discos planetários de estrelas vizinhas em torno dela',
                    'en' => 'The star reaches half a million solar luminosities while still embedded, photoevaporating protoplanetary disks around neighboring young stars',
                ],
                'physics_notes' => [
                    'pt' => 'Em 65 M☉, a estrela opera próxima ao limite de Eddington já no início da vida',
                    'en' => 'At 65 M☉, the star operates close to the Eddington luminosity limit from the very start',
                ],
            ],
            [
                'stage_order' => 2,
                'phase' => EvolutionPhase::MainSequence,
                'title' => ['pt' => 'Sequência principal extrema (Tipo O3)', 'en' => 'Extreme main sequence (O3-type)'],
                'age_myr' => 1.6,
                'duration_myr' => 3.1,
                'surface_temp_k' => 45500.0,
                'luminosity_solar' => 650000.0,
                'radius_solar' => 13.0,
                'color_hex' => '#5494FF',
                'narrative' => [
                    'pt' => 'Com quase meio milhão de vezes a luz do Sol, sua vida inteira cabe em menos de 4 milhões de anos — um piscar de olhos cósmico',
                    'en' => 'Blazing at over half a million solar luminosities, its entire life fits inside 4 million years — a cosmic blink',
                ],
                'physics_notes' => [
                    'pt' => 'A taxa de perda de massa ultrapassa 10⁻⁵ M☉ por ano, lançando gás a mais de 2.000 km/s',
                    'en' => 'Mass-loss rates exceed 10⁻⁵ M☉ per year, launching stellar winds past 2,000 km/s',
                ],
            ],
            [
                'stage_order' => 3,
                'phase' => EvolutionPhase::BlueSupergiant,
                'title' => ['pt' => 'Fase Wolf-Rayet (Núcleo nu de hélio/carbono)', 'en' => 'Wolf-Rayet phase (Bare helium/carbon core)'],
                'age_myr' => 3.55,
                'duration_myr' => 0.65,
                'surface_temp_k' => 72000.0,
                'luminosity_solar' => 520000.0,
                'radius_solar' => 4.6,
                'color_hex' => '#7AF0FF',
                'narrative' => [
                    'pt' => 'Os ventos arrancam mais da metade da massa original. Sem hidrogênio na superfície, o espectro exibe linhas largas de hélio, nitrogênio e carbono a 70.000 K',
                    'en' => 'Winds strip away more than half the star’s birth mass. Bare of hydrogen, its spectrum blazes with broad helium, nitrogen, and carbon lines at 70,000 K',
                ],
                'physics_notes' => [
                    'pt' => 'A sequência WN → WC expõe camadas cada vez mais profundas de cinzas da fusão nuclear',
                    'en' => 'The WN → WC progression exposes progressively deeper layers of nuclear fusion ash',
                ],
            ],
            [
                'stage_order' => 4,
                'phase' => EvolutionPhase::Supernova,
                'title' => ['pt' => 'Hipernova Tipo Ic / Explosão de raios gama', 'en' => 'Type Ic hypernova / Gamma-ray burst'],
                'age_myr' => 3.9,
                'duration_myr' => 0.0001,
                'surface_temp_k' => 95000.0,
                'luminosity_solar' => 15000000000.0,
                'radius_solar' => 18000.0,
                'color_hex' => '#FFFFFF',
                'narrative' => [
                    'pt' => 'O núcleo colapsa em buraco negro; se girar rápido o bastante, um disco de acreção momentâneo dispara jatos relativísticos que perfuram a estrela como uma explosão longa de raios gama',
                    'en' => 'The core collapses into a black hole; if spinning rapidly enough, a transient accretion disk launches relativistic jets straight out of the star as a long gamma-ray burst',
                ],
                'physics_notes' => [
                    'pt' => 'Sem envelope de hidrogênio ou hélio, o evento aparece como uma supernova desnudada (Tipo Ib/Ic) ou até colapso silencioso',
                    'en' => 'Devoid of hydrogen and helium envelopes, the blast appears as a stripped-envelope supernova (Type Ib/Ic) or even a quiet direct collapse',
                ],
            ],
            [
                'stage_order' => 5,
                'phase' => EvolutionPhase::Remnant,
                'title' => ['pt' => 'Buraco negro de massa estelar (~18 M☉)', 'en' => 'Stellar-mass black hole (~18 M☉)'],
                'age_myr' => 3.901,
                'duration_myr' => null,
                'surface_temp_k' => 0.0,
                'luminosity_solar' => 0.0,
                'radius_solar' => 0.000076,
                'color_hex' => '#141A29',
                'narrative' => [
                    'pt' => 'Resta um horizonte de eventos de ~53 km de raio — o tipo de buraco negro estelar cujas fusões binárias o LIGO, Virgo e KAGRA escutam em ondas gravitacionais',
                    'en' => 'An event horizon roughly 53 km in radius remains — the very class of stellar black holes whose binary mergers LIGO, Virgo, and KAGRA detect in gravitational waves',
                ],
                'physics_notes' => [
                    'pt' => 'Raio de Schwarzschild r_s = 2GM/c² ≈ 2,95 km por massa solar (~53 km para 18 M☉)',
                    'en' => 'Schwarzschild radius r_s = 2GM/c² ≈ 2.95 km per solar mass (~53 km for 18 M☉)',
                ],
            ],
        ]);

        // ══════════════════════════════════════════════════════════════════
        // 2. EXPEDIÇÕES
        // ══════════════════════════════════════════════════════════════════

        // 7) BlackHole (3/3): O jato relativístico de M87*
        $m87Jet = Expedition::updateOrCreate(
            ['slug' => 'm87-relativistic-jet'],
            [
                'title' => ['pt' => 'O jato relativístico de M87*', 'en' => 'The Relativistic Jet of M87*'],
                'tagline' => [
                    'pt' => 'Do anel de fótons fotografado pelo EHT até um feixe de plasma que atravessa 5.000 anos-luz',
                    'en' => 'From the photon ring imaged by the EHT to a plasma beam piercing 5,000 light-years',
                ],
                'summary' => [
                    'pt' => 'Acompanhe como um buraco negro giratório de 6,5 bilhões de sóis usa campos magnéticos torcidos para lançar matéria a 99% da velocidade da luz',
                    'en' => 'Trace how a spinning 6.5-billion-solar-mass black hole uses twisted magnetic fields to launch matter at 99% of light speed',
                ],
                'category' => ExpeditionCategory::BlackHole,
                'accent' => BrandAccent::Amber,
                'target_object_id' => $m87Id,
                'estimated_minutes' => 6,
                'sort_order' => 7,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($m87Jet, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'A sombra e o anel de fótons (EHT)', 'en' => 'The shadow and photon ring (EHT)'],
                'distance_label' => ['pt' => '~2,6 raios de Schwarzschild (~380 UA)', 'en' => '~2.6 Schwarzschild radii (~380 AU)'],
                'telemetry' => [
                    'mass' => '6,5 × 10⁹ M☉',
                    'baseline' => ['pt' => 'Terra inteira (1,3 mm)', 'en' => 'Earth-sized (1.3 mm)'],
                    'resolution' => '20 μas',
                ],
                'narrative' => [
                    'pt' => 'Em 2019, radiotelescópios sincronizados do Atacama (ALMA/APEX) ao Polo Sul, Havaí, México e Europa ligaram a Terra inteira como um único espelho virtual — revelando o primeiro retrato direto de uma sombra de buraco negro',
                    'en' => 'In 2019, radio observatories from the Atacama (ALMA/APEX) to the South Pole, Hawaii, Mexico, and Europe linked Earth into one virtual dish — capturing the first direct portrait of a black hole’s shadow',
                ],
                'deep_dive' => [
                    'pt' => 'A metade inferior do anel aparece mais brilhante por Doppler relativístico: o plasma girando na nossa direção tem sua luz amplificada',
                    'en' => 'The ring’s southern half glows brighter via relativistic Doppler beaming: plasma rotating toward Earth appears boosted',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Ergosfera: a turbina magnética', 'en' => 'Ergosphere: the magnetic turbine'],
                'distance_label' => ['pt' => '~5–20 raios gravitacionais', 'en' => '~5–20 gravitational radii'],
                'telemetry' => [
                    'mechanism' => 'Blandford–Znajek',
                    'magnetic_field' => '1–30 G',
                    'jet_power' => '~10⁴⁴ erg/s',
                ],
                'narrative' => [
                    'pt' => 'A rotação de M87* arrasta o próprio espaço-tempo ao redor do horizonte. Linhas de campo magnético mergulhadas na ergosfera são torcidas como uma mola gigante, extraindo energia rotacional do buraco negro',
                    'en' => 'M87*’s spin drags spacetime itself around the horizon. Magnetic field lines threading the ergosphere twist into a colossal spring, tapping the black hole’s rotational energy',
                ],
                'deep_dive' => [
                    'pt' => 'Observações polarimétricas do EHT em 2021 confirmaram campos magnéticos fortemente ordenados e espiralados bem na base do jato',
                    'en' => 'Polarized EHT observations in 2021 confirmed strongly ordered, spiraling magnetic fields right at the jet’s base',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Nó HST-1 e a ilusão superluminal', 'en' => 'Knot HST-1 and superluminal illusion'],
                'distance_label' => ['pt' => '~200 anos-luz do núcleo', 'en' => '~200 light-years from core'],
                'telemetry' => [
                    'true_speed' => '~0,99 c',
                    'apparent_speed' => '6,0 c',
                    'viewing_angle' => '~17°',
                ],
                'narrative' => [
                    'pt' => 'Nuvens de plasma no nó HST-1 parecem cruzar o céu a seis vezes a velocidade da luz. Não violam Einstein: como o jato aponta quase na nossa direção, cada pulso de luz percorre menos distância que o anterior',
                    'en' => 'Plasma knots in HST-1 appear to race across the sky at six times the speed of light. Einstein still holds: because the jet aims nearly toward us, each light pulse travels a shorter path than the last',
                ],
                'deep_dive' => [
                    'pt' => 'Esse efeito geométrico de projeção relativística só ocorre quando a velocidade real ultrapassa ~0,98 c em ângulos rasos',
                    'en' => 'This geometric projection effect only appears when true velocities exceed ~0.98 c along shallow viewing angles',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'O feixe galáctico de 5.000 anos-luz', 'en' => 'The 5,000-light-year galactic beam'],
                'distance_label' => ['pt' => '~5.000 anos-luz', 'en' => '~5,000 light-years'],
                'telemetry' => [
                    'band' => ['pt' => 'Rádio · Óptico · Raios X', 'en' => 'Radio · Optical · X-ray'],
                    'radiation' => ['pt' => 'Síncrotron', 'en' => 'Synchrotron'],
                    'host_galaxy' => 'M87 (Virgo)',
                ],
                'narrative' => [
                    'pt' => 'O jato fura a galáxia elíptica gigante inteira e aquece o gás do Aglomerado de Virgem, impedindo que ele esfrie e forme novas estrelas — um buraco negro regulando o destino de trilhões de sóis',
                    'en' => 'The beam punches through the entire giant elliptical galaxy and heats the Virgo Cluster gas, preventing it from cooling into new stars — one black hole regulating the fate of trillions of suns',
                ],
                'deep_dive' => [
                    'pt' => 'Na mesma faixa do Atlas, compare M87* com Cygnus A para ver dois jatos relativísticos em escalas complementares',
                    'en' => 'In the Atlas, compare M87* with Cygnus A to inspect two relativistic jets at complementary scales',
                ],
            ],
        ]);

        // 8) CosmicScale (3/3): A ilusão de profundidade do Cinturão de Órion
        $orionsBelt = Expedition::updateOrCreate(
            ['slug' => 'traversing-orions-belt'],
            [
                'title' => ['pt' => 'A ilusão 3D do Cinturão de Órion', 'en' => 'The 3D Illusion of Orion’s Belt'],
                'tagline' => [
                    'pt' => 'Alnitak, Alnilam e Mintaka parecem irmãs lado a lado — até você sair do plano da Terra',
                    'en' => 'Alnitak, Alnilam, and Mintaka look like side-by-side siblings — until you leave Earth’s vantage point',
                ],
                'summary' => [
                    'pt' => 'A travessia que dá nome ao Balteus Orionis: voe através do Complexo Molecular de Órion e descubra centenas de anos-luz de profundidade escondidos atrás das Três Marias',
                    'en' => 'The namesake journey of Balteus Orionis: fly through the Orion Molecular Cloud Complex and uncover hundreds of light-years of hidden depth behind the Belt',
                ],
                'category' => ExpeditionCategory::CosmicScale,
                'accent' => BrandAccent::Cobalt,
                'target_object_id' => $alnilamId,
                'estimated_minutes' => 5,
                'sort_order' => 8,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($orionsBelt, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'O asterismo plano visto da Terra', 'en' => 'The flat asterism seen from Earth'],
                'distance_label' => ['pt' => '0 anos-luz (linha de visada)', 'en' => '0 light-years (line of sight)'],
                'telemetry' => [
                    'angular_span' => '2,7°',
                    'stars' => 'ζ · ε · δ Ori',
                    'apparent_mag' => '1,7 – 2,2',
                ],
                'narrative' => [
                    'pt' => 'No céu do verão austral, as Três Marias formam uma régua quase perfeita de 2,7 graus. Nosso cérebro lê constelações como desenhos em uma abóbada rasa, mas cada ponto de luz está suspenso em uma camada distinta da Via Láctea',
                    'en' => 'Across the southern summer sky, the Belt forms a razor-straight 2.7-degree ruler. Human vision flattens constellations onto a shallow dome, yet each pinpoint hangs at a different depth inside the Milky Way',
                ],
                'deep_dive' => [
                    'pt' => 'O nome “Balteus Orionis” vem justamente do latim astronômico para o Cinturão de Órion — o eixo que guia o olho para M42 e a Cabeça de Cavalo',
                    'en' => 'The name “Balteus Orionis” comes from astronomical Latin for Orion’s Belt — the visual guidepost pointing toward M42 and the Horsehead',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Mintaka e Alnitak: a linha de frente', 'en' => 'Mintaka and Alnitak: the front line'],
                'distance_label' => ['pt' => '~1.200–1.260 anos-luz', 'en' => '~1,200–1,260 light-years'],
                'telemetry' => [
                    'mintaka' => ['pt' => 'Sistema múltiplo O9', 'en' => 'O9 multiple system'],
                    'alnitak' => ['pt' => 'Supergigante O9.7', 'en' => 'O9.7 supergiant'],
                    'luminosity' => '> 190.000 L☉',
                ],
                'narrative' => [
                    'pt' => 'Ao cruzar 1.200 anos-luz, chegamos primeiro às duas pontas do cinturão. Alnitak, na extremidade leste, derrama radiação ultravioleta diretamente sobre a Nebulosa da Chama e esculpe a silhueta da Cabeça de Cavalo (IC 434',
                    'en' => 'After 1,200 light-years, we reach the two outer gems first. Alnitak, on the eastern edge, floods the Flame Nebula with ultraviolet light and backlights the Horsehead Nebula (IC 434',
                ],
                'deep_dive' => [
                    'pt' => 'Mintaka fica praticamente sobre o equador celeste — nasce quase exatamente no leste e se põe no oeste em qualquer lugar habitado da Terra',
                    'en' => 'Mintaka sits almost directly on the celestial equator — rising nearly due east and setting due west from anywhere on Earth',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Entre poeira e berçários: M42 e IC 434', 'en' => 'Through dust and nurseries: M42 and IC 434'],
                'distance_label' => ['pt' => '~1.344–1.375 anos-luz', 'en' => '~1,344–1,375 light-years'],
                'telemetry' => [
                    'complex_width' => ['pt' => 'centenas de anos-luz', 'en' => 'hundreds of ly'],
                    'm42_distance' => '1.344 ly',
                    'gas_mass' => '> 200.000 M☉',
                ],
                'narrative' => [
                    'pt' => 'Logo atrás das pontas do cinturão estende-se um continente invisível de gás molecular frio. Onde estrelas jovens rasgam a nuvem, acendem-se a Grande Nebulosa de Órion (M42) e os filamentos vermelhos de IC 434',
                    'en' => 'Just beyond the outer Belt stars stretches a vast continent of cold molecular gas. Wherever newborn stars break through, the Great Orion Nebula (M42) and IC 434’s crimson filaments ignite',
                ],
                'deep_dive' => [
                    'pt' => 'O radiotelescópio ALMA e o James Webb revelaram centenas de discos protoplanetários (“proplyds”) sendo esculpidos em tempo real dentro de M42',
                    'en' => 'ALMA and JWST have resolved hundreds of protoplanetary disks (“proplyds”) being sculpted in real time inside M42',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Alnilam: o gigante solitário no fundo', 'en' => 'Alnilam: the lone giant in the background'],
                'distance_label' => ['pt' => '~1.950–2.000 anos-luz', 'en' => '~1,950–2,000 light-years'],
                'telemetry' => [
                    'depth_gap' => ['pt' => '+700 anos-luz atrás', 'en' => '+700 ly deeper'],
                    'luminosity' => '~530.000 L☉',
                    'wind_speed' => '2.000 km/s',
                ],
                'narrative' => [
                    'pt' => 'A estrela central do cinturão é, na verdade, a mais distante — cerca de 700 anos-luz mais funda no espaço do que suas vizinhas aparentes. Ela só rivaliza em brilho no nosso céu por ser uma supergigante azul monstruosa de meio milhão de sóis',
                    'en' => 'The Belt’s center star is actually the farthest — roughly 700 light-years deeper in space than its apparent neighbors. It matches them in our sky only because it is a monstrous half-million-sun blue supergiant',
                ],
                'deep_dive' => [
                    'pt' => 'Acompanhada em Gênese na trilha Wolf-Rayet, Alnilam perde massa 20 milhões de vezes mais rápido que o Sol e terminará em supernova',
                    'en' => 'Tracked in Genesis under the Wolf-Rayet path, Alnilam sheds mass 20 million times faster than the Sun and is bound for a supernova',
                ],
            ],
        ]);

        // 9) RelativisticTime (2/3): Desvio para o vermelho em 3C 273
        $quasarRedshift = Expedition::updateOrCreate(
            ['slug' => 'quasar-time-machine-3c273'],
            [
                'title' => ['pt' => 'Desvio para o vermelho: a luz de 3C 273', 'en' => 'Cosmological Redshift: The Light of 3C 273'],
                'tagline' => [
                    'pt' => 'Quando o espaço se expande durante a viagem de um fóton, a própria cor da luz conta a idade do Universo',
                    'en' => 'When space expands mid-flight, a photon’s stretched color becomes a ruler of cosmic time',
                ],
                'summary' => [
                    'pt' => 'Siga um fóton lançado pelo quasar 3C 273 há 2,4 bilhões de anos e avance até 3C 48 e Phoenix A para entender como o redshift transforma ultravioleta em infravermelho',
                    'en' => 'Ride a photon emitted by quasar 3C 273 2.4 billion years ago and leap out to 3C 48 and Phoenix A to see how redshift turns ultraviolet into infrared',
                ],
                'category' => ExpeditionCategory::RelativisticTime,
                'accent' => BrandAccent::Emerald,
                'target_object_id' => $quasar3c273Id,
                'estimated_minutes' => 6,
                'sort_order' => 9,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($quasarRedshift, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Partida em 3C 273 (z = 0,158)', 'en' => 'Departure from 3C 273 (z = 0.158)'],
                'distance_label' => ['pt' => '~2,4 bilhões de anos-luz', 'en' => '~2.4 billion light-years'],
                'telemetry' => [
                    'redshift_z' => '0,158',
                    'lookback_time' => ['pt' => '2,4 Ga', 'en' => '2.4 Gyr'],
                    'stretch' => '+15,8% λ',
                ],
                'narrative' => [
                    'pt' => 'Quando este fóton deixou o disco de acreção de 3C 273, a Terra estava passando pela Grande Oxidação e ainda não existiam animais nem plantas. Em 1963, Maarten Schmidt reconheceu linhas de hidrogênio deslocadas 16% para o vermelho — descobrindo os quasares',
                    'en' => 'When this photon left 3C 273’s accretion disk, Earth was undergoing the Great Oxidation with no plants or animals yet. In 1963, Maarten Schmidt recognized hydrogen lines shifted 16% redward — discovering quasars',
                ],
                'deep_dive' => [
                    'pt' => 'Mesmo a 2,4 bilhões de anos-luz, 3C 273 brilha com magnitude ~12,9 — visível em telescópios amadores sob céu escuro',
                    'en' => 'Even at 2.4 billion light-years, 3C 273 shines at magnitude ~12.9 — within reach of backyard telescopes under dark skies',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Estiramento no espaço em expansão', 'en' => 'Stretching through expanding space'],
                'distance_label' => ['pt' => 'Vazios intergalácticos', 'en' => 'Intergalactic voids'],
                'telemetry' => [
                    'formula' => '1 + z = λ_obs / λ_emit',
                    'physics' => ['pt' => 'Métrica FLRW', 'en' => 'FLRW metric'],
                    'energy_loss' => 'E ∝ 1/(1 + z)',
                ],
                'narrative' => [
                    'pt' => 'O redshift cosmológico não é um efeito Doppler comum de galáxias correndo no vazio: é o próprio tecido do espaço se esticando enquanto a onda de luz viaja por bilhões de anos, alongando seu comprimento de onda',
                    'en' => 'Cosmological redshift is not a simple Doppler shift of galaxies racing through static space: the fabric of space itself stretches while the light wave travels, elongating its wavelength',
                ],
                'deep_dive' => [
                    'pt' => 'Como a energia de um fóton é inversamente proporcional ao comprimento de onda, a luz distante chega mais fria e vermelha aos nossos espelhos',
                    'en' => 'Because photon energy scales inversely with wavelength, distant light arrives cooler and redder at our mirrors',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Mais fundo no tempo: 3C 48 (z = 0,367)', 'en' => 'Deeper in time: 3C 48 (z = 0.367)'],
                'distance_label' => ['pt' => '~4,0 bilhões de anos-luz', 'en' => '~4.0 billion light-years'],
                'telemetry' => [
                    'redshift_z' => '0,367',
                    'lookback_time' => ['pt' => '4,0 Ga', 'en' => '4.0 Gyr'],
                    'stretch' => '+36,7% λ',
                ],
                'narrative' => [
                    'pt' => 'Saltando para o quasar 3C 48, o estiramento já passa de um terço: linhas azuis e ultravioletas do oxigênio ionizado chegam deslocadas para o verde e o amarelo, mostrando a galáxia hospedeira quando o Sistema Solar mal tinha se formado',
                    'en' => 'Leaping to quasar 3C 48, stretching exceeds one-third: blue and ultraviolet oxygen lines arrive shifted into green and yellow, capturing the host galaxy when the Solar System had barely formed',
                ],
                'deep_dive' => [
                    'pt' => '3C 48 foi o primeiro quasar identificado no óptico (1960), mas seu espectro era tão deslocado que só foi decifrado após 3C 273',
                    'en' => '3C 48 was the first quasar spotted optically (1960), yet its lines were so shifted it was only decoded right after 3C 273',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Phoenix A e a janela do infravermelho', 'en' => 'Phoenix A and the infrared window'],
                'distance_label' => ['pt' => '~5,8 bilhões de anos-luz (z = 0,597)', 'en' => '~5.8 billion light-years (z = 0.597)'],
                'telemetry' => [
                    'redshift_z' => '0,597',
                    'lookback_time' => ['pt' => '5,8 Ga', 'en' => '5.8 Gyr'],
                    'telescopes' => 'JWST · Euclid · ALMA',
                ],
                'narrative' => [
                    'pt' => 'Em Phoenix A, cada comprimento de onda já chega 60% maior — e nas primeiras galáxias a z > 10, a luz visível original virou infravermelho puro. É por isso que telescópios como JWST, Euclid e ALMA precisam enxergar além do vermelho',
                    'en' => 'At Phoenix A, every wavelength arrives 60% longer — and in the first galaxies beyond z > 10, original visible starlight turns into pure infrared. That is why JWST, Euclid, and ALMA must look beyond red',
                ],
                'deep_dive' => [
                    'pt' => 'Veja no Guia do Espectro como cada observatório global se especializa em uma fatia distinta dessa escala de comprimentos de onda',
                    'en' => 'Visit the Spectrum Guide to see how each global observatory specializes in a distinct slice of this wavelength ladder',
                ],
            ],
        ]);

        // 10) RelativisticTime (3/3): Relógios cósmicos: pulsares e dilatação temporal
        $cosmicClocks = Expedition::updateOrCreate(
            ['slug' => 'cosmic-clocks-pulsars-time'],
            [
                'title' => ['pt' => 'Relógios cósmicos: pulsares e o ritmo do tempo', 'en' => 'Cosmic Clocks: Pulsars and the Rhythm of Time'],
                'tagline' => [
                    'pt' => 'Como estrelas de nêutrons giratórias testam Einstein e transformam a Via Láctea em uma antena gravitacional',
                    'en' => 'How spinning neutron stars test Einstein and turn the Milky Way into a gravitational-wave antenna',
                ],
                'summary' => [
                    'pt' => 'Dos relógios atômicos terrestres ao Pulsar do Caranguejo e às redes globais MeerKAT, FAST e Parkes: descubra como a gravidade extrema atrasa o tempo e revela ondas gravitacionais',
                    'en' => 'From Earth’s atomic clocks to the Crab Pulsar and global arrays like MeerKAT, FAST, and Parkes: see how extreme gravity slows time and reveals nanohertz gravitational waves',
                ],
                'category' => ExpeditionCategory::RelativisticTime,
                'accent' => BrandAccent::Cobalt,
                'target_object_id' => $crabId,
                'estimated_minutes' => 5,
                'sort_order' => 10,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($cosmicClocks, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'O tempo no nosso quintal gravitacional', 'en' => 'Time in our gravitational backyard'],
                'distance_label' => ['pt' => 'Órbita GPS (~20.200 km)', 'en' => 'GPS orbit (~20,200 km)'],
                'telemetry' => [
                    'gr_drift' => '+45 μs/dia',
                    'sr_drift' => '−7 μs/dia',
                    'net_offset' => '+38 μs/dia',
                ],
                'narrative' => [
                    'pt' => 'A dilatação temporal não mora apenas em buracos negros: sem corrigir os 38 microssegundos diários previstos pela relatividade geral e restrita nos satélites GPS, mapas de navegação acumulariam ~11 km de erro por dia',
                    'en' => 'Time dilation does not live only near black holes: without correcting the 38 microseconds per day predicted by general and special relativity on GPS satellites, navigation would drift ~11 km every day',
                ],
                'deep_dive' => [
                    'pt' => 'Quanto mais fundo em um poço gravitacional um relógio está, mais devagar seu ponteiro avança em relação a um observador distante',
                    'en' => 'The deeper a clock sits inside a gravitational well, the more slowly it ticks relative to a distant observer',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Pulsar do Caranguejo: 30 giros por segundo', 'en' => 'Crab Pulsar: 30 spins per second'],
                'distance_label' => ['pt' => '~6.500 anos-luz (M1)', 'en' => '~6,500 light-years (M1)'],
                'telemetry' => [
                    'spin_period' => '33,5 ms',
                    'frequency' => '29,8 Hz',
                    'diameter' => '~20 km',
                ],
                'narrative' => [
                    'pt' => 'No coração da Nebulosa do Caranguejo, uma estrela de nêutrons nascida em 1054 d.C. gira quase trinta vezes por segundo, varrendo a Terra com feixes de rádio, luz visível e raios X mais regulares que a maioria dos relógios humanos',
                    'en' => 'At the heart of the Crab Nebula, a neutron star born in AD 1054 spins nearly thirty times a second, sweeping Earth with radio, optical, and X-ray beams steadier than most human timepieces',
                ],
                'deep_dive' => [
                    'pt' => 'O pulsar desacelera frações de milissegundo por século, convertendo energia rotacional diretamente no brilho azul síncrotron da nebulosa',
                    'en' => 'The pulsar slows by fractions of a millisecond per century, converting spin energy straight into the nebula’s blue synchrotron glow',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Na superfície de nêutrons: tempo 20% mais lento', 'en' => 'On a neutron surface: time 20% slower'],
                'distance_label' => ['pt' => 'r = 10 km (~1,4 M☉)', 'en' => 'r = 10 km (~1.4 M☉)'],
                'telemetry' => [
                    'time_factor' => '0,76×',
                    'escape_speed' => '~0,64 c',
                    'gravity_g' => '~2 × 10¹¹ g',
                ],
                'narrative' => [
                    'pt' => 'A compactação é tão extrema que uma colher de chá de matéria pesaria bilhões de toneladas. Na superfície, o tempo corre ~24% mais devagar que no espaço livre e a luz é tão curvada que dá para ver mais da metade da esfera ao mesmo tempo',
                    'en' => 'Compression is so extreme that a teaspoon weighs billions of tons. On the surface, time runs ~24% slower than in free space and light bends so sharply you can see over half the sphere at once',
                ],
                'deep_dive' => [
                    'pt' => 'O telescópio de raios X NICER mede esses pontos quentes curvados pela gravidade para restringir o raio exato de estrelas de nêutrons',
                    'en' => 'The NICER X-ray telescope tracks these gravitationally bent hot spots to pin down exact neutron star radii',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'MeerKAT, FAST e Parkes: ouvindo ondas gravitacionais', 'en' => 'MeerKAT, FAST, and Parkes: hearing gravitational waves'],
                'distance_label' => ['pt' => 'Rede galáctica (milhares de anos-luz)', 'en' => 'Galactic array (thousands of ly)'],
                'telemetry' => [
                    'observatories' => 'MeerKAT · FAST · Parkes',
                    'precision' => '~100 ns',
                    'signal_band' => 'nHz (anos)',
                ],
                'narrative' => [
                    'pt' => 'Monitorando dezenas de pulsares de milissegundo por mais de uma década, radiotelescópios na África do Sul (MeerKAT), China (FAST), Austrália (Parkes), Europa, Índia e EUA detectaram o zumbido de fundo de ondas gravitacionais de buracos negros supermassivos binários',
                    'en' => 'Timing dozens of millisecond pulsars for over a decade, radio arrays in South Africa (MeerKAT), China (FAST), Australia (Parkes), Europe, India, and the US detected the background hum of gravitational waves from supermassive black hole binaries',
                ],
                'deep_dive' => [
                    'pt' => 'Quando uma onda gravitacional de anos-luz de comprimento atravessa a Via Láctea, ela adianta e atrasa a chegada dos pulsos em bilionésimos de segundo',
                    'en' => 'As a light-year-long gravitational wave ripples through the Milky Way, it shifts pulse arrival times by mere billionths of a second',
                ],
            ],
        ]);

        // 11) StellarDeath (2/3): O último suspiro solar: nebulosas planetárias
        $planetaryAlchemy = Expedition::updateOrCreate(
            ['slug' => 'planetary-nebula-alchemy'],
            [
                'title' => ['pt' => 'O último suspiro solar: nebulosas planetárias', 'en' => 'A Sun’s Final Breath: Planetary Nebulae'],
                'tagline' => [
                    'pt' => 'Nem toda estrela morre em explosão — a maioria devolve carbono e oxigênio em esculturas de luz',
                    'en' => 'Not every star dies in a blast — most return carbon and oxygen in luminous gas sculptures',
                ],
                'summary' => [
                    'pt' => 'Visite as nebulosas do Anel, Olho de Gato, Borboleta e Hélice para ver o futuro do nosso próprio Sol e entender como estrelas de baixa massa semeiam os elementos da vida',
                    'en' => 'Tour the Ring, Cat’s Eye, Butterfly, and Helix nebulae to preview our own Sun’s future and see how low-mass stars seed the elements of life',
                ],
                'category' => ExpeditionCategory::StellarDeath,
                'accent' => BrandAccent::Raspberry,
                'target_object_id' => $helixId,
                'estimated_minutes' => 5,
                'sort_order' => 11,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($planetaryAlchemy, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Ventos do ramo assintótico (AGB)', 'en' => 'Asymptotic giant winds (AGB)'],
                'distance_label' => ['pt' => '1–10 UA da gigante moribunda', 'en' => '1–10 AU from the dying giant'],
                'telemetry' => [
                    'wind_speed' => '10–30 km/s',
                    'yield' => 'C · N · O · poeira',
                    'share_of_stars' => '~95%',
                ],
                'narrative' => [
                    'pt' => 'Cerca de 95% de todas as estrelas da galáxia — incluindo o Sol — jamais explodirão em supernova. No fim da vida, pulsações térmicas empurram suas atmosferas inchadas para o espaço em ondas sucessivas de gás e poeira',
                    'en' => 'Roughly 95% of all stars in our galaxy — including the Sun — will never explode as supernovae. Near the end, thermal pulses push their bloated atmospheres into space in successive waves of gas and dust',
                ],
                'deep_dive' => [
                    'pt' => 'O nome “nebulosa planetária” é um engano histórico do século XVIII: em telescópios pequenos, os discos arredondados lembravam Urano e Netuno',
                    'en' => 'The name “planetary nebula” is an 18th-century misnomer: through early telescopes, their round disks resembled Uranus and Neptune',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Conchas concêntricas: Anel (M57) e Olho de Gato', 'en' => 'Concentric shells: Ring (M57) and Cat’s Eye'],
                'distance_label' => ['pt' => '~2.500–3.300 anos-luz', 'en' => '~2,500–3,300 light-years'],
                'telemetry' => [
                    'ion_colors' => '[O III] · Hα · [N II]',
                    'core_temp' => '~100.000 K',
                    'age' => '~1.000–4.000 anos',
                ],
                'narrative' => [
                    'pt' => 'Na Nebulosa do Anel (M57) e no Olho de Gato (NGC 6543), anéis concêntricos registram cada pulso de ejeção como os anéis de crescimento de uma árvore. A radiação ultravioleta do núcleo exposto faz o oxigênio brilhar em esmeralda e o hidrogênio em carmesim',
                    'en' => 'In the Ring (M57) and Cat’s Eye (NGC 6543) nebulae, concentric shells record each mass-loss pulse like tree rings. Ultraviolet light from the bared core makes oxygen glow emerald and hydrogen crimson',
                ],
                'deep_dive' => [
                    'pt' => 'O JWST revelou nós densos de hidrogênio molecular na borda de M57, protegidos da radiação UV por finas camadas de poeira',
                    'en' => 'JWST revealed dense knots of molecular hydrogen along M57’s rim, shielded from UV light by thin dust cocoons',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Escultura bipolar: a Nebulosa da Borboleta', 'en' => 'Bipolar sculpting: the Butterfly Nebula'],
                'distance_label' => ['pt' => '~3.800 anos-luz (NGC 6302)', 'en' => '~3,800 light-years (NGC 6302)'],
                'telemetry' => [
                    'core_temp' => '> 200.000 K',
                    'lobe_speed' => '> 600 km/s',
                    'wing_span' => '~3 anos-luz',
                ],
                'narrative' => [
                    'pt' => 'Quando há uma estrela companheira ou um toro denso de poeira no equador, o vento rápido só consegue escapar pelos polos — abrindo asas gigantescas como em NGC 6302, onde a estrela central ultrapassa 200.000 K',
                    'en' => 'When a companion star or dense equatorial dust torus pinches the waist, fast winds can only escape along the poles — inflating vast wings like NGC 6302, whose central star exceeds 200,000 K',
                ],
                'deep_dive' => [
                    'pt' => 'Espectros no infravermelho identificaram silicatos cristalinos e hidrocarbonetos na cintura empoeirada da Borboleta — matéria-prima para futuros planetas',
                    'en' => 'Infrared spectra detected crystalline silicates and hydrocarbons in the Butterfly’s dusty waist — raw material for future planets',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Nebulosa da Hélice: o adeus antes de sumir', 'en' => 'Helix Nebula: fading back into the galaxy'],
                'distance_label' => ['pt' => '~655 anos-luz (NGC 7293)', 'en' => '~655 light-years (NGC 7293)'],
                'telemetry' => [
                    'radius' => '~2,8 anos-luz',
                    'age' => '~10.600 anos',
                    'remnant' => ['pt' => 'Anã branca central', 'en' => 'Central white dwarf'],
                ],
                'narrative' => [
                    'pt' => 'A Hélice é uma das nebulosas planetárias mais próximas de nós e já está na fase madura. Em algumas dezenas de milhares de anos, o gás se diluirá totalmente na Via Láctea, deixando apenas a anã branca esfriando em silêncio',
                    'en' => 'The Helix is one of the closest planetary nebulae to Earth and already well into maturity. Within a few tens of millennia, its gas will dissolve completely into the Milky Way, leaving only the cooling white dwarf',
                ],
                'deep_dive' => [
                    'pt' => 'Grande parte do carbono em nossas células e do nitrogênio no ar que respiramos passou por uma nebulosa planetária há mais de 5 bilhões de anos',
                    'en' => 'Much of the carbon in our cells and nitrogen in the air we breathe passed through a planetary nebula over 5 billion years ago',
                ],
            ],
        ]);

        // 12) StellarDeath (3/3): A onda de choque que semeia novos sóis
        $shockwaveVeil = Expedition::updateOrCreate(
            ['slug' => 'supernova-shockwave-veil'],
            [
                'title' => ['pt' => 'A onda de choque que semeia novos sóis', 'en' => 'The Shockwave That Seeds New Suns'],
                'tagline' => [
                    'pt' => 'Dez mil anos depois da supernova, os filamentos do Véu reciclam cinzas estelares em novas gerações de planetas',
                    'en' => 'Ten thousand years after the blast, the Veil’s filaments recycle stellar ash into new generations of planets',
                ],
                'summary' => [
                    'pt' => 'Acompanhe a evolução de uma onda de choque de supernova — da jovem Cassiopeia A aos filamentos delicados da Nebulosa do Véu e aos berçários de Carina e Roseta',
                    'en' => 'Follow a supernova blast wave across millennia — from young Cassiopeia A to the gossamer filaments of the Veil Nebula and the nurseries of Carina and Rosette',
                ],
                'category' => ExpeditionCategory::StellarDeath,
                'accent' => BrandAccent::Emerald,
                'target_object_id' => $veilId,
                'estimated_minutes' => 5,
                'sort_order' => 12,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($shockwaveVeil, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Juventude violenta: Cassiopeia A (~350 anos)', 'en' => 'Violent youth: Cassiopeia A (~350 years)'],
                'distance_label' => ['pt' => '~11.000 anos-luz (Cas A)', 'en' => '~11,000 light-years (Cas A)'],
                'telemetry' => [
                    'shock_speed' => '~5.000 km/s',
                    'plasma_temp' => '~30 milhões K',
                    'diameter' => '~10 anos-luz',
                ],
                'narrative' => [
                    'pt' => 'Nos primeiros séculos após o colapso, o material recém-forjado da estrela ainda domina a expansão. Em Cas A, raios X do Chandra e infravermelho do JWST mapeiam bolsões de silício, enxofre, cálcio e ferro voando a 5.000 km/s',
                    'en' => 'In the first centuries after collapse, freshly forged stellar ejecta still dominate the expansion. In Cas A, Chandra X-rays and JWST infrared trace pockets of silicon, sulfur, calcium, and iron racing outward at 5,000 km/s',
                ],
                'deep_dive' => [
                    'pt' => 'Uma onda de choque reversa volta para dentro da bolha, aquecendo as cinzas internas até brilharem em raios X',
                    'en' => 'A reverse shock rebounds inward through the bubble, heating interior ash until it blazes in X-rays',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'A cortina em expansão: Véu Ocidental (NGC 6960)', 'en' => 'The expanding curtain: Western Veil (NGC 6960)'],
                'distance_label' => ['pt' => '~2.400 anos-luz (Cisne)', 'en' => '~2,400 light-years (Cygnus)'],
                'telemetry' => [
                    'age' => '~10.000–20.000 anos',
                    'loop_diameter' => '~130 anos-luz',
                    'front_speed' => '~170 km/s',
                ],
                'narrative' => [
                    'pt' => 'Milênios depois, a frente de choque já varreu muito mais gás interestelar do que a massa da estrela original. Na Nebulosa do Véu, vemos a borda dessa bolha de 130 anos-luz de perfil — como uma folha fina de luz enrugada',
                    'en' => 'Millennia later, the blast front has swept up far more interstellar gas than the original star’s mass. In the Veil Nebula, we view that 130-light-year bubble edge-on — like a crumpled sheet of glowing silk',
                ],
                'deep_dive' => [
                    'pt' => 'Oxigênio duplamente ionizado marca a frente mais quente em ciano, enquanto hidrogênio e enxofre esfriando logo atrás brilham em vermelho',
                    'en' => 'Doubly ionized oxygen traces the hottest leading edge in cyan, while cooling hydrogen and sulfur right behind glow red',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Mistura química na Via Láctea', 'en' => 'Chemical mixing across the Milky Way'],
                'distance_label' => ['pt' => 'Centenas de anos-luz de dispersão', 'en' => 'Hundreds of light-years of dispersal'],
                'telemetry' => [
                    'elements' => 'O · Mg · Si · Ca · Fe',
                    'energy' => '~10⁵¹ erg',
                    'phase' => ['pt' => 'Fase radiativa', 'en' => 'Radiative snowplow'],
                ],
                'narrative' => [
                    'pt' => 'À medida que a onda desacelera abaixo de ~200 km/s, o gás comprimido resfria rapidamente e se fragmenta em filamentos turbulentos, misturando oxigênio, ferro e isótopos radioativos nas nuvens frias do disco galáctico',
                    'en' => 'Once the shock slows below ~200 km/s, compressed gas cools rapidly and fragments into turbulent filaments, blending oxygen, iron, and radioactive isotopes into the cold clouds of the galactic disk',
                ],
                'deep_dive' => [
                    'pt' => 'Vestígios de alumínio-26 e ferro-60 encontrados em meteoritos primitivos indicam que uma supernova vizinha enriqueceu o berço do Sistema Solar',
                    'en' => 'Traces of aluminum-26 and iron-60 in primitive meteorites indicate that a nearby supernova enriched the Solar System’s own birth cloud',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Colapso disparado: Carina e Roseta', 'en' => 'Triggered collapse: Carina and Rosette'],
                'distance_label' => ['pt' => 'Frentes em nuvens moleculares', 'en' => 'Fronts hitting molecular clouds'],
                'telemetry' => [
                    'nurseries' => 'NGC 3372 · NGC 2244',
                    'cycle' => ['pt' => 'Morte → Nascimento', 'en' => 'Death → Rebirth'],
                    'timescale' => ['pt' => '1–5 milhões de anos', 'en' => '1–5 million years'],
                ],
                'narrative' => [
                    'pt' => 'Quando a frente de choque finalmente esbarra em uma nuvem molecular densa, a compressão empurra grumos de gás além do limite de Jeans — acendendo novos aglomerados estelares como em Carina e na Roseta. O ciclo recomeça',
                    'en' => 'When the blast front finally strikes a dense molecular cloud, compression pushes gas clumps past the Jeans limit — igniting new star clusters like those in Carina and Rosette. The cosmic cycle begins anew',
                ],
                'deep_dive' => [
                    'pt' => 'Explore NGC 3372 (Carina) e NGC 2244 (Roseta) no Atlas para observar estrelas jovens já escavando suas próprias cavernas',
                    'en' => 'Explore NGC 3372 (Carina) and NGC 2244 (Rosette) in the Atlas to see newborn stars already carving their own cavities',
                ],
            ],
        ]);
    }

    /**
     * @param  array<int, array<string, mixed>>  $stages
     */
    private function seedStages(StellarModel $model, array $stages): void
    {
        $orders = [];

        foreach ($stages as $stage) {
            $order = (int) $stage['stage_order'];
            $orders[] = $order;

            EvolutionStage::updateOrCreate(
                [
                    'stellar_model_id' => $model->id,
                    'stage_order' => $order,
                ],
                $stage,
            );
        }

        EvolutionStage::query()
            ->where('stellar_model_id', $model->id)
            ->whereNotIn('stage_order', $orders)
            ->delete();
    }

    /**
     * @param  array<int, array<string, mixed>>  $waypoints
     */
    private function seedWaypoints(Expedition $expedition, array $waypoints): void
    {
        $orders = [];

        foreach ($waypoints as $waypoint) {
            $order = (int) $waypoint['step_order'];
            $orders[] = $order;

            ExpeditionWaypoint::updateOrCreate(
                [
                    'expedition_id' => $expedition->id,
                    'step_order' => $order,
                ],
                $waypoint,
            );
        }

        ExpeditionWaypoint::query()
            ->where('expedition_id', $expedition->id)
            ->whereNotIn('step_order', $orders)
            ->delete();
    }
}
