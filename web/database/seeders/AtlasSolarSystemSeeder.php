<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Database\Seeder;

class AtlasSolarSystemSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $objects = [
            // ── PLANETAS ROCHOSOS & LUA (5) ──────────────────────────────
            [
                'slug' => 'mercury',
                'catalog_id' => 'SOL-I',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Mercúrio',
                    'en' => 'Mercury',
                ],
                'tagline' => [
                    'pt' => 'O menor e mais rápido planeta do Sistema Solar — um núcleo gigante de ferro coberto de crateras colado ao Sol',
                    'en' => 'The smallest and fastest planet in the Solar System — a cratered iron core hugging the Sun',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000097,
                'distance_label' => [
                    'pt' => '~5,1 min-luz (aproximação média)',
                    'en' => '~5.1 light-min (closest approach)',
                ],
                'apparent_magnitude' => -1.9,
                'spectral_class' => 'Planeta rochoso',
                'physical_metrics' => [
                    'diameter_km' => 4_879,
                    'radius_earth' => 0.38,
                    'mass_earth' => 0.055,
                    'orbital_period_days' => 87.97,
                    'moons_count' => 0,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Sempre colado ao brilho do amanhecer ou do crepúsculo, Mercúrio dá uma volta inteira ao redor do Sol em apenas 88 dias — mas gira tão devagar em torno de si mesmo que um único dia solar lá dura quase seis meses terrestres',
                        'en' => 'Forever hugging the glare of dawn or dusk, Mercury races around the Sun in just 88 days — yet spins so slowly that a single solar day there lasts nearly six Earth months',
                    ],
                    'conceptual' => [
                        'pt' => 'Sem atmosfera espessa para segurar calor, sua superfície oscila entre 430 °C sob o Sol e −180 °C à noite — e ainda assim guarda gelo de água escondido dentro de crateras polares onde a luz solar nunca bate',
                        'en' => 'With no thick atmosphere to trap heat, its surface swings from 430 °C in daylight to −180 °C at night — yet still hides water ice inside permanently shadowed polar craters',
                    ],
                    'technical' => [
                        'pt' => 'Em ressonância spin-órbita 3:2 (e = 0,206), exibe um núcleo metálico anormalmente grande ocupando ~85% do raio planetário. A precessão anômala de seu periélio (43″/século) foi o primeiro triunfo observacional da Relatividade Geral de Einstein; em 2026–2027 a missão BepiColombo inicia o mapeamento orbital detalhado',
                        'en' => 'Locked in a 3:2 spin–orbit resonance (e = 0.206), it possesses an oversized metallic core spanning ~85% of its radius. Its anomalous perihelion precession (43″/century) was the first observational triumph of General Relativity; BepiColombo enters full orbital mapping next',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'venus',
                'catalog_id' => 'SOL-II',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Vênus',
                    'en' => 'Venus',
                ],
                'tagline' => [
                    'pt' => 'O gêmeo em tamanho da Terra que virou uma estufa infernal de CO₂ sob nuvens de ácido sulfúrico',
                    'en' => 'Earth’s size twin turned into a runaway CO₂ greenhouse beneath sulfuric-acid clouds',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000044,
                'distance_label' => [
                    'pt' => '~2,3 min-luz (aproximação máxima)',
                    'en' => '~2.3 light-min (closest approach)',
                ],
                'apparent_magnitude' => -4.6,
                'spectral_class' => 'Planeta rochoso',
                'physical_metrics' => [
                    'diameter_km' => 12_104,
                    'radius_earth' => 0.95,
                    'mass_earth' => 0.815,
                    'orbital_period_days' => 224.7,
                    'moons_count' => 0,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Terceiro astro mais brilhante do céu depois do Sol e da Lua, Vênus brilha como um farol branco-prateado graças às suas nuvens espessas e altamente reflexivas — mas por baixo delas esconde o planeta mais quente do Sistema Solar',
                        'en' => 'The third-brightest object in Earth’s sky after the Sun and Moon, Venus gleams like a silver beacon thanks to thick, reflective clouds — hiding the hottest surface in the Solar System underneath',
                    ],
                    'conceptual' => [
                        'pt' => 'Embora fique mais longe do Sol do que Mercúrio, sua atmosfera densa de dióxido de carbono aprisiona calor em um efeito estufa descontrolado: na superfície faz ~465 °C (quente o bastante para derreter chumbo) com pressão equivalente a 900 metros de profundidade no oceano',
                        'en' => 'Though farther from the Sun than Mercury, its crushing carbon-dioxide atmosphere traps heat in a runaway greenhouse: surface temperatures reach ~465 °C (hot enough to melt lead) under pressures matching 900 meters beneath Earth’s ocean',
                    ],
                    'technical' => [
                        'pt' => 'Possui rotação retrógrada lentíssima (−243 dias terrestres — o Sol nasce a oeste) e super-rotação atmosférica em apenas 4 dias. Reanálises de radar da sonda Magellan (2023–2024) confirmaram atividade vulcânica contemporânea em Maat Mons e Sif Mons',
                        'en' => 'Rotates slowly backward (−243 Earth days, so the Sun rises in the west) beneath a 4-day super-rotating cloud deck. Reanalyses of Magellan radar maps (2023–2024) confirmed active contemporary volcanism on Maat Mons and Sif Mons',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'earth',
                'catalog_id' => 'SOL-III',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Terra',
                    'en' => 'Earth',
                ],
                'tagline' => [
                    'pt' => 'Um pálido ponto azul com oceanos líquidos, tectônica de placas e o único laboratório de vida conhecido no Universo',
                    'en' => 'A pale blue dot with liquid oceans, plate tectonics, and the only known harbor of life in the Universe',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => null,
                'distance_label' => [
                    'pt' => '0 km (ponto de observação)',
                    'en' => '0 km (our vantage point)',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Planeta rochoso oceânico',
                'physical_metrics' => [
                    'diameter_km' => 12_742,
                    'radius_earth' => 1,
                    'mass_earth' => 1,
                    'orbital_period_days' => 365.25,
                    'moons_count' => 1,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Nossa régua de comparação para todo o resto do Atlas: um planeta rochoso de 12.742 km onde água coexiste nos estados sólido, líquido e gasoso e onde a biosfera reescreveu quimicamente a atmosfera inteira',
                        'en' => 'Our reference yardstick for the rest of the Atlas: a 12,742-km rocky world where water coexists as ice, ocean, and vapor, and where life chemically transformed the entire atmosphere',
                    ],
                    'conceptual' => [
                        'pt' => 'A combinação de campo magnético gerado pelo núcleo de ferro líquido, tectônica ativa que recicla carbono e uma Lua grande estabilizando a inclinação do eixo manteve oceanos líquidos e clima habitável por bilhões de anos',
                        'en' => 'A liquid-iron magnetic shield, active plate tectonics recycling carbon, and an unusually large Moon stabilizing axial tilt have preserved liquid oceans and a clement climate for billions of years',
                    ],
                    'technical' => [
                        'pt' => 'Maior densidade média do Sistema Solar (5,51 g/cm³), obliquidade axial de 23,44° (que define a inclinação da eclíptica na Carta Celeste) e atmosfera de 78% N₂ / 21% O₂ em forte desequilíbrio químico — o protótipo de bioassinatura buscado em exoplanetas pelo JWST',
                        'en' => 'Highest mean density in the Solar System (5.51 g/cm³), 23.44° axial obliquity (setting the ecliptic tilt on the Sky Map), and a 78% N₂ / 21% O₂ atmosphere held in sharp chemical disequilibrium — the benchmark biosignature sought on exoplanets',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'moon',
                'catalog_id' => 'SOL-IIIa',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Lua',
                    'en' => 'The Moon',
                ],
                'tagline' => [
                    'pt' => 'Nosso satélite gigante a 1,3 segundo-luz — esculpido por mares de lava antigos e único outro mundo pisado por humanos',
                    'en' => 'Our giant companion 1.3 light-seconds away — scarred by ancient lava seas and the only other world walked by humans',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000000406,
                'distance_label' => [
                    'pt' => '1,28 segundo-luz (~384.400 km)',
                    'en' => '1.28 light-seconds (~384,400 km)',
                ],
                'apparent_magnitude' => -12.7,
                'spectral_class' => 'Satélite natural rochoso',
                'physical_metrics' => [
                    'diameter_km' => 3_474,
                    'radius_earth' => 0.273,
                    'mass_earth' => 0.0123,
                    'orbital_period_days' => 27.32,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Com mais de um quarto do diâmetro da Terra, a Lua é desproporcionalmente grande para um planeta rochoso. Suas manchas escuras (os “mares” lunares) são vastas planícies de basalto solidificado há mais de 3 bilhões de anos',
                        'en' => 'Over a quarter of Earth’s diameter, the Moon is unusually huge for a rocky planet. Its dark patches (lunar “maria”) are vast plains of solidified basaltic lava flooded over 3 billion years ago',
                    ],
                    'conceptual' => [
                        'pt' => 'A hipótese mais aceita é que ela nasceu de uma colisão gigantesca entre a Terra jovem e um protoplaneta do tamanho de Marte (Theia). Hoje, as marés transferem momento angular e afastam a Lua cerca de 3,8 cm por ano',
                        'en' => 'The leading origin model traces it to a giant impact between infant Earth and a Mars-sized protoplanet (Theia). Today, tidal friction steadily pushes the Moon ~3.8 cm farther away every year',
                    ],
                    'technical' => [
                        'pt' => 'Em acoplamento de maré 1:1 com a Terra (período sideral de 27,32 dias; sinódico de 29,53 dias). Retrorrefletores instalados pelas missões Apollo e Lunokhod permitem medir sua distância com precisão milimétrica via laser ranging',
                        'en' => 'Tidally locked 1:1 to Earth (27.32-day sidereal period; 29.53-day synodic cycle). Retroreflectors placed by Apollo and Lunokhod missions enable millimeter-precision lunar laser ranging from Earth',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'mars',
                'catalog_id' => 'SOL-IV',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Marte',
                    'en' => 'Mars',
                ],
                'tagline' => [
                    'pt' => 'O deserto ferruginoso que abriga o maior vulcão do Sistema Solar e leitos secos de rios antigos',
                    'en' => 'The rust-red desert hosting the Solar System’s tallest volcano and dry beds of ancient rivers',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000083,
                'distance_label' => [
                    'pt' => '~4,3 min-luz (oposição média)',
                    'en' => '~4.3 light-min (mean opposition)',
                ],
                'apparent_magnitude' => -2.9,
                'spectral_class' => 'Planeta rochoso',
                'physical_metrics' => [
                    'diameter_km' => 6_779,
                    'radius_earth' => 0.53,
                    'mass_earth' => 0.107,
                    'orbital_period_days' => 686.98,
                    'moons_count' => 2,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Com metade do diâmetro da Terra e dias quase idênticos aos nossos (24h 37min), Marte ganha seu tom alaranjado inconfundível pela poeira rica em óxido de ferro espalhada por tempestades globais',
                        'en' => 'Half Earth’s diameter with a nearly identical day length (24h 37m), Mars gets its unmistakable rusty hue from iron-oxide dust lofted by planet-wide storms',
                    ],
                    'conceptual' => [
                        'pt' => 'Há mais de 3,5 bilhões de anos, Marte teve rios, lagos e talvez um oceano no hemisfério norte — como mostram os sedimentos da cratera Jezero estudados pelo rover Perseverance. Sem campo magnético global, o vento solar despiu grande parte de sua atmosfera',
                        'en' => 'Over 3.5 billion years ago, Mars flowed with rivers, lakes, and possibly a northern ocean — recorded in Jezero Crater’s delta sediments studied by Perseverance. Without a global magnetic shield, the solar wind stripped most of its atmosphere',
                    ],
                    'technical' => [
                        'pt' => 'Ostenta extremos geológicos como o Olympus Mons (21,9 km de altura) e o sistema de cânions Valles Marineris (~4.000 km de extensão). Sua atmosfera rarefeita (~0,6% da pressão terrestre, 95% CO₂) é orbitada pelas pequenas luas capturadas Fobos e Deimos',
                        'en' => 'Features extreme geology including Olympus Mons (21.9 km tall) and the ~4,000-km Valles Marineris canyon system. Its thin ~0.6%-bar CO₂ atmosphere is orbited by two tiny moons, Phobos and Deimos',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── CINTURÃO DE ASTEROIDES (1) ───────────────────────────────
            [
                'slug' => 'ceres',
                'catalog_id' => '1 Ceres',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Ceres',
                    'en' => 'Ceres',
                ],
                'tagline' => [
                    'pt' => 'O único planeta-anão do Sistema Solar interno — um mundo gelado e salgado dominando o Cinturão de Asteroides',
                    'en' => 'The lone dwarf planet of the inner Solar System — a salty, icy world ruling the Asteroid Belt',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000028,
                'distance_label' => [
                    'pt' => '~14,7 min-luz (oposição média)',
                    'en' => '~14.7 light-min (mean opposition)',
                ],
                'apparent_magnitude' => 6.7,
                'spectral_class' => 'Planeta-anão (Cinturão principal)',
                'physical_metrics' => [
                    'diameter_km' => 940,
                    'radius_earth' => 0.074,
                    'mass_earth' => 0.00016,
                    'orbital_period_days' => 1_680,
                    'moons_count' => 0,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Descoberto em 1801 entre Marte e Júpiter, Ceres concentra sozinho quase um terço de toda a massa do Cinturão de Asteroides — grande o suficiente para sua própria gravidade moldá-lo em uma esfera',
                        'en' => 'Discovered in 1801 between Mars and Jupiter, Ceres holds nearly a third of the entire Asteroid Belt’s mass — big enough for self-gravity to pull it into a sphere',
                    ],
                    'conceptual' => [
                        'pt' => 'Quando a sonda Dawn chegou lá em 2015, manchas brilhantes misteriosas na cratera Occator chamaram atenção do mundo todo: eram depósitos recentes de sais (carbonato de sódio) trazidos de uma salmoura subterrânea',
                        'en' => 'When NASA’s Dawn spacecraft arrived in 2015, dazzling bright spots inside Occator Crater captivated the world: they turned out to be fresh sodium-carbonate salt crusts erupted from an underground brine reservoir',
                    ],
                    'technical' => [
                        'pt' => 'Com diâmetro médio de 939,4 km e densidade baixa (2,16 g/cm³), Ceres é um embrião planetário diferenciado rico em gelo de água, argilas hidratadas e compostos orgânicos, abrigando o criovulcão Ahuna Mons de 4 km de altura',
                        'en' => 'Measuring 939.4 km across with a low density (2.16 g/cm³), Ceres is a differentiated planetary embryo rich in water ice, hydrated clays, and organics, featuring the 4-km-tall cryovolcano Ahuna Mons',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── GIGANTES GASOSOS & SUAS LUAS ICÔNICAS (5) ────────────────
            [
                'slug' => 'jupiter',
                'catalog_id' => 'SOL-V',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Júpiter',
                    'en' => 'Jupiter',
                ],
                'tagline' => [
                    'pt' => 'O colosso gasoso mais massivo que todos os outros planetas juntos — esculpido por faixas de tempestades e pela Grande Mancha Vermelha',
                    'en' => 'The gas colossus outweighing every other planet combined — banded by jet streams and the Great Red Spot',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000665,
                'distance_label' => [
                    'pt' => '~35 min-luz (oposição média)',
                    'en' => '~35 light-min (mean opposition)',
                ],
                'apparent_magnitude' => -2.9,
                'spectral_class' => 'Gigante gasoso',
                'physical_metrics' => [
                    'diameter_km' => 139_820,
                    'radius_earth' => 10.97,
                    'mass_earth' => 317.8,
                    'mass_jupiter' => 1,
                    'orbital_period_days' => 4_332.6,
                    'moons_count' => 95,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Onze Terras caberiam lado a lado cruzando o equador de Júpiter — e mais de 1.300 dentro do seu volume. Mesmo sendo gigantesco, gira em apenas 9 horas e 55 minutos, o dia mais curto de qualquer planeta do Sistema Solar',
                        'en' => 'Eleven Earths could line up across Jupiter’s equator — and over 1,300 would fit inside its volume. Despite its girth, it spins in just 9 hours 55 minutes, the shortest day of any Solar System planet',
                    ],
                    'conceptual' => [
                        'pt' => 'Sua Grande Mancha Vermelha é um anticiclone maior que a Terra inteira que sopra há séculos. Em 1610, Galileu observou suas quatro maiores luas girando ao seu redor — provando que nem tudo no Universo orbitava a Terra',
                        'en' => 'Its Great Red Spot is an Earth-swallowing anticyclone raging for centuries. In 1610, Galileo watched its four largest moons orbiting it — proving decisively that not everything in the Universe revolved around Earth',
                    ],
                    'technical' => [
                        'pt' => 'Composto sobretudo de H₂ e He, sob pressões de megabars seu interior forma um oceano profundo de hidrogênio metálico líquido que gera uma magnetosfera colossal. Dados gravitacionais da sonda Juno indicam um núcleo difuso e parcialmente dissolvido',
                        'en' => 'Composed mainly of H₂ and He, megabar pressures deep inside forge a vast liquid metallic hydrogen layer driving an immense magnetosphere. Gravity measurements by NASA’s Juno reveal a fuzzy, dilute core',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'europa',
                'catalog_id' => 'SOL-V-II',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Europa',
                    'en' => 'Europa',
                ],
                'tagline' => [
                    'pt' => 'Uma lua congelada de Júpiter que esconde sob sua crosta rachada um oceano global com o dobro da água da Terra',
                    'en' => 'An icy moon of Jupiter hiding a global saltwater ocean beneath its cracked shell with twice Earth’s water',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000665,
                'distance_label' => [
                    'pt' => '~35 min-luz (sistema de Júpiter)',
                    'en' => '~35 light-min (Jupiter system)',
                ],
                'apparent_magnitude' => 5.3,
                'spectral_class' => 'Lua oceânica gelada',
                'physical_metrics' => [
                    'diameter_km' => 3_122,
                    'radius_earth' => 0.245,
                    'mass_earth' => 0.008,
                    'orbital_period_days' => 3.55,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Pouco menor que a nossa Lua, Europa tem uma das superfícies mais lisas e jovens do Sistema Solar: um casco brilhante de gelo de água cortado por milhares de fissuras avermelhadas quase sem crateras de impacto',
                        'en' => 'Slightly smaller than Earth’s Moon, Europa boasts one of the smoothest, youngest surfaces in the Solar System: a bright water-ice shell crisscrossed by reddish fractures with remarkably few craters',
                    ],
                    'conceptual' => [
                        'pt' => 'Embora esteja longe demais do Sol para água derreter na superfície, o cabo de guerra gravitacional de Júpiter flexiona seu interior sem parar — mantendo um oceano líquido salgado de ~100 km de profundidade em contato direto com o manto rochoso',
                        'en' => 'Though far too distant from the Sun for surface warmth, Jupiter’s tidal tug-of-war constantly flexes its interior — sustaining a ~100-km-deep salty ocean resting directly on a rocky seafloor',
                    ],
                    'technical' => [
                        'pt' => 'Perturbações no campo magnético induzido medidas pela sonda Galileo comprovaram a presença de uma camada global eletricamente condutora sob 15–25 km de gelo. A missão Europa Clipper (NASA), lançada em 2024, fará dezenas de sobrevoos para avaliar sua habitabilidade',
                        'en' => 'Induced magnetic-field signatures detected by Galileo confirmed a global electrically conductive ocean beneath 15–25 km of ice. NASA’s Europa Clipper, launched in 2024, will execute dozens of close flybys to assess its habitability',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'io',
                'catalog_id' => 'SOL-V-I',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Io',
                    'en' => 'Io',
                ],
                'tagline' => [
                    'pt' => 'O corpo mais vulcanicamente ativo do Sistema Solar — com mais de 400 vulcões expelindo plumas de enxofre no espaço',
                    'en' => 'The most volcanically active body in the Solar System — over 400 volcanoes blasting sulfur plumes into space',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000665,
                'distance_label' => [
                    'pt' => '~35 min-luz (sistema de Júpiter)',
                    'en' => '~35 light-min (Jupiter system)',
                ],
                'apparent_magnitude' => 5.0,
                'spectral_class' => 'Lua vulcânica rochosa',
                'physical_metrics' => [
                    'diameter_km' => 3_643,
                    'radius_earth' => 0.286,
                    'mass_earth' => 0.015,
                    'orbital_period_days' => 1.77,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Com manchas amarelas, laranjas e negras que lembram uma pizza espacial, Io é um inferno geológico perpétuo: sua superfície inteira é constantemente recoberta por lava fresca, apagando qualquer cratera de impacto',
                        'en' => 'Mottled in yellow, orange, and black like a cosmic pizza, Io is a perpetual volcanic furnace: fresh lava continuously resurfaces the entire moon, erasing every impact crater',
                    ],
                    'conceptual' => [
                        'pt' => 'Presa em ressonância orbital com Europa e Ganimedes, Io é amassada todos os dias pela gravidade titânica de Júpiter — gerando marés de rocha sólida que sobem e descem até 100 metros e derretem seu interior',
                        'en' => 'Locked in orbital resonance with Europa and Ganymede, Io is relentlessly kneaded by Jupiter’s gravity — raising solid-rock tides up to 100 meters high and melting its interior',
                    ],
                    'technical' => [
                        'pt' => 'Vulcanismo extraterrestre descoberto pela Voyager 1 (Linda Morabito, 1979) com plumas de SO₂ atingindo >300 km de altitude. Sobrevoos rasantes da Juno (2023–2024) revelaram lagos de lava espelhados como Loki Patera e alimentando o toro de plasma de Júpiter',
                        'en' => 'Extraterrestrial volcanism first spotted by Voyager 1 (Linda Morabito, 1979) with SO₂ plumes soaring >300 km high. Close Juno flybys (2023–2024) imaged glass-smooth lava lakes like Loki Patera fueling Jupiter’s plasma torus',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'saturn',
                'catalog_id' => 'SOL-VI',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Saturno',
                    'en' => 'Saturn',
                ],
                'tagline' => [
                    'pt' => 'O senhor dos anéis de gelo — um gigante gasoso menos denso que a água e coroado por uma tempestade hexagonal no polo',
                    'en' => 'The lord of icy rings — a gas giant less dense than liquid water crowned by a hexagonal polar jet stream',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000134,
                'distance_label' => [
                    'pt' => '~71 min-luz (oposição média)',
                    'en' => '~71 light-min (mean opposition)',
                ],
                'apparent_magnitude' => 0.2,
                'spectral_class' => 'Gigante gasoso',
                'physical_metrics' => [
                    'diameter_km' => 116_460,
                    'radius_earth' => 9.14,
                    'mass_earth' => 95.2,
                    'mass_jupiter' => 0.299,
                    'orbital_period_days' => 10_759,
                    'moons_count' => 146,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Nenhuma vista num telescópio amador emociona tanto quanto Saturno: seus anéis brilhantes se estendem por quase 282.000 km de largura — quase a distância Terra–Lua —, mas têm em média apenas 10 a 30 metros de espessura',
                        'en' => 'Few sights in a backyard telescope rival Saturn: its gleaming rings stretch nearly 282,000 km wide — almost three-quarters the Earth–Moon span — yet average just 10 to 30 meters thick',
                    ],
                    'conceptual' => [
                        'pt' => 'Feitos de 99% gelo de água pura em pedaços que vão de grãos de poeira a blocos do tamanho de casas, os anéis são surpreendentemente jovens (100 a 400 milhões de anos) e podem estar caindo lentamente sobre o planeta como “chuva de anel”',
                        'en' => 'Made of 99% pure water ice from dust grains to house-sized boulders, the rings are surprisingly young (100–400 million years old) and slowly raining onto Saturn as “ring rain”',
                    ],
                    'technical' => [
                        'pt' => 'Menor densidade média de todos os planetas (0,687 g/cm³) e forte achatamento polar pela rotação de 10h 33min. Durante 13 anos em órbita, a missão Cassini revelou o hexágono polar norte de 29.000 km, a dinâmica de ressonância dos anéis e os gêiseres de Encélado',
                        'en' => 'Lowest mean density of any planet (0.687 g/cm³) and marked oblateness from its 10h 33m spin. Over 13 years in orbit, Cassini unveiled its 29,000-km north polar hexagon, ring resonance dynamics, and Enceladus’s water plumes',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'titan',
                'catalog_id' => 'SOL-VI-VI',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Titã',
                    'en' => 'Titan',
                ],
                'tagline' => [
                    'pt' => 'A única lua com atmosfera densa e rios, chuvas e mares líquidos — mas feitos de metano e etano a −179 °C',
                    'en' => 'The only moon with a dense atmosphere and liquid rivers, rain, and seas — made of methane and ethane at −179 °C',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000134,
                'distance_label' => [
                    'pt' => '~71 min-luz (sistema de Saturno)',
                    'en' => '~71 light-min (Saturn system)',
                ],
                'apparent_magnitude' => 8.4,
                'spectral_class' => 'Lua atmosférica gelada',
                'physical_metrics' => [
                    'diameter_km' => 5_150,
                    'radius_earth' => 0.404,
                    'mass_earth' => 0.0225,
                    'orbital_period_days' => 15.95,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Maior que o próprio planeta Mercúrio, a lua Titã de Saturno é envolta em uma névoa dourada opaca de nitrogênio e hidrocarbonetos — e abriga o único ciclo completo de nuvens, chuvas, rios e mares líquidos fora da Terra',
                        'en' => 'Larger than the planet Mercury, Saturn’s moon Titan is wrapped in a golden haze of nitrogen and hydrocarbons — hosting the only full cycle of clouds, rain, rivers, and seas outside Earth',
                    ],
                    'conceptual' => [
                        'pt' => 'Lá, a −179 °C, o gelo de água faz o papel de rocha sólida formando montanhas e seixos, enquanto metano e etano líquidos escorrem em rios até mares escuros do tamanho do Mar Cáspio',
                        'en' => 'At −179 °C, water ice acts like bedrock forming hills and pebbles, while liquid methane and ethane carve rivers emptying into dark seas rivaling Earth’s Caspian Sea',
                    ],
                    'technical' => [
                        'pt' => 'Em 2005, o módulo europeu Huygens realizou o pouso mais distante da história humana em sua superfície sob pressão de 1,45 bar (95% N₂). A futura missão Dragonfly (NASA) enviará um octocóptero nuclear para explorar suas dunas ricas em moléculas prebióticas',
                        'en' => 'In 2005, ESA’s Huygens probe achieved humanity’s most distant landing beneath its 1.45-bar nitrogen atmosphere. NASA’s upcoming Dragonfly mission will fly a nuclear-powered rotorcraft across its dunes rich in prebiotic organic chemistry',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── GIGANTES DE GELO & CINTURÃO DE KUIPER (3) ────────────────
            [
                'slug' => 'uranus',
                'catalog_id' => 'SOL-VII',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Urano',
                    'en' => 'Uranus',
                ],
                'tagline' => [
                    'pt' => 'O gigante de gelo tombado de lado — rolando ao redor do Sol com estações extremas de 21 anos cada',
                    'en' => 'The sideways ice giant — rolling around the Sun with extreme 21-year seasons',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000288,
                'distance_label' => [
                    'pt' => '~2,5 horas-luz (oposição média)',
                    'en' => '~2.5 light-hours (mean opposition)',
                ],
                'apparent_magnitude' => 5.7,
                'spectral_class' => 'Gigante de gelo',
                'physical_metrics' => [
                    'diameter_km' => 50_724,
                    'radius_earth' => 3.98,
                    'mass_earth' => 14.5,
                    'orbital_period_days' => 30_687,
                    'moons_count' => 28,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Primeiro planeta descoberto com um telescópio (William Herschel, 1781), Urano exibe um tom azul-ciano suave causado pelo metano na alta atmosfera — e gira completamente deitado sobre sua própria órbita, a 97,8° de inclinação',
                        'en' => 'The first planet discovered by telescope (William Herschel, 1781), Uranus wears a soft cyan hue from upper-atmospheric methane — and rolls completely on its side at a 97.8° axial tilt',
                    ],
                    'conceptual' => [
                        'pt' => 'Por causa desse tombamento (provável herança de um impacto colossal no início do Sistema Solar), cada polo de Urano passa 42 anos contínuos sob luz solar seguidos por 42 anos de escuridão total',
                        'en' => 'Because of that extreme tilt (likely from a colossal ancient collision), each pole of Uranus endures 42 straight years of continuous sunlight followed by 42 years of uninterrupted night',
                    ],
                    'technical' => [
                        'pt' => 'Diferente dos gigantes gasosos, a maior parte de sua massa reside num manto fluido supercrítico de água, amônia e metano (“gelos”). Visitado apenas pela Voyager 2 em 1986, possui 13 anéis escuros verticais e um campo magnético fortemente inclinado (59°) e deslocado do centro',
                        'en' => 'Unlike gas giants, most of its mass lies in a dense supercritical mantle of water, ammonia, and methane “ices.” Visited only by Voyager 2 in 1986, it features 13 faint dark rings and a bizarre magnetic field tilted 59° and offset from center',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'neptune',
                'catalog_id' => 'SOL-VIII',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Netuno',
                    'en' => 'Neptune',
                ],
                'tagline' => [
                    'pt' => 'O primeiro planeta descoberto pela matemática antes de ser visto — varrido por ventos supersônicos de 2.100 km/h',
                    'en' => 'The first planet found by mathematics before telescopes saw it — swept by 2,100 km/h supersonic winds',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000459,
                'distance_label' => [
                    'pt' => '~4,0 horas-luz (oposição média)',
                    'en' => '~4.0 light-hours (mean opposition)',
                ],
                'apparent_magnitude' => 7.8,
                'spectral_class' => 'Gigante de gelo',
                'physical_metrics' => [
                    'diameter_km' => 49_244,
                    'radius_earth' => 3.86,
                    'mass_earth' => 17.15,
                    'orbital_period_days' => 60_190,
                    'moons_count' => 16,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A 30 vezes a distância da Terra ao Sol, onde a luz solar é 900 vezes mais fraca, Netuno fecha o desfile dos oito planetas — e ainda assim alimenta os ventos mais rápidos de todo o Sistema Solar',
                        'en' => 'Thirty times farther from the Sun than Earth, where sunlight is 900 times fainter, Neptune anchors the outer edge of the eight planets — yet drives the fastest winds in the Solar System',
                    ],
                    'conceptual' => [
                        'pt' => 'Em 1846, Urbain Le Verrier e John Couch Adams calcularam onde deveria existir um planeta invisível perturbando a órbita de Urano — e na primeira noite em que Johann Galle apontou o telescópio para a coordenada prevista, Netuno estava lá',
                        'en' => 'In 1846, Urbain Le Verrier and John Couch Adams calculated where an unseen planet had to lurk to tug on Uranus’s orbit — and on the very first night Johann Galle pointed his telescope there, Neptune appeared',
                    ],
                    'technical' => [
                        'pt' => 'Irradia 2,6 vezes mais energia interna do que recebe do Sol, movendo tempestades de metano que chegam a 2.100 km/h. Sua maior lua, Tritão, orbita em sentido retrógrado — forte indício de ser um objeto capturado do Cinturão de Kuiper com gêiseres de nitrogênio',
                        'en' => 'Radiates 2.6 times more internal heat than it receives from the Sun, powering methane storms up to 2,100 km/h. Its largest moon Triton orbits backward — strong evidence of a captured Kuiper Belt world erupting nitrogen geysers',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'pluto',
                'catalog_id' => '134340 Pluto',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Plutão',
                    'en' => 'Pluto',
                ],
                'tagline' => [
                    'pt' => 'O embaixador do Cinturão de Kuiper — com um coração gigante de gelo de nitrogênio em convecção e montanhas de gelo de água',
                    'en' => 'Ambassador of the Kuiper Belt — featuring a giant convecting heart of nitrogen ice and water-ice mountains',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.00061,
                'distance_label' => [
                    'pt' => '~5,3 horas-luz (distância média)',
                    'en' => '~5.3 light-hours (mean distance)',
                ],
                'apparent_magnitude' => 14.3,
                'spectral_class' => 'Planeta-anão (Cinturão de Kuiper)',
                'physical_metrics' => [
                    'diameter_km' => 2_377,
                    'radius_earth' => 0.186,
                    'mass_earth' => 0.0022,
                    'orbital_period_days' => 90_560,
                    'moons_count' => 5,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Por 85 anos Plutão foi apenas um borrão de poucos pixels — até o sobrevoo histórico da sonda New Horizons em 2015 revelar um mundo geologicamente vivo, estampado com uma planície brilhante em forma de coração',
                        'en' => 'For 85 years Pluto was just a fuzzy handful of pixels — until NASA’s New Horizons flyby in 2015 unveiled a geologically alive world stamped with a bright, heart-shaped plain',
                    ],
                    'conceptual' => [
                        'pt' => 'O lóbulo esquerdo desse coração (Sputnik Planitia) é uma geleira colossal de nitrogênio sólido que se renova lentamente como uma panela em fogo baixíssimo, cercada por montanhas de gelo de água tão duro quanto granito a −230 °C',
                        'en' => 'That heart’s left lobe (Sputnik Planitia) is a colossal glacier of solid nitrogen slowly overturning like a simmering pot, ringed by mountains of water ice frozen rock-hard at −230 °C',
                    ],
                    'technical' => [
                        'pt' => 'Maior planeta-anão conhecido em volume (2.377 km) em ressonância orbital 2:3 com Netuno. Forma com Caronte (metade de seu diâmetro) um verdadeiro planeta-anão binário cujo baricentro fica no espaço livre entre os dois corpos, acompanhado por uma atmosfera tênue de N₂ em camadas azuladas',
                        'en' => 'The largest known dwarf planet by volume (2,377 km) in a 2:3 orbital resonance with Neptune. Paired with Charon (half its diameter), it forms a true binary dwarf planet whose barycenter lies in open space between them, wrapped in layered blue N₂ haze',
                    ],
                ],
                'is_featured' => true,
            ],
        ];

        foreach ($objects as $item) {
            CelestialObject::query()->updateOrCreate(
                ['slug' => $item['slug']],
                [
                    ...$item,
                    'status' => PublicationStatus::Published,
                    'published_at' => $now,
                ],
            );
        }
    }
}
