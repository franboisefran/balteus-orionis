<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Database\Seeder;

class AtlasReinforcementSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $objects = [
            // ── BURACOS NEGROS ESTELARES (2) ─────────────────────────────
            [
                'slug' => 'cygnus-x-1',
                'catalog_id' => 'Cygnus X-1',
                'object_type' => CelestialObjectType::BlackHole,
                'name' => [
                    'pt' => 'Cygnus X-1',
                    'en' => 'Cygnus X-1',
                ],
                'tagline' => [
                    'pt' => 'O primeiro buraco negro estelar confirmado pela ciência — e motivo da famosa aposta entre Stephen Hawking e Kip Thorne',
                    'en' => 'The first confirmed stellar-mass black hole — and subject of the famous bet between Stephen Hawking and Kip Thorne',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 299.5903,
                'dec_deg' => 35.2016,
                'distance_ly' => 7_200,
                'distance_label' => [
                    'pt' => '~7.200 anos-luz',
                    'en' => '~7,200 light-years',
                ],
                'apparent_magnitude' => 8.95,
                'spectral_class' => 'O9.7Iab + BH',
                'physical_metrics' => [
                    'mass_solar' => 21.2,
                    'schwarzschild_radius_km' => 62.6,
                    'orbital_period_days' => 5.6,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na constelação do Cisne, um objeto invisível com mais de 21 vezes a massa do Sol orbita colado a uma supergigante azul, arrancando gás de sua atmosfera e aquecendo-o até brilhar intensamente em raios X',
                        'en' => 'In Cygnus, an invisible object packing over 21 solar masses orbits tightly around a blue supergiant, stripping gas from its wind and heating it until it blazes in X-rays',
                    ],
                    'conceptual' => [
                        'pt' => 'Ao contrário dos monstros supermassivos nos centros das galáxias, Cygnus X-1 é um buraco negro de massa estelar: seu horizonte de eventos tem apenas ~125 km de diâmetro — caberia com folga entre duas cidades vizinhas',
                        'en' => 'Unlike supermassive giants at galactic centers, Cygnus X-1 is a stellar-mass black hole: its event horizon is only ~125 km wide — small enough to fit between neighboring cities',
                    ],
                    'technical' => [
                        'pt' => 'Medições VLBA de paralaxe revisaram a distância para 2,22 kpc (~7.200 al) e a massa do objeto compacto para 21,2 ± 2,2 M☉, girando próximo ao limite de Kerr (a* > 0,9985). Forma um sistema binário de raios X de alta massa (HMXB) com a supergigante HDE 226868 em período de 5,6 dias',
                        'en' => 'VLBA parallax measurements refined its distance to 2.22 kpc (~7,200 ly) and compact mass to 21.2 ± 2.2 M☉, spinning near the Kerr limit (a* > 0.9985). It forms a high-mass X-ray binary (HMXB) with the supergiant HDE 226868 in a 5.6-day orbit',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'gaia-bh1',
                'catalog_id' => 'Gaia BH1',
                'object_type' => CelestialObjectType::BlackHole,
                'name' => [
                    'pt' => 'Gaia BH1',
                    'en' => 'Gaia BH1',
                ],
                'tagline' => [
                    'pt' => 'O buraco negro mais próximo conhecido da Terra — silencioso, adormecido e sem disco de acreção brilhante',
                    'en' => 'The closest known black hole to Earth — dark, dormant, and lacking a glowing accretion disk',
                ],
                'constellation' => 'Ophiuchus',
                'ra_deg' => 262.1712,
                'dec_deg' => -0.5811,
                'distance_ly' => 1_560,
                'distance_label' => [
                    'pt' => '~1.560 anos-luz',
                    'en' => '~1,560 light-years',
                ],
                'apparent_magnitude' => 13.77,
                'spectral_class' => 'G + BH',
                'physical_metrics' => [
                    'mass_solar' => 9.62,
                    'schwarzschild_radius_km' => 28.4,
                    'orbital_period_days' => 185.6,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Descoberto em 2022 pelo observatório espacial Gaia, Gaia BH1 está a apenas 1.560 anos-luz — praticamente no nosso bairro galáctico. Ele não está devorando gás nem emitindo raios X; só foi denunciado pelo bamboleio gravitacional de sua estrela companheira',
                        'en' => 'Discovered in 2022 by the Gaia space observatory, Gaia BH1 sits just 1,560 light-years away — practically in our galactic backyard. Neither feeding nor emitting X-rays, it was betrayed solely by the gravitational wobble of its companion star',
                    ],
                    'conceptual' => [
                        'pt' => 'Sua companheira é uma estrela quase idêntica ao Sol orbitando a cerca de 1,4 UA de distância — parecido com Marte em volta do Sol. Se o Sol fosse trocado por Gaia BH1, o buraco negro teria menos de 60 km de largura',
                        'en' => 'Its companion is a Sun-like star orbiting at ~1.4 AU — roughly Mars’s distance from the Sun. If the Sun were replaced by Gaia BH1, the black hole would span less than 60 km across',
                    ],
                    'technical' => [
                        'pt' => 'Primeiro buraco negro dormente detectado via astrometria pura (Gaia DR3) e confirmado por espectroscopia de velocidade radial (Gemini/Keck). Possui massa de 9,62 ± 0,18 M☉, excentricidade e = 0,45 e período orbital de 185,6 dias, desafiando modelos padrão de evolução de envoltório comum',
                        'en' => 'The first dormant black hole discovered through pure astrometry (Gaia DR3) and confirmed via radial-velocity spectroscopy (Gemini/Keck). It has a mass of 9.62 ± 0.18 M☉, eccentricity e = 0.45, and a 185.6-day period, challenging standard common-envelope evolution models',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── SISTEMAS ESTELARES (3) ───────────────────────────────────
            [
                'slug' => 'acrux',
                'catalog_id' => 'α Cru',
                'object_type' => CelestialObjectType::StarSystem,
                'name' => [
                    'pt' => 'Acrux (Estrela de Magalhães)',
                    'en' => 'Acrux (Alpha Crucis)',
                ],
                'tagline' => [
                    'pt' => 'O pé brilhante do Cruzeiro do Sul — um sistema múltiplo de estrelas azuis quentes que marca a bandeira do Brasil',
                    'en' => 'The bright foot of the Southern Cross — a hot blue multiple-star system anchoring southern navigation',
                ],
                'constellation' => 'Crux',
                'ra_deg' => 186.6495,
                'dec_deg' => -63.0991,
                'distance_ly' => 321,
                'distance_label' => [
                    'pt' => '~321 anos-luz',
                    'en' => '~321 light-years',
                ],
                'apparent_magnitude' => 0.76,
                'spectral_class' => 'B0.5IV + B1V',
                'physical_metrics' => [
                    'mass_solar' => 27.8,
                    'radius_solar' => 7.8,
                    'luminosity_solar' => 25_000,
                    'surface_temp_k' => 28_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A olho nu, Acrux é a estrela mais brilhante do Cruzeiro do Sul e a 13ª de todo o céu noturno. Bastam poucos segundos num telescópio pequeno para perceber que ela se divide em um par cintilante de estrelas branco-azuladas',
                        'en' => 'To the naked eye, Acrux is the brightest star in Crux and the 13th brightest in the night sky. Even a modest telescope splits it into a dazzling pair of blue-white stars',
                    ],
                    'conceptual' => [
                        'pt' => 'Na realidade, o componente principal (α¹ Cru) também é uma binária espectroscópica muito próxima, tornando Acrux um sistema triplo de gigantes jovens e massivas que provavelmente terminarão suas vidas como supernovas',
                        'en' => 'In reality, the primary component (α¹ Cru) is itself a tight spectroscopic binary, making Acrux a triple system of young, massive stars destined to end their lives as supernovae',
                    ],
                    'technical' => [
                        'pt' => 'Separadas por apenas 4 segundos de arco (~430 UA), α¹ Cru (mag 1,33; ~14 M☉ + ~10 M☉ em órbita de 75,8 dias) e α² Cru (mag 1,73; B1V; ~13 M☉) pertencem à associação OB Escorpião–Centauro, com idade estimada de 10–20 Ma',
                        'en' => 'Separated by just 4 arcseconds (~430 AU), α¹ Cru (mag 1.33; ~14 M☉ + ~10 M☉ in a 75.8-day orbit) and α² Cru (mag 1.73; B1V; ~13 M☉) belong to the Scorpius–Centaurus OB association, aged 10–20 Myr',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'albireo',
                'catalog_id' => 'β Cyg',
                'object_type' => CelestialObjectType::StarSystem,
                'name' => [
                    'pt' => 'Albireo',
                    'en' => 'Albireo',
                ],
                'tagline' => [
                    'pt' => 'A dupla mais fotogênica do céu: uma gigante dourada lado a lado com uma estrela azul-safira no bico do Cisne',
                    'en' => 'The sky’s most photogenic double star: a golden giant paired with a sapphire-blue companion at Cygnus’s beak',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 292.6803,
                'dec_deg' => 27.9597,
                'distance_ly' => 434,
                'distance_label' => [
                    'pt' => '~434 anos-luz',
                    'en' => '~434 light-years',
                ],
                'apparent_magnitude' => 3.08,
                'spectral_class' => 'K3II + B8Ve',
                'physical_metrics' => [
                    'mass_solar' => 5.2,
                    'radius_solar' => 69,
                    'luminosity_solar' => 1_200,
                    'surface_temp_k' => 4_270,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Olhando sem instrumentos, Albireo parece uma única estrela discreta marcando a cabeça da constelação do Cisne. Em qualquer telescópio amador, porém, revela o contraste cromático mais célebre da astronomia: ouro intenso e azul elétrico',
                        'en' => 'Unaided, Albireo looks like a single modest star marking the head of Cygnus. Through any small telescope, however, it unveils astronomy’s most beloved color contrast: rich amber-gold beside electric sapphire blue',
                    ],
                    'conceptual' => [
                        'pt' => 'As cores traduzem diretamente a temperatura superficial: a gigante alaranjada Albireo A ferve perto de 4.300 K, enquanto Albireo B ultrapassa os 13.000 K — quase três vezes mais quente',
                        'en' => 'Their colors directly reflect surface temperature: the orange giant Albireo A glows near 4,300 K, while Albireo B exceeds 13,000 K — nearly three times hotter',
                    ],
                    'technical' => [
                        'pt' => 'Separadas por 34,3 segundos de arco, Albireo A (que por sua vez é um par próximo K3II + B9V) e Albireo B (B8Ve de rotação rápida com disco circunstelar) têm paralaxes ligeiramente distintas no Gaia DR3 (~390 vs ~390–430 al), mantendo em debate se são uma binária física ultra-larga ou alinhamento óptico',
                        'en' => 'Separated by 34.3 arcseconds, Albireo A (itself a close K3II + B9V binary) and Albireo B (a rapidly spinning B8Ve star with a circumstellar disk) show slightly different Gaia DR3 parallaxes, leaving open whether they form an ultra-wide physical binary or an optical double',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'mizar-alcor',
                'catalog_id' => 'ζ UMa',
                'object_type' => CelestialObjectType::StarSystem,
                'name' => [
                    'pt' => 'Mizar & Alcor',
                    'en' => 'Mizar & Alcor',
                ],
                'tagline' => [
                    'pt' => 'O clássico teste de visão da Ursa Maior que, sob lentes e espectrógrafos, revelou-se uma família de seis estrelas',
                    'en' => 'The classic naked-eye vision test in Ursa Major that telescopes and spectrographs revealed to be a six-star family',
                ],
                'constellation' => 'Ursa Major',
                'ra_deg' => 200.9814,
                'dec_deg' => 54.9254,
                'distance_ly' => 82.9,
                'distance_label' => [
                    'pt' => '~83 anos-luz',
                    'en' => '~83 light-years',
                ],
                'apparent_magnitude' => 2.23,
                'spectral_class' => 'A2Vp + A5V (×6)',
                'physical_metrics' => [
                    'mass_solar' => 2.2,
                    'radius_solar' => 2.4,
                    'luminosity_solar' => 33,
                    'surface_temp_k' => 9_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na dobra da cauda da Ursa Maior, quem tem boa visão consegue separar Mizar de sua pequena vizinha Alcor sem telescópio — uma dupla chamada na tradição árabe de “o Cavalo e o Cavaleiro”',
                        'en' => 'At the bend in the Big Dipper’s handle, sharp eyes can split Mizar from its fainter neighbor Alcor unaided — traditionally known as “the Horse and Rider”',
                    ],
                    'conceptual' => [
                        'pt' => 'Cada vez que a tecnologia melhorou, o sistema se multiplicou: telescópios dividiram Mizar em duas (A e B), espectrógrafos descobriram que ambas eram duplas e, em 2009, confirmou-se que Alcor também tem uma anã vermelha companheira — formando um sistema sêxtuplo',
                        'en' => 'Every leap in instrumentation multiplied the system: telescopes split Mizar into A and B, spectrographs revealed each was a pair, and in 2009 Alcor was found to host a red dwarf companion — completing a sextuple system',
                    ],
                    'technical' => [
                        'pt' => 'Mizar A foi a primeira binária espectroscópica descoberta na história (Antonia Maury e Edward Pickering, 1889; período de 20,54 dias). Mizar B orbita em 175,5 dias, e o par Mizar–Alcor compartilha movimento próprio na Corrente Estelar da Ursa Maior a ~25 pc',
                        'en' => 'Mizar A was the first spectroscopic binary ever discovered (Antonia Maury & Edward Pickering, 1889; 20.54-day period). Mizar B is a 175.5-day binary, and the Mizar–Alcor pair shares common proper motion in the Ursa Major Moving Group at ~25 pc',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── AGLOMERADOS ESTELARES (3) ────────────────────────────────
            [
                'slug' => 'ngc-4755-jewel-box',
                'catalog_id' => 'NGC 4755',
                'object_type' => CelestialObjectType::StarCluster,
                'name' => [
                    'pt' => 'Caixinha de Joias',
                    'en' => 'Jewel Box Cluster',
                ],
                'tagline' => [
                    'pt' => 'Um punhado de supergigantes azuis e uma rubi solitária cintilando ao lado do Cruzeiro do Sul',
                    'en' => 'A handful of blue supergiants surrounding a lone ruby-red star right beside the Southern Cross',
                ],
                'constellation' => 'Crux',
                'ra_deg' => 193.4125,
                'dec_deg' => -60.3667,
                'distance_ly' => 6_440,
                'distance_label' => [
                    'pt' => '~6.440 anos-luz',
                    'en' => '~6,440 light-years',
                ],
                'apparent_magnitude' => 4.2,
                'spectral_class' => 'Aglomerado aberto (I 3 r)',
                'physical_metrics' => [
                    'diameter_ly' => 14,
                    'age_myr' => 14,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Logo ao lado de Mimosa, no braço leste do Cruzeiro do Sul, a Caixinha de Joias parece uma estrela nebulosa a olho nu — mas num binóculo ou telescópio revela um triângulo de diamantes azuis com uma gema alaranjada bem no meio',
                        'en' => 'Just beside Mimosa on the eastern arm of Crux, the Jewel Box appears as a hazy star to the naked eye — yet binoculars or a telescope reveal a glittering triangle of blue diamonds around a fiery orange gem',
                    ],
                    'conceptual' => [
                        'pt' => 'John Herschel a batizou no século XIX comparando-a a “um escrínio de pedras preciosas multicoloridas”. Todas as cerca de 100 estrelas do aglomerado nasceram juntas há apenas ~14 milhões de anos; a estrela vermelha central (DU Crucis) já evoluiu mais rápido por ser mais massiva',
                        'en' => 'John Herschel coined its nickname in the 1830s, likening it to “a casket of variously colored precious stones.” All ~100 stars formed together just ~14 million years ago; the central red supergiant (DU Crucis) evolved faster because of its higher mass',
                    ],
                    'technical' => [
                        'pt' => 'Também catalogado como aglomerado de Kappa Crucis (Caldwell 94), mede cerca de 10 minutos de arco no céu (~14 al de extensão física) e abriga algumas das estrelas mais luminosas da Via Láctea local, incluindo supergigantes tipo B e a supergigante M2 Iab DU Crucis',
                        'en' => 'Also known as the Kappa Crucis Cluster (Caldwell 94), it spans ~10 arcminutes (~14 ly across) and contains some of the most luminous stars in the local Milky Way, including B-type supergiants and the M2 Iab supergiant DU Crucis',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'omega-centauri',
                'catalog_id' => 'NGC 5139',
                'object_type' => CelestialObjectType::StarCluster,
                'name' => [
                    'pt' => 'Ômega Centauri',
                    'en' => 'Omega Centauri',
                ],
                'tagline' => [
                    'pt' => 'Dez milhões de estrelas comprimidas numa esfera visível a olho nu — provavelmente o núcleo arrancado de uma galáxia anã',
                    'en' => 'Ten million stars packed into a naked-eye sphere — likely the stripped core of a devoured dwarf galaxy',
                ],
                'constellation' => 'Centaurus',
                'ra_deg' => 201.6970,
                'dec_deg' => -47.4795,
                'distance_ly' => 17_090,
                'distance_label' => [
                    'pt' => '~17.100 anos-luz',
                    'en' => '~17,100 light-years',
                ],
                'apparent_magnitude' => 3.9,
                'spectral_class' => 'Aglomerado globular (VIII)',
                'physical_metrics' => [
                    'diameter_ly' => 150,
                    'mass_solar' => 4_000_000,
                    'age_myr' => 11_500,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No céu do Hemisfério Sul, Ômega Centauri é tão brilhante que os astrônomos antigos a catalogaram como uma estrela comum. Vista por um telescópio, explode em uma nuvem estonteante de milhões de pontinhos de luz',
                        'en' => 'In the southern sky, Omega Centauri is so bright that ancient astronomers cataloged it as a single star. Through a telescope, it erupts into a breathtaking swarm of millions of pinpoints of light',
                    ],
                    'conceptual' => [
                        'pt' => 'É o maior e mais massivo aglomerado globular da Via Láctea — dez vezes mais massivo que um globular típico. Diferente dos outros, suas estrelas têm idades e composições químicas variadas, forte indício de que era uma pequena galáxia engolida pela nossa há bilhões de anos',
                        'en' => 'It is the largest and most massive globular cluster in the Milky Way — ten times heavier than typical globulars. Unlike normal clusters, its stars span multiple ages and chemical compositions, strongly suggesting it is the surviving core of a dwarf galaxy cannibalized by our own',
                    ],
                    'technical' => [
                        'pt' => 'Com diâmetro aparente superior ao da Lua cheia (~55′) e ~4 × 10⁶ M☉, gira em órbita retrógrada pelo halo galáctico. Em 2024, observações de 20 anos do Hubble identificaram sete estrelas em alta velocidade no núcleo, evidência de um buraco negro de massa intermediária (>8.200 M☉)',
                        'en' => 'Spanning wider than the full Moon (~55′) with ~4 × 10⁶ M☉, it follows a retrograde orbit through the galactic halo. In 2024, 20-year Hubble tracking uncovered seven fast-moving core stars pointing to an intermediate-mass black hole (>8,200 M☉)',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => '47-tucanae',
                'catalog_id' => 'NGC 104',
                'object_type' => CelestialObjectType::StarCluster,
                'name' => [
                    'pt' => '47 Tucanae',
                    'en' => '47 Tucanae',
                ],
                'tagline' => [
                    'pt' => 'Um enxame ancião de um milhão de estrelas com núcleo ultradenso e dezenas de pulsares de milissegundo',
                    'en' => 'An ancient swarm of a million stars featuring an ultradense core packed with millisecond pulsars',
                ],
                'constellation' => 'Tucana',
                'ra_deg' => 6.0236,
                'dec_deg' => -72.0813,
                'distance_ly' => 14_700,
                'distance_label' => [
                    'pt' => '~14.700 anos-luz',
                    'en' => '~14,700 light-years',
                ],
                'apparent_magnitude' => 4.09,
                'spectral_class' => 'Aglomerado globular (III)',
                'physical_metrics' => [
                    'diameter_ly' => 120,
                    'mass_solar' => 1_000_000,
                    'age_myr' => 13_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Segundo aglomerado globular mais brilhante do céu — atrás apenas de Ômega Centauri —, 47 Tucanae brilha facilmente a olho nu bem próximo à Pequena Nuvem de Magalhães no céu austral',
                        'en' => 'The second-brightest globular cluster in the sky — trailing only Omega Centauri — 47 Tucanae shines easily to the naked eye right beside the Small Magellanic Cloud in the southern sky',
                    ],
                    'conceptual' => [
                        'pt' => 'No seu núcleo extremamente congestionado, estrelas passam tão perto umas das outras que chegam a colidir e se fundir, criando “retardatárias azuis” rejuvenescidas e acelerando estrelas de nêutrons a centenas de rotações por segundo',
                        'en' => 'Inside its tightly packed core, stars pass so close that they collide and merge, forging rejuvenated “blue stragglers” and spinning neutron stars up to hundreds of rotations per second',
                    ],
                    'technical' => [
                        'pt' => 'Distante ~4,5 kpc com idade de ~13 Ga e metalicidade relativamente alta para um globular ([Fe/H] ≈ −0,72), abriga mais de 25 pulsares de milissegundo conhecidos, centenas de fontes de raios X (Chandra) e anãs brancas em resfriamento usadas como cronômetro cósmico',
                        'en' => 'At ~4.5 kpc with an age of ~13 Gyr and relatively high metallicity for a globular ([Fe/H] ≈ −0.72), it hosts over 25 known millisecond pulsars, hundreds of Chandra X-ray sources, and cooling white dwarfs used as cosmic clocks',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── REMANESCENTES DE SUPERNOVA (3) ───────────────────────────
            [
                'slug' => 'tycho-supernova-remnant',
                'catalog_id' => 'SN 1572',
                'object_type' => CelestialObjectType::SupernovaRemnant,
                'name' => [
                    'pt' => 'Remanescente de Tycho',
                    'en' => 'Tycho’s Supernova Remnant',
                ],
                'tagline' => [
                    'pt' => 'A explosão de 1572 que derrubou o dogma milenar de que o céu das estrelas era imutável',
                    'en' => 'The 1572 explosion that shattered the ancient dogma of an unchanging celestial sphere',
                ],
                'constellation' => 'Cassiopeia',
                'ra_deg' => 6.3397,
                'dec_deg' => 64.1408,
                'distance_ly' => 8_500,
                'distance_label' => [
                    'pt' => '~8.500 anos-luz',
                    'en' => '~8,500 light-years',
                ],
                'apparent_magnitude' => 10.0,
                'spectral_class' => 'SNR (Tipo Ia)',
                'physical_metrics' => [
                    'diameter_ly' => 20,
                    'expansion_km_s' => 4_500,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em novembro de 1572, uma “estrela nova” surgiu em Cassiopeia brilhando tanto quanto Vênus e visível até de dia. O astrônomo dinamarquês Tycho Brahe provou que ela estava muito além da Lua — mostrando que o universo distante também nasce e explode',
                        'en' => 'In November 1572, a “new star” flared up in Cassiopeia rivaling Venus and visible in broad daylight. Danish astronomer Tycho Brahe proved it lay far beyond the Moon — proving the distant heavens were not eternal and unchanging',
                    ],
                    'conceptual' => [
                        'pt' => 'Hoje, quase nada resta visível no óptico comum, mas em rádio e raios X a bolha de choque de 20 anos-luz ainda se expande como um anel quase perfeitamente circular semeando ferro e silício pelo espaço',
                        'en' => 'Today almost nothing shows up in ordinary visible light, yet in radio and X-rays the 20-light-year shock bubble still expands as a near-perfect ring seeding space with iron and silicon',
                    ],
                    'technical' => [
                        'pt' => 'Catalogado como 3C 10 / G120.1+1.4, ecos de luz refletidos por poeira interestelar confirmaram em 2008 sua natureza termonuclear de Tipo Ia (detonação de anã branca). No NVSS em 1,4 GHz aparece como uma casca síncrotron brilhante de ~8′ de diâmetro',
                        'en' => 'Cataloged as 3C 10 / G120.1+1.4, light echoes reflected off interstellar dust confirmed in 2008 its thermonuclear Type Ia origin (a detonated white dwarf). In 1.4 GHz NVSS radio maps it stands out as a crisp ~8′ synchrotron shell',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ic-443-jellyfish-nebula',
                'catalog_id' => 'IC 443',
                'object_type' => CelestialObjectType::SupernovaRemnant,
                'name' => [
                    'pt' => 'Nebulosa da Água-Viva',
                    'en' => 'Jellyfish Nebula',
                ],
                'tagline' => [
                    'pt' => 'Uma onda de choque de supernova colidindo frontalmente com nuvens moleculares densas em Gêmeos',
                    'en' => 'A supernova shockwave slamming head-on into dense molecular clouds in Gemini',
                ],
                'constellation' => 'Gemini',
                'ra_deg' => 94.2500,
                'dec_deg' => 22.5667,
                'distance_ly' => 5_000,
                'distance_label' => [
                    'pt' => '~5.000 anos-luz',
                    'en' => '~5,000 light-years',
                ],
                'apparent_magnitude' => 12.0,
                'spectral_class' => 'SNR (colapso de núcleo)',
                'physical_metrics' => [
                    'diameter_ly' => 70,
                    'expansion_km_s' => 100,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Flutuando perto da estrela Propus (η Geminorum), a Nebulosa da Água-Viva lembra um sino luminoso com tentáculos tênues — são os destroços de uma estrela massiva que explodiu há entre 3.000 e 30.000 anos',
                        'en' => 'Drifting near the star Propus (η Geminorum), the Jellyfish Nebula resembles a glowing bell with trailing tentacles — the wreckage of a massive star that detonated 3,000 to 30,000 years ago',
                    ],
                    'conceptual' => [
                        'pt' => 'Seu formato assimétrico conta a história do ambiente ao redor: o lado nordeste encontrou uma nuvem molecular pesada que freou e comprimiu o choque, enquanto o outro lado continuou se expandindo livremente no gás rarefeito',
                        'en' => 'Its lopsided shape records its surroundings: the northeastern edge slammed into a heavy molecular cloud that slowed and compressed the shock, while the opposite side expanded freely into thinner gas',
                    ],
                    'technical' => [
                        'pt' => 'Remanescente de morfologia mista (G189.1+3.0) com ~50′ de extensão angular, abriga a estrela de nêutrons CXOU J061705.3+222127 escapando em alta velocidade com uma nebulosa de vento de pulsar em forma de cometa. É fonte confirmada de raios gama (Fermi-LAT) por aceleração de raios cósmicos',
                        'en' => 'A mixed-morphology remnant (G189.1+3.0) spanning ~50′, hosting the runaway neutron star CXOU J061705.3+222127 trailing a comet-shaped pulsar wind nebula. Confirmed Fermi-LAT gamma-ray source tracing hadronic cosmic-ray acceleration',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'kepler-supernova-remnant',
                'catalog_id' => 'SN 1604',
                'object_type' => CelestialObjectType::SupernovaRemnant,
                'name' => [
                    'pt' => 'Remanescente de Kepler',
                    'en' => 'Kepler’s Supernova Remnant',
                ],
                'tagline' => [
                    'pt' => 'A última supernova da Via Láctea observada a olho nu da Terra, registrada por Johannes Kepler em 1604',
                    'en' => 'The last Milky Way supernova observed with the naked eye from Earth, chronicled by Johannes Kepler in 1604',
                ],
                'constellation' => 'Ophiuchus',
                'ra_deg' => 262.6712,
                'dec_deg' => -21.4864,
                'distance_ly' => 16_300,
                'distance_label' => [
                    'pt' => '~16.300 anos-luz',
                    'en' => '~16,300 light-years',
                ],
                'apparent_magnitude' => 14.0,
                'spectral_class' => 'SNR (Tipo Ia)',
                'physical_metrics' => [
                    'diameter_ly' => 14,
                    'expansion_km_s' => 5_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em outubro de 1604, poucos anos antes da invenção do telescópio, uma estrela explosiva superou Júpiter em brilho em Ofiúco e permaneceu visível por mais de um ano — sendo a última supernova galáctica vista a olho nu até hoje',
                        'en' => 'In October 1604, just years before the telescope’s invention, an exploding star outshone Jupiter in Ophiuchus and stayed visible for over a year — remaining the last naked-eye Milky Way supernova to date',
                    ],
                    'conceptual' => [
                        'pt' => 'Johannes Kepler acompanhou a estrela por meses e publicou o tratado De Stella Nova. Hoje a casca de destroços viaja a milhares de quilômetros por segundo e só revela toda a sua beleza quando combinamos rádio, infravermelho e raios X',
                        'en' => 'Johannes Kepler tracked the star for months in his treatise De Stella Nova. Today its debris shell races outward at thousands of km/s and only reveals its full structure across radio, infrared, and X-rays',
                    ],
                    'technical' => [
                        'pt' => 'Catalogado como G4.5+6.8 (~3′ de diâmetro), situa-se bem acima do plano galáctico (~500 pc) e exibe forte emissão rica em ferro em raios X (Chandra) combinada a um arco norte denso — assinatura de uma supernova Tipo Ia interagindo com material circunstelar ejetado pelo sistema progenitor',
                        'en' => 'Cataloged as G4.5+6.8 (~3′ across), it lies unusually high above the galactic plane (~500 pc) and shows iron-rich Chandra X-ray ejecta colliding with a dense northern bow shock — hallmark of a Type Ia explosion sweeping up circumstellar wind',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── GALÁXIAS (3) ─────────────────────────────────────────────
            [
                'slug' => 'centaurus-a',
                'catalog_id' => 'NGC 5128',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Centaurus A',
                    'en' => 'Centaurus A',
                ],
                'tagline' => [
                    'pt' => 'Uma galáxia elíptica partida ao meio por uma faixa de poeira — e disparando jatos de rádio colossais',
                    'en' => 'A giant elliptical galaxy bisected by a dark dust lane — and firing colossal relativistic radio jets',
                ],
                'constellation' => 'Centaurus',
                'ra_deg' => 201.3651,
                'dec_deg' => -43.0191,
                'distance_ly' => 12_400_000,
                'distance_label' => [
                    'pt' => '~12,4 milhões de anos-luz',
                    'en' => '~12.4 million light-years',
                ],
                'apparent_magnitude' => 6.84,
                'spectral_class' => 'S0 pec · Radiogaláxia',
                'physical_metrics' => [
                    'diameter_ly' => 60_000,
                    'mass_solar' => 1_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Quinta galáxia mais brilhante do céu e joia absoluta do Hemisfério Sul, Centaurus A parece uma esfera luminosa cortada por uma cicatriz escura de poeira — o resultado dramático de uma colisão entre duas galáxias',
                        'en' => 'The fifth-brightest galaxy in the sky and a crown jewel of the Southern Hemisphere, Centaurus A looks like a glowing sphere sliced by a dark scar of dust — the dramatic aftermath of a galactic collision',
                    ],
                    'conceptual' => [
                        'pt' => 'Ela é a radiogaláxia ativa mais próxima da Terra. Na Mesa de Luz, a faixa de poeira que bloqueia o óptico (DSS2) acende no infravermelho (AllWISE), enquanto no rádio emergem lobos de plasma que se estendem por mais de um milhão de anos-luz',
                        'en' => 'It is the closest active radio galaxy to Earth. In the Lightbox, the dust band blocking optical light (DSS2) ignites in infrared (AllWISE), while radio waves uncover plasma lobes spanning over a million light-years',
                    ],
                    'technical' => [
                        'pt' => 'Hospeda um buraco negro supermassivo de ~5,5 × 10⁷ M☉ imageado diretamente pelo Event Horizon Telescope em 2021, revelando um jato colimado com bordas brilhantes em escala sub-parsec. A fusão passada com uma galáxia espiral rica em gás alimenta tanto o núcleo ativo quanto surtos intensos de formação estelar',
                        'en' => 'Hosts a ~5.5 × 10⁷ M☉ supermassive black hole directly resolved by the Event Horizon Telescope in 2021, exposing an edge-brightened collimated jet on sub-parsec scales. Its past merger with a gas-rich spiral fuels both the AGN and vigorous starburst regions',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'm33-triangulum-galaxy',
                'catalog_id' => 'M33',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Galáxia do Triângulo',
                    'en' => 'Triangulum Galaxy',
                ],
                'tagline' => [
                    'pt' => 'A terceira maior integrante do Grupo Local — uma espiral aberta vista quase de frente e repleta de berçários estelares',
                    'en' => 'The third-largest member of the Local Group — a face-on open spiral teeming with star-forming nurseries',
                ],
                'constellation' => 'Triangulum',
                'ra_deg' => 23.4621,
                'dec_deg' => 30.6600,
                'distance_ly' => 2_730_000,
                'distance_label' => [
                    'pt' => '~2,73 milhões de anos-luz',
                    'en' => '~2.73 million light-years',
                ],
                'apparent_magnitude' => 5.72,
                'spectral_class' => 'SA(s)cd',
                'physical_metrics' => [
                    'diameter_ly' => 61_100,
                    'mass_solar' => 50_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Vizinha de Andrômeda e da Via Láctea, M33 é o objeto mais distante visível a olho nu sob céus perfeitamente escuros. Com cerca de 40 bilhões de estrelas, exibe braços espirais frouxos sem barra central',
                        'en' => 'Neighbor to Andromeda and the Milky Way, M33 is the most distant object visible to the naked eye under pristine dark skies. Holding ~40 billion stars, it displays loosely wound spiral arms with no central bar',
                    ],
                    'conceptual' => [
                        'pt' => 'Apesar de ser menor que a Via Láctea, M33 forma estrelas em ritmo mais acelerado por unidade de área — abrigando NGC 604, uma nebulosa gigante quase 40 vezes maior que a Nebulosa de Órion',
                        'en' => 'Though smaller than the Milky Way, M33 forms stars at a higher rate per unit area — hosting NGC 604, a colossal emission nebula nearly 40 times wider than the Orion Nebula',
                    ],
                    'technical' => [
                        'pt' => 'Galáxia espiral pura sem bojo clássico nem evidência de buraco negro supermassivo central (limite superior < 1.500–3.000 M☉). Movimentos próprios medidos pelo Gaia indicam que M33 está provavelmente em sua primeira aproximação com M31',
                        'en' => 'A pure disk spiral lacking a classical bulge or confirmed central supermassive black hole (upper limit < 1,500–3,000 M☉). Gaia proper motions suggest M33 is likely on its first infall toward M31',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'm82-cigar-galaxy',
                'catalog_id' => 'M82',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Galáxia do Charuto',
                    'en' => 'Cigar Galaxy',
                ],
                'tagline' => [
                    'pt' => 'Uma galáxia em frenesi de formação estelar soprando superventos de gás avermelhado para fora do disco',
                    'en' => 'A starburst galaxy in overdrive, blasting superwinds of glowing gas perpendicular to its disk',
                ],
                'constellation' => 'Ursa Major',
                'ra_deg' => 148.9685,
                'dec_deg' => 69.6797,
                'distance_ly' => 11_400_000,
                'distance_label' => [
                    'pt' => '~11,4 milhões de anos-luz',
                    'en' => '~11.4 million light-years',
                ],
                'apparent_magnitude' => 8.41,
                'spectral_class' => 'I0 · Starburst',
                'physical_metrics' => [
                    'diameter_ly' => 37_000,
                    'mass_solar' => 10_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Vista quase de perfil na Ursa Maior, M82 parece um fuso brilhante rasgado por nuvens de poeira — e está fabricando estrelas novas dez vezes mais rápido do que a Via Láctea inteira',
                        'en' => 'Seen nearly edge-on in Ursa Major, M82 looks like a bright spindle torn by dark dust lanes — and it is forging new stars ten times faster than the entire Milky Way',
                    ],
                    'conceptual' => [
                        'pt' => 'Um encontro gravitacional recente com sua vizinha gigante M81 despejou gás no núcleo de M82, desencadeando supernovas em cadeia que sopram plumas de gás quente a milhares de anos-luz acima e abaixo do disco',
                        'en' => 'A recent gravitational encounter with its giant neighbor M81 funneled gas into M82’s core, igniting rapid-fire supernovae that blow plumes of hot gas thousands of light-years above and below its disk',
                    ],
                    'technical' => [
                        'pt' => 'Protótipo de galáxia starburst próxima (~3,5 Mpc), é a galáxia mais brilhante do céu no infravermelho (brilha intensamente no AllWISE e 2MASS) e hospeda o pulsar ultraluminoso M82 X-2, além de mais de cem superaglomerados jovens visíveis no núcleo em rádio e infravermelho',
                        'en' => 'The archetypal nearby starburst galaxy (~3.5 Mpc), it is the brightest infrared galaxy in the sky (blazing in AllWISE and 2MASS) and hosts the ultraluminous X-ray pulsar M82 X-2 alongside over a hundred young super star clusters in its core',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── QUASARES (2) ─────────────────────────────────────────────
            [
                'slug' => 'oj-287',
                'catalog_id' => 'OJ 287',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => 'OJ 287',
                    'en' => 'OJ 287',
                ],
                'tagline' => [
                    'pt' => 'Um blazar dançando com dois buracos negros supermassivos — gerando clarões quase periódicos a cada 12 anos',
                    'en' => 'A blazar hosting a supermassive black hole binary — firing quasi-periodic outbursts every 12 years',
                ],
                'constellation' => 'Cancer',
                'ra_deg' => 133.7036,
                'dec_deg' => 20.1085,
                'distance_ly' => 5_000_000_000,
                'distance_label' => [
                    'pt' => '~5 bilhões de anos-luz',
                    'en' => '~5 billion light-years',
                ],
                'apparent_magnitude' => 15.4,
                'spectral_class' => 'BL Lac (z = 0.306)',
                'physical_metrics' => [
                    'mass_solar' => 18_000_000_000,
                    'luminosity_solar' => 1_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Registrado em chapas fotográficas desde 1888 — muito antes de sabermos o que era um quasar —, OJ 287 dispara clarões duplos espetaculares a cada 12 anos, como um relógio cósmico gigante',
                        'en' => 'Captured on photographic plates since 1888 — long before quasars were even known — OJ 287 fires dramatic double flares roughly every 12 years like a giant cosmic clock',
                    ],
                    'conceptual' => [
                        'pt' => 'A explicação mais aceita é de tirar o fôlego: um buraco negro menor (~150 milhões de Sóis) atravessa duas vezes por órbita o disco de gás em torno de um colosso de ~18 bilhões de Sóis, acendendo uma bola de fogo mais brilhante que um trilhão de estrelas',
                        'en' => 'The leading model is staggering: a smaller black hole (~150 million Suns) punches twice per orbit straight through the accretion disk of an ~18-billion-solar-mass colossus, igniting a fireball brighter than a trillion stars',
                    ],
                    'technical' => [
                        'pt' => 'Blazar tipo BL Lac a z = 0,306 cujo jato aponta quase diretamente para a Terra. A precessão relativística extrema (~39° por órbita) serve de laboratório para testar o teorema “no-hair” da relatividade geral e prever a emissão de ondas gravitacionais de nanohertz',
                        'en' => 'A BL Lacertae blazar at z = 0.306 with its jet aimed nearly straight at Earth. Its extreme relativistic precession (~39° per orbit) serves as a precision test of general relativity’s no-hair theorem and a prime nanohertz gravitational-wave candidate',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'einstein-cross',
                'catalog_id' => 'Q2237+0305',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => 'Cruz de Einstein',
                    'en' => 'Einstein Cross',
                ],
                'tagline' => [
                    'pt' => 'Um único quasar a 8 bilhões de anos-luz multiplicado em quatro imagens perfeitas pela gravidade de uma galáxia à frente',
                    'en' => 'A single quasar 8 billion light-years away split into four crisp images by the gravity of a foreground galaxy',
                ],
                'constellation' => 'Pegasus',
                'ra_deg' => 340.1258,
                'dec_deg' => 3.3586,
                'distance_ly' => 8_000_000_000,
                'distance_label' => [
                    'pt' => '~8 bilhões de anos-luz',
                    'en' => '~8 billion light-years',
                ],
                'apparent_magnitude' => 16.8,
                'spectral_class' => 'QSO Lenteado (z = 1.695)',
                'physical_metrics' => [
                    'mass_solar' => 1_200_000_000,
                    'luminosity_solar' => 5_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Olhando em direção a Pégaso, o telescópio mostra quatro pontinhos brilhantes em forma de trevo em volta do núcleo de uma galáxia espiral — mas todos os quatro são, na verdade, o mesmo quasar visto por quatro caminhos de luz diferentes',
                        'en' => 'Looking toward Pegasus, telescopes reveal four bright pinpoints arranged like a clover around a spiral galaxy’s core — yet all four are actually the exact same quasar seen along four bent paths of light',
                    ],
                    'conceptual' => [
                        'pt' => 'A galáxia espiral em primeiro plano (Lente de Huchra, a apenas ~400 milhões de anos-luz) curva o espaço-tempo como uma lupa cósmica gigante, exatamente como Albert Einstein previu com a Relatividade Geral',
                        'en' => 'The foreground spiral galaxy (Huchra’s Lens, just ~400 million light-years away) warps spacetime like a giant cosmic magnifying glass, exactly as Albert Einstein predicted with General Relativity',
                    ],
                    'technical' => [
                        'pt' => 'Quasar em z = 1,695 alinhado a menos de 0,05″ atrás do bojo da galáxia ZW 2237+030 (z = 0,0394). As quatro imagens ficam separadas por apenas ~1,6″ e variam de brilho independentemente por microlente gravitacional causada por estrelas individuais da galáxia lente',
                        'en' => 'A z = 1.695 quasar aligned within 0.05″ behind the bulge of galaxy ZW 2237+030 (z = 0.0394). The four images span only ~1.6″ and flicker independently due to gravitational microlensing by individual stars inside the lensing galaxy',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── ESTRELA AUSTRAL ICÔNICA (1) ──────────────────────────────
            [
                'slug' => 'canopus',
                'catalog_id' => 'α Car',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Canopus',
                    'en' => 'Canopus',
                ],
                'tagline' => [
                    'pt' => 'A segunda estrela mais brilhante do céu noturno e o farol de orientação favorito das sondas interplanetárias',
                    'en' => 'The second-brightest star in the night sky and the favorite navigation beacon of interplanetary spacecraft',
                ],
                'constellation' => 'Carina',
                'ra_deg' => 95.9880,
                'dec_deg' => -52.6957,
                'distance_ly' => 310,
                'distance_label' => [
                    'pt' => '~310 anos-luz',
                    'en' => '~310 light-years',
                ],
                'apparent_magnitude' => -0.74,
                'spectral_class' => 'A9II',
                'physical_metrics' => [
                    'mass_solar' => 8.0,
                    'radius_solar' => 73.3,
                    'luminosity_solar' => 10_700,
                    'surface_temp_k' => 7_400,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Perdendo em brilho apenas para Sirius, Canopus domina o céu do Hemisfério Sul como um farol branco-amarelado quase solitário — e é tão intrinsecamente luminosa que, mesmo 36 vezes mais distante que Sirius, ainda brilha em magnitude negativa',
                        'en' => 'Second in brightness only to Sirius, Canopus dominates the southern sky as a crisp yellow-white beacon — intrinsically so luminous that, even 36 times farther away than Sirius, it still shines at negative magnitude',
                    ],
                    'conceptual' => [
                        'pt' => 'Por ficar longe do plano da eclíptica e ser muito brilhante, Canopus é usada desde os anos 1960 por sensores estelares de sondas da NASA (como Mariner, Viking e Voyager) para travar sua orientação tridimensional no espaço profundo',
                        'en' => 'Because it sits far from the ecliptic plane and shines intensely, star trackers aboard NASA probes (from Mariner and Viking to Voyager) have used Canopus since the 1960s to lock their 3D attitude in deep space',
                    ],
                    'technical' => [
                        'pt' => 'Gigante luminosa / supergigante branca tipo A9II (ou F0Ib) com raio interferométrico de ~73 R☉ (~0,34 UA) e luminosidade >10.000 L☉. Está na fronteira de massa (~8 M☉) entre terminar como uma rara anã branca de oxigênio-neônio ou explodir como supernova de captura eletrônica',
                        'en' => 'A luminous white bright giant / supergiant (A9II / F0Ib) with an interferometric radius of ~73 R☉ (~0.34 AU) and >10,000 L☉. Sitting near the ~8 M☉ boundary, it could end either as a rare oxygen-neon white dwarf or an electron-capture supernova',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── NEBULOSA EXTRAGALÁCTICA (1) ──────────────────────────────
            [
                'slug' => 'ngc-2070-tarantula-nebula',
                'catalog_id' => 'NGC 2070',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da Tarântula',
                    'en' => 'Tarantula Nebula',
                ],
                'tagline' => [
                    'pt' => 'O berçário estelar mais violento de toda a nossa vizinhança galáctica, brilhando na Grande Nuvem de Magalhães',
                    'en' => 'The fiercest star-forming nursery in our entire galactic neighborhood, blazing inside the Large Magellanic Cloud',
                ],
                'constellation' => 'Dorado',
                'ra_deg' => 84.6767,
                'dec_deg' => -69.1008,
                'distance_ly' => 160_000,
                'distance_label' => [
                    'pt' => '~160.000 anos-luz',
                    'en' => '~160,000 light-years',
                ],
                'apparent_magnitude' => 8.0,
                'spectral_class' => 'Região H II (LMC)',
                'physical_metrics' => [
                    'diameter_ly' => 930,
                    'mass_solar' => 450_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Mesmo localizada em outra galáxia — a Grande Nuvem de Magalhães, a 160 mil anos-luz —, a Nebulosa da Tarântula (30 Doradus) é visível com pequenos binóculos no céu do Sul. Se estivesse à distância da Nebulosa de Órion, cobriria 60 Luas cheias e lançaria sombras na Terra',
                        'en' => 'Even sitting in another galaxy — the Large Magellanic Cloud, 160,000 light-years away — the Tarantula Nebula (30 Doradus) is visible through small binoculars from the South. Placed at the Orion Nebula’s distance, it would span 60 full Moons and cast shadows on Earth',
                    ],
                    'conceptual' => [
                        'pt' => 'Em seu coração pulsa o superaglomerado R136, lar de algumas das estrelas mais pesadas já medidas no Universo (como R136a1, com ~200 massas solares), cujos ventos ferozes esculpem teias gigantes de gás ionizado',
                        'en' => 'At its heart blazes the super star cluster R136, home to some of the heaviest stars ever measured (such as R136a1 at ~200 solar masses), whose ferocious winds sculpt colossal webs of ionized gas',
                    ],
                    'technical' => [
                        'pt' => 'Região H II extragaláctica de ~930 anos-luz de extensão com composição química pobre em metais, análoga às fábricas de estrelas do “meio-dia cósmico” (z ≈ 2). Na periferia da Tarântula ocorreu a célebre supernova SN 1987A, a mais próxima desde 1604',
                        'en' => 'An extragalactic H II complex spanning ~930 light-years with low-metallicity gas resembling star factories at “cosmic noon” (z ≈ 2). Its outskirts hosted the landmark supernova SN 1987A, the closest observed since 1604',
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
