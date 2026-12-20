<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Database\Seeder;

class AtlasWave4DeepSkySeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $objects = [
            // ── GALÁXIAS ICÔNICAS (8) ────────────────────────────────────
            [
                'slug' => 'large-magellanic-cloud',
                'catalog_id' => 'LMC',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Grande Nuvem de Magalhães',
                    'en' => 'Large Magellanic Cloud',
                ],
                'tagline' => [
                    'pt' => 'A maior galáxia satélite da Via Láctea — uma nuvem luminosa a olho nu exclusiva do céu do Sul',
                    'en' => 'The Milky Way’s largest satellite galaxy — a naked-eye glowing cloud crowning the southern sky',
                ],
                'constellation' => 'Dorado',
                'ra_deg' => 80.8942,
                'dec_deg' => -69.7561,
                'distance_ly' => 163_000,
                'distance_label' => [
                    'pt' => '~163.000 anos-luz',
                    'en' => '~163,000 light-years',
                ],
                'apparent_magnitude' => 0.9,
                'spectral_class' => 'SB(s)m · Galáxia anã',
                'physical_metrics' => [
                    'diameter_ly' => 32_200,
                    'mass_solar' => 138_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Sob um céu escuro no Hemisfério Sul, a Grande Nuvem de Magalhães parece um pedaço desgarrado da própria Via Láctea flutuando a 163 mil anos-luz — uma galáxia inteira com cerca de 30 bilhões de estrelas visível sem nenhum instrumento',
                        'en' => 'Under dark southern skies, the Large Magellanic Cloud looks like a detached piece of the Milky Way floating 163,000 light-years away — an entire galaxy of ~30 billion stars visible completely unaided',
                    ],
                    'conceptual' => [
                        'pt' => 'Puxada pelas marés gravitacionais da Via Láctea e da Pequena Nuvem de Magalhães, ela está em ebulição de formação estelar, abrigando a gigantesca Nebulosa da Tarântula e a supernova histórica SN 1987A',
                        'en' => 'Twisted by tidal forces from the Milky Way and the Small Magellanic Cloud, it is bursting with star formation, hosting the giant Tarantula Nebula and the historic supernova SN 1987A',
                    ],
                    'technical' => [
                        'pt' => 'Galáxia espiral anã barrada distorcida (~50 kpc), servindo como degrau fundamental da escada de distâncias cósmicas (calibração da relação período-luminosidade das Cefeidas). Simulações recentes indicam uma fusão com a Via Láctea em ~2,4 bilhões de anos',
                        'en' => 'A disrupted barred dwarf spiral (~50 kpc) serving as a cornerstone rung on the cosmic distance ladder via Cepheid calibration. Modern orbital models predict a merger with the Milky Way in ~2.4 billion years',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'small-magellanic-cloud',
                'catalog_id' => 'SMC',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Pequena Nuvem de Magalhães',
                    'en' => 'Small Magellanic Cloud',
                ],
                'tagline' => [
                    'pt' => 'A parceira irregular da Grande Nuvem — onde Henrietta Swan Leavitt descobriu como medir o tamanho do Universo',
                    'en' => 'The irregular partner of the LMC — where Henrietta Swan Leavitt discovered how to measure the size of the Universe',
                ],
                'constellation' => 'Tucana',
                'ra_deg' => 13.1583,
                'dec_deg' => -72.8003,
                'distance_ly' => 200_000,
                'distance_label' => [
                    'pt' => '~200.000 anos-luz',
                    'en' => '~200,000 light-years',
                ],
                'apparent_magnitude' => 2.7,
                'spectral_class' => 'SB(s)m pec · Anã irregular',
                'physical_metrics' => [
                    'diameter_ly' => 18_900,
                    'mass_solar' => 7_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Brilhando bem ao lado do aglomerado 47 Tucanae na constelação austral do Tucano, a Pequena Nuvem de Magalhães reúne cerca de 3 bilhões de estrelas e é ligada à irmã maior por uma ponte de gás hidrogênio',
                        'en' => 'Shining right beside the cluster 47 Tucanae in the southern constellation Tucana, the Small Magellanic Cloud holds ~3 billion stars and links to its larger sibling via a bridge of hydrogen gas',
                    ],
                    'conceptual' => [
                        'pt' => 'Foi estudando estrelas pulsantes (Cefeidas) em chapas fotográficas da Pequena Nuvem entre 1908 e 1912 que Henrietta Swan Leavitt descobriu a relação período-luminosidade — a régua cósmica que permitiu a Edwin Hubble provar que existem outras galáxias',
                        'en' => 'Studying pulsating Cepheid variables on photographic plates of the SMC between 1908 and 1912, Henrietta Swan Leavitt uncovered the period–luminosity law — the cosmic yardstick that let Edwin Hubble prove other galaxies exist',
                    ],
                    'technical' => [
                        'pt' => 'Galáxia anã pobre em metais (~20% da metalicidade solar) fortemente alongada ao longo da linha de visada por encontros com a LMC. Em 2023, análises de velocidade radial e gás HI sugeriram que ela pode consistir em duas estruturas estelares sobrepostas separadas por ~16 mil anos-luz',
                        'en' => 'A metal-poor dwarf galaxy (~20% solar metallicity) heavily stretched along the line of sight by encounters with the LMC. Radial-velocity and HI studies (2023) indicate it may actually comprise two overlapping structures separated by ~16,000 light-years',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'm81-bodes-galaxy',
                'catalog_id' => 'M81',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Galáxia de Bode',
                    'en' => 'Bode’s Galaxy',
                ],
                'tagline' => [
                    'pt' => 'Uma espiral de grande desenho quase perfeita na Ursa Maior — e a culpada pela fúria estelar da vizinha M82',
                    'en' => 'A textbook grand-design spiral in Ursa Major — and the gravitational trigger behind neighbor M82’s starburst',
                ],
                'constellation' => 'Ursa Major',
                'ra_deg' => 148.8882,
                'dec_deg' => 69.0653,
                'distance_ly' => 11_800_000,
                'distance_label' => [
                    'pt' => '~11,8 milhões de anos-luz',
                    'en' => '~11.8 million light-years',
                ],
                'apparent_magnitude' => 6.94,
                'spectral_class' => 'SA(s)ab · Espiral',
                'physical_metrics' => [
                    'diameter_ly' => 90_000,
                    'mass_solar' => 70_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Descoberta por Johann Elert Bode em 1774, M81 é uma das galáxias espirais mais brilhantes e simétricas do céu — formando com a Galáxia do Charuto (M82) um dos pares favoritos da astrofotografia',
                        'en' => 'Discovered by Johann Elert Bode in 1774, M81 is one of the brightest and most symmetrical spiral galaxies in the sky — forming a beloved astrophotography duo with the neighboring Cigar Galaxy (M82)',
                    ],
                    'conceptual' => [
                        'pt' => 'Há algumas centenas de milhões de anos, M81 passou raspando por M82: a atração mútua desenhou filamentos de hidrogênio ligando as duas galáxias e comprimiu ondas de densidade que acenderam os braços perfeitos de M81',
                        'en' => 'A few hundred million years ago, M81 grazed past M82: mutual gravity spun hydrogen bridges between them and sent density waves sweeping through M81 to carve its crisp spiral arms',
                    ],
                    'technical' => [
                        'pt' => 'Também catalogada como NGC 3031 (~3,6 Mpc), hospeda um núcleo ativo LINER/Seyfert 1 alimentado por um buraco negro de ~7 × 10⁷ M☉ e foi palco da supernova Tipo IIb SN 1993J, uma das mais bem acompanhadas da era moderna',
                        'en' => 'Also designated NGC 3031 (~3.6 Mpc), it hosts a LINER/Seyfert 1 active nucleus powered by a ~7 × 10⁷ M☉ black hole and staged the landmark Type IIb supernova SN 1993J',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'm101-pinwheel-galaxy',
                'catalog_id' => 'M101',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Galáxia do Cata-Vento',
                    'en' => 'Pinwheel Galaxy',
                ],
                'tagline' => [
                    'pt' => 'Uma espiral colossal de 170 mil anos-luz vista de frente — quase o dobro da Via Láctea',
                    'en' => 'A colossal 170,000-light-year face-on spiral — nearly twice the span of the Milky Way',
                ],
                'constellation' => 'Ursa Major',
                'ra_deg' => 210.8023,
                'dec_deg' => 54.3489,
                'distance_ly' => 21_000_000,
                'distance_label' => [
                    'pt' => '~21 milhões de anos-luz',
                    'en' => '~21 million light-years',
                ],
                'apparent_magnitude' => 7.86,
                'spectral_class' => 'SAB(rs)cd · Espiral',
                'physical_metrics' => [
                    'diameter_ly' => 170_000,
                    'mass_solar' => 1_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Apontada diretamente para a Terra perto da cauda da Ursa Maior, M101 exibe um redemoinho majestoso pontilhado de berçários rosados de estrelas jovens e quase um trilhão de sóis espalhados pelo disco',
                        'en' => 'Turned directly face-on near the Big Dipper’s handle, M101 displays a sweeping pinwheel dotted with rosy star-forming nurseries and nearly a trillion stars across its disk',
                    ],
                    'conceptual' => [
                        'pt' => 'Seu núcleo está visivelmente deslocado do centro geométrico porque interações passadas com galáxias vizinhas esticaram um de seus lados — desencadeando supernovas frequentes, como a brilhante SN 2023ixf registrada por amadores no mundo todo',
                        'en' => 'Its core sits noticeably off-center because past brushes with companion galaxies stretched one flank — sparking frequent supernovae, including the bright SN 2023ixf watched worldwide in 2023',
                    ],
                    'technical' => [
                        'pt' => 'Catalogada como NGC 5457 (~6,4 Mpc), abriga mais de 3.000 regiões H II catalogadas (incluindo NGC 5461 e NGC 5471, algumas das maiores conhecidas) e foi alvo de cinco supernovas observadas desde 1909, destacando-se SN 2011fe (Tipo Ia) e SN 2023ixf (Tipo II)',
                        'en' => 'Cataloged as NGC 5457 (~6.4 Mpc), it holds over 3,000 cataloged H II regions (including giant complexes NGC 5461 and NGC 5471) and has hosted five observed supernovae since 1909, notably SN 2011fe (Type Ia) and SN 2023ixf (Type II)',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'antennae-galaxies',
                'catalog_id' => 'NGC 4038/4039',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Galáxias das Antenas',
                    'en' => 'Antennae Galaxies',
                ],
                'tagline' => [
                    'pt' => 'Duas galáxias espirais em plena colisão frontal, arremessando caudas de estrelas como antenas de inseto',
                    'en' => 'Two spiral galaxies locked in a head-on collision, flinging twin tidal tails of stars like insect antennae',
                ],
                'constellation' => 'Corvus',
                'ra_deg' => 180.4708,
                'dec_deg' => -18.8675,
                'distance_ly' => 65_000_000,
                'distance_label' => [
                    'pt' => '~65 milhões de anos-luz',
                    'en' => '~65 million light-years',
                ],
                'apparent_magnitude' => 10.3,
                'spectral_class' => 'SB(s)m pec · Fusão',
                'physical_metrics' => [
                    'diameter_ly' => 500_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na constelação do Corvo, NGC 4038 e NGC 4039 estão se fundindo há centenas de milhões de anos — o retrato vivo do que acontecerá quando a Via Láctea e Andrômeda colidirem no futuro distante',
                        'en' => 'In the constellation Corvus, NGC 4038 and NGC 4039 have been merging for hundreds of millions of years — a live preview of what awaits when the Milky Way and Andromeda collide in the distant future',
                    ],
                    'conceptual' => [
                        'pt' => 'As estrelas raramente batem umas nas outras numa colisão galáctica porque o espaço entre elas é vasto; em compensação, as nuvens gigantes de gás colidem violentamente, fazendo nascer bilhões de estrelas de uma só vez',
                        'en' => 'Individual stars almost never hit each other during a galactic crash because space between them is vast; instead, giant gas clouds slam together, triggering the birth of billions of stars at once',
                    ],
                    'technical' => [
                        'pt' => 'Par em interação mais próximo e mais bem estudado (~20 Mpc). Suas caudas de maré estendem-se por ~500 mil anos-luz, enquanto a zona de sobreposição central abriga mais de mil superaglomerados estelares jovens (>10⁵ M☉ cada) e intenso brilho submilimétrico (ALMA) e infravermelho (AllWISE)',
                        'en' => 'The nearest and best-studied major galaxy merger (~20 Mpc). Its tidal tails span ~500,000 light-years while the central overlap zone breeds over a thousand massive young super star clusters (>10⁵ M☉ each), blazing in ALMA submillimeter and AllWISE infrared bands',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'cartwheel-galaxy',
                'catalog_id' => 'ESO 350-40',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Galáxia Roda de Carroça',
                    'en' => 'Cartwheel Galaxy',
                ],
                'tagline' => [
                    'pt' => 'Uma galáxia perfurada bem no centro por outra menor — criando ondas de formação estelar como pedras num lago',
                    'en' => 'A galaxy punched straight through the bullseye by a smaller intruder — rippling outward like a stone tossed in a pond',
                ],
                'constellation' => 'Sculptor',
                'ra_deg' => 9.4333,
                'dec_deg' => -33.7128,
                'distance_ly' => 500_000_000,
                'distance_label' => [
                    'pt' => '~500 milhões de anos-luz',
                    'en' => '~500 million light-years',
                ],
                'apparent_magnitude' => 15.2,
                'spectral_class' => 'S pec · Galáxia em anel',
                'physical_metrics' => [
                    'diameter_ly' => 144_300,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Antes da colisão, ela era provavelmente uma espiral comum parecida com a Via Láctea. Depois que uma galáxia menor atravessou seu núcleo há ~400 milhões de anos, ela se transformou em dois anéis concêntricos ligados por raios luminosos',
                        'en' => 'Before the crash, it was likely an ordinary spiral much like the Milky Way. After a smaller galaxy plunged right through its bullseye ~400 million years ago, it morphed into twin concentric rings linked by luminous spokes',
                    ],
                    'conceptual' => [
                        'pt' => 'O anel externo se expande como uma onda de choque comprimindo gás e detonando supernovas ao longo de toda a borda, enquanto o Telescópio James Webb penetrou a poeira para mostrar os braços espirais originais tentando se reorganizar por dentro',
                        'en' => 'The outer ring expands like a shockwave compressing gas and sparking supernovae along its rim, while the James Webb Telescope pierced the dust to reveal original spiral spokes slowly re-forming inside',
                    ],
                    'technical' => [
                        'pt' => 'Protótipo de galáxia em anel colisional (z = 0,030, ~144 mil anos-luz de diâmetro) em Escultor. Observações combinadas de Chandra, Hubble e JWST (NIRCam/MIRI) revelaram dezenas de fontes ultraluminosas de raios X (ULXs) e hidrocarbonetos ricos em silicato ao longo dos raios internos',
                        'en' => 'The archetypal collisional ring galaxy (z = 0.030, ~144,000 ly wide) in Sculptor. Combined Chandra, Hubble, and JWST (NIRCam/MIRI) data exposed dozens of ultraluminous X-ray sources (ULXs) and silicate-rich hydrocarbon dust lining its inner spokes',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ic-1101',
                'catalog_id' => 'IC 1101',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'IC 1101',
                    'en' => 'IC 1101',
                ],
                'tagline' => [
                    'pt' => 'Uma supergigante elíptica canibal com cem trilhões de estrelas — tão vasta que engoliria a Via Láctea e Andrômeda juntas',
                    'en' => 'A cannibalistic supergiant elliptical holding a hundred trillion stars — wide enough to swallow the Milky Way and Andromeda',
                ],
                'constellation' => 'Virgo',
                'ra_deg' => 227.5529,
                'dec_deg' => 5.7447,
                'distance_ly' => 1_045_000_000,
                'distance_label' => [
                    'pt' => '~1,05 bilhão de anos-luz',
                    'en' => '~1.05 billion light-years',
                ],
                'apparent_magnitude' => 14.7,
                'spectral_class' => 'cD · Supergigante elíptica',
                'physical_metrics' => [
                    'diameter_ly' => 4_000_000,
                    'mass_solar' => 100_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No centro do aglomerado Abell 2029, IC 1101 é uma das maiores galáxias já medidas no Universo: seu halo difuso de estrelas douradas se estende por milhões de anos-luz — dezenas de vezes o tamanho da nossa Via Láctea',
                        'en' => 'At the heart of the Abell 2029 cluster, IC 1101 ranks among the largest galaxies ever measured: its diffuse golden stellar halo stretches millions of light-years across — dozens of times wider than our Milky Way',
                    ],
                    'conceptual' => [
                        'pt' => 'Ela atingiu esse porte colossal engolindo dezenas de galáxias menores ao longo de bilhões de anos. Quase todo o seu gás frio já se esgotou: é uma metrópole anciã de estrelas velhas e avermelhadas sem novos berçários',
                        'en' => 'It reached this monstrous scale by devouring dozens of smaller galaxies over billions of years. Nearly drained of cold gas, it is an ancient metropolis of aging red-yellow stars with almost no new starbirth',
                    ],
                    'technical' => [
                        'pt' => 'Galáxia central dominante (BCG tipo cD) a z = 0,0779 abrigando um dos maiores núcleos estelares já medidos (~4,2 kpc de raio de núcleo), sinal de escavação gravitacional por fusões de buracos negros supermassivos (~4 × 10¹⁰ M☉ estimados no centro)',
                        'en' => 'A brightest cluster galaxy (cD BCG) at z = 0.0779 possessing one of the largest stellar cores ever measured (~4.2 kpc core radius), the hallmark of gravitational scouring by merging supermassive black holes (~4 × 10¹⁰ M☉ inferred at its center)',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'ngc-1300',
                'catalog_id' => 'NGC 1300',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'NGC 1300',
                    'en' => 'NGC 1300',
                ],
                'tagline' => [
                    'pt' => 'O retrato de livro-texto de uma galáxia espiral barrada — com uma espiral em miniatura escondida dentro do próprio núcleo',
                    'en' => 'The textbook portrait of a barred spiral galaxy — concealing a miniature grand-design spiral inside its own core',
                ],
                'constellation' => 'Eridanus',
                'ra_deg' => 49.9212,
                'dec_deg' => -19.4111,
                'distance_ly' => 61_300_000,
                'distance_label' => [
                    'pt' => '~61,3 milhões de anos-luz',
                    'en' => '~61.3 million light-years',
                ],
                'apparent_magnitude' => 10.4,
                'spectral_class' => 'SB(rs)bc · Espiral barrada',
                'physical_metrics' => [
                    'diameter_ly' => 110_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A 61 milhões de anos-luz na constelação de Erídano, NGC 1300 tem quase o mesmo tamanho da Via Láctea e exibe o formato em “S” perfeito de uma espiral barrada: dois braços longos partindo das pontas de uma barra central reta',
                        'en' => '61 million light-years away in Eridanus, NGC 1300 matches the Milky Way in scale and displays the textbook S-shaped silhouette of a barred spiral: two sweeping arms springing from the ends of a straight central bar',
                    ],
                    'conceptual' => [
                        'pt' => 'A barra funciona como um funil gravitacional que canaliza gás das regiões externas até o centro da galáxia — alimentando uma pequena espiral secundária de 3.300 anos-luz bem no miolo do núcleo',
                        'en' => 'Its central bar acts as a gravitational funnel channeling gas inward from the outer disk — feeding a nested miniature spiral 3,300 light-years wide right inside the nucleus',
                    ],
                    'technical' => [
                        'pt' => 'Membro do Aglomerado de Erídano (~18,8 Mpc), apresenta um buraco negro central estimado em ~7,3 × 10⁷ M☉ sem núcleo ativo luminoso no momento. Sua estrutura de poeira interna foi mapeada recentemente em detalhes pelo programa PHANGS-JWST',
                        'en' => 'Member of the Eridanus Cluster (~18.8 Mpc) hosting a ~7.3 × 10⁷ M☉ central black hole currently in a quiescent state. Its intricate dust filaments and star-forming knots were recently mapped in sharp detail by the PHANGS-JWST survey',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── NEBULOSAS LENDÁRIAS (8) ──────────────────────────────────
            [
                'slug' => 'm8-lagoon-nebula',
                'catalog_id' => 'M8',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da Lagoa',
                    'en' => 'Lagoon Nebula',
                ],
                'tagline' => [
                    'pt' => 'Uma nuvem gigante de hidrogênio em Sagitário dividida por uma “lagoa” escura de poeira e visível a olho nu',
                    'en' => 'A sprawling hydrogen nursery in Sagittarius bisected by a dark dust “lagoon” and visible to the naked eye',
                ],
                'constellation' => 'Sagittarius',
                'ra_deg' => 270.9217,
                'dec_deg' => -24.3800,
                'distance_ly' => 4_100,
                'distance_label' => [
                    'pt' => '~4.100 anos-luz',
                    'en' => '~4,100 light-years',
                ],
                'apparent_magnitude' => 6.0,
                'spectral_class' => 'Região H II (Emissão)',
                'physical_metrics' => [
                    'diameter_ly' => 110,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Uma das poucas nebulosas de formação estelar visíveis a olho nu sob céus escuros, a Lagoa brilha bem na direção do Centro Galáctico — cobrindo no céu uma área três vezes mais larga do que a Lua cheia',
                        'en' => 'One of the few star-forming nebulae visible to the naked eye under dark skies, the Lagoon glows toward the Galactic Center — spanning an area three times wider than the full Moon',
                    ],
                    'conceptual' => [
                        'pt' => 'Dentro dela repousa o aglomerado aberto jovem NGC 6530 e a violenta estrela Herschel 36, 32 vezes mais massiva que o Sol, cuja radiação ultravioleta esculpe redemoinhos e glóbulos escuros de poeira onde nascem novos sistemas planetários',
                        'en' => 'Nested inside are the young cluster NGC 6530 and the ferocious star Herschel 36, 32 times the Sun’s mass, whose ultraviolet blast carves swirling funnels and dark Bok globules birthing new planetary systems',
                    ],
                    'technical' => [
                        'pt' => 'Catalogada como NGC 6523 (~1,25 kpc, ~110 × 50 al), abriga a região central brilhante conhecida como Nebulosa da Ampulheta (iluminada por Herschel 36, O7V). Em 2MASS e AllWISE, a faixa escura da “lagoa” fica transparente e revela centenas de protoestrelas embutidas',
                        'en' => 'Cataloged as NGC 6523 (~1.25 kpc, ~110 × 50 ly), it contains the luminous inner Hourglass region ionized by Herschel 36 (O7V). In 2MASS and AllWISE infrared bands, the dark dust lagoon turns transparent, exposing hundreds of embedded protostars',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'm20-trifid-nebula',
                'catalog_id' => 'M20',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa Trífida',
                    'en' => 'Trifid Nebula',
                ],
                'tagline' => [
                    'pt' => 'Três tipos de nebulosa num único quadro: emissão rosada, reflexão azulada e faixas escuras que a dividem em três lóbulos',
                    'en' => 'Three nebula types in one frame: pink emission gas, blue reflection dust, and dark lanes slicing it into three lobes',
                ],
                'constellation' => 'Sagittarius',
                'ra_deg' => 270.6750,
                'dec_deg' => -22.9717,
                'distance_ly' => 4_100,
                'distance_label' => [
                    'pt' => '~4.100 anos-luz',
                    'en' => '~4,100 light-years',
                ],
                'apparent_magnitude' => 6.3,
                'spectral_class' => 'Emissão + Reflexão + Escura',
                'physical_metrics' => [
                    'diameter_ly' => 42,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Vizinha imediata da Nebulosa da Lagoa em Sagitário, M20 ganhou o nome “Trífida” de John Herschel por causa das três faixas sombrias de poeira que partem seu coração rosado como pétalas de flor',
                        'en' => 'Right beside the Lagoon Nebula in Sagittarius, M20 earned its “Trifid” name from John Herschel after the three dark dust lanes slicing its rosy heart like flower petals',
                    ],
                    'conceptual' => [
                        'pt' => 'Ela é uma aula visual completa de astronomia: o gás ionizado por estrelas recém-nascidas brilha em rosa-magenta, a poeira fina ao norte espalha luz estelar em azul-celeste e a poeira densa na frente cria silhuetas negras recortadas',
                        'en' => 'It is a complete visual lesson in nebula physics: gas ionized by newborn stars glows magenta-pink, fine northern dust scatters starlight into sky-blue, and dense foreground dust draws crisp black silhouettes',
                    ],
                    'technical' => [
                        'pt' => 'Catalogada como NGC 6514 (~1,25 kpc, ~300 mil anos de idade — uma das regiões H II mais jovens conhecidas). No centro do sistema está a estrela múltipla massiva HD 164492A (O7.5III), rodeada por jatos estelares de quase um ano-luz saindo de casulos protoestelares',
                        'en' => 'Cataloged as NGC 6514 (~1.25 kpc, aged ~300,000 years — one of the youngest known H II regions). Powered centrally by the massive multiple star HD 164492A (O7.5III) and studded with nearly light-year-long jets erupting from protostellar cocoons',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'm27-dumbbell-nebula',
                'catalog_id' => 'M27',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa do Haltere',
                    'en' => 'Dumbbell Nebula',
                ],
                'tagline' => [
                    'pt' => 'A primeira nebulosa planetária descoberta na história — uma nuvem brilhante soprada por uma das maiores anãs brancas conhecidas',
                    'en' => 'The first planetary nebula ever discovered — a glowing shell shed by one of the largest known white dwarfs',
                ],
                'constellation' => 'Vulpecula',
                'ra_deg' => 299.9016,
                'dec_deg' => 22.7212,
                'distance_ly' => 1_227,
                'distance_label' => [
                    'pt' => '~1.230 anos-luz',
                    'en' => '~1,230 light-years',
                ],
                'apparent_magnitude' => 7.5,
                'spectral_class' => 'Nebulosa planetária',
                'physical_metrics' => [
                    'diameter_ly' => 2.8,
                    'expansion_km_s' => 31,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Encontrada por Charles Messier em 1764, M27 foi a primeira nebulosa planetária catalogada pela humanidade — e é tão grande e luminosa que seu formato de maçã mordida ou haltere aparece facilmente até em binóculos',
                        'en' => 'Spotted by Charles Messier in 1764, M27 was the very first planetary nebula ever cataloged — large and bright enough for its apple-core or dumbbell silhouette to stand out even in binoculars',
                    ],
                    'conceptual' => [
                        'pt' => 'Ela mostra o último suspiro de uma estrela semelhante ao Sol há cerca de 10 mil anos: enquanto as camadas gasosas se expandem a ~31 km/s, o núcleo exposto no centro brilha a 85.000 K acendendo o oxigênio e o hidrogênio ao redor',
                        'en' => 'It captures the final breath of a Sun-like star ~10,000 years ago: as shed gas expands at ~31 km/s, the exposed core blazes at 85,000 K, lighting up surrounding oxygen and hydrogen',
                    ],
                    'technical' => [
                        'pt' => 'Catalogada como NGC 6853 (~376 pc via Gaia DR3), contém milhares de nós densos de gás molecular com caudas cometárias, cada um maior que o Sistema Solar. Sua anã branca central (~0,56 M☉, raio ~0,055 R☉) ainda está contraindo rumo ao tamanho final',
                        'en' => 'Cataloged as NGC 6853 (~376 pc via Gaia DR3), it is filled with thousands of dense molecular gas knots with comet-like tails, each wider than our Solar System. Its central white dwarf (~0.56 M☉, radius ~0.055 R☉) is still contracting toward its final size',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-7000-north-america-nebula',
                'catalog_id' => 'NGC 7000',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da América do Norte',
                    'en' => 'North America Nebula',
                ],
                'tagline' => [
                    'pt' => 'Uma parede colossal de hidrogênio ionizado ao lado de Deneb cujo contorno lembra o mapa do continente norte-americano',
                    'en' => 'A colossal wall of ionized hydrogen next to Deneb eerily outlining the map of North America',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 314.7500,
                'dec_deg' => 44.3300,
                'distance_ly' => 2_590,
                'distance_label' => [
                    'pt' => '~2.590 anos-luz',
                    'en' => '~2,590 light-years',
                ],
                'apparent_magnitude' => 4.0,
                'spectral_class' => 'Região H II (Emissão)',
                'physical_metrics' => [
                    'diameter_ly' => 140,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Logo ao lado da estrela brilhante Deneb, no Cisne, NGC 7000 cobre no céu uma área equivalente a mais de dez Luas cheias — com uma faixa escura de poeira recortando perfeitamente o “Golfo do México”',
                        'en' => 'Right beside bright Deneb in Cygnus, NGC 7000 covers more than ten full Moons of sky — with a dark dust cloud carving out an unmistakable “Gulf of Mexico”',
                    ],
                    'conceptual' => [
                        'pt' => 'Na verdade, a Nebulosa da América do Norte e a vizinha Nebulosa do Pelicano fazem parte da mesma nuvem gigante de gás: é apenas uma cortina de poeira escura em primeiro plano (LDN 935) que as divide visualmente',
                        'en' => 'In reality, the North America Nebula and neighboring Pelican Nebula are one single giant gas cloud — merely divided visually by a thick foreground dust curtain (LDN 935)',
                    ],
                    'technical' => [
                        'pt' => 'Durante décadas ninguém sabia qual estrela ionizava a nuvem, até observações infravermelhas identificarem a estrela massiva oculta J205551.25+435224.6 (tipo O3.5V) escondida atrás da poeira. No AllWISE, a “Muralha do Cisne” revela centenas de estrelas jovens tipo T Tauri',
                        'en' => 'For decades its ionizing source remained hidden until infrared surveys uncovered the heavily obscured massive star J205551.25+435224.6 (O3.5V) behind the dust. In AllWISE infrared, the “Cygnus Wall” reveals hundreds of newborn T Tauri stars',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-2024-flame-nebula',
                'catalog_id' => 'NGC 2024',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da Chama',
                    'en' => 'Flame Nebula',
                ],
                'tagline' => [
                    'pt' => 'Uma fogueira cósmica de poeira e gás brilhando colada em Alnitak, a estrela oriental do Cinturão de Órion',
                    'en' => 'A cosmic bonfire of glowing gas and dark dust sitting right beside Alnitak in Orion’s Belt',
                ],
                'constellation' => 'Orion',
                'ra_deg' => 85.4250,
                'dec_deg' => -1.8500,
                'distance_ly' => 1_350,
                'distance_label' => [
                    'pt' => '~1.350 anos-luz',
                    'en' => '~1,350 light-years',
                ],
                'apparent_magnitude' => 10.0,
                'spectral_class' => 'Região H II (Complexo de Órion)',
                'physical_metrics' => [
                    'diameter_ly' => 12,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Vizinha inseparável de Alnitak e da Nebulosa Cabeça de Cavalo no Cinturão de Órion, a Nebulosa da Chama parece uma labareda alaranjada cortada por galhos negros de poeira — peça-chave da região que dá nome ao Balteus Orionis',
                        'en' => 'Right beside Alnitak and the Horsehead Nebula in Orion’s Belt, the Flame Nebula looks like a blazing fire sliced by dark branches of dust — a centerpiece of the sky region that inspired Balteus Orionis',
                    ],
                    'conceptual' => [
                        'pt' => 'Por trás da faixa escura central esconde-se um aglomerado recém-nascido com centenas de estrelas de menos de um milhão de anos: no óptico (DSS2) só vemos a silhueta escura, mas no infravermelho (2MASS) o enxame inteiro acende instantaneamente',
                        'en' => 'Behind its dark central lane hides a newborn cluster of hundreds of stars under a million years old: optical light (DSS2) shows only the dark silhouette, while near-infrared (2MASS) lights up the entire hidden swarm',
                    ],
                    'technical' => [
                        'pt' => 'Parte da Nuvem Molecular Órion B (~415 pc), ionizada principalmente pela estrela massiva oculta IRS 2b (O8V) e não pela brilhante Alnitak em primeiro plano. Estudos do Chandra mostraram que estrelas na borda do aglomerado são mais velhas que as do centro, invertendo expectativas clássicas',
                        'en' => 'Part of the Orion B Molecular Cloud (~415 pc), ionized chiefly by the heavily obscured massive star IRS 2b (O8V) rather than foreground Alnitak. Chandra X-ray studies revealed that stars on its outskirts are older than those at its core',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'ngc-7635-bubble-nebula',
                'catalog_id' => 'NGC 7635',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da Bolha',
                    'en' => 'Bubble Nebula',
                ],
                'tagline' => [
                    'pt' => 'Uma bolha esférica de 7 anos-luz soprada no meio interestelar pelos ventos furiosos de uma estrela 45 vezes mais pesada que o Sol',
                    'en' => 'A 7-light-year spherical bubble blown into interstellar space by the fierce winds of a 45-solar-mass star',
                ],
                'constellation' => 'Cassiopeia',
                'ra_deg' => 350.1958,
                'dec_deg' => 61.2017,
                'distance_ly' => 7_100,
                'distance_label' => [
                    'pt' => '~7.100 anos-luz',
                    'en' => '~7,100 light-years',
                ],
                'apparent_magnitude' => 10.0,
                'spectral_class' => 'Bolha de vento estelar (H II)',
                'physical_metrics' => [
                    'diameter_ly' => 7,
                    'expansion_km_s' => 28,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na constelação de Cassiopeia, uma esfera translúcida quase perfeitamente redonda flutua como uma bolha de sabão cósmica — só que com 7 anos-luz de largura, maior que a distância do Sol a Alpha Centauri',
                        'en' => 'In Cassiopeia, an almost perfectly round translucent sphere floats like a cosmic soap bubble — except it spans 7 light-years, wider than the gap from our Sun to Alpha Centauri',
                    ],
                    'conceptual' => [
                        'pt' => 'O soprador dessa bolha é a estrela superquente SAO 20575 (BD+60°2522), que está fora do centro porque encontra mais resistência de gás frio denso em um dos lados da nuvem molecular',
                        'en' => 'Blowing the bubble is the blistering star SAO 20575 (BD+60°2522), perched off-center because the expanding shell meets heavier resistance from dense cold molecular gas on one side',
                    ],
                    'technical' => [
                        'pt' => 'Estrela progenitora tipo O6.5(n)fp (~44 M☉, ventos a ~2.000 km/s) escavando uma cavidade na nuvem molecular Sharpless 162 (~2,2 kpc). Com apenas ~4 milhões de anos de idade, SAO 20575 deverá explodir em supernova nos próximos 10–20 milhões de anos',
                        'en' => 'Powered by an O6.5(n)fp star (~44 M☉, winds at ~2,000 km/s) carving a cavity inside the Sharpless 162 cloud (~2.2 kpc). Only ~4 million years old, SAO 20575 is expected to detonate as a supernova within 10–20 million years',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-3132-southern-ring-nebula',
                'catalog_id' => 'NGC 3132',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa do Anel do Sul',
                    'en' => 'Southern Ring Nebula',
                ],
                'tagline' => [
                    'pt' => 'A contraparte austral da Nebulosa do Anel — esculpida em ondas concêntricas por uma estrela moribunda e suas companheiras',
                    'en' => 'The southern counterpart to the Ring Nebula — sculpted into concentric shells by a dying star and its companions',
                ],
                'constellation' => 'Vela',
                'ra_deg' => 151.7573,
                'dec_deg' => -40.4365,
                'distance_ly' => 2_500,
                'distance_label' => [
                    'pt' => '~2.500 anos-luz',
                    'en' => '~2,500 light-years',
                ],
                'apparent_magnitude' => 9.87,
                'spectral_class' => 'Nebulosa planetária',
                'physical_metrics' => [
                    'diameter_ly' => 0.8,
                    'expansion_km_s' => 15,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Famosa por integrar o primeiro lote de imagens históricas do Telescópio Espacial James Webb em 2022, a Nebulosa do Anel do Sul (ou “Oito Estourado”) brilha na constelação austral de Vela como uma piscina luminosa de gás em expansão',
                        'en' => 'Famed as one of the James Webb Space Telescope’s very first science images in 2022, the Southern Ring (“Eight-Burst”) Nebula glows in southern Vela like a luminous pool of expanding gas',
                    ],
                    'conceptual' => [
                        'pt' => 'O ponto mais brilhante no meio é na verdade uma estrela companheira mais jovem que apenas posa na cena: a verdadeira autora da nebulosa é a anã branca mais apagada ao lado, revelada pelo Webb envolta num manto de poeira vermelha',
                        'en' => 'The bright star in the center is actually a younger companion merely sharing the stage: the true sculptor of the nebula is the fainter white dwarf beside it, revealed by Webb wrapped in a red dust cloak',
                    ],
                    'technical' => [
                        'pt' => 'Caldwell 74 (~750 pc). Análises dos anéis concêntricos de hidrogênio molecular no NIRCam/MIRI indicam que até quatro estrelas podem ter interagido gravitacionalmente durante a ejeção episódica das camadas externas da progenitora (~2,86 M☉ iniciais)',
                        'en' => 'Caldwell 74 (~750 pc). Analysis of concentric molecular-hydrogen arcs in JWST NIRCam/MIRI imagery suggests up to four stars gravitationally shaped the episodic ejection of the ~2.86 M☉ progenitor’s outer layers',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'ngc-2359-thors-helmet',
                'catalog_id' => 'NGC 2359',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Capacete de Thor',
                    'en' => 'Thor’s Helmet',
                ],
                'tagline' => [
                    'pt' => 'Uma bolha alada de 30 anos-luz esculpida no Cão Maior por uma estrela Wolf-Rayet à beira da explosão final',
                    'en' => 'A winged 30-light-year bubble sculpted in Canis Major by a Wolf-Rayet star on the brink of supernova',
                ],
                'constellation' => 'Canis Major',
                'ra_deg' => 109.6417,
                'dec_deg' => -13.2767,
                'distance_ly' => 11_960,
                'distance_label' => [
                    'pt' => '~11.960 anos-luz',
                    'en' => '~11,960 light-years',
                ],
                'apparent_magnitude' => 11.45,
                'spectral_class' => 'Bolha Wolf-Rayet (H II)',
                'physical_metrics' => [
                    'diameter_ly' => 30,
                    'expansion_km_s' => 25,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na constelação do Cão Maior — a mesma de Sirius —, NGC 2359 desenha um elmo azul-esverdeado com duas asas filamentosas varrendo uma nuvem molecular gigante',
                        'en' => 'In Canis Major — home of Sirius — NGC 2359 traces a blue-green winged helmet sweeping across a surrounding giant molecular cloud',
                    ],
                    'conceptual' => [
                        'pt' => 'No centro está WR 7, uma estrela Wolf-Rayet raríssima e furiosa que já perdeu suas camadas externas de hidrogênio e sopra ventos a mais de 1.500 km/s — a fase final e breve antes de explodir como supernova',
                        'en' => 'At its core sits WR 7, a rare, furious Wolf-Rayet star that has stripped away its outer hydrogen envelope and blasts winds past 1,500 km/s — the brief final stage before a supernova detonation',
                    ],
                    'technical' => [
                        'pt' => 'Estrela central HD 56925 (tipo WN4, T_eff ≈ 112.000 K, ~280.000 L☉) a ~3,67 kpc. A forte emissão [O III] gera o tom esmeralda-azul característico no óptico, enquanto a interação com nuvens moleculares densas produz arcos brilhantes no infravermelho médio (AllWISE) e rádio (NVSS)',
                        'en' => 'Central star HD 56925 (WN4, T_eff ≈ 112,000 K, ~280,000 L☉) at ~3.67 kpc. Intense [O III] emission gives the shell its emerald-blue optical glow, while shocks against dense molecular clouds brighten in mid-infrared (AllWISE) and radio (NVSS)',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── ESTRELAS & SISTEMAS EXTREMOS (6) ─────────────────────────
            [
                'slug' => 'r136a1',
                'catalog_id' => 'R136a1',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'R136a1',
                    'en' => 'R136a1',
                ],
                'tagline' => [
                    'pt' => 'A estrela mais massiva e luminosa conhecida — brilhando milhões de vezes mais que o Sol na Nebulosa da Tarântula',
                    'en' => 'The most massive and luminous known star — blazing millions of times brighter than the Sun inside the Tarantula Nebula',
                ],
                'constellation' => 'Dorado',
                'ra_deg' => 84.6766,
                'dec_deg' => -69.1009,
                'distance_ly' => 163_000,
                'distance_label' => [
                    'pt' => '~163.000 anos-luz',
                    'en' => '~163,000 light-years',
                ],
                'apparent_magnitude' => 12.23,
                'spectral_class' => 'WN5h (Wolf-Rayet)',
                'physical_metrics' => [
                    'mass_solar' => 200,
                    'radius_solar' => 42,
                    'luminosity_solar' => 4_700_000,
                    'surface_temp_k' => 46_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Aninhada no coração do aglomerado R136, na Grande Nuvem de Magalhães, R136a1 desafia o limite físico de quão pesada uma estrela pode nascer: cerca de 200 vezes a massa do Sol e quase 5 milhões de vezes mais brilhante',
                        'en' => 'Nestled in the core of cluster R136 inside the Large Magellanic Cloud, R136a1 pushes the physical ceiling of stellar weight: roughly 200 times the Sun’s mass and nearly 5 million times as luminous',
                    ],
                    'conceptual' => [
                        'pt' => 'Apesar de colossal em massa, ela é muito menor em volume que gigantes inchadas como Betelgeuse — um peso-pesado compacto e azul-ultravioleta que queima combustível tão rápido que viverá apenas ~2 milhões de anos',
                        'en' => 'Despite its staggering mass, it is far smaller in size than bloated supergiants like Betelgeuse — a compact blue-ultraviolet heavyweight burning through its fuel so fiercely it will live only ~2 million years',
                    ],
                    'technical' => [
                        'pt' => 'Estrela rica em hidrogênio tipo WN5h (T_eff ≈ 46.000 K). Imagens de altíssima nitidez do instrumento Zorro no Gemini Sul (2022) refinaram sua massa de ~250–300 M☉ para ~170–230 M☉, mantendo-a no topo do ranking mundial de massa estelar',
                        'en' => 'A hydrogen-rich WN5h star (T_eff ≈ 46,000 K). High-resolution speckle imaging with Gemini South’s Zorro instrument (2022) refined its mass from ~250–300 M☉ to ~170–230 M☉, keeping it atop the known stellar-mass leaderboard',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'barnards-star',
                'catalog_id' => 'GJ 699',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Estrela de Barnard',
                    'en' => 'Barnard’s Star',
                ],
                'tagline' => [
                    'pt' => 'A estrela solitária mais próxima do Sol e recordista absoluta de velocidade aparente no céu da Terra',
                    'en' => 'The closest solitary star to the Sun and all-time record holder for apparent motion across Earth’s sky',
                ],
                'constellation' => 'Ophiuchus',
                'ra_deg' => 269.4521,
                'dec_deg' => 4.6934,
                'distance_ly' => 5.96,
                'distance_label' => [
                    'pt' => '5,96 anos-luz',
                    'en' => '5.96 light-years',
                ],
                'apparent_magnitude' => 9.51,
                'spectral_class' => 'M4V (Anã vermelha)',
                'physical_metrics' => [
                    'mass_solar' => 0.16,
                    'radius_solar' => 0.187,
                    'luminosity_solar' => 0.0035,
                    'surface_temp_k' => 3_195,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A menos de 6 anos-luz de nós, a Estrela de Barnard é a quarta estrela mais próxima da Terra (atrás apenas do trio de Alpha Centauri) — mas é tão pequena e fria que não pode ser vista a olho nu',
                        'en' => 'Under 6 light-years away, Barnard’s Star is the fourth-nearest star to Earth (behind only the Alpha Centauri trio) — yet so small and dim it remains invisible to the naked eye',
                    ],
                    'conceptual' => [
                        'pt' => 'Ela cruza o céu mais rápido do que qualquer outra estrela conhecida: a cada 180 anos desloca-se o equivalente ao diâmetro da Lua cheia. E está vindo em nossa direção — daqui a ~9.800 anos passará a apenas 3,75 anos-luz do Sol',
                        'en' => 'It races across Earth’s sky faster than any other known star, crossing the width of the full Moon every 180 years. And it is heading our way — approaching within 3.75 light-years of the Sun in ~9,800 years',
                    ],
                    'technical' => [
                        'pt' => 'Anã vermelha antiga do halo/disco espesso (~10 Ga) com movimento próprio recorde de 10,36″/ano. Em 2024–2025, campanhas de altíssima precisão com o espectrógrafo ESPRESSO (VLT) e MAROON-X confirmaram um sistema de quatro exoplanetas sub-terrestres compactos (Barnard b, c, d, e)',
                        'en' => 'An ancient thick-disk/halo red dwarf (~10 Gyr) with a record proper motion of 10.36″/yr. Ultra-precise VLT/ESPRESSO and MAROON-X campaigns (2024–2025) confirmed a compact system of four sub-Earth exoplanets (Barnard b, c, d, e)',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'tabbys-star',
                'catalog_id' => 'KIC 8462852',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Estrela de Tabby (Boyajian)',
                    'en' => 'Tabby’s Star (Boyajian’s Star)',
                ],
                'tagline' => [
                    'pt' => 'A estrela cujas quedas bizarras de 22% no brilho provocaram o maior mistério astrofísico da década de 2010',
                    'en' => 'The star whose erratic 22% brightness dips sparked the wildest astrophysical mystery of the 2010s',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 301.5644,
                'dec_deg' => 44.4569,
                'distance_ly' => 1_470,
                'distance_label' => [
                    'pt' => '~1.470 anos-luz',
                    'en' => '~1,470 light-years',
                ],
                'apparent_magnitude' => 11.7,
                'spectral_class' => 'F3V',
                'physical_metrics' => [
                    'mass_solar' => 1.43,
                    'radius_solar' => 1.58,
                    'luminosity_solar' => 4.68,
                    'surface_temp_k' => 6_750,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Enquanto um planeta do tamanho de Júpiter bloqueia apenas ~1% da luz de sua estrela, cidadãos-cientistas analisando dados do telescópio Kepler notaram que KIC 8462852 escurecia de forma irregular em até 22% — sem nenhuma periodicidade óbvia',
                        'en' => 'While a Jupiter-sized planet blocks only ~1% of its star’s light, citizen scientists sifting through Kepler data spotted KIC 8462852 dimming erratically by up to 22% — with no regular orbital rhythm',
                    ],
                    'conceptual' => [
                        'pt' => 'O fenômeno ficou tão famoso que até a hipótese de uma “megaestrutura alienígena” (Esfera de Dyson) ganhou manchetes. Observações posteriores em várias cores descartaram objetos sólidos opacos: o culpado são nuvens irregulares de poeira fina, talvez de exocometas ou de uma lua despedaçada',
                        'en' => 'The anomaly drew global headlines — even sparking “alien megastructure” (Dyson sphere) speculation. Multi-color follow-ups ruled out opaque solid structures: the culprit is uneven clouds of fine dust, likely from exocomets or a shredded exomoon',
                    ],
                    'technical' => [
                        'pt' => 'Estrela de sequência principal tipo F3V (~450 pc) estudada por Tabetha Boyajian e voluntários do projeto Planet Hunters (2015). Espectroscopia cromática durante eventos de escurecimento em 2017–2018 mostrou absorção mais forte no azul/UV do que no vermelho, assinatura clássica de grãos de poeira submicrométricos',
                        'en' => 'An F3V main-sequence star (~450 pc) investigated by Tabetha Boyajian and Planet Hunters citizen scientists (2015). Chromatic photometry during 2017–2018 dips showed stronger dimming in blue/UV than red — the textbook signature of sub-micron dust grains',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'deneb',
                'catalog_id' => 'α Cyg',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Deneb',
                    'en' => 'Deneb',
                ],
                'tagline' => [
                    'pt' => 'Uma das estrelas mais luminosas de toda a Via Láctea — brilhando forte no céu mesmo a 2.600 anos-luz',
                    'en' => 'One of the most luminous stars in the entire Milky Way — shining brightly in our sky from 2,600 light-years away',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 310.3580,
                'dec_deg' => 45.2803,
                'distance_ly' => 2_615,
                'distance_label' => [
                    'pt' => '~2.615 anos-luz',
                    'en' => '~2,615 light-years',
                ],
                'apparent_magnitude' => 1.25,
                'spectral_class' => 'A2Ia (Supergigante branca)',
                'physical_metrics' => [
                    'mass_solar' => 19,
                    'radius_solar' => 203,
                    'luminosity_solar' => 196_000,
                    'surface_temp_k' => 8_525,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Marcando a cauda do Cisne e um dos vértices do Triângulo de Verão boreal, Deneb é a mais distante entre as 20 estrelas mais brilhantes do céu: se estivesse no lugar de Sirius, brilharia quase tanto quanto a Lua cheia',
                        'en' => 'Marking the tail of Cygnus and a vertex of the Northern Summer Triangle, Deneb is the farthest of the sky’s 20 brightest stars: placed where Sirius sits, it would rival the full Moon in brilliance',
                    ],
                    'conceptual' => [
                        'pt' => 'Ela irradia cerca de 200.000 vezes mais energia do que o Sol e é tão vasta que, colocada no centro do Sistema Solar, sua superfície chegaria bem perto da órbita da Terra',
                        'en' => 'It pours out nearly 200,000 times more energy than the Sun and swells so wide that, placed at the Solar System’s center, its surface would nearly touch Earth’s orbit',
                    ],
                    'technical' => [
                        'pt' => 'Protótipo das estrelas variáveis Alpha Cygni (supergigantes tipo A/B com pulsações não radiais). Com raio de ~203 R☉ (~0,95 UA) e forte vento estelar, está deixando a fase de supergigante branca rumo a supergigante vermelha — e terminará em supernova de colapso de núcleo',
                        'en' => 'Prototype of Alpha Cygni variables (A/B supergiants undergoing non-radial pulsations). With radius ~203 R☉ (~0.95 AU) and fierce stellar winds, it is evolving toward the red-supergiant phase en route to a core-collapse supernova',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'fomalhaut',
                'catalog_id' => 'α PsA',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Fomalhaut',
                    'en' => 'Fomalhaut',
                ],
                'tagline' => [
                    'pt' => 'A estrela solitária do céu austral cercada por três cinturões concêntricos de detritos esculpidos como um “Olho de Sauron”',
                    'en' => 'The solitary southern star ringed by three concentric debris belts sculpted like an “Eye of Sauron”',
                ],
                'constellation' => 'Piscis Austrinus',
                'ra_deg' => 344.4127,
                'dec_deg' => -29.6222,
                'distance_ly' => 25.13,
                'distance_label' => [
                    'pt' => '25,1 anos-luz',
                    'en' => '25.1 light-years',
                ],
                'apparent_magnitude' => 1.16,
                'spectral_class' => 'A3V',
                'physical_metrics' => [
                    'mass_solar' => 1.92,
                    'radius_solar' => 1.84,
                    'luminosity_solar' => 16.6,
                    'surface_temp_k' => 8_590,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Brilhando sozinha numa região quase vazia do céu austral, Fomalhaut está a apenas 25 anos-luz de nós e tem somente ~440 milhões de anos — jovem o suficiente para ainda exibir um disco gigante de asteroides e cometas ao seu redor',
                        'en' => 'Shining solo in a quiet stretch of the southern sky, Fomalhaut sits just 25 light-years away and is only ~440 million years old — young enough to still display a huge ring of asteroids and comets around it',
                    ],
                    'conceptual' => [
                        'pt' => 'Em 2023, o Telescópio Espacial James Webb fotografou o sistema no infravermelho médio e descobriu que, além do famoso cinturão externo tipo Kuiper, existem dois cinturões internos nunca vistos antes — provavelmente esculpidos por planetas ocultos',
                        'en' => 'In 2023, the James Webb Space Telescope imaged the system in mid-infrared and discovered two never-before-seen inner belts nested inside its famous Kuiper-like ring — likely shepherded by unseen planets',
                    ],
                    'technical' => [
                        'pt' => 'Estrela principal de um sistema triplo ultra-largo (com TW Piscis Austrini e Fomalhaut C). O famoso pontinho Fomalhaut b observado pelo Hubble em 2008 acabou se expandindo e sumindo — reinterpretado como uma nuvem de poeira gerada por uma colisão recente entre dois planetesimais de ~200 km',
                        'en' => 'Primary of an ultra-wide triple system (with TW Piscis Austrini and Fomalhaut C). The famous Hubble object Fomalhaut b (2008) later expanded and faded — now interpreted as an expanding dust cloud from a catastrophic collision between two ~200-km planetesimals',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'castor',
                'catalog_id' => 'α Gem',
                'object_type' => CelestialObjectType::StarSystem,
                'name' => [
                    'pt' => 'Castor',
                    'en' => 'Castor',
                ],
                'tagline' => [
                    'pt' => 'O gêmeo mais curioso de Gêmeos: um único ponto luminoso que na verdade reúne seis estrelas em três pares dançantes',
                    'en' => 'The remarkable twin of Gemini: a single bright pinpoint that actually hides six stars locked in three dancing pairs',
                ],
                'constellation' => 'Gemini',
                'ra_deg' => 113.6494,
                'dec_deg' => 31.8883,
                'distance_ly' => 51,
                'distance_label' => [
                    'pt' => '~51 anos-luz',
                    'en' => '~51 light-years',
                ],
                'apparent_magnitude' => 1.58,
                'spectral_class' => 'A1V + A2Vm + M1Ve (×6)',
                'physical_metrics' => [
                    'mass_solar' => 2.76,
                    'radius_solar' => 2.4,
                    'luminosity_solar' => 52.4,
                    'surface_temp_k' => 10_286,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Lado a lado com Pólux marcando as cabeças de Gêmeos, Castor parece uma única estrela branco-azulada a olho nu — mas foi o primeiro sistema em que astrônomos comprovaram que estrelas realmente orbitam umas às outras sob a lei da gravidade de Newton',
                        'en' => 'Standing beside Pollux as the twin heads of Gemini, Castor looks like a single blue-white star unaided — yet it was the first star system proving that distant stars obey Newton’s gravity in mutual orbits',
                    ],
                    'conceptual' => [
                        'pt' => 'Telescópios revelam três componentes principais (A, B e C) e espectrógrafos mostraram que cada um deles é uma dupla fechada: quatro estrelas brancas quentes e um par eclipsante de anãs vermelhas formando um balé sêxtuplo',
                        'en' => 'Telescopes split it into three main components (A, B, and C), and spectrographs showed every single one is itself a tight pair: four hot white stars plus an eclipsing red-dwarf duo in a six-star ballet',
                    ],
                    'technical' => [
                        'pt' => 'Castor A (Aa+Ab, P = 9,21 dias) e Castor B (Ba+Bb, P = 2,93 dias) completam uma órbita mútua em ~445 anos, acompanhados a ~70″ pelo par eclipsante de anãs vermelhas YY Geminorum (Castor Ca+Cb, P = 0,814 dia) que emite fortes flares de raios X',
                        'en' => 'Castor A (Aa+Ab, P = 9.21 days) and Castor B (Ba+Bb, P = 2.93 days) orbit each other every ~445 years, accompanied ~70″ away by the eclipsing red-dwarf pair YY Geminorum (Castor Ca+Cb, P = 0.814 day), an active X-ray flare source',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── AGLOMERADOS & REMANESCENTE HISTÓRICO (3) ─────────────────
            [
                'slug' => 'ngc-869-double-cluster',
                'catalog_id' => 'NGC 869',
                'object_type' => CelestialObjectType::StarCluster,
                'name' => [
                    'pt' => 'Duplo Aglomerado de Perseu',
                    'en' => 'Double Cluster in Perseus',
                ],
                'tagline' => [
                    'pt' => 'Dois enxames irmãos de supergigantes jovens brilhando lado a lado na Via Láctea desde o catálogo de Hiparco',
                    'en' => 'Twin swarms of young supergiants shining side by side in the Milky Way since Hipparchus cataloged them',
                ],
                'constellation' => 'Perseus',
                'ra_deg' => 34.7500,
                'dec_deg' => 57.1333,
                'distance_ly' => 7_500,
                'distance_label' => [
                    'pt' => '~7.500 anos-luz',
                    'en' => '~7,500 light-years',
                ],
                'apparent_magnitude' => 3.7,
                'spectral_class' => 'Aglomerado aberto duplo',
                'physical_metrics' => [
                    'diameter_ly' => 60,
                    'mass_solar' => 20_000,
                    'age_myr' => 12.8,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Registrado já em 130 a.C. por Hiparco como uma mancha nevoenta entre Perseu e Cassiopeia, o Duplo Aglomerado (NGC 869 e NGC 884) se transforma em qualquer binóculo num espetáculo de centenas de agulhas de luz azulada e dourada',
                        'en' => 'Recorded as early as 130 BCE by Hipparchus as a hazy patch between Perseus and Cassiopeia, the Double Cluster (NGC 869 and NGC 884) bursts in any pair of binoculars into hundreds of blue-white and golden pinpoints',
                    ],
                    'conceptual' => [
                        'pt' => 'Os dois aglomerados (h e χ Persei) não estão apenas alinhados por acaso: eles realmente nasceram na mesma região de formação estelar há ~13 milhões de anos e viajam juntos pelo Braço de Perseu da Via Láctea',
                        'en' => 'The two clusters (h and χ Persei) are not a chance line-of-sight pairing: they genuinely formed together ~13 million years ago and drift side by side through the Milky Way’s Perseus Arm',
                    ],
                    'technical' => [
                        'pt' => 'Situados a ~2,3 kpc e separados fisicamente por apenas poucas centenas de anos-luz, somam ~20.000 M☉ e abrigam dezenas de supergigantes tipo B e M, servindo de referência clássica para calibrar a evolução de estrelas massivas',
                        'en' => 'Located ~2.3 kpc away and separated physically by just a few hundred light-years, they total ~20,000 M☉ and harbor dozens of B- and M-type supergiants, serving as a classic benchmark for massive-star evolution',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'm44-beehive-cluster',
                'catalog_id' => 'M44',
                'object_type' => CelestialObjectType::StarCluster,
                'name' => [
                    'pt' => 'Aglomerado do Presépio (Colmeia)',
                    'en' => 'Beehive Cluster (Praesepe)',
                ],
                'tagline' => [
                    'pt' => 'Mil estrelas irmãs a 610 anos-luz — onde Galileu apontou sua luneta e revelou 40 estrelas escondidas numa névoa',
                    'en' => 'A thousand sibling stars 610 light-years away — where Galileo’s telescope first split a misty patch into 40 stars',
                ],
                'constellation' => 'Cancer',
                'ra_deg' => 130.1000,
                'dec_deg' => 19.6700,
                'distance_ly' => 610,
                'distance_label' => [
                    'pt' => '~610 anos-luz',
                    'en' => '~610 light-years',
                ],
                'apparent_magnitude' => 3.7,
                'spectral_class' => 'Aglomerado aberto (II 2 m)',
                'physical_metrics' => [
                    'diameter_ly' => 23,
                    'mass_solar' => 600,
                    'age_myr' => 600,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Bem no centro da constelação de Câncer, o Presépio (ou Colmeia) aparece a olho nu como uma nuvenzinha prateada quase três vezes mais larga que a Lua — e se abre em dezenas de estrelas cintilantes no menor binóculo',
                        'en' => 'Right in the heart of Cancer, Praesepe (the Beehive) glows to the naked eye like a silvery puff nearly three Moons wide — resolving into dozens of sparkling stars through the smallest binoculars',
                    ],
                    'conceptual' => [
                        'pt' => 'Em 1609, Galileu Galilei apontou seu telescópio recém-construído para essa névoa conhecida desde a Antiguidade e contou 40 estrelas nítidas onde os antigos viam apenas um borrão. Curiosamente, ele tem a mesma idade e direção espacial das Híades',
                        'en' => 'In 1609, Galileo aimed his newly built telescope at this ancient misty spot and resolved 40 crisp stars where earlier skywatchers saw only a smudge. Intriguingly, it shares the same ~600-Myr age and space motion as the Hyades',
                    ],
                    'technical' => [
                        'pt' => 'Catalogado como NGC 2632 (~186 pc, ~1.000 estrelas-membro). Em 2012, astrônomos descobriram os primeiros “Júpiteres quentes” orbitando estrelas parecidas com o Sol dentro de um aglomerado aberto (Pr0201 b e Pr0211 b), provando que planetas sobrevivem em berçários densos',
                        'en' => 'Cataloged as NGC 2632 (~186 pc, ~1,000 member stars). In 2012, astronomers discovered the first hot Jupiters orbiting Sun-like stars inside an open cluster (Pr0201 b and Pr0211 b), proving planets form and survive in crowded nurseries',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'sn-1006',
                'catalog_id' => 'SN 1006',
                'object_type' => CelestialObjectType::SupernovaRemnant,
                'name' => [
                    'pt' => 'Remanescente da SN 1006',
                    'en' => 'SN 1006 Supernova Remnant',
                ],
                'tagline' => [
                    'pt' => 'Os restos da explosão estelar mais brilhante de toda a história humana registrada — rivalizando com a Lua em 1006 d.C.',
                    'en' => 'The expanding shell of the brightest stellar explosion in recorded human history — rivaling the quarter Moon in 1006 CE',
                ],
                'constellation' => 'Lupus',
                'ra_deg' => 225.7000,
                'dec_deg' => -41.9333,
                'distance_ly' => 7_100,
                'distance_label' => [
                    'pt' => '~7.100 anos-luz',
                    'en' => '~7,100 light-years',
                ],
                'apparent_magnitude' => 12.0,
                'spectral_class' => 'SNR (Tipo Ia)',
                'physical_metrics' => [
                    'diameter_ly' => 60,
                    'expansion_km_s' => 5_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em maio de 1006, observadores na China, Japão, Egito, Iraque e Europa registraram uma “estrela visitante” no céu austral tão ofuscante que projetava sombras à noite e podia ser vista à luz do dia por semanas',
                        'en' => 'In May 1006, skywatchers across China, Japan, Egypt, Iraq, and Europe recorded a southern “guest star” so dazzling it cast shadows at night and remained visible in broad daylight for weeks',
                    ],
                    'conceptual' => [
                        'pt' => 'Passados mais de mil anos, a estrela explodida virou uma bolha rarefeita de 60 anos-luz quase invisível no óptico — mas em rádio e raios X suas bordas duplas funcionam como um acelerador natural de raios cósmicos',
                        'en' => 'Over a millennium later, the detonated star has expanded into a tenuous 60-light-year bubble nearly invisible in visible light — yet in radio and X-rays its twin rims glow as a natural cosmic-ray accelerator',
                    ],
                    'technical' => [
                        'pt' => 'Catalogado como PKS 1459−41 / G327.6+14.6 (~30′ de diâmetro angular, equivalente à Lua cheia). A ausência de estrela companheira sobrevivente e a abundância de ferro/silício apontam fortemente para uma supernova Tipo Ia nascida da fusão de duas anãs brancas',
                        'en' => 'Cataloged as PKS 1459−41 / G327.6+14.6 (~30′ wide, matching the full Moon). The absence of a surviving companion star and its iron/silicon-rich ejecta point strongly to a double-degenerate Type Ia detonation of two merging white dwarfs',
                    ],
                ],
                'is_featured' => false,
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
