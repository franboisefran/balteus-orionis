<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\BrandAccent;
use App\Enums\ExpeditionCategory;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use App\Models\Expedition;
use App\Models\ExpeditionWaypoint;
use Illuminate\Database\Seeder;

class ExpeditionsWave2Seeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $findObjectId = static function (string $slug): ?int {
            return CelestialObject::query()
                ->where('slug', $slug)
                ->value('id');
        };

        $europaId = $findObjectId('europa');
        $venusId = $findObjectId('venus');
        $plutoId = $findObjectId('pluto');
        $einsteinCrossId = $findObjectId('einstein-cross');
        $r136a1Id = $findObjectId('r136a1');
        $holmbergId = $findObjectId('holmberg-15a');

        // 13) Mundos & Oceanos (1/3): Caçadores de oceanos ocultos
        $oceanWorlds = Expedition::updateOrCreate(
            ['slug' => 'hidden-ocean-worlds'],
            [
                'title' => [
                    'pt' => 'Caçadores de oceanos ocultos',
                    'en' => 'Hunters of Hidden Oceans',
                ],
                'tagline' => [
                    'pt' => 'Das luas congeladas de Júpiter e Saturno até sub-Netunos distantes: onde mais existe água líquida no Universo?',
                    'en' => 'From icy moons of Jupiter and Saturn to distant sub-Neptunes: where else does liquid water hide in the Universe?',
                ],
                'summary' => [
                    'pt' => 'Descubra como marés gravitacionais e atmosferas espessas mantêm mares globais longe do calor do Sol — redefinindo onde procurar vida fora da Terra',
                    'en' => 'Discover how tidal flexing and thick atmospheres sustain global seas far beyond solar warmth — redefining where we search for life beyond Earth',
                ],
                'category' => ExpeditionCategory::PlanetaryWorlds,
                'accent' => BrandAccent::Emerald,
                'target_object_id' => $europaId,
                'estimated_minutes' => 6,
                'sort_order' => 13,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($oceanWorlds, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Europa: o mar sob o gelo rachado', 'en' => 'Europa: the sea beneath cracked ice'],
                'distance_label' => ['pt' => '~35 min-luz · Sistema de Júpiter', 'en' => '~35 light-min · Jupiter system'],
                'telemetry' => [
                    'ice_shell' => '15–25 km',
                    'ocean_depth' => '~100 km',
                    'water_volume' => ['pt' => '2× oceanos da Terra', 'en' => '2× Earth’s oceans'],
                ],
                'narrative' => [
                    'pt' => 'A cinco vezes a distância da Terra ao Sol, a superfície de Europa é congelada a −160 °C — mas as marés de Júpiter flexionam seu interior sem parar, mantendo um oceano global salgado em contato direto com o manto rochoso',
                    'en' => 'Five times farther from the Sun than Earth, Europa’s surface freezes at −160 °C — yet Jupiter’s relentless tides flex its interior, sustaining a global saltwater ocean directly atop a rocky seafloor',
                ],
                'deep_dive' => [
                    'pt' => 'A missão Europa Clipper (NASA) fará dezenas de sobrevoos rasantes com radar de penetração em gelo para mapear a espessura da crosta e bolsões líquidos rasos',
                    'en' => 'NASA’s Europa Clipper will perform dozens of low flybys with ice-penetrating radar to measure shell thickness and hunt for shallow liquid pockets',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Encélado: amostras grátis no espaço', 'en' => 'Enceladus: free ocean samples in space'],
                'distance_label' => ['pt' => '~71 min-luz · Sistema de Saturno', 'en' => '~71 light-min · Saturn system'],
                'telemetry' => [
                    'diameter' => '504 km',
                    'plumes' => ['pt' => 'Gêiseres polares sul', 'en' => 'South polar geysers'],
                    'chemistry' => 'H₂O · H₂ · PO₄³⁻',
                ],
                'narrative' => [
                    'pt' => 'Você nem precisa perfurar o gelo de Encélado: fraturas quentes no polo sul disparam plumas de água salgada diretamente no espaço. A sonda Cassini voou através delas e encontrou hidrogênio, orgânicos complexos e fósforo',
                    'en' => 'You do not even need to drill through Enceladus’s crust: warm south-polar fissures blast saltwater plumes straight into space. Cassini flew right through them and detected hydrogen, complex organics, and phosphorus',
                ],
                'deep_dive' => [
                    'pt' => 'O hidrogênio molecular nas plumas é assinatura clássica de fontes hidrotermais alcalinas no assoalho oceânico — ambientes parecidos com os que podem ter abrigado a origem da vida na Terra',
                    'en' => 'Molecular hydrogen in the plumes is a textbook signature of alkaline seafloor hydrothermal vents — environments strikingly similar to proposed cradles of life on early Earth',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Titã: dois oceanos em um único mundo', 'en' => 'Titan: two oceans on a single world'],
                'distance_label' => ['pt' => '~71 min-luz · Maior lua de Saturno', 'en' => '~71 light-min · Saturn’s largest moon'],
                'telemetry' => [
                    'surface_temp' => '−179 °C',
                    'surface_seas' => ['pt' => 'Metano e etano', 'en' => 'Methane & ethane'],
                    'mission' => 'Dragonfly (NASA)',
                ],
                'narrative' => [
                    'pt' => 'Na superfície congelada, Titã ostenta mares escuros de metano líquido sob nuvens douradas — mas dezenas de quilômetros abaixo da crosta de gelo existe também um oceano interno de água líquida com amônia',
                    'en' => 'On its frigid surface, Titan hosts dark seas of liquid methane beneath golden clouds — while dozens of kilometers below its icy crust lies a second internal ocean of liquid water and ammonia',
                ],
                'deep_dive' => [
                    'pt' => 'A atmosfera de 1,45 bar combinada à baixa gravidade torna Titã o lugar mais fácil do Sistema Solar para voar — cenário perfeito para o drone nuclear Dragonfly',
                    'en' => 'A thick 1.45-bar atmosphere paired with low gravity makes Titan the easiest world in the Solar System to fly on — ideal for NASA’s nuclear rotorcraft Dragonfly',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'K2-18b: o debate dos mundos Hycean', 'en' => 'K2-18b: the Hycean world debate'],
                'distance_label' => ['pt' => '~124 anos-luz · Leão', 'en' => '~124 light-years · Leo'],
                'telemetry' => [
                    'radius' => '2,61 R⊕',
                    'molecules' => 'CH₄ · CO₂',
                    'telescope' => 'JWST NIRISS/MIRI',
                ],
                'narrative' => [
                    'pt' => 'Fora do Sistema Solar, os exoplanetas mais comuns têm tamanho entre a Terra e Netuno. Em K2-18b, espectros do James Webb encontraram metano e CO₂ — alimentando a hipótese de oceanos planetários sob céus de hidrogênio',
                    'en' => 'Beyond our Solar System, the most common planets sit between Earth and Neptune in size. On K2-18b, JWST spectra detected methane and CO₂ — fueling the hypothesis of global oceans under hydrogen skies',
                ],
                'deep_dive' => [
                    'pt' => 'Outros modelos sugerem um mini-Netuno de gás denso ou oceano de magma profundo — mostrando na prática como a astrobiologia testa hipóteses com dados cada vez mais finos',
                    'en' => 'Competing models favor a deep gas-rich mini-Neptune or magma ocean — showing firsthand how astrobiology tests bold hypotheses against increasingly sharp spectra',
                ],
            ],
        ]);

        // 14) Mundos & Oceanos (2/3): Mundos infernais do cosmos
        $infernalWorlds = Expedition::updateOrCreate(
            ['slug' => 'infernal-worlds'],
            [
                'title' => [
                    'pt' => 'Mundos infernais do cosmos',
                    'en' => 'Infernal Worlds of the Cosmos',
                ],
                'tagline' => [
                    'pt' => 'Do efeito estufa esmagador de Vênus às chuvas de ferro e rubis em Júpiteres ultraquentes',
                    'en' => 'From Venus’s crushing greenhouse to iron and ruby rain on ultra-hot Jupiters',
                ],
                'summary' => [
                    'pt' => 'Uma escala crescente de extremos planetários — provando que rocha derretida, vulcões perpétuos e ventos metálicos supersônicos são comuns pela galáxia',
                    'en' => 'An escalating tour of planetary extremes — proving molten rock, perpetual volcanism, and supersonic metal winds are commonplace across the galaxy',
                ],
                'category' => ExpeditionCategory::PlanetaryWorlds,
                'accent' => BrandAccent::Raspberry,
                'target_object_id' => $venusId,
                'estimated_minutes' => 5,
                'sort_order' => 14,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($infernalWorlds, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Vênus: o gêmeo que deu errado', 'en' => 'Venus: the twin gone wrong'],
                'distance_label' => ['pt' => '~2,3 min-luz · Sistema Solar interno', 'en' => '~2.3 light-min · Inner Solar System'],
                'telemetry' => [
                    'surface_temp' => '~465 °C',
                    'pressure' => '92 bar',
                    'clouds' => ['pt' => 'Ácido sulfúrico', 'en' => 'Sulfuric acid'],
                ],
                'narrative' => [
                    'pt' => 'Quase idêntico à Terra em tamanho e massa, Vênus caiu num efeito estufa descontrolado de CO₂: sua superfície derreteria chumbo e esmagou as sondas soviéticas Venera em menos de duas horas',
                    'en' => 'Nearly Earth’s twin in size and mass, Venus spiraled into a runaway CO₂ greenhouse: its surface melts lead and crushed Soviet Venera landers in under two hours',
                ],
                'deep_dive' => [
                    'pt' => 'Vênus serve de alerta climático para exoplanetas rochosos na borda interna da zona habitável: distância certa nem sempre garante oceanos',
                    'en' => 'Venus serves as a cautionary benchmark for rocky exoplanets near the inner habitable-zone edge: the right size alone never guarantees oceans',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Io: marés que derretem rocha sólida', 'en' => 'Io: tides melting solid rock'],
                'distance_label' => ['pt' => '~35 min-luz · Lua interna de Júpiter', 'en' => '~35 light-min · Inner moon of Jupiter'],
                'telemetry' => [
                    'volcanoes' => '>400',
                    'rock_tides' => ['pt' => 'Até 100 metros', 'en' => 'Up to 100 meters'],
                    'plume_height' => '>300 km',
                ],
                'narrative' => [
                    'pt' => 'Mesmo longe do Sol, Io é um caldeirão vulcânico ininterrupto: a ressonância gravitacional com Europa e Ganimedes estica e comprime sua crosta sem pausa, erguendo marés de rocha sólida de cem metros e alimentando lagos de lava',
                    'en' => 'Far from solar warmth, Io is an endless volcanic furnace: orbital resonance with Europa and Ganymede relentlessly kneads its crust, raising 100-meter solid-rock tides and feeding glowing lava lakes',
                ],
                'deep_dive' => [
                    'pt' => 'Loki Patera, um único lago de lava em Io, tem mais de 200 km de largura — maior do que muitas ilhas terrestres',
                    'en' => 'Loki Patera, a single lava lake on Io, stretches over 200 km wide — larger than entire island nations on Earth',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => '55 Cancri e: oceano global de magma', 'en' => '55 Cancri e: a global magma ocean'],
                'distance_label' => ['pt' => '~41 anos-luz · Câncer', 'en' => '~41 light-years · Cancer'],
                'telemetry' => [
                    'year_length' => '17,7 h',
                    'dayside_temp' => '~2.400 °C',
                    'atmosphere' => 'CO / CO₂ (JWST)',
                ],
                'narrative' => [
                    'pt' => 'Completando uma volta inteira ao redor da estrela em menos de 18 horas, esta super-Terra derrete seu hemisfério diurno num mar incandescente de silicatos que borbulha uma atmosfera secundária de carbono',
                    'en' => 'Completing a full orbit in under 18 hours, this super-Earth melts its entire dayside into an incandescent silicate sea continuously outgassing a secondary carbon atmosphere',
                ],
                'deep_dive' => [
                    'pt' => 'Foi a primeira evidência forte de atmosfera ao redor de um exoplaneta rochoso, detectada pelo James Webb via eclipse secundário em 2024',
                    'en' => 'It delivered the strongest evidence yet for an atmosphere around a rocky exoplanet, detected by JWST via secondary eclipses in 2024',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'WASP-121b: onde chove ferro e rubis', 'en' => 'WASP-121b: where iron and rubies rain'],
                'distance_label' => ['pt' => '~858 anos-luz · Popa', 'en' => '~858 light-years · Puppis'],
                'telemetry' => [
                    'dayside_temp' => '>2.500 °C',
                    'shape' => ['pt' => 'Esticado por maré', 'en' => 'Tidally stretched'],
                    'condensates' => ['pt' => 'Ferro & coríndon', 'en' => 'Iron & corundum'],
                ],
                'narrative' => [
                    'pt' => 'No lado voltado para a estrela, metais viram gás; ventos supersônicos carregam esse vapor para a noite eterna do planeta, onde ele resfria e precipita em gotículas de ferro líquido e nuvens de coríndon — o mineral dos rubis',
                    'en' => 'On the star-facing hemisphere, metals boil into gas; supersonic jets haul those vapors to the permanent nightside, where they cool and condense into liquid iron rain and corundum clouds — the mineral of rubies',
                ],
                'deep_dive' => [
                    'pt' => 'Compare WASP-121b com HD 189733 b no Atlas para ver dois climas extremos de Júpiteres quentes: nuvens de vidro derretido vs. chuvas metálicas',
                    'en' => 'Compare WASP-121b with HD 189733 b in the Atlas to contrast two extreme hot-Jupiter climates: molten silicate glass clouds vs. metallic rain',
                ],
            ],
        ]);

        // 15) Mundos & Oceanos (3/3): Fronteiras geladas do Sistema Solar
        $outerFrontiers = Expedition::updateOrCreate(
            ['slug' => 'outer-solar-frontiers'],
            [
                'title' => [
                    'pt' => 'Fronteiras geladas do Sistema Solar',
                    'en' => 'Icy Frontiers of the Solar System',
                ],
                'tagline' => [
                    'pt' => 'De Saturno até o Cinturão de Kuiper: luas capturadas, corações de nitrogênio e planetas-anões com anéis',
                    'en' => 'From Saturn to the Kuiper Belt: captured moons, nitrogen-ice hearts, and ringed dwarf planets',
                ],
                'summary' => [
                    'pt' => 'A horas-luz de distância do Sol, onde a luz é centenas de vezes mais fraca, gelos exóticos se comportam como rocha e revelam a história violenta da juventude planetária',
                    'en' => 'Light-hours from the Sun, where sunlight fades hundreds of times weaker, exotic ices act like bedrock and preserve the violent early history of our Solar System',
                ],
                'category' => ExpeditionCategory::PlanetaryWorlds,
                'accent' => BrandAccent::Cobalt,
                'target_object_id' => $plutoId,
                'estimated_minutes' => 5,
                'sort_order' => 15,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($outerFrontiers, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Saturno e o limite de Roche', 'en' => 'Saturn and the Roche limit'],
                'distance_label' => ['pt' => '~71 min-luz · ~9,5 UA', 'en' => '~71 light-min · ~9.5 AU'],
                'telemetry' => [
                    'ring_span' => '282.000 km',
                    'thickness' => '10–30 m',
                    'ring_age' => '100–400 Ma',
                ],
                'narrative' => [
                    'pt' => 'Os anéis mais famosos do céu são surpreendentemente finos e jovens: pedaços quase puros de gelo de água — possivelmente destroços de uma lua antiga rasgada ao cruzar o limite de Roche de Saturno',
                    'en' => 'The sky’s most iconic rings are startlingly thin and young: shards of nearly pure water ice — likely the wreckage of an ancient icy moon torn apart inside Saturn’s Roche limit',
                ],
                'deep_dive' => [
                    'pt' => 'Na escala do Comparador, a envergadura dos anéis quase alcança a distância da Terra à Lua, mas em proporção seria mais fina que uma folha de papel de um quilômetro de largura',
                    'en' => 'In the Scale Comparator, the rings span nearly three-quarters of the Earth–Moon distance, yet proportionally they are thinner than a sheet of tissue paper a kilometer wide',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Tritão: o intruso capturado por Netuno', 'en' => 'Triton: Neptune’s captured intruder'],
                'distance_label' => ['pt' => '~4,0 horas-luz · ~30 UA', 'en' => '~4.0 light-hours · ~30 AU'],
                'telemetry' => [
                    'orbit' => ['pt' => 'Retrógrada', 'en' => 'Retrograde'],
                    'temperature' => '−235 °C',
                    'fate' => ['pt' => 'Anel em ~3,6 Ga', 'en' => 'Ring in ~3.6 Gyr'],
                ],
                'narrative' => [
                    'pt' => 'Girando na contramão de Netuno e disparando gêiseres de nitrogênio escuro, Tritão é um primo gêmeo de Plutão que perdeu sua independência ao ser capturado gravitacionalmente pelo gigante de gelo',
                    'en' => 'Orbiting backward around Neptune while venting dark nitrogen geysers, Triton is a twin cousin of Pluto that lost its independence when the ice giant captured it',
                ],
                'deep_dive' => [
                    'pt' => 'Sua captura provavelmente bagunçou todo o sistema original de luas de Netuno — e, daqui a 3,6 bilhões de anos, Tritão será despedaçado em um anel rival ao de Saturno',
                    'en' => 'Its violent capture likely scrambled Neptune’s original moons — and in ~3.6 billion years Triton will spiral inward and shatter into a ring rivaling Saturn’s',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'Plutão & Haumea: a riqueza do Cinturão de Kuiper', 'en' => 'Pluto & Haumea: riches of the Kuiper Belt'],
                'distance_label' => ['pt' => '~5,3 a 6,9 horas-luz · 39–50 UA', 'en' => '~5.3 to 6.9 light-hours · 39–50 AU'],
                'telemetry' => [
                    'pluto_heart' => 'Sputnik Planitia',
                    'haumea_day' => '3,9 h',
                    'bonus' => ['pt' => 'Anel transnetuniano', 'en' => 'Trans-Neptunian ring'],
                ],
                'narrative' => [
                    'pt' => 'Longe de ser um cemitério congelado, o Cinturão de Kuiper revelou mundos vibrantes: Plutão renova lentamente sua geleira de nitrogênio em forma de coração, enquanto Haumea gira tão depressa que virou um oval rodeado por um anel',
                    'en' => 'Far from a dead deep-freeze, the Kuiper Belt hosts lively worlds: Pluto steadily overturns its heart-shaped nitrogen glacier, while Haumea spins so fast it stretched into a ringed ellipsoid',
                ],
                'deep_dive' => [
                    'pt' => 'Com comandos levando mais de 5 horas só de ida, a New Horizons executou todo o sobrevoo histórico de Plutão em 2015 de forma 100% autônoma',
                    'en' => 'With radio signals taking over 5 hours each way, New Horizons executed its historic 2015 Pluto flyby entirely autonomously',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Éris & Cometas: mensageiros do início', 'en' => 'Eris & Comets: messengers from the dawn'],
                'distance_label' => ['pt' => '~13,2 horas-luz · ~95 UA', 'en' => '~13.2 light-hours · ~95 AU'],
                'telemetry' => [
                    'eris_year' => ['pt' => '559 anos', 'en' => '559 years'],
                    'halley_return' => '2061',
                    'prebiotics' => ['pt' => 'Glicina & fósforo (67P)', 'en' => 'Glycine & phosphorus (67P)'],
                ],
                'narrative' => [
                    'pt' => 'A quase 100 UA, Éris forçou a astronomia a reescrever a definição de planeta. E quando corpos gelados como Halley e 67P mergulham em direção ao Sol, trazem preservados os blocos químicos da fundação do Sistema Solar',
                    'en' => 'Nearly 100 AU out, Eris forced astronomy to rewrite the definition of a planet. And when icy visitors like Halley and 67P plunge sunward, they carry pristine chemical building blocks from the Solar System’s birth',
                ],
                'deep_dive' => [
                    'pt' => 'Teste na Máquina do Tempo da Luz o salto de 1,3 segundo-luz na Lua até mais de 13 horas-luz em Éris — ainda dentro do nosso próprio quintal solar',
                    'en' => 'Try the Light-Time Machine to trace the leap from 1.3 light-seconds at the Moon to over 13 light-hours at Eris — still inside our own solar backyard',
                ],
            ],
        ]);

        // 16) Tempo Relativístico (4/4): Lentes do espaço-tempo
        $spacetimeLenses = Expedition::updateOrCreate(
            ['slug' => 'spacetime-lenses'],
            [
                'title' => [
                    'pt' => 'Lentes do espaço-tempo',
                    'en' => 'Lenses of Spacetime',
                ],
                'tagline' => [
                    'pt' => 'Como galáxias e aglomerados inteiros viram lupas cósmicas naturais para enxergar o Universo bebê',
                    'en' => 'How entire galaxies and clusters act as natural cosmic magnifying glasses revealing the infant Universe',
                ],
                'summary' => [
                    'pt' => 'Siga a luz curvada pela gravidade da Cruz de Einstein até o Aglomerado da Bala, SMACS 0723 e El Gordo — onde a relatividade geral nos deixa pesar a matéria escura',
                    'en' => 'Follow gravity-bent light from the Einstein Cross to the Bullet Cluster, SMACS 0723, and El Gordo — where general relativity lets us weigh dark matter directly',
                ],
                'category' => ExpeditionCategory::RelativisticTime,
                'accent' => BrandAccent::Cobalt,
                'target_object_id' => $einsteinCrossId,
                'estimated_minutes' => 6,
                'sort_order' => 16,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($spacetimeLenses, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Cruz de Einstein: um quasar, quatro caminhos', 'en' => 'Einstein Cross: one quasar, four paths'],
                'distance_label' => ['pt' => '~8 bilhões de anos-luz · Pégaso', 'en' => '~8 billion light-years · Pegasus'],
                'telemetry' => [
                    'redshift' => 'z = 1,695',
                    'lens_distance' => ['pt' => '400 mi al', 'en' => '400 Mly'],
                    'images' => ['pt' => '4 cópias simétricas', 'en' => '4 symmetric images'],
                ],
                'narrative' => [
                    'pt' => 'Alinhado quase perfeitamente atrás de uma galáxia espiral mais próxima, o quasar Q2237+0305 tem sua luz dividida em quatro trajetórias distintas — formando um trevo luminoso que comprova a curvatura do espaço-tempo',
                    'en' => 'Aligned almost dead-center behind a foreground spiral galaxy, quasar Q2237+0305 splits into four bent light paths — forming a glowing cloverleaf proving spacetime curvature',
                ],
                'deep_dive' => [
                    'pt' => 'Como cada caminho de luz tem comprimento ligeiramente diferente, um clarão no quasar aparece primeiro em uma imagem da cruz e só depois nas outras',
                    'en' => 'Because each bent path has a slightly different length, a flare in the quasar arrives first in one cross image before replaying in the others',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Aglomerado da Bala: separando matéria escura', 'en' => 'Bullet Cluster: separating dark matter'],
                'distance_label' => ['pt' => '~3,7 bilhões de anos-luz · Carina', 'en' => '~3.7 billion light-years · Carina'],
                'telemetry' => [
                    'collision_speed' => '~4.500 km/s',
                    'significance' => '8σ',
                    'bands' => ['pt' => 'Lente óptica × Raios X', 'en' => 'Optical lensing × X-ray'],
                ],
                'narrative' => [
                    'pt' => 'Quando dois aglomerados de galáxias atravessaram um ao outro, o gás comum (visível em raios X) freou no centro por atrito — mas as lentes gravitacionais revelaram a maior parte da massa passando direto sem frear',
                    'en' => 'When two galaxy clusters plowed straight through each other, ordinary X-ray gas slowed down in the middle via friction — yet gravitational lensing showed most of the mass sailing straight through',
                ],
                'deep_dive' => [
                    'pt' => 'Essa separação espacial visível entre matéria luminosa e centro de gravidade é até hoje uma das evidências empíricas mais diretas da matéria escura',
                    'en' => 'This visible spatial split between glowing baryonic gas and the center of gravity remains one of the sharpest direct proofs of dark matter',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'SMACS 0723: o telescópio de gravidade do Webb', 'en' => 'SMACS 0723: Webb’s gravity telescope'],
                'distance_label' => ['pt' => '~4,6 bilhões de anos-luz · Peixe Voador', 'en' => '~4.6 billion light-years · Volans'],
                'telemetry' => [
                    'cluster_mass' => '8 × 10¹⁴ M☉',
                    'lensed_z' => ['pt' => 'Até z = 8,5', 'en' => 'Out to z = 8.5'],
                    'patch_size' => ['pt' => '1 grão de areia', 'en' => '1 grain of sand'],
                ],
                'narrative' => [
                    'pt' => 'Na primeira imagem científica do James Webb, o aglomerado SMACS 0723 amplificou galáxias ocultas dezenas de vezes além dele — esticando-as em arcos alaranjados que nos deixam ver estrelas nascidas há mais de 13 bilhões de anos',
                    'en' => 'In JWST’s debut deep field, cluster SMACS 0723 magnified hidden galaxies far behind it — stretching them into glowing orange arcs exposing starlight emitted over 13 billion years ago',
                ],
                'deep_dive' => [
                    'pt' => 'Sem o ganho gratuito de brilho fornecido pela lente gravitacional, muitas dessas galáxias primordiais seriam fracas demais até para o espelho de 6,5 m do Webb',
                    'en' => 'Without the free magnification boost from gravitational lensing, many of those infant galaxies would be too faint even for Webb’s 6.5-meter mirror',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'El Gordo: ampliando uma estrela a 11 bi de anos-luz', 'en' => 'El Gordo: magnifying one star 11 B light-years away'],
                'distance_label' => ['pt' => '~7,2 bilhões de anos-luz · Fênix', 'en' => '~7.2 billion light-years · Phoenix'],
                'telemetry' => [
                    'mass' => '2,1 × 10¹⁵ M☉',
                    'redshift' => 'z = 0,87',
                    'lensed_star' => 'Quyllur (z = 2,19)',
                ],
                'narrative' => [
                    'pt' => 'Pesando mais de dois quatrilhões de sóis, El Gordo distorce galáxias de fundo em arcos gigantes — e conseguiu o que parecia impossível: ampliar uma única supergigante vermelha individual (Quyllur) a quase 11 bilhões de anos-luz',
                    'en' => 'Weighing over two quadrillion suns, El Gordo stretches background galaxies into sweeping arcs — achieving what once seemed impossible: magnifying a single red supergiant star (Quyllur) nearly 11 billion light-years away',
                ],
                'deep_dive' => [
                    'pt' => 'Somando El Gordo, Coma e Virgem no Atlas, você percorre a hierarquia completa das maiores estruturas ligadas pela gravidade no cosmos',
                    'en' => 'Exploring El Gordo alongside Coma and Virgo in the Atlas traces the full hierarchy of the largest gravitationally bound structures in the cosmos',
                ],
            ],
        ]);

        // 17) Morte Estelar (4/4): Gigantes extremos e diamantes estelares
        $stellarExtremes = Expedition::updateOrCreate(
            ['slug' => 'stellar-extremes-and-diamonds'],
            [
                'title' => [
                    'pt' => 'Gigantes extremos e diamantes estelares',
                    'en' => 'Extreme Giants & Stellar Diamonds',
                ],
                'tagline' => [
                    'pt' => 'Da estrela mais pesada conhecida (200 M☉) a núcleos cristalizados e pulsares girando 716 vezes por segundo',
                    'en' => 'From the heaviest known star (200 M☉) to crystallized carbon cores and pulsars spinning 716 times a second',
                ],
                'summary' => [
                    'pt' => 'Explore os limites físicos da matéria estelar: o que acontece no topo absoluto de massa, nas explosões históricas e nos cadáveres quânticos que restam depois',
                    'en' => 'Explore the physical extremes of stellar matter: what happens at the upper mass ceiling, in historic supernovae, and inside the quantum remnants left behind',
                ],
                'category' => ExpeditionCategory::StellarDeath,
                'accent' => BrandAccent::Amber,
                'target_object_id' => $r136a1Id,
                'estimated_minutes' => 6,
                'sort_order' => 17,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($stellarExtremes, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'R136a1: o teto de peso das estrelas', 'en' => 'R136a1: the stellar weight ceiling'],
                'distance_label' => ['pt' => '~163.000 anos-luz · Nebulosa da Tarântula', 'en' => '~163,000 light-years · Tarantula Nebula'],
                'telemetry' => [
                    'mass' => '~200 M☉',
                    'luminosity' => '4,7 × 10⁶ L☉',
                    'lifespan' => ['pt' => '~2 milhões de anos', 'en' => '~2 million years'],
                ],
                'narrative' => [
                    'pt' => 'No coração da Nebulosa da Tarântula, R136a1 brilha perto de cinco milhões de vezes mais que o Sol. Sua própria luz empurra o gás para fora com tanta violência que estrelas muito mais pesadas simplesmente se despedaçariam ao nascer',
                    'en' => 'Inside the Tarantula Nebula’s core, R136a1 shines nearly five million times brighter than the Sun. Its radiation pressure pushes outward so fiercely that much heavier stars would blow themselves apart at birth',
                ],
                'deep_dive' => [
                    'pt' => 'Na página Gênese, compare o modelo de Instabilidade de Pares (150 M☉) com o Sol: quanto mais massa uma estrela tem, dramaticamente mais curta é sua vida',
                    'en' => 'In Genesis, compare the 150 M☉ pair-instability model against the Sun: the heavier a star is, the dramatically shorter its lifespan',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'SN 1006: o clarão que projetou sombras', 'en' => 'SN 1006: the blast that cast shadows'],
                'distance_label' => ['pt' => '~7.100 anos-luz · Lobo', 'en' => '~7,100 light-years · Lupus'],
                'telemetry' => [
                    'year' => '1006 d.C.',
                    'type' => 'Supernova Tipo Ia',
                    'diameter' => '60 anos-luz',
                ],
                'narrative' => [
                    'pt' => 'Em maio de 1006, duas anãs brancas fundiram-se ou uma ultrapassou o limite de Chandrasekhar (1,4 M☉) — detonando a explosão estelar mais brilhante já registrada na história humana, visível até em plena luz do dia',
                    'en' => 'In May 1006, two white dwarfs merged or one crossed the 1.4 M☉ Chandrasekhar limit — unleashing the brightest stellar explosion in recorded human history, visible even in broad daylight',
                ],
                'deep_dive' => [
                    'pt' => 'Supernovas Tipo Ia liberam quantidades muito consistentes de ferro e luminosidade — razão pela qual serviram para descobrir que a expansão do Universo está acelerando',
                    'en' => 'Type Ia supernovae forge consistent amounts of iron and peak light — the very property that let astronomers discover the Universe’s accelerating expansion',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'BPM 37093 (“Lucy”): um diamante do tamanho da Lua', 'en' => 'BPM 37093 (“Lucy”): a Moon-sized diamond'],
                'distance_label' => ['pt' => '48,2 anos-luz · Centauro', 'en' => '48.2 light-years · Centaurus'],
                'telemetry' => [
                    'mass' => '1,1 M☉',
                    'diameter' => '8.400 km',
                    'state' => ['pt' => 'Carbono cristalino', 'en' => 'Crystalline carbon'],
                ],
                'narrative' => [
                    'pt' => 'Sem explodir, anãs brancas esfriam devagar por bilhões de anos sustentadas por pressão quântica de elétrons. Em “Lucy”, pulsações sísmicas provaram que o interior de carbono densíssimo já congelou num cristal sólido gigante',
                    'en' => 'Without detonating, white dwarfs cool slowly over billions of years, held up by electron degeneracy pressure. Inside “Lucy,” seismic pulsations proved its ultradense carbon interior has frozen into a giant solid crystal',
                ],
                'deep_dive' => [
                    'pt' => 'Em bilhões de anos, o próprio Sol seguirá esse mesmo roteiro: nebulosa planetária primeiro, depois anã branca de carbono-oxigênio cristalizando lentamente no escuro',
                    'en' => 'Billions of years from now, our own Sun will follow the same script: planetary nebula first, then a carbon-oxygen white dwarf slowly crystallizing in the dark',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'PSR J1748−2446ad: 716 voltas por segundo', 'en' => 'PSR J1748−2446ad: 716 spins per second'],
                'distance_label' => ['pt' => '~18.000 anos-luz · Terzan 5 (Sagitário)', 'en' => '~18,000 light-years · Terzan 5 (Sagittarius)'],
                'telemetry' => [
                    'frequency' => '716,36 Hz',
                    'equator_speed' => '0,24 c',
                    'diameter' => '~24 km',
                ],
                'narrative' => [
                    'pt' => 'Quando o núcleo colapsa além do limite dos elétrons, nasce uma estrela de nêutrons de ~20 km. Acelerado ao sugar matéria de uma vizinha, este pulsar recordista gira seu equador a 24% da velocidade da luz sem se despedaçar',
                    'en' => 'When a core collapses past electron degeneracy, a ~20-km neutron star is born. Spun up by siphoning gas from a companion, this record-breaking pulsar whips its equator at 24% of light speed without flying apart',
                ],
                'deep_dive' => [
                    'pt' => 'Compare no /compare o diâmetro de 24 km deste pulsar com a Terra (12.742 km) e o Sol (1,39 milhão km): mais massa que o Sol inteira dentro de uma cidade',
                    'en' => 'In /compare, pit this pulsar’s 24-km diameter against Earth (12,742 km) and the Sun (1.39M km): more than a solar mass packed into a single city',
                ],
            ],
        ]);

        // 18) Buraco Negro (4/4): Zoológico de buracos negros
        $blackHoleZoo = Expedition::updateOrCreate(
            ['slug' => 'black-hole-zoo'],
            [
                'title' => [
                    'pt' => 'Zoológico de buracos negros: de 10 Sóis a 40 bilhões',
                    'en' => 'Black Hole Zoo: From 10 Suns to 40 Billion',
                ],
                'tagline' => [
                    'pt' => 'Dos discretos buracos negros estelares do nosso bairro até monstros ultramassivos maiores que todo o Sistema Solar',
                    'en' => 'From quiet stellar-mass black holes in our galactic backyard to ultramassive titans wider than our Solar System',
                ],
                'summary' => [
                    'pt' => 'Percorra dez ordens de grandeza em massa de horizontes de eventos — comparando sistemas dormentes, microquasares em erupção e colossos centrais de aglomerados',
                    'en' => 'Span ten orders of magnitude in event-horizon mass — contrasting dormant binaries, flaring microquasars, and ultramassive cluster-core titans',
                ],
                'category' => ExpeditionCategory::BlackHole,
                'accent' => BrandAccent::Raspberry,
                'target_object_id' => $holmbergId,
                'estimated_minutes' => 6,
                'sort_order' => 18,
                'status' => PublicationStatus::Published,
                'published_at' => $now,
            ],
        );

        $this->seedWaypoints($blackHoleZoo, [
            [
                'step_order' => 1,
                'title' => ['pt' => 'Gaia BH1: o vizinho invisível', 'en' => 'Gaia BH1: the silent neighbor'],
                'distance_label' => ['pt' => '~1.560 anos-luz · Ofiúco', 'en' => '~1,560 light-years · Ophiuchus'],
                'telemetry' => [
                    'mass' => '9,62 M☉',
                    'horizon_diameter' => '~57 km',
                    'detection' => ['pt' => 'Astrometria Gaia DR3', 'en' => 'Gaia DR3 astrometry'],
                ],
                'narrative' => [
                    'pt' => 'A maioria dos buracos negros da Via Láctea não está devorando nada nem brilhando em raios X. Gaia BH1 é o mais próximo conhecido da Terra — descoberto apenas pelo bamboleio de sua estrela tipo solar orbitando o vazio',
                    'en' => 'Most black holes in the Milky Way are not feeding or blazing in X-rays. Gaia BH1 is the nearest known to Earth — caught purely by the wobble of its Sun-like companion orbiting empty space',
                ],
                'deep_dive' => [
                    'pt' => 'Seu horizonte de eventos tem menos de 60 km de diâmetro: caberia confortavelmente no trajeto entre duas cidades vizinhas',
                    'en' => 'Its event horizon measures under 60 km wide — small enough to fit easily between two neighboring towns',
                ],
            ],
            [
                'step_order' => 2,
                'title' => ['pt' => 'Cygnus X-1: a aposta de Hawking', 'en' => 'Cygnus X-1: Hawking’s famous bet'],
                'distance_label' => ['pt' => '~7.200 anos-luz · Cisne', 'en' => '~7,200 light-years · Cygnus'],
                'telemetry' => [
                    'mass' => '21,2 M☉',
                    'spin' => 'a* > 0,998',
                    'horizon_diameter' => '~125 km',
                ],
                'narrative' => [
                    'pt' => 'Primeiro buraco negro confirmado da história, Cygnus X-1 rouba continuamente o vento de uma supergigante azul e gira quase no limite máximo permitido pela física de Kerr, brilhando como um farol feroz de raios X',
                    'en' => 'History’s first confirmed black hole, Cygnus X-1 continuously siphons wind from a blue supergiant while spinning near the maximum Kerr speed limit, blazing fiercely in X-rays',
                ],
                'deep_dive' => [
                    'pt' => 'Em 1974, Stephen Hawking apostou contra Kip Thorne que Cygnus X-1 não era um buraco negro (como “seguro” caso sua pesquisa falhasse) — e reconheceu a derrota em 1990',
                    'en' => 'In 1974, Stephen Hawking bet Kip Thorne that Cygnus X-1 was not a black hole (as an “insurance policy” for his own research) — conceding defeat in 1990',
                ],
            ],
            [
                'step_order' => 3,
                'title' => ['pt' => 'V404 Cygni: o microquasar triplo', 'en' => 'V404 Cygni: the triple microquasar'],
                'distance_label' => ['pt' => '~7.800 anos-luz · Cisne', 'en' => '~7,800 light-years · Cygnus'],
                'telemetry' => [
                    'mass' => '~9,0 M☉',
                    'outbursts' => '1938 · 1989 · 2015',
                    'surprise' => ['pt' => '3ª estrela a 3.500 UA', 'en' => '3rd star at 3,500 AU'],
                ],
                'narrative' => [
                    'pt' => 'Em 2015, V404 Cygni acordou em uma erupção violenta lançando jatos oscilantes que revelaram o espaço-tempo sendo torcido pelo seu giro — e em 2024 surpreendeu de novo ao mostrar uma terceira estrela ainda presa ao sistema',
                    'en' => 'In 2015, V404 Cygni erupted violently, firing wobbling jets that exposed spacetime being dragged by its spin — and stunned astronomers again in 2024 with a wide third star still bound to the system',
                ],
                'deep_dive' => [
                    'pt' => 'Se o buraco negro tivesse nascido numa supernova violenta, o recuo teria arremessado a terceira estrela para longe — forte prova de colapso direto silencioso',
                    'en' => 'Had the black hole been born in a violent supernova, the natal kick would have flung the third star away — strong evidence for quiet direct collapse',
                ],
            ],
            [
                'step_order' => 4,
                'title' => ['pt' => 'Holmberg 15A*: 40 bilhões de Sóis', 'en' => 'Holmberg 15A*: 40 billion Suns'],
                'distance_label' => ['pt' => '~700 milhões de anos-luz · Baleia', 'en' => '~700 million light-years · Cetus'],
                'telemetry' => [
                    'mass' => '4,0 × 10¹⁰ M☉',
                    'horizon_radius' => '~790 UA',
                    'measurement' => 'VLT / MUSE',
                ],
                'narrative' => [
                    'pt' => 'Damos um salto de quatro bilhões de vezes em massa: o horizonte de eventos de Holmberg 15A* tem quase 800 Unidades Astronômicas de raio — engolindo vinte e seis vezes a distância do Sol a Netuno de uma só vez',
                    'en' => 'Now leap four billion times in mass: Holmberg 15A*’s event horizon stretches nearly 800 Astronomical Units in radius — swallowing twenty-six times the Sun-to-Neptune distance in a single gulp',
                ],
                'deep_dive' => [
                    'pt' => 'No Comparador de Escala, coloque Cygnus X-1 (125 km) contra Holmberg 15A* (236 bilhões de km) para sentir o abismo entre buracos negros estelares e ultramassivos',
                    'en' => 'In the Scale Comparator, pit Cygnus X-1 (125 km) against Holmberg 15A* (236 billion km) to feel the gulf between stellar and ultramassive black holes',
                ],
            ],
        ]);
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
