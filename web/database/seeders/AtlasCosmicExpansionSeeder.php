<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Database\Seeder;

class AtlasCosmicExpansionSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $objects = [
            // ── QUASARES (3) ──────────────────────────────────────────────
            [
                'slug' => 'ton-618',
                'catalog_id' => 'TON 618',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => 'TON 618',
                    'en' => 'TON 618',
                ],
                'tagline' => [
                    'pt' => 'Um quasar hiperluminoso alimentado por um dos maiores buracos negros conhecidos do Universo',
                    'en' => 'A hyperluminous quasar powered by one of the largest known black holes in the Universe',
                ],
                'constellation' => 'Canes Venatici',
                'ra_deg' => 187.1040,
                'dec_deg' => 31.4771,
                'distance_ly' => 10_400_000_000,
                'distance_label' => [
                    'pt' => '~10,4 bilhões de anos-luz',
                    'en' => '~10.4 billion light-years',
                ],
                'apparent_magnitude' => 15.9,
                'spectral_class' => 'QSO (z = 2.22)',
                'physical_metrics' => [
                    'mass_solar' => 40_000_000_000,
                    'luminosity_solar' => 140_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'À primeira vista, TON 618 parece apenas um pontinho azulado entre estrelas comuns. Na realidade, é o núcleo ativo de uma galáxia distante brilhando com a luz de 140 trilhões de Sóis — ofuscando completamente sua própria galáxia hospedeira',
                        'en' => 'At first glance, TON 618 looks like a faint bluish dot among ordinary stars. In reality, it is an active galactic nucleus shining with the light of 140 trillion Suns — completely outshining its own host galaxy',
                    ],
                    'conceptual' => [
                        'pt' => 'A luz que chega hoje aos nossos telescópios partiu quando o Universo tinha apenas 3,4 bilhões de anos. Todo esse brilho vem da fricção extrema da matéria girando no disco de acreção antes de cruzar o horizonte de eventos de um buraco negro ultramassivo',
                        'en' => 'The light reaching Earth today left when the Universe was only 3.4 billion years old. All that brilliance comes from extreme friction inside the accretion disk before matter crosses the event horizon of an ultramassive black hole',
                    ],
                    'technical' => [
                        'pt' => 'Com redshift z = 2,219, a largura das linhas de emissão Hβ e C IV indica uma massa central entre 40 e 66 bilhões de M☉ — um raio de Schwarzschild superior a 1.300 UA, dezenas de vezes maior que a órbita de Netuno. É cercado por uma nebulosa de emissão Lyman-alfa com mais de 300 mil anos-luz de extensão',
                        'en' => 'At redshift z = 2.219, broad Hβ and C IV emission lines imply a central mass between 40 and 66 billion M☉ — a Schwarzschild radius exceeding 1,300 AU, dozens of times wider than Neptune’s orbit. It sits inside a Lyman-alpha nebula spanning over 300,000 light-years',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => '3c-273',
                'catalog_id' => '3C 273',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => '3C 273',
                    'en' => '3C 273',
                ],
                'tagline' => [
                    'pt' => 'O primeiro quasar compreendido pela ciência e o mais brilhante no céu da Terra',
                    'en' => 'The first quasar ever understood by science and the optically brightest in Earth’s sky',
                ],
                'constellation' => 'Virgo',
                'ra_deg' => 187.2779,
                'dec_deg' => 2.0524,
                'distance_ly' => 2_443_000_000,
                'distance_label' => [
                    'pt' => '~2,44 bilhões de anos-luz',
                    'en' => '~2.44 billion light-years',
                ],
                'apparent_magnitude' => 12.85,
                'spectral_class' => 'QSO (z = 0.158)',
                'physical_metrics' => [
                    'mass_solar' => 886_000_000,
                    'luminosity_solar' => 4_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Mesmo estando a mais de dois bilhões de anos-luz, 3C 273 é tão luminoso que pode ser observado por telescópios amadores no quintal. Se estivesse à distância da estrela Pólux (~33 anos-luz), brilharia quase tão forte quanto o Sol no céu',
                        'en' => 'Even more than two billion light-years away, 3C 273 is luminous enough to be spotted through backyard amateur telescopes. Placed at the distance of Pollux (~33 light-years), it would shine nearly as brightly as the Sun in our sky',
                    ],
                    'conceptual' => [
                        'pt' => 'Em 1963, Maarten Schmidt decifrou seu espectro estranho e percebeu que eram linhas comuns de hidrogênio fortemente deslocadas para o vermelho pela expansão do Universo — inaugurando o estudo dos núcleos ativos de galáxias',
                        'en' => 'In 1963, Maarten Schmidt decoded its puzzling spectrum and realized it showed ordinary hydrogen lines heavily redshifted by cosmic expansion — launching the study of active galactic nuclei',
                    ],
                    'technical' => [
                        'pt' => 'Fonte de rádio intensa (radio-loud QSO) a z = 0,158, hospeda um buraco negro de ~8,9 × 10⁸ M☉ e ejeta um jato relativístico de ~200 mil anos-luz com movimento superluminal aparente em interferometria VLBI. No mapa NVSS, domina o campo como um farol de rádio puro',
                        'en' => 'A radio-loud quasar at z = 0.158 hosting an ~8.9 × 10⁸ M☉ black hole and launching a ~200,000-light-year relativistic jet exhibiting apparent superluminal motion in VLBI observations. In NVSS radio imagery, it dominates the field as an unmistakable beacon',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => '3c-48',
                'catalog_id' => '3C 48',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => '3C 48',
                    'en' => '3C 48',
                ],
                'tagline' => [
                    'pt' => 'A primeira “estrela de rádio” descoberta — que na verdade era uma galáxia em fusão a 4 bilhões de anos-luz',
                    'en' => 'The first “radio star” ever discovered — actually a merging galaxy 4 billion light-years away',
                ],
                'constellation' => 'Triangulum',
                'ra_deg' => 24.4220,
                'dec_deg' => 33.1598,
                'distance_ly' => 4_000_000_000,
                'distance_label' => [
                    'pt' => '~4 bilhões de anos-luz',
                    'en' => '~4 billion light-years',
                ],
                'apparent_magnitude' => 16.2,
                'spectral_class' => 'QSO (z = 0.367)',
                'physical_metrics' => [
                    'mass_solar' => 1_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Descoberto em 1960 antes mesmo de 3C 273, 3C 48 deixou astrônomos perplexos por três anos: emitia ondas de rádio violentas mas aparecia no óptico como uma estrela azul isolada com um espectro irreconhecível',
                        'en' => 'Discovered in 1960 even before 3C 273, 3C 48 baffled astronomers for three years: it poured out fierce radio waves yet looked in optical images like an isolated blue star with an unrecognizable spectrum',
                    ],
                    'conceptual' => [
                        'pt' => 'Depois que o mistério do redshift foi resolvido, 3C 48 se revelou um quasar em uma galáxia passando por uma colisão violenta, despejando gás fresco no buraco negro central e disparando ondas de formação estelar',
                        'en' => 'Once the redshift puzzle broke open, 3C 48 proved to be a quasar embedded in a violent galaxy merger funneling fresh gas into its central black hole and triggering starburst waves',
                    ],
                    'technical' => [
                        'pt' => 'Quasar compacto de espectro íngreme (CSS) a z = 0,367. Enquanto no DSS2 é um ponto discreto de magnitude 16,2, no NVSS (1,4 GHz) salta como uma fonte de rádio extraordinariamente brilhante graças à emissão síncrotron de seu jato compacto interagindo com o meio interestelar denso',
                        'en' => 'A compact steep-spectrum (CSS) quasar at z = 0.367. Barely a mag 16.2 point in DSS2 optical plates, it flares dramatically in NVSS (1.4 GHz) radio surveys through synchrotron emission from its compact jet plowing into dense interstellar gas',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── BURACO NEGRO (+1) ─────────────────────────────────────────
            [
                'slug' => 'phoenix-a',
                'catalog_id' => 'Phoenix A',
                'object_type' => CelestialObjectType::BlackHole,
                'name' => [
                    'pt' => 'Phoenix A',
                    'en' => 'Phoenix A',
                ],
                'tagline' => [
                    'pt' => 'O colosso central do Aglomerado da Fênix — um buraco negro de ~100 bilhões de massas solares',
                    'en' => 'The central colossus of the Phoenix Cluster — a ~100-billion-solar-mass black hole',
                ],
                'constellation' => 'Phoenix',
                'ra_deg' => 356.1829,
                'dec_deg' => -42.7200,
                'distance_ly' => 5_800_000_000,
                'distance_label' => [
                    'pt' => '~5,8 bilhões de anos-luz',
                    'en' => '~5.8 billion light-years',
                ],
                'apparent_magnitude' => 18.5,
                'spectral_class' => 'BCG / Type-2 QSO (z = 0.596)',
                'physical_metrics' => [
                    'mass_solar' => 100_000_000_000,
                    'schwarzschild_radius_km' => 295_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No coração do Aglomerado de Galáxias da Fênix reside um dos objetos mais extremos já estimados: um buraco negro ultramassivo com massa próxima de 100 bilhões de Sóis — mais massivo que muitas galáxias inteiras',
                        'en' => 'At the heart of the Phoenix Galaxy Cluster sits one of the most extreme objects ever estimated: an ultramassive black hole weighing roughly 100 billion Suns — heavier than many entire galaxies',
                    ],
                    'conceptual' => [
                        'pt' => 'Seu horizonte de eventos teria um diâmetro próximo de 590 bilhões de quilômetros — quase cem vezes a distância do Sol até Plutão. Ainda assim, a galáxia ao redor consegue resfriar gás tão rápido que forma centenas de novas estrelas por ano',
                        'en' => 'Its event horizon would span nearly 590 billion kilometers — almost a hundred times the distance from the Sun to Pluto. Even so, its surrounding galaxy cools gas fast enough to forge hundreds of new stars every year',
                    ],
                    'technical' => [
                        'pt' => 'Localizado na galáxia central (BCG) de SPT-CL J2344−4243 (z = 0,596), Phoenix A abriga um núcleo ativo fortemente obscurecido por poeira (quasar tipo 2) com cavidades gigantes escavadas por jatos no gás quente de raios-X. No infravermelho médio (AllWISE), a poeira aquecida pelo núcleo ativo brilha muito além do que o óptico deixa ver',
                        'en' => 'Hosted in the brightest cluster galaxy of SPT-CL J2344−4243 (z = 0.596), Phoenix A powers a dust-obscured Type-2 quasar carving vast cavities in the surrounding X-ray plasma. In mid-infrared (AllWISE), warm dust heated by the buried AGN shines far beyond its faint optical appearance',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── SISTEMAS ESTELARES (2) ────────────────────────────────────
            [
                'slug' => 'eta-carinae',
                'catalog_id' => 'η Car',
                'object_type' => CelestialObjectType::StarSystem,
                'name' => [
                    'pt' => 'Eta Carinae',
                    'en' => 'Eta Carinae',
                ],
                'tagline' => [
                    'pt' => 'Um sistema binário supermassivo instável cercado pela Nebulosa do Homúnculo',
                    'en' => 'A volatile supermassive binary system wrapped inside the Homunculus Nebula',
                ],
                'constellation' => 'Carina',
                'ra_deg' => 161.2650,
                'dec_deg' => -59.6845,
                'distance_ly' => 7_500,
                'distance_label' => [
                    'pt' => '~7.500 anos-luz',
                    'en' => '~7,500 light-years',
                ],
                'apparent_magnitude' => 4.3,
                'spectral_class' => 'LBV + O-type',
                'physical_metrics' => [
                    'mass_solar' => 130,
                    'luminosity_solar' => 5_000_000,
                    'age_myr' => 3,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na década de 1840, Eta Carinae sofreu a “Grande Erupção” e se tornou temporariamente a segunda estrela mais brilhante do céu inteiro, perdendo apenas para Sirius — sem se destruir completamente',
                        'en' => 'In the 1840s, Eta Carinae underwent the “Great Eruption” and briefly became the second-brightest star in the entire night sky after Sirius — without completely destroying itself',
                    ],
                    'conceptual' => [
                        'pt' => 'Trata-se de um par titânico: uma variável luminosa azul de cerca de 100 massas solares orbitada a cada 5,5 anos por uma companheira azul de ~30 massas solares. A erupção do século XIX lançou mais de 10 massas solares de gás em dois lóbulos bipolares',
                        'en' => 'It is a titanic pair: a ~100-solar-mass luminous blue variable orbited every 5.5 years by a ~30-solar-mass hot companion. Its 19th-century outburst hurled over 10 solar masses of gas into two billowing bipolar lobes',
                    ],
                    'technical' => [
                        'pt' => 'Com luminosidade bolométrica de ~5 × 10⁶ L☉ próxima ao limite de Eddington, o sistema gera ventos estelares em colisão que emitem raios-X duros no periastro. A poeira recém-condensada do Homúnculo absorve quase toda a radiação UV/óptica e a reemite com violência no infravermelho (2MASS e AllWISE)',
                        'en' => 'Radiating ~5 × 10⁶ L☉ near the Eddington limit, the binary drives colliding stellar winds that produce hard X-rays at periastron. Freshly condensed dust in the Homunculus absorbs most UV/optical light and reradiates it fiercely in the infrared (2MASS and AllWISE)',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'alpha-centauri',
                'catalog_id' => 'α Cen',
                'object_type' => CelestialObjectType::StarSystem,
                'name' => [
                    'pt' => 'Alpha Centauri',
                    'en' => 'Alpha Centauri',
                ],
                'tagline' => [
                    'pt' => 'O sistema estelar mais próximo do Sol — um trio gravitacional no céu do hemisfério sul',
                    'en' => 'The closest star system to the Sun — a gravitational trio shining in the southern sky',
                ],
                'constellation' => 'Centaurus',
                'ra_deg' => 219.9021,
                'dec_deg' => -60.8340,
                'distance_ly' => 4.37,
                'distance_label' => [
                    'pt' => '4,37 anos-luz',
                    'en' => '4.37 light-years',
                ],
                'apparent_magnitude' => -0.27,
                'spectral_class' => 'G2V + K1V + M5.5Ve',
                'physical_metrics' => [
                    'mass_solar' => 2.13,
                    'luminosity_solar' => 2.02,
                    'age_myr' => 5_300,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A olho nu, Alpha Centauri (Rigil Kentaurus) parece uma única estrela brilhante apontando para o Cruzeiro do Sul. Pelo telescópio, ela se separa em duas estrelas gêmeas do Sol — acompanhadas à distância pela pequena anã vermelha Proxima Centauri',
                        'en' => 'To the naked eye, Alpha Centauri (Rigil Kentaurus) looks like a single bright star pointing toward the Southern Cross. Through a telescope, it splits into two Sun-like companions — joined farther out by the faint red dwarf Proxima Centauri',
                    ],
                    'conceptual' => [
                        'pt' => 'Alpha Centauri A (pouco maior que o Sol) e B (pouco menor e alaranjada) orbitam uma à outra em 79,9 anos, enquanto Proxima gira bem mais longe e detém o título de estrela mais próxima da Terra (4,24 anos-luz), abrigando o exoplaneta rochoso Proxima b',
                        'en' => 'Alpha Centauri A (slightly larger than the Sun) and B (slightly smaller and warmer orange) orbit each other every 79.9 years, while Proxima circles much farther out as the nearest star to Earth (4.24 light-years), hosting the rocky exoplanet Proxima b',
                    ],
                    'technical' => [
                        'pt' => 'Sistema hierárquico triplo (G2V de 1,08 M☉ + K1V de 0,91 M☉ com semieixo maior de 23,5 UA, mais M5.5Ve de 0,12 M☉ a ~13.000 UA). Sua metalicidade ligeiramente superior à solar (~+0,2 dex) e proximidade fazem dele o alvo prioritário para imageamento direto de exoplanetas temperados',
                        'en' => 'A hierarchical triple system (1.08 M☉ G2V + 0.91 M☉ K1V with a 23.5 AU semi-major axis, plus a 0.12 M☉ M5.5Ve dwarf at ~13,000 AU). Its slightly super-solar metallicity (~+0.2 dex) and proximity make it the premier target for direct imaging of temperate exoplanets',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── NEBULOSAS (+6) ────────────────────────────────────────────
            [
                'slug' => 'ngc-7293-helix-nebula',
                'catalog_id' => 'NGC 7293',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da Hélice',
                    'en' => 'Helix Nebula',
                ],
                'tagline' => [
                    'pt' => 'O “Olho de Deus” em Aquário — uma das nebulosas planetárias mais próximas da Terra',
                    'en' => 'The “Eye of God” in Aquarius — one of the closest planetary nebulae to Earth',
                ],
                'constellation' => 'Aquarius',
                'ra_deg' => 337.4106,
                'dec_deg' => -20.8371,
                'distance_ly' => 655,
                'distance_label' => [
                    'pt' => '~655 anos-luz',
                    'en' => '~655 light-years',
                ],
                'apparent_magnitude' => 7.6,
                'spectral_class' => 'PN (DAO.5)',
                'physical_metrics' => [
                    'diameter_ly' => 5.7,
                    'expansion_km_s' => 31,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Com metade do diâmetro aparente da Lua cheia no céu, a Nebulosa da Hélice mostra o provável destino final do nosso próprio Sol daqui a cinco bilhões de anos: um envelope gasoso brilhante ao redor de uma anã branca ardente',
                        'en' => 'Spanning half the apparent diameter of the full Moon, the Helix Nebula previews the likely fate of our own Sun five billion years from now: a glowing shell of gas around a white-hot dwarf core',
                    ],
                    'conceptual' => [
                        'pt' => 'O formato que lembra um olho humano é na verdade um túnel tridimensional de gás e poeira visto quase de frente. A radiação ultravioleta da anã branca central esculpe milhares de “nós cometários” densos ao longo da borda interna',
                        'en' => 'Its eye-like shape is actually a three-dimensional barrel of gas and dust viewed nearly end-on. Ultraviolet radiation from the central white dwarf carves thousands of dense “cometary knots” along its inner rim',
                    ],
                    'technical' => [
                        'pt' => 'Nebulosa planetária evoluída (~10.600 anos de idade cinemática) iluminada por uma anã branca de ~120.000 K. Enquanto o óptico (DSS2) mostra oxigênio duplamente ionizado no interior e Hα/[N II] na borda, o infravermelho médio (AllWISE) revela o anel de hidrogênio molecular e poeira fria',
                        'en' => 'An evolved planetary nebula (~10,600-year kinematic age) ionized by a ~120,000 K white dwarf. While optical plates (DSS2) trace inner [O III] and outer Hα/[N II], mid-infrared (AllWISE) lights up its ring of molecular hydrogen and cool dust',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-2244-rosette-nebula',
                'catalog_id' => 'NGC 2244',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da Roseta',
                    'en' => 'Rosette Nebula',
                ],
                'tagline' => [
                    'pt' => 'Uma rosa cósmica de 130 anos-luz esculpida pelos ventos de estrelas recém-nascidas',
                    'en' => 'A 130-light-year cosmic rose hollowed out by the winds of newborn stars',
                ],
                'constellation' => 'Monoceros',
                'ra_deg' => 97.9792,
                'dec_deg' => 4.9417,
                'distance_ly' => 5_200,
                'distance_label' => [
                    'pt' => '~5.200 anos-luz',
                    'en' => '~5,200 light-years',
                ],
                'apparent_magnitude' => 4.8,
                'spectral_class' => 'H II + OpC',
                'physical_metrics' => [
                    'diameter_ly' => 130,
                    'mass_solar' => 10_000,
                    'age_myr' => 3,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No centro desta nuvem gigante em forma de flor está o aglomerado aberto NGC 2244: estrelas jovens tão intensas que varreram o gás ao redor, abrindo uma cavidade oca de dezenas de anos-luz',
                        'en' => 'At the center of this giant flower-shaped cloud sits the open cluster NGC 2244: young stars so fierce that they swept the surrounding gas aside, carving a hollow cavity dozens of light-years wide',
                    ],
                    'conceptual' => [
                        'pt' => 'Ao empurrar e comprimir o gás das paredes da cavidade, os ventos dessas estrelas massivas disparam uma nova geração de estrelas nas pétalas avermelhadas da nebulosa',
                        'en' => 'By pushing and compressing gas along the cavity walls, winds from those massive stars trigger a new generation of star birth inside the nebula’s crimson petals',
                    ],
                    'technical' => [
                        'pt' => 'Região H II gigante (~10⁴ M☉ de gás ionizado e molecular) excitada por estrelas de tipo O como HD 46223 e HD 46150. No AllWISE, os filamentos de PAH aquecidos desenham a cavidade com nitidez, enquanto o NVSS capta a emissão térmica livre-livre do plasma ionizado',
                        'en' => 'A giant H II region (~10⁴ M☉ of ionized and molecular gas) excited by O-type stars such as HD 46223 and HD 46150. AllWISE traces glowing PAH filaments along the cavity rim, while NVSS picks up thermal free-free emission from the ionized plasma',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-6960-western-veil',
                'catalog_id' => 'NGC 6960',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa do Véu Oeste',
                    'en' => 'Western Veil Nebula',
                ],
                'tagline' => [
                    'pt' => 'A “Vassoura da Bruxa” — filamentos de choque deixados por uma supernova no Cisne',
                    'en' => 'The “Witch’s Broom” — razor-thin shock filaments left by a supernova in Cygnus',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 311.4083,
                'dec_deg' => 30.7083,
                'distance_ly' => 2_400,
                'distance_label' => [
                    'pt' => '~2.400 anos-luz',
                    'en' => '~2,400 light-years',
                ],
                'apparent_magnitude' => 7.0,
                'spectral_class' => 'SNR filament',
                'physical_metrics' => [
                    'diameter_ly' => 110,
                    'expansion_km_s' => 170,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Cruzada visualmente pela estrela brilhante 52 Cygni (que na verdade está bem mais perto da Terra), NGC 6960 forma a borda ocidental da gigantesca Nebulosa do Véu',
                        'en' => 'Photobombed by the bright foreground star 52 Cygni (actually much closer to Earth), NGC 6960 forms the western edge of the sweeping Veil Nebula complex',
                    ],
                    'conceptual' => [
                        'pt' => 'Há cerca de 10 a 20 mil anos, uma estrela cerca de 20 vezes mais massiva que o Sol explodiu ali. Sua onda de choque ainda se expande pelo espaço, esquentando e iluminando nuvens de gás interestelar como lençóis translúcidos',
                        'en' => 'Roughly 10,000 to 20,000 years ago, a star about 20 times as massive as the Sun exploded here. Its blast wave still plows through space, heating and lighting interstellar clouds into gossamer sheets',
                    ],
                    'technical' => [
                        'pt' => 'Porção oeste do Loop do Cisne (Cygnus Loop). Os filamentos finíssimos são frentes de choque radiativas vistas de perfil onde o gás pós-choque resfria emitindo linhas de [O III], Hα e [S II]. Em rádio (NVSS), a emissão síncrotron acompanha os arcos onde o campo magnético interestelar foi comprimido',
                        'en' => 'Western arc of the Cygnus Loop supernova remnant. Its delicate threads are radiative shock fronts viewed edge-on where post-shock gas cools via [O III], Hα, and [S II] lines. In NVSS radio maps, synchrotron emission traces arcs of compressed interstellar magnetic fields',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-6543-cats-eye-nebula',
                'catalog_id' => 'NGC 6543',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa Olho de Gato',
                    'en' => 'Cat’s Eye Nebula',
                ],
                'tagline' => [
                    'pt' => 'Onze anéis concêntricos e jatos simétricos de uma das nebulosas planetárias mais complexas já vistas',
                    'en' => 'Eleven concentric rings and symmetric jets in one of the most intricate planetary nebulae known',
                ],
                'constellation' => 'Draco',
                'ra_deg' => 269.6393,
                'dec_deg' => 66.6332,
                'distance_ly' => 3_300,
                'distance_label' => [
                    'pt' => '~3.300 anos-luz',
                    'en' => '~3,300 light-years',
                ],
                'apparent_magnitude' => 8.1,
                'spectral_class' => 'PN (Of-WR)',
                'physical_metrics' => [
                    'diameter_ly' => 0.4,
                    'surface_temp_k' => 80_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Primeira nebulosa planetária a ter seu espectro analisado em 1864 (provando que nebulosas eram gás e não estrelas não resolvidas), o Olho de Gato exibe uma arquitetura de laços, nós e cascas que parece esculpida à mão',
                        'en' => 'The first planetary nebula ever studied spectroscopically in 1864 (proving nebulae are gas rather than unresolved stars), the Cat’s Eye displays an intricate weave of loops, knots, and shells',
                    ],
                    'conceptual' => [
                        'pt' => 'Ao redor do núcleo jovem (~1.000 anos), a estrela moribunda ejetou pelo menos onze cascas esféricas de poeira em pulsos regulares a cada ~1.500 anos antes de formar a nebulosa interna brilhante',
                        'en' => 'Around its young (~1,000-year-old) core, the dying star expelled at least eleven spherical dust shells in regular pulses every ~1,500 years before sculpting the bright inner nebula',
                    ],
                    'technical' => [
                        'pt' => 'Estrela central Wolf-Rayet/Of de ~80.000 K e 10.000 L☉ com vento estelar rápido (~1.900 km/s) que infla uma bolha de plasma quente emissora de raios-X suaves. A simetria pontual dos jatos sugere fortemente a influência gravitacional de uma estrela companheira binária ainda oculta',
                        'en' => 'A ~80,000 K, 10,000 L☉ Wolf-Rayet/Of central star driving a fast (~1,900 km/s) wind that inflates a soft-X-ray hot bubble. The point-symmetric jets strongly suggest gravitational sculpting by an unseen binary companion',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-6302-butterfly-nebula',
                'catalog_id' => 'NGC 6302',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa da Borboleta',
                    'en' => 'Butterfly Nebula',
                ],
                'tagline' => [
                    'pt' => 'Asas de gás lançadas a quase um milhão de km/h por uma das estrelas centrais mais quentes da galáxia',
                    'en' => 'Wings of gas hurled at nearly a million km/h by one of the hottest central stars in the galaxy',
                ],
                'constellation' => 'Scorpius',
                'ra_deg' => 258.4342,
                'dec_deg' => -37.1044,
                'distance_ly' => 3_400,
                'distance_label' => [
                    'pt' => '~3.400 anos-luz',
                    'en' => '~3,400 light-years',
                ],
                'apparent_magnitude' => 9.6,
                'spectral_class' => 'Bipolar PN',
                'physical_metrics' => [
                    'diameter_ly' => 3,
                    'surface_temp_k' => 250_000,
                    'expansion_km_s' => 600,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Apelidada de Nebulosa da Borboleta (ou Nebulosa do Inseto), NGC 6302 abre duas asas incandescentes de três anos-luz de envergadura, separadas por uma cintura escura e espessa de poeira',
                        'en' => 'Nicknamed the Butterfly (or Bug) Nebula, NGC 6302 spreads two incandescent wings three light-years wide, pinched at the waist by a thick dark lane of dust',
                    ],
                    'conceptual' => [
                        'pt' => 'Escondida atrás desse cinturão de poeira está uma anã branca recém-exposta cuja superfície ultrapassa 250.000 °C — mais de quarenta vezes mais quente que a superfície do Sol — irradiando quase toda sua energia no ultravioleta extremo',
                        'en' => 'Hidden behind that dusty waist lies a newly exposed white dwarf exceeding 250,000 °C — over forty times hotter than the Sun’s surface — pouring almost all its energy into extreme ultraviolet light',
                    ],
                    'technical' => [
                        'pt' => 'Nebulosa planetária bipolar de altíssima excitação (linhas de [Ne V], [Si VI] e ferro altamente ionizado), oriunda de uma progenitora de ~5 M☉. O toro equatorial massivo (~2 M☉ de poeira cristalina de silicatos e hidrocarbonetos) brilha intensamente no AllWISE e canaliza os fluxos bipolares supersônicos',
                        'en' => 'A high-excitation bipolar planetary nebula (showing [Ne V], [Si VI], and highly ionized iron) descended from a ~5 M☉ progenitor. Its massive equatorial torus (~2 M☉ of crystalline silicates and hydrocarbons) blazes in AllWISE and collimates the supersonic bipolar outflows',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'ngc-3372-carina-nebula',
                'catalog_id' => 'NGC 3372',
                'object_type' => CelestialObjectType::Nebula,
                'name' => [
                    'pt' => 'Nebulosa de Carina',
                    'en' => 'Carina Nebula',
                ],
                'tagline' => [
                    'pt' => 'Um dos maiores e mais violentos berçários estelares da Via Láctea — lar de Eta Carinae',
                    'en' => 'One of the largest and most turbulent star-forming nurseries in the Milky Way — home to Eta Carinae',
                ],
                'constellation' => 'Carina',
                'ra_deg' => 161.2854,
                'dec_deg' => -59.8678,
                'distance_ly' => 8_500,
                'distance_label' => [
                    'pt' => '~8.500 anos-luz',
                    'en' => '~8,500 light-years',
                ],
                'apparent_magnitude' => 1.0,
                'spectral_class' => 'H II region',
                'physical_metrics' => [
                    'diameter_ly' => 300,
                    'mass_solar' => 900_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Quatro vezes maior e ainda mais brilhante que a famosa Nebulosa de Órion, a Nebulosa de Carina domina o céu do hemisfério sul como uma nuvem visível a olho nu repleta de pilares de poeira e estrelas monstruosas',
                        'en' => 'Four times wider and even brighter than the famous Orion Nebula, the Carina Nebula dominates the southern sky as a naked-eye cloud packed with towering dust pillars and monster stars',
                    ],
                    'conceptual' => [
                        'pt' => 'Em seu interior convivem dezenas de estrelas das mais massivas e quentes da galáxia — incluindo o sistema Eta Carinae e os aglomerados Trumpler 14 e 16 — esculpindo montanhas de gás como os “Penhascos Cósmicos” revelados pelo James Webb',
                        'en' => 'Inside it live dozens of the hottest, heaviest stars in our galaxy — including Eta Carinae and the Trumpler 14 and 16 clusters — sculpting cliffs of gas like the “Cosmic Cliffs” revealed by James Webb',
                    ],
                    'technical' => [
                        'pt' => 'Complexo gigante de nuvens moleculares e regiões H II no braço espiral de Carina–Sagitário (~9 × 10⁵ M☉). Comparar DSS2 com 2MASS e AllWISE expõe a transição entre a poeira opaca da Nebulosa da Fechadura (Keyhole) e os aglomerados jovens ocultos dentro das frentes de fotoevaporação',
                        'en' => 'A giant molecular cloud and H II complex in the Carina–Sagittarius spiral arm (~9 × 10⁵ M☉). Comparing DSS2 with 2MASS and AllWISE reveals the transition from opaque dust lanes in the Keyhole Nebula to young clusters embedded inside photoevaporating fronts',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── GALÁXIAS (+2) ─────────────────────────────────────────────
            [
                'slug' => 'm104-sombrero-galaxy',
                'catalog_id' => 'M104',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Galáxia do Sombreiro',
                    'en' => 'Sombrero Galaxy',
                ],
                'tagline' => [
                    'pt' => 'Um bojo luminoso imenso cortado por um anel simétrico de poeira escura visto quase de perfil',
                    'en' => 'A vast glowing bulge sliced by a razor-sharp ring of dark dust seen nearly edge-on',
                ],
                'constellation' => 'Virgo',
                'ra_deg' => 189.9976,
                'dec_deg' => -11.6231,
                'distance_ly' => 31_100_000,
                'distance_label' => [
                    'pt' => '~31,1 milhões de anos-luz',
                    'en' => '~31.1 million light-years',
                ],
                'apparent_magnitude' => 8.0,
                'spectral_class' => 'SA(s)a',
                'physical_metrics' => [
                    'diameter_ly' => 49_000,
                    'mass_solar' => 800_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Inclinada a apenas 6 graus da linha de visão da Terra, M104 lembra um chapéu mexicano flutuando na fronteira entre Virgem e Corvo — combinando um halo esférico brilhante com um disco de poeira bem recortado',
                        'en' => 'Tilted just 6 degrees from our line of sight, M104 resembles a wide-brimmed hat floating on the border of Virgo and Corvus — uniting a bright spherical halo with a sharply etched dust disk',
                    ],
                    'conceptual' => [
                        'pt' => 'Ao redor de seu bojo orbitam cerca de 2.000 aglomerados globulares — dez vezes mais do que na Via Láctea — e no núcleo reside um buraco negro supermassivo de aproximadamente um bilhão de massas solares',
                        'en' => 'Nearly 2,000 globular clusters orbit its bulge — ten times as many as in the Milky Way — while its core harbors a supermassive black hole weighing roughly one billion Suns',
                    ],
                    'technical' => [
                        'pt' => 'Galáxia espiral/lenticular híbrida SA(s)a com núcleo LINER de baixa luminosidade. Enquanto o óptico (DSS2) mostra o anel de poeira em absorção escura, o infravermelho médio (AllWISE) inverte o contraste: a poeira do anel brilha intensamente revelando a geometria limpa do disco',
                        'en' => 'A hybrid SA(s)a spiral/lenticular galaxy with a low-luminosity LINER nucleus. Where optical plates (DSS2) show the dust lane in dark silhouette, mid-infrared (AllWISE) flips the contrast, lighting up the smooth ring of warm dust',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'cygnus-a',
                'catalog_id' => '3C 405',
                'object_type' => CelestialObjectType::Galaxy,
                'name' => [
                    'pt' => 'Cygnus A',
                    'en' => 'Cygnus A',
                ],
                'tagline' => [
                    'pt' => 'Uma das fontes de rádio mais intensas de todo o céu — movida por dois jatos relativísticos gigantes',
                    'en' => 'One of the brightest radio sources in the entire sky — driven by twin giant relativistic jets',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 299.8682,
                'dec_deg' => 40.7339,
                'distance_ly' => 760_000_000,
                'distance_label' => [
                    'pt' => '~760 milhões de anos-luz',
                    'en' => '~760 million light-years',
                ],
                'apparent_magnitude' => 15.1,
                'spectral_class' => 'FR II Radio Galaxy',
                'physical_metrics' => [
                    'diameter_ly' => 500_000,
                    'mass_solar' => 2_500_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No óptico, Cygnus A parece uma galáxia elíptica modesta e apagada. Mas troque para a banda de rádio (NVSS) e ela explode na tela: é o arquétipo das radiogaláxias, emitindo milhões de vezes mais energia em rádio que a Via Láctea',
                        'en' => 'In optical light, Cygnus A looks like a modest, faint elliptical galaxy. Switch to the radio band (NVSS) and it erupts across the frame: it is the archetype of radio galaxies, pouring out millions of times more radio power than the Milky Way',
                    ],
                    'conceptual' => [
                        'pt' => 'Um buraco negro supermassivo de 2,5 bilhões de massas solares no centro dispara dois feixes estreitos de partículas quase à velocidade da luz, que percorrem centenas de milhares de anos-luz até inflar dois lóbulos gigantes de rádio',
                        'en' => 'A 2.5-billion-solar-mass black hole at its core fires twin narrow beams of particles at nearly the speed of light, stretching hundreds of thousands of light-years to inflate two colossal radio lobes',
                    ],
                    'technical' => [
                        'pt' => 'Radiogaláxia Fanaroff-Riley Tipo II (FR II) a z = 0,056 com dois “hot spots” brilhantes nas extremidades dos jatos onde o plasma relativístico colide com o gás quente do aglomerado. É um dos melhores exemplos didáticos do Atlas de por que a astronomia precisa de múltiplas faixas espectrais',
                        'en' => 'A Fanaroff-Riley Type II (FR II) radio galaxy at z = 0.056 featuring twin bright hot spots where relativistic plasma slams into the hot intracluster medium. It is one of the Atlas’s clearest demonstrations of why astronomy depends on multi-wavelength observation',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── ESTRELAS (+11) ────────────────────────────────────────────
            [
                'slug' => 'sun',
                'catalog_id' => 'Sol',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'O Sol',
                    'en' => 'The Sun',
                ],
                'tagline' => [
                    'pt' => 'Nossa estrela anã amarela — a régua de massa, raio e luminosidade de toda a astrofísica',
                    'en' => 'Our yellow dwarf star — the benchmark of mass, radius, and luminosity for all of astrophysics',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000158,
                'distance_label' => [
                    'pt' => '1 UA · 8,3 min-luz',
                    'en' => '1 AU · 8.3 light-min',
                ],
                'apparent_magnitude' => -26.74,
                'spectral_class' => 'G2V',
                'physical_metrics' => [
                    'mass_solar' => 1,
                    'radius_solar' => 1,
                    'surface_temp_k' => 5_778,
                    'luminosity_solar' => 1,
                    'age_myr' => 4_600,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Concentrando 99,86% de toda a massa do Sistema Solar, o Sol é a única estrela cuja superfície, atmosfera magnética e erupções podemos acompanhar em alta resolução todos os dias',
                        'en' => 'Holding 99.86% of the Solar System’s mass, the Sun is the only star whose surface, magnetic atmosphere, and eruptions we can watch unfold in high resolution every single day',
                    ],
                    'conceptual' => [
                        'pt' => 'A cada segundo, seu núcleo a 15 milhões de graus converte cerca de 600 milhões de toneladas de hidrogênio em hélio. A luz gerada leva dezenas de milhares de anos para vencer o interior denso, mas só 8 minutos e 20 segundos da fotosfera até a Terra',
                        'en' => 'Every second, its 15-million-degree core fuses roughly 600 million tons of hydrogen into helium. Photons take tens of thousands of years to escape the dense interior, yet just 8 minutes and 20 seconds from the photosphere to Earth',
                    ],
                    'technical' => [
                        'pt' => 'Estrela de sequência principal G2V com 4,6 bilhões de anos (metade de sua vida útil na sequência principal). Observada pelo Solar Dynamics Observatory (SDO) da NASA, a fotosfera óptica (HMI, ~5.778 K) revela manchas solares, enquanto canais no ultravioleta extremo (AIA 304 Å, 171 Å e 94 Å) mapeiam a cromosfera e arcos coronais acima de 6 milhões de Kelvin',
                        'en' => 'A 4.6-billion-year-old G2V main-sequence star halfway through core hydrogen burning. Observed by NASA’s Solar Dynamics Observatory (SDO), the optical photosphere (HMI, ~5,778 K) reveals sunspots, while extreme-UV channels (AIA 304 Å, 171 Å, and 94 Å) map the chromosphere and coronal loops above 6 million Kelvin',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'sirius',
                'catalog_id' => 'α CMa',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Sirius',
                    'en' => 'Sirius',
                ],
                'tagline' => [
                    'pt' => 'A estrela mais brilhante do céu noturno — um par branco-azulado com uma anã branca escondida',
                    'en' => 'The brightest star in Earth’s night sky — a blue-white beacon hiding a dense white dwarf',
                ],
                'constellation' => 'Canis Major',
                'ra_deg' => 101.2872,
                'dec_deg' => -16.7161,
                'distance_ly' => 8.6,
                'distance_label' => [
                    'pt' => '8,6 anos-luz',
                    'en' => '8.6 light-years',
                ],
                'apparent_magnitude' => -1.46,
                'spectral_class' => 'A1V + DA2',
                'physical_metrics' => [
                    'mass_solar' => 2.06,
                    'radius_solar' => 1.71,
                    'surface_temp_k' => 9_940,
                    'luminosity_solar' => 25.4,
                    'age_myr' => 242,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Nenhuma outra estrela no céu noturno compete com Sirius: ela brilha quase o dobro de Canopus, a segunda colocada, graças à combinação de ser 25 vezes mais luminosa que o Sol e estar a apenas 8,6 anos-luz daqui',
                        'en' => 'No other star in the night sky rivals Sirius: it shines nearly twice as brightly as runner-up Canopus by combining 25 times the Sun’s luminosity with a close distance of just 8.6 light-years',
                    ],
                    'conceptual' => [
                        'pt' => 'Ao redor da brilhante Sirius A orbita Sirius B, uma anã branca com a massa inteira do Sol comprimida no tamanho da Terra — a primeira anã branca já descoberta, prevista primeiro pelo “bamboleio” gravitacional de Sirius A',
                        'en' => 'Orbiting dazzling Sirius A is Sirius B, a white dwarf packing an entire Sun’s mass into an Earth-sized sphere — the first white dwarf ever discovered, predicted first from Sirius A’s gravitational wobble',
                    ],
                    'technical' => [
                        'pt' => 'Binária visual (período de 50,13 anos): Sirius A (A1V, 2,06 M☉, T_eff ≈ 9.940 K) e Sirius B (DA2, 1,02 M☉, T_eff ≈ 25.200 K). A medição do desvio gravitacional para o vermelho na luz de Sirius B foi um dos primeiros testes observacionais da Relatividade Geral',
                        'en' => 'A 50.13-year visual binary: Sirius A (A1V, 2.06 M☉, T_eff ≈ 9,940 K) and Sirius B (DA2, 1.02 M☉, T_eff ≈ 25,200 K). Measuring the gravitational redshift of Sirius B provided one of the earliest observational tests of General Relativity',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'rigel',
                'catalog_id' => 'β Ori',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Rigel',
                    'en' => 'Rigel',
                ],
                'tagline' => [
                    'pt' => 'A supergigante azul que marca o pé de Órion — 120 mil vezes mais luminosa que o Sol',
                    'en' => 'The blazing blue supergiant at Orion’s foot — 120,000 times more luminous than the Sun',
                ],
                'constellation' => 'Orion',
                'ra_deg' => 78.6345,
                'dec_deg' => -8.2016,
                'distance_ly' => 863,
                'distance_label' => [
                    'pt' => '~863 anos-luz',
                    'en' => '~863 light-years',
                ],
                'apparent_magnitude' => 0.13,
                'spectral_class' => 'B8Ia',
                'physical_metrics' => [
                    'mass_solar' => 21,
                    'radius_solar' => 79,
                    'surface_temp_k' => 12_100,
                    'luminosity_solar' => 120_000,
                    'age_myr' => 8,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Mesmo recebendo a letra Beta de Órion, Rigel geralmente supera Betelgeuse em brilho aparente. Sua luz azul-branca intensa ilumina até a Nebulosa Cabeça de Bruxa (IC 2118), a dezenas de anos-luz de distância',
                        'en' => 'Despite carrying Orion’s Beta designation, Rigel usually outshines Betelgeuse in apparent brightness. Its fierce blue-white glare even lights up the Witch Head Nebula (IC 2118) dozens of light-years away',
                    ],
                    'conceptual' => [
                        'pt' => 'Com apenas ~8 milhões de anos, Rigel já esgotou o hidrogênio de seu núcleo e caminha rapidamente rumo à fase de supergigante vermelha — e, nos próximos milhões de anos, a uma explosão de supernova tipo II',
                        'en' => 'At just ~8 million years old, Rigel has already exhausted core hydrogen and is hurtling toward a red supergiant phase — and, within a few million years, a Type II supernova explosion',
                    ],
                    'technical' => [
                        'pt' => 'Supergigante azul B8Ia (~21 M☉, ~79 R☉) acompanhada por um subsistema estelar múltiplo (Rigel Ba, Bb e C). Apresenta pulsações não-radiais do tipo α Cygni e vento estelar denso que remove continuamente massa de sua atmosfera',
                        'en' => 'A B8Ia blue supergiant (~21 M☉, ~79 R☉) accompanied by a multiple stellar subsystem (Rigel Ba, Bb, and C). It exhibits α Cygni non-radial pulsations and a dense stellar wind steadily shedding atmospheric mass',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'bellatrix',
                'catalog_id' => 'γ Ori',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Bellatrix',
                    'en' => 'Bellatrix',
                ],
                'tagline' => [
                    'pt' => 'A “Estrela Amazona” no ombro esquerdo de Órion — gigante azul a 250 anos-luz',
                    'en' => 'The “Amazon Star” on Orion’s left shoulder — a hot blue giant 250 light-years away',
                ],
                'constellation' => 'Orion',
                'ra_deg' => 81.2828,
                'dec_deg' => 6.3497,
                'distance_ly' => 250,
                'distance_label' => [
                    'pt' => '~250 anos-luz',
                    'en' => '~250 light-years',
                ],
                'apparent_magnitude' => 1.64,
                'spectral_class' => 'B2III',
                'physical_metrics' => [
                    'mass_solar' => 8.6,
                    'radius_solar' => 5.75,
                    'surface_temp_k' => 22_000,
                    'luminosity_solar' => 9_211,
                    'age_myr' => 25,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Formando o ombro oeste do caçador Órion em frente a Betelgeuse, Bellatrix brilha com uma cor azul-gelo marcante — tão quente que grande parte da sua radiação sai no ultravioleta',
                        'en' => 'Marking Orion’s western shoulder opposite Betelgeuse, Bellatrix shines with an icy blue hue — so hot that much of its radiation pours out in the ultraviolet',
                    ],
                    'conceptual' => [
                        'pt' => 'Embora pareça fazer parte da mesma família distante do Cinturão de Órion, Bellatrix está muito mais perto da Terra (~250 anos-luz) e serviu durante décadas como estrela padrão de calibração de brilho',
                        'en' => 'Although it appears to belong to the distant Orion Belt association, Bellatrix lies much closer to Earth (~250 light-years) and served for decades as a photometric brightness standard',
                    ],
                    'technical' => [
                        'pt' => 'Gigante azul B2III de 8,6 M☉ e temperatura efetiva de ~22.000 K. Está exatamente na fronteira de massa entre terminar a vida como uma anã branca massiva de oxigênio–neônio ou colapsar em supernova de captura eletrônica',
                        'en' => 'An 8.6 M☉ B2III blue giant with an effective temperature of ~22,000 K. It sits right on the mass boundary between ending its life as a massive oxygen–neon white dwarf or triggering an electron-capture supernova',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'vega',
                'catalog_id' => 'α Lyr',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Vega',
                    'en' => 'Vega',
                ],
                'tagline' => [
                    'pt' => 'A estrela de referência da magnitude zero — achatada pela rotação ultrarrápida e cercada por poeira',
                    'en' => 'The zero-magnitude benchmark star — flattened by rapid spin and ringed by a debris disk',
                ],
                'constellation' => 'Lyra',
                'ra_deg' => 279.2347,
                'dec_deg' => 38.7837,
                'distance_ly' => 25.04,
                'distance_label' => [
                    'pt' => '25 anos-luz',
                    'en' => '25 light-years',
                ],
                'apparent_magnitude' => 0.03,
                'spectral_class' => 'A0Va',
                'physical_metrics' => [
                    'mass_solar' => 2.13,
                    'radius_solar' => 2.36,
                    'surface_temp_k' => 9_602,
                    'luminosity_solar' => 40.1,
                    'age_myr' => 455,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Primeira estrela além do Sol a ser fotografada (em 1850) e estrela polar do norte daqui a 12 mil anos devido à precessão da Terra, Vega definiu por mais de um século o ponto zero da escala de magnitude',
                        'en' => 'The first star beyond the Sun ever photographed (in 1850) and Earth’s future northern pole star in 12,000 years due to precession, Vega defined the zero point of the magnitude scale for over a century',
                    ],
                    'conceptual' => [
                        'pt' => 'Vega gira tão rápido — uma volta completa em apenas 12,5 horas — que seu equador é quase 20% mais largo e 2.300 °C mais frio que seus polos, e nós a observamos quase perfeitamente pelo polo',
                        'en' => 'Vega spins so fast — one full rotation in just 12.5 hours — that its equator bulges nearly 20% wider and sits 2,300 °C cooler than its poles, and we happen to view it almost pole-on',
                    ],
                    'technical' => [
                        'pt' => 'Estrela A0Va (~2,13 M☉) rotacionando a ~88% de sua velocidade crítica de ruptura (efeito de escurecimento gravitacional de von Zeipel). Exibe excesso infravermelho marcante devido a um disco de detritos empoeirado análogo ao Cinturão de Kuiper',
                        'en' => 'An A0Va star (~2.13 M☉) spinning at ~88% of its breakup velocity (von Zeipel gravity darkening). It displays a prominent infrared excess generated by a dusty debris disk analogous to our Kuiper Belt',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'arcturus',
                'catalog_id' => 'α Boo',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Arcturus',
                    'en' => 'Arcturus',
                ],
                'tagline' => [
                    'pt' => 'Uma gigante alaranjada antiga vinda do halo galáctico — a estrela mais brilhante do hemisfério norte',
                    'en' => 'An ancient orange giant plunging through our disk — the brightest star in the northern sky',
                ],
                'constellation' => 'Boötes',
                'ra_deg' => 213.9153,
                'dec_deg' => 19.1824,
                'distance_ly' => 36.7,
                'distance_label' => [
                    'pt' => '36,7 anos-luz',
                    'en' => '36.7 light-years',
                ],
                'apparent_magnitude' => -0.05,
                'spectral_class' => 'K1.5III',
                'physical_metrics' => [
                    'mass_solar' => 1.08,
                    'radius_solar' => 25.4,
                    'surface_temp_k' => 4_286,
                    'luminosity_solar' => 170,
                    'age_myr' => 7_100,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Quarta estrela mais brilhante do céu inteiro, Arcturus tem praticamente a mesma massa que o Sol — mas já envelheceu, inflou até 25 vezes o raio solar e brilha 170 vezes mais forte em tons dourado-alaranjados',
                        'en' => 'The fourth-brightest star in the entire night sky, Arcturus has nearly the same mass as the Sun — yet it has aged, swollen to 25 solar radii, and now shines 170 times brighter in warm orange-gold',
                    ],
                    'conceptual' => [
                        'pt' => 'Arcturus é uma visitante de fora do disco da Via Láctea: ela atravessa nossa vizinhança em uma órbita muito inclinada a ~122 km/s, provavelmente herdada de uma antiga galáxia anã absorvida pela Via Láctea há bilhões de anos',
                        'en' => 'Arcturus is a visitor from outside the Milky Way’s thin disk: it plunges past our neighborhood on a steep orbit at ~122 km/s, likely inherited from an ancient dwarf galaxy merged into ours billions of years ago',
                    ],
                    'technical' => [
                        'pt' => 'Gigante vermelha K1.5III pobre em ferro ([Fe/H] ≈ −0,52) mas enriquecida em elementos-α, assinatura química típica do disco espesso e da corrente estelar de Arcturus. É o melhor vislumbre próximo de como o Sol ficará em sua fase de ramo das gigantes',
                        'en' => 'An iron-poor ([Fe/H] ≈ −0.52), α-enhanced K1.5III red giant — the chemical signature of the thick disk and Arcturus stream. It offers our clearest nearby preview of the Sun’s red-giant branch phase',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'antares',
                'catalog_id' => 'α Sco',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Antares',
                    'en' => 'Antares',
                ],
                'tagline' => [
                    'pt' => 'O coração rubro de Escorpião — uma supergigante vermelha que rivaliza com Marte em cor',
                    'en' => 'The crimson heart of Scorpius — a red supergiant rivaling Mars in color',
                ],
                'constellation' => 'Scorpius',
                'ra_deg' => 247.3519,
                'dec_deg' => -26.4320,
                'distance_ly' => 550,
                'distance_label' => [
                    'pt' => '~550 anos-luz',
                    'en' => '~550 light-years',
                ],
                'apparent_magnitude' => 0.96,
                'spectral_class' => 'M1.5Iab + B2.5V',
                'physical_metrics' => [
                    'mass_solar' => 12,
                    'radius_solar' => 680,
                    'surface_temp_k' => 3_660,
                    'luminosity_solar' => 75_900,
                    'age_myr' => 11,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Seu nome grego significa literalmente “rival de Ares (Marte)”: quando o planeta vermelho passa pela constelação de Escorpião, ambos brilham lado a lado no mesmo tom avermelhado intenso',
                        'en' => 'Its Greek name literally means “rival of Ares (Mars)”: whenever the red planet passes through Scorpius, the two shine side by side in the same fierce crimson hue',
                    ],
                    'conceptual' => [
                        'pt' => 'Colocada no centro do Sistema Solar, a superfície de Antares engoliria Mercúrio, Vênus, Terra e Marte, avançando pelo cinturão de asteroides. Ao seu lado orbita Antares B, uma estrela azul-esbranquiçada quente que parece esverdeada pelo contraste',
                        'en' => 'Placed at the center of our Solar System, Antares would swallow Mercury, Venus, Earth, and Mars, reaching into the asteroid belt. Beside it orbits Antares B, a hot blue-white star that looks greenish by color contrast',
                    ],
                    'technical' => [
                        'pt' => 'Supergigante vermelha M1.5Iab (~680 R☉) pertencente à associação OB Escorpião–Centauro. Foi a primeira estrela além do Sol a ter o movimento de células convectivas gigantes mapeado diretamente em sua atmosfera pelo interferômetro VLTI do ESO',
                        'en' => 'An M1.5Iab red supergiant (~680 R☉) in the Scorpius–Centaurus OB association. It was the first star besides the Sun to have giant atmospheric convective cells directly velocity-mapped by ESO’s VLTI interferometer',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'polaris',
                'catalog_id' => 'α UMi',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Polaris',
                    'en' => 'Polaris',
                ],
                'tagline' => [
                    'pt' => 'A Estrela do Norte — uma supergigante amarela pulsante alinhada ao eixo de rotação da Terra',
                    'en' => 'The North Star — a pulsating yellow supergiant aligned with Earth’s spin axis',
                ],
                'constellation' => 'Ursa Minor',
                'ra_deg' => 37.9546,
                'dec_deg' => 89.2641,
                'distance_ly' => 433,
                'distance_label' => [
                    'pt' => '~433 anos-luz',
                    'en' => '~433 light-years',
                ],
                'apparent_magnitude' => 1.98,
                'spectral_class' => 'F7Ib',
                'physical_metrics' => [
                    'mass_solar' => 5.4,
                    'radius_solar' => 37.5,
                    'surface_temp_k' => 6_015,
                    'luminosity_solar' => 1_260,
                    'age_myr' => 70,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Apesar da fama, Polaris não é nem de longe a estrela mais brilhante do céu (ocupa o 48º lugar). Seu valor histórico vem de estar a menos de 1 grau do Polo Norte Celeste, servindo de bússola natural para navegadores no hemisfério norte',
                        'en' => 'Despite its fame, Polaris is nowhere near the brightest star in the sky (ranking 48th). Its historic importance comes from sitting less than 1 degree from the North Celestial Pole, anchoring northern navigation',
                    ],
                    'conceptual' => [
                        'pt' => 'Polaris é na verdade um sistema triplo dominado por uma supergigante amarela pulsante — a variável Cefeida mais próxima da Terra — cujo brilho oscila suavemente a cada quatro dias',
                        'en' => 'Polaris is actually a triple system led by a pulsating yellow supergiant — the closest Cepheid variable to Earth — whose brightness breathes gently every four days',
                    ],
                    'technical' => [
                        'pt' => 'Cefeida clássica F7Ib (período de 3,97 dias) acompanhada de perto por Polaris Ab (F6V em órbita de 30 anos) e mais ao largo por Polaris B (F3V). Como a relação período–luminosidade das Cefeidas calibra a escada de distâncias cósmicas, medir Polaris com precisão afina toda a cosmologia',
                        'en' => 'An F7Ib classical Cepheid (3.97-day period) closely orbited by Polaris Ab (F6V, 30-year orbit) and more widely by Polaris B (F3V). Because the Cepheid period–luminosity relation anchors the cosmic distance ladder, pinning down Polaris sharpens cosmology itself',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'uy-scuti',
                'catalog_id' => 'UY Sct',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'UY Scuti',
                    'en' => 'UY Scuti',
                ],
                'tagline' => [
                    'pt' => 'Uma das maiores supergigantes vermelhas já medidas — tão inflada que sua atmosfera quase não tem densidade',
                    'en' => 'One of the largest red supergiants ever measured — so swollen its outer layers are nearly a vacuum',
                ],
                'constellation' => 'Scutum',
                'ra_deg' => 276.9022,
                'dec_deg' => -12.4664,
                'distance_ly' => 5_900,
                'distance_label' => [
                    'pt' => '~5.900 anos-luz',
                    'en' => '~5,900 light-years',
                ],
                'apparent_magnitude' => 8.29,
                'spectral_class' => 'M2-M4Ia',
                'physical_metrics' => [
                    'mass_solar' => 10,
                    'radius_solar' => 909,
                    'surface_temp_k' => 3_365,
                    'luminosity_solar' => 120_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Famosa em comparações de escala cósmica, UY Scuti é uma supergigante vermelha pulsante na constelação do Escudo cujo volume comportaria centenas de milhões de Sóis',
                        'en' => 'Famous in cosmic scale comparisons, UY Scuti is a pulsating red supergiant in Scutum whose sheer volume could hold hundreds of millions of Suns',
                    ],
                    'conceptual' => [
                        'pt' => 'Medições antigas estimavam seu raio em até 1.700 raios solares (ultrapassando Júpiter); revisões recentes com paralaxes do satélite Gaia a aproximaram da Terra (~5.900 anos-luz), recalibrando o raio para ~900–1.000 R☉ — ainda assim colossal',
                        'en' => 'Earlier estimates put its radius at up to 1,700 solar radii (past Jupiter’s orbit); newer Gaia parallax revisions moved it closer (~5,900 light-years), recalibrating its radius to ~900–1,000 R☉ — still colossal',
                    ],
                    'technical' => [
                        'pt' => 'Supergigante vermelha pulsante semirregular (período de ~740 dias) imersa em densa extinção interestelar do plano galáctico. No óptico (DSS2) aparece discreta (mag ~9), mas no infravermelho próximo (2MASS) e médio (AllWISE) explode como um farol brilhante cercado por poeira ejetada',
                        'en' => 'A semiregular pulsating red supergiant (~740-day period) behind heavy Galactic-plane extinction. Modest in optical DSS2 (~mag 9), it blazes out in near-infrared (2MASS) and mid-infrared (AllWISE) wrapped in freshly shed dust',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'nml-cygni',
                'catalog_id' => 'V1489 Cyg',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'NML Cygni',
                    'en' => 'NML Cygni',
                ],
                'tagline' => [
                    'pt' => 'Uma hipergigante vermelha escondida atrás de um casulo espesso de poeira — invisível no óptico, cegante no infravermelho',
                    'en' => 'A red hypergiant buried inside a thick dust cocoon — nearly invisible optically, blinding in infrared',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 311.6064,
                'dec_deg' => 40.1165,
                'distance_ly' => 5_300,
                'distance_label' => [
                    'pt' => '~5.300 anos-luz',
                    'en' => '~5,300 light-years',
                ],
                'apparent_magnitude' => 16.6,
                'spectral_class' => 'M6III-Ia',
                'physical_metrics' => [
                    'mass_solar' => 30,
                    'radius_solar' => 1_640,
                    'surface_temp_k' => 3_250,
                    'luminosity_solar' => 270_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Batizada com as iniciais de seus descobridores (Neugebauer, Martz e Leighton, 1965), NML Cygni é um dos melhores truques de mágica do espectro: praticamente some na luz visível (DSS2), mas domina a tela inteira no infravermelho (2MASS e AllWISE)',
                        'en' => 'Named after its discoverers (Neugebauer, Martz, and Leighton, 1965), NML Cygni is one of the spectrum’s sharpest magic tricks: nearly invisible in optical light (DSS2), it blazes across the entire frame in infrared (2MASS and AllWISE)',
                    ],
                    'conceptual' => [
                        'pt' => 'Com raio estimado acima de 1.600 vezes o do Sol, ela perde tanta matéria em ventos densos que se enterrou dentro de uma nebulosa em forma de feijão de poeira e vapor d’água, moldada pela radiação da associação estelar vizinha Cygnus OB2',
                        'en' => 'With a radius estimated above 1,600 times the Sun’s, it sheds mass so furiously that it buried itself inside a bean-shaped nebula of dust and water vapor sculpted by radiation from the nearby Cygnus OB2 association',
                    ],
                    'technical' => [
                        'pt' => 'Hipergigante vermelha OH/IR (M6Ia, ~2,7 × 10⁵ L☉) com forte emissão maser de OH, H₂O e SiO que permite medir sua distância com precisão via paralaxe VLBI (~1,61 kpc). A taxa de perda de massa (~2 × 10⁻⁴ M☉/ano) coloca a estrela nos instantes finais antes do colapso de núcleo',
                        'en' => 'An OH/IR red hypergiant (M6Ia, ~2.7 × 10⁵ L☉) hosting intense OH, H₂O, and SiO masers that pin down its distance via VLBI parallax (~1.61 kpc). Its mass-loss rate (~2 × 10⁻⁴ M☉/yr) places it in its final chapters before core collapse',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'stephenson-2-18',
                'catalog_id' => 'RSGC2-18',
                'object_type' => CelestialObjectType::Star,
                'name' => [
                    'pt' => 'Stephenson 2-18',
                    'en' => 'Stephenson 2-18',
                ],
                'tagline' => [
                    'pt' => 'A maior estrela conhecida em raio — se trocasse de lugar com o Sol, sua fotosfera chegaria perto de Saturno',
                    'en' => 'The largest known star by radius — swap it with the Sun and its photosphere reaches near Saturn',
                ],
                'constellation' => 'Scutum',
                'ra_deg' => 279.7599,
                'dec_deg' => -6.0373,
                'distance_ly' => 19_000,
                'distance_label' => [
                    'pt' => '~19.000 anos-luz',
                    'en' => '~19,000 light-years',
                ],
                'apparent_magnitude' => 15.2,
                'spectral_class' => 'M6Ia',
                'physical_metrics' => [
                    'radius_solar' => 2_150,
                    'surface_temp_k' => 3_200,
                    'luminosity_solar' => 440_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Escondida por trás de espessas cortinas de poeira da Via Láctea na constelação do Escudo, Stephenson 2-18 detém o recorde atual de maior raio estelar conhecido: mais de 2.150 vezes o raio do Sol',
                        'en' => 'Hidden behind thick curtains of Milky Way dust in Scutum, Stephenson 2-18 holds the current record for largest known stellar radius: over 2,150 times the radius of the Sun',
                    ],
                    'conceptual' => [
                        'pt' => 'Sua circunferência é tão absurda que um avião comercial voando sem parar precisaria de mais de mil anos para dar uma única volta completa em sua superfície — e até a luz levaria quase nove horas para contorná-la',
                        'en' => 'Its circumference is so immense that a commercial jet flying nonstop would need over a thousand years for a single lap — and even light itself takes nearly nine hours to circle it',
                    ],
                    'technical' => [
                        'pt' => 'Supergigante/hipergigante vermelha extrema (M6Ia) nos arredores do aglomerado massivo Stephenson 2 (RSGC2, ~5,8 kpc). Devido à extinção interestelar severa (A_V > 11 mag), ela quase desaparece no DSS2 mas brilha intensamente nas bandas K (2MASS) e infravermelho médio (AllWISE) — razão pela qual só foi descoberta em levantamentos infravermelhos profundos',
                        'en' => 'An extreme M6Ia red supergiant/hypergiant near the massive cluster Stephenson 2 (RSGC2, ~5.8 kpc). Behind severe interstellar extinction (A_V > 11 mag), it nearly vanishes in DSS2 yet shines fiercely in 2MASS K-band and AllWISE mid-infrared — which is why it remained hidden until deep IR surveys',
                    ],
                ],
                'is_featured' => true,
            ],
        ];

        foreach ($objects as $item) {
            CelestialObject::updateOrCreate(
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
