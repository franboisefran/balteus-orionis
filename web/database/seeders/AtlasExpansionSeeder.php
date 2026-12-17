<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Database\Seeder;

class AtlasExpansionSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $objects = [
            [
                'slug' => 'm31-andromeda-galaxy',
                'catalog_id' => 'M31',
                'object_type' => CelestialObjectType::from('galaxy'),
                'name' => [
                    'pt' => 'Galáxia de Andrômeda',
                    'en' => 'Andromeda Galaxy',
                ],
                'tagline' => [
                    'pt' => 'Nossa vizinha espiral gigante — a caminho de fundir-se com a Via Láctea em 4,5 bilhões de anos',
                    'en' => 'Our giant spiral neighbor — on a collision course with the Milky Way in 4.5 billion years',
                ],
                'constellation' => 'Andromeda',
                'ra_deg' => 10.6847,
                'dec_deg' => 41.2687,
                'distance_ly' => 2_537_000,
                'distance_label' => [
                    'pt' => '~2,54 milhões de anos-luz',
                    'en' => '~2.54 million light-years',
                ],
                'apparent_magnitude' => 3.44,
                'spectral_class' => 'SA(s)b',
                'physical_metrics' => [
                    'diameter_ly' => 152_000,
                    'mass_solar' => 1_500_000_000_000,
                    'age_myr' => 10_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Andrômeda é o objeto mais distante facilmente visível a olho nu sob céus escuros. A luz que chega hoje aos nossos telescópios partiu de lá quando os primeiros hominídeos ainda surgiam na Terra',
                        'en' => 'Andromeda is the most distant object readily visible to the naked eye under dark skies. The light reaching our telescopes today left when early hominids were just emerging on Earth',
                    ],
                    'conceptual' => [
                        'pt' => 'Com cerca de um trilhão de estrelas distribuídas em um disco inclinado e acompanhada pelas galáxias satélites M32 e M110, Andrômeda domina o Grupo Local junto com a Via Láctea. A atração gravitacional mútua aproxima as duas a cerca de 110 km/s',
                        'en' => 'Hosting roughly a trillion stars across a tilted disk and flanked by satellite galaxies M32 and M110, Andromeda dominates the Local Group alongside the Milky Way. Mutual gravity draws them together at around 110 km/s',
                    ],
                    'technical' => [
                        'pt' => 'Classificada como espiral SA(s)b, M31 abriga um núcleo duplo assimétrico ao redor de um buraco negro supermassivo de ~10⁸ M☉. No infravermelho médio (AllWISE), seus anéis de poeira aquecida revelam regiões anulares de formação estelar possivelmente disparadas por uma passagem antiga de M32',
                        'en' => 'Classified as an SA(s)b spiral, M31 harbors an asymmetric double nucleus orbiting a ~10⁸ M☉ supermassive black hole. In mid-infrared (AllWISE), its warm dust rings highlight ring-like star formation likely triggered by a past passage of M32',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'm51-whirlpool-galaxy',
                'catalog_id' => 'M51',
                'object_type' => CelestialObjectType::from('galaxy'),
                'name' => [
                    'pt' => 'Galáxia do Redemoinho',
                    'en' => 'Whirlpool Galaxy',
                ],
                'tagline' => [
                    'pt' => 'Braços espirais perfeitos esculpidos pelo abraço gravitacional de uma galáxia companheira',
                    'en' => 'Grand-design spiral arms sculpted by the gravitational tug of a companion galaxy',
                ],
                'constellation' => 'Canes Venatici',
                'ra_deg' => 202.4696,
                'dec_deg' => 47.1952,
                'distance_ly' => 28_000_000,
                'distance_label' => [
                    'pt' => '~28 milhões de anos-luz',
                    'en' => '~28 million light-years',
                ],
                'apparent_magnitude' => 8.4,
                'spectral_class' => 'SA(s)bc pec',
                'physical_metrics' => [
                    'diameter_ly' => 76_900,
                    'mass_solar' => 160_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Vista quase perfeitamente de frente, M51 foi a primeira galáxia em que astrônomos reconheceram uma estrutura espiral, em 1845. Na ponta de um de seus braços está NGC 5195, uma galáxia menor em plena interação',
                        'en' => 'Seen nearly face-on, M51 was the first galaxy in which astronomers recognized a spiral structure, in 1845. Perched at the tip of one arm sits NGC 5195, a smaller companion caught in an active interaction',
                    ],
                    'conceptual' => [
                        'pt' => 'A passagem de NGC 5195 gera ondas de densidade que comprimem nuvens de gás ao longo dos braços de M51, disparando cadeias inteiras de berçários estelares brilhantes e faixas escuras de poeira',
                        'en' => 'NGC 5195’s passage drives density waves that compress gas clouds along M51’s arms, igniting entire chains of bright stellar nurseries and dark dust lanes',
                    ],
                    'technical' => [
                        'pt' => 'Sistema interagente de galáxia espiral de grande desenho (NGC 5194) com núcleo Seyfert 2 e companheira barrada anã (NGC 5195). A emissão síncrotron em rádio (NVSS) e poeira no infravermelho (AllWISE) traçam diretamente os braços onde há maior taxa de supernovas recentes',
                        'en' => 'An interacting grand-design spiral (NGC 5194) hosting a Seyfert 2 nucleus alongside its dwarf companion (NGC 5195). Radio synchrotron emission (NVSS) and infrared dust (AllWISE) directly trace the arms with the highest recent supernova rates',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'm87-virgo-a',
                'catalog_id' => 'M87',
                'object_type' => CelestialObjectType::from('black_hole'),
                'name' => [
                    'pt' => 'Messier 87 (M87*)',
                    'en' => 'Messier 87 (M87*)',
                ],
                'tagline' => [
                    'pt' => 'O primeiro buraco negro fotografado pela humanidade, disparando um jato relativístico de 5.000 anos-luz',
                    'en' => 'The first black hole ever imaged by humanity, launching a 5,000-light-year relativistic jet',
                ],
                'constellation' => 'Virgo',
                'ra_deg' => 187.7059,
                'dec_deg' => 12.3911,
                'distance_ly' => 54_800_000,
                'distance_label' => [
                    'pt' => '~55 milhões de anos-luz',
                    'en' => '~55 million light-years',
                ],
                'apparent_magnitude' => 8.6,
                'spectral_class' => 'cD0-1 pec',
                'physical_metrics' => [
                    'mass_solar' => 6_500_000_000,
                    'schwarzschild_radius_km' => 19_200_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No coração da galáxia elíptica gigante Messier 87, no aglomerado de Virgem, vive um buraco negro de 6,5 bilhões de massas solares — o famoso anel alaranjado revelado pelo Event Horizon Telescope em 2019',
                        'en' => 'At the heart of the giant elliptical galaxy Messier 87 in the Virgo Cluster lies a 6.5-billion-solar-mass black hole — the iconic glowing ring revealed by the Event Horizon Telescope in 2019',
                    ],
                    'conceptual' => [
                        'pt' => 'Diferente de Sagitário A*, que hoje é relativamente calmo, M87* alimenta um núcleo galáctico ativo: campos magnéticos torcidos perto do horizonte aceleram plasma a quase a velocidade da luz, perfurando a galáxia inteira',
                        'en' => 'Unlike Sagittarius A*, which is currently quiet, M87* powers an active galactic nucleus: twisted magnetic fields near the horizon accelerate plasma to nearly light speed, piercing straight through the galaxy',
                    ],
                    'technical' => [
                        'pt' => 'Fonte de rádio Virgo A (3C 274). Com raio de Schwarzschild de ~128 UA — maior que a distância de Plutão ao Sol —, o contraste entre a elíptica suave no óptico/2MASS e a assinatura brutal em 1,4 GHz no NVSS evidencia a emissão síncrotron dos lobos e do jato',
                        'en' => 'Radio source Virgo A (3C 274). With a Schwarzschild radius of ~128 AU — larger than Pluto’s orbit — the contrast between the smooth elliptical profile in optical/2MASS and the intense 1.4 GHz NVSS signature highlights synchrotron emission from the jet and radio lobes',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'm45-pleiades',
                'catalog_id' => 'M45',
                'object_type' => CelestialObjectType::from('star_cluster'),
                'name' => [
                    'pt' => 'Plêiades',
                    'en' => 'Pleiades',
                ],
                'tagline' => [
                    'pt' => 'As Sete Irmãs — um aglomerado jovem de estrelas azuis atravessando uma nuvem de poeira interestelar',
                    'en' => 'The Seven Sisters — a young cluster of hot blue stars drifting through an interstellar dust cloud',
                ],
                'constellation' => 'Taurus',
                'ra_deg' => 56.75,
                'dec_deg' => 24.1167,
                'distance_ly' => 444,
                'distance_label' => [
                    'pt' => '~444 anos-luz',
                    'en' => '~444 light-years',
                ],
                'apparent_magnitude' => 1.6,
                'spectral_class' => 'B6–B8',
                'physical_metrics' => [
                    'diameter_ly' => 17.5,
                    'age_myr' => 115,
                    'mass_solar' => 800,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Um dos aglomerados abertos mais próximos e reconhecíveis do céu noturno. Embora a tradição fale em sete estrelas, o grupo reúne mais de mil estrelas nascidas juntas há cerca de 115 milhões de anos',
                        'en' => 'One of the closest and most recognizable open clusters in the night sky. While folklore names seven stars, the cluster actually holds over a thousand stars born together roughly 115 million years ago',
                    ],
                    'conceptual' => [
                        'pt' => 'O véu azulado que envolve estrelas como Mérope e Maia não é o resto da nuvem que formou o aglomerado — é uma nuvem de poeira independente que as Plêiades estão atravessando por acaso agora, refletindo sua luz azul intensa',
                        'en' => 'The delicate blue veil wrapping stars like Merope and Maia is not leftover birth gas — it is an unrelated interstellar dust cloud the Pleiades happen to be passing through right now, scattering their bright blue light',
                    ],
                    'technical' => [
                        'pt' => 'Aglomerado aberto de referência para calibração da escada de distâncias (Gaia DR3: 136 pc). No infravermelho médio (AllWISE), os filamentos da nebulosa de reflexão de Mérope brilham em emissão térmica de hidrocarbonetos aromáticos policíclicos (PAHs)',
                        'en' => 'A benchmark open cluster for cosmic distance-ladder calibration (Gaia DR3: 136 pc). In mid-infrared (AllWISE), filaments of the Merope reflection nebula glow via thermal emission from polycyclic aromatic hydrocarbons (PAHs)',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'm13-hercules-cluster',
                'catalog_id' => 'M13',
                'object_type' => CelestialObjectType::from('star_cluster'),
                'name' => [
                    'pt' => 'Grande Aglomerado de Hércules',
                    'en' => 'Great Hercules Cluster',
                ],
                'tagline' => [
                    'pt' => 'Centenas de milhares de estrelas antigas compactadas em uma esfera gravitacional do halo galáctico',
                    'en' => 'Hundreds of thousands of ancient stars packed into a gravitational sphere in the galactic halo',
                ],
                'constellation' => 'Hercules',
                'ra_deg' => 250.4235,
                'dec_deg' => 36.4613,
                'distance_ly' => 22_200,
                'distance_label' => [
                    'pt' => '~22.200 anos-luz',
                    'en' => '~22,200 light-years',
                ],
                'apparent_magnitude' => 5.8,
                'spectral_class' => 'F6',
                'physical_metrics' => [
                    'diameter_ly' => 145,
                    'age_myr' => 11_650,
                    'mass_solar' => 600_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'M13 é uma cidade esférica com mais de 300 mil estrelas quase tão antigas quanto o próprio universo. Em 1974, foi o alvo escolhido para a famosa Mensagem de Arecibo enviada ao espaço por radiotelescópio',
                        'en' => 'M13 is a spherical city of over 300,000 stars nearly as old as the universe itself. In 1974, it was chosen as the target for the famous Arecibo radio message beamed into space',
                    ],
                    'conceptual' => [
                        'pt' => 'No núcleo de M13, as estrelas ficam centenas de vezes mais próximas entre si do que na vizinhança do Sol. De vez em quando, colisões diretas fundem duas estrelas velhas e dão origem a "retardatárias azuis" aparentemente rejuvenescidas',
                        'en' => 'Near M13’s core, stars crowd hundreds of times closer together than in the Solar neighborhood. Occasional direct collisions merge old stars into hotter, seemingly rejuvenated "blue stragglers"',
                    ],
                    'technical' => [
                        'pt' => 'Aglomerado globular pobre em metais ([Fe/H] ≈ −1,53) orbitando o halo da Via Láctea. A comparação entre o óptico (DSS2) e o infravermelho próximo (2MASS) evidencia o domínio das gigantes vermelhas frias no núcleo denso',
                        'en' => 'A metal-poor globular cluster ([Fe/H] ≈ −1.53) orbiting the Milky Way halo. Comparing optical (DSS2) and near-infrared (2MASS) highlights how cool red giants dominate the dense core',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'm16-eagle-nebula',
                'catalog_id' => 'M16',
                'object_type' => CelestialObjectType::from('nebula'),
                'name' => [
                    'pt' => 'Nebulosa da Águia',
                    'en' => 'Eagle Nebula',
                ],
                'tagline' => [
                    'pt' => 'O lar dos Pilares da Criação — colunas de gás esculpidas por radiação ultravioleta de estrelas recém-nascidas',
                    'en' => 'Home to the Pillars of Creation — towering gas columns carved by ultraviolet light from newborn stars',
                ],
                'constellation' => 'Serpens',
                'ra_deg' => 274.7,
                'dec_deg' => -13.8067,
                'distance_ly' => 5_700,
                'distance_label' => [
                    'pt' => '~5.700 anos-luz',
                    'en' => '~5,700 light-years',
                ],
                'apparent_magnitude' => 6.0,
                'spectral_class' => 'H II',
                'physical_metrics' => [
                    'diameter_ly' => 70,
                    'age_myr' => 2,
                    'mass_solar' => 12_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A Nebulosa da Águia combina um aglomerado jovem e brilhante com uma nuvem gigante de gás e poeira onde novas estrelas ainda estão nascendo — incluindo as icônicas torres conhecidas como Pilares da Criação',
                        'en' => 'The Eagle Nebula pairs a young, luminous star cluster with a vast cloud of gas and dust where new stars are still forming — including the iconic towers known as the Pillars of Creation',
                    ],
                    'conceptual' => [
                        'pt' => 'Estrelas massivas recém-formadas no centro sopram ventos e radiação ultravioleta que evaporam o gás menos denso, deixando de pé apenas as colunas mais compactas onde glóbulos densos protegem embriões estelares',
                        'en' => 'Newly formed massive stars near the center unleash ultraviolet radiation and winds that erode thinner gas, leaving only the densest columns standing where compact knots shield embryonic stars',
                    ],
                    'technical' => [
                        'pt' => 'Região H II associada ao aglomerado aberto NGC 6611, no braço de Sagitário-Carina. No infravermelho (2MASS/AllWISE), a extinção por poeira cai drasticamente e revela a população de protoestrelas embutidas nos pilares, enquanto o NVSS mapeia a emissão livre-livre do plasma ionizado',
                        'en' => 'An H II region paired with open cluster NGC 6611 in the Sagittarius-Carina arm. In the infrared (2MASS/AllWISE), dust extinction drops dramatically to expose embedded protostars, while NVSS traces free-free radio emission from ionized gas',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'm57-ring-nebula',
                'catalog_id' => 'M57',
                'object_type' => CelestialObjectType::from('nebula'),
                'name' => [
                    'pt' => 'Nebulosa do Anel',
                    'en' => 'Ring Nebula',
                ],
                'tagline' => [
                    'pt' => 'O retrato do futuro distante do Sol — camadas externas ejetadas brilhando ao redor de uma anã branca',
                    'en' => 'A preview of the Sun’s distant future — shed outer shells glowing around a central white dwarf',
                ],
                'constellation' => 'Lyra',
                'ra_deg' => 283.3962,
                'dec_deg' => 33.0292,
                'distance_ly' => 2_570,
                'distance_label' => [
                    'pt' => '~2.570 anos-luz',
                    'en' => '~2,570 light-years',
                ],
                'apparent_magnitude' => 8.8,
                'spectral_class' => 'DA(O)',
                'physical_metrics' => [
                    'diameter_ly' => 2.6,
                    'expansion_km_s' => 20,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Apesar do nome "nebulosa planetária", M57 não tem relação com planetas: é o envelope brilhante expelido por uma estrela parecida com o Sol nos estágios finais de sua vida',
                        'en' => 'Despite being called a "planetary nebula," M57 has nothing to do with planets: it is the glowing envelope shed by a Sun-like star in the final chapters of its life',
                    ],
                    'conceptual' => [
                        'pt' => 'O que parece um anel plano é, na verdade, uma estrutura em forma de barril vista quase pelo eixo. No centro, o núcleo exposto — uma anã branca extremamente quente — banha o gás em radiação ultravioleta e o faz fluorescer',
                        'en' => 'What looks like a flat ring is actually a barrel-shaped shell viewed nearly down its axis. At the center, the exposed core — a fiercely hot white dwarf — floods the gas with ultraviolet light, making it fluoresce',
                    ],
                    'technical' => [
                        'pt' => 'A estrela central (~125.000 K) ioniza sucessivas cascas de hélio, oxigênio [O III] e nitrogênio [N II] em expansão a ~20 km/s. Em poucos dezenas de milhares de anos, o envoltório se dissipará no meio interestelar enquanto a anã branca esfria lentamente',
                        'en' => 'The central white dwarf (~125,000 K) ionizes concentric shells of helium, [O III], and [N II] expanding at ~20 km/s. Within a few tens of thousands of years, the shell will disperse into the interstellar medium as the remnant slowly cools',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'cas-a-supernova-remnant',
                'catalog_id' => 'Cas A',
                'object_type' => CelestialObjectType::from('supernova_remnant'),
                'name' => [
                    'pt' => 'Cassiopeia A',
                    'en' => 'Cassiopeia A',
                ],
                'tagline' => [
                    'pt' => 'A fonte de rádio extra-solar mais brilhante do céu — uma supernova de ~340 anos quase oculta pela poeira',
                    'en' => 'The brightest extrasolar radio source in the sky — a ~340-year-old supernova veiled by galactic dust',
                ],
                'constellation' => 'Cassiopeia',
                'ra_deg' => 350.85,
                'dec_deg' => 58.815,
                'distance_ly' => 11_000,
                'distance_label' => [
                    'pt' => '~11.000 anos-luz',
                    'en' => '~11,000 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'SNR IIb',
                'physical_metrics' => [
                    'diameter_ly' => 10,
                    'expansion_km_s' => 5_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A luz da explosão de Cassiopeia A chegou à Terra por volta de 1680, mas quase ninguém percebeu na época porque densas nuvens de poeira absorveram a luz visível. No rádio, porém, ela grita como poucos objetos no céu',
                        'en' => 'Light from the Cassiopeia A explosion reached Earth around 1680, yet went largely unnoticed because thick dust dimmed its visible glow. In radio waves, however, it shines brighter than almost anything else in the sky',
                    ],
                    'conceptual' => [
                        'pt' => 'Cas A é o exemplo perfeito de por que a astronomia multi-espectro existe: no óptico comum quase não se vê nada, mas basta arrastar a cortina para o infravermelho ou rádio para a casca em expansão saltar da tela',
                        'en' => 'Cas A is the textbook reason multispectral astronomy exists: in ordinary optical light it is barely visible, yet dragging the split curtain to infrared or radio makes the expanding blast shell leap off the screen',
                    ],
                    'technical' => [
                        'pt' => 'Remanescente jovem de supernova de colapso de núcleo tipo IIb com estrela de nêutrons central. A onda de choque expande a ~5.000 km/s, gerando intensa emissão síncrotron em 1,4 GHz (NVSS) e poeira recém-sintetizada de silicatos e metais visível no AllWISE',
                        'en' => 'Young Type IIb core-collapse supernova remnant hosting a central neutron star. Its blast wave expands at ~5,000 km/s, driving intense 1.4 GHz synchrotron radio emission (NVSS) and freshly synthesized dust visible in AllWISE',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'aldebaran',
                'catalog_id' => 'α Tau',
                'object_type' => CelestialObjectType::from('star'),
                'name' => [
                    'pt' => 'Aldebaran',
                    'en' => 'Aldebaran',
                ],
                'tagline' => [
                    'pt' => 'O olho alaranjado de Touro — uma gigante vermelha 44 vezes maior que o Sol, à frente das Híades',
                    'en' => 'The fiery eye of Taurus — a red giant 44 times wider than the Sun, shining in front of the Hyades',
                ],
                'constellation' => 'Taurus',
                'ra_deg' => 68.9802,
                'dec_deg' => 16.5093,
                'distance_ly' => 65.3,
                'distance_label' => [
                    'pt' => '~65 anos-luz',
                    'en' => '~65 light-years',
                ],
                'apparent_magnitude' => 0.86,
                'spectral_class' => 'K5+III',
                'physical_metrics' => [
                    'radius_solar' => 44.1,
                    'surface_temp_k' => 3_910,
                    'luminosity_solar' => 439,
                    'mass_solar' => 1.16,
                    'age_myr' => 6_400,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A estrela mais brilhante de Touro e uma das mais marcantes do céu de verão no hemisfério sul. Seu nome vem do árabe "o seguidor", porque nasce logo após as Plêiades no céu',
                        'en' => 'The brightest star in Taurus and a unmistakable orange beacon in the night sky. Its name comes from the Arabic for "the follower," rising right behind the Pleiades',
                    ],
                    'conceptual' => [
                        'pt' => 'Embora pareça fazer parte do aglomerado em "V" das Híades, Aldebaran está menos da metade da distância até lá — é um alinhamento de perspectiva. A sonda Pioneer 10 viaja hoje em sua direção e deve passar perto dela daqui a cerca de 2 milhões de anos',
                        'en' => 'Although it appears to anchor the V-shaped Hyades cluster, Aldebaran lies less than half as far away — a pure line-of-sight alignment. The Pioneer 10 spacecraft is currently heading in its general direction, due to pass near it in about 2 million years',
                    ],
                    'technical' => [
                        'pt' => 'Gigante laranja K5+III com massa próxima à do Sol (1,16 M☉), mas já fora da Sequência Principal, queimando hidrogênio em casca ao redor de um núcleo de hélio inerte. Seu raio inchado de ~44 R☉ antecipa em escala real a fase de gigante vermelha do próprio Sol',
                        'en' => 'A K5+III orange giant of nearly solar mass (1.16 M☉) that has left the Main Sequence, fusing hydrogen in a shell around an inert helium core. Its bloated ~44 R☉ radius offers a real-sky preview of the Sun’s own red-giant phase',
                    ],
                ],
                'is_featured' => false,
            ],
        ];

        foreach ($objects as $data) {
            CelestialObject::query()->firstOrCreate(
                ['slug' => $data['slug']],
                [
                    ...$data,
                    'status' => PublicationStatus::Published,
                    'published_at' => $now,
                ],
            );
        }
    }
}
