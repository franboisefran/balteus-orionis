<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Database\Seeder;

class AtlasWave4ExoticAndSolarSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $objects = [
            // ── SISTEMA SOLAR: LUAS, ANÕES & COMETAS (8) ─────────────────
            [
                'slug' => 'enceladus',
                'catalog_id' => 'SOL-VI-II',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Encélado',
                    'en' => 'Enceladus',
                ],
                'tagline' => [
                    'pt' => 'A pequena lua espelhada de Saturno que dispara gêiseres de água salgada e moléculas orgânicas no espaço',
                    'en' => 'Saturn’s bright icy moon blasting geysers of saltwater and organic molecules straight into space',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000134,
                'distance_label' => [
                    'pt' => '~71 min-luz (sistema de Saturno)',
                    'en' => '~71 light-min (Saturn system)',
                ],
                'apparent_magnitude' => 11.7,
                'spectral_class' => 'Lua oceânica criovulcânica',
                'physical_metrics' => [
                    'diameter_km' => 504,
                    'radius_earth' => 0.0396,
                    'mass_earth' => 0.000018,
                    'orbital_period_days' => 1.37,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Com apenas 504 km de largura — caberia dentro de Santa Catarina e Paraná —, Encélado reflete quase 100% da luz solar porque sua crosta é constantemente renovada por neve fresca vinda de seu próprio oceano subterrâneo',
                        'en' => 'Only 504 km wide, Enceladus reflects nearly 100% of incoming sunlight because its icy shell is constantly dusted with fresh snow erupting from its own underground ocean',
                    ],
                    'conceptual' => [
                        'pt' => 'Fissuras paralelas no polo sul (as “listras de tigre”) expelem plumas de vapor d’água a centenas de quilômetros de altura, alimentando o difuso Anel E de Saturno e entregando amostras gratuitas de um oceano extraterrestre',
                        'en' => 'Parallel fractures across its south pole (“tiger stripes”) vent plumes of water vapor hundreds of kilometers into space, feeding Saturn’s E ring and offering free samples of an alien ocean',
                    ],
                    'technical' => [
                        'pt' => 'Ao atravessar diretamente as plumas, a sonda Cassini detectou água líquida salgada, hidrogênio molecular (assinatura de fontes hidrotermais alcalinas no assoalho rochoso), compostos orgânicos complexos e fosfatos — reunindo todos os ingredientes básicos conhecidos para a vida',
                        'en' => 'Flying directly through its plumes, Cassini detected salty liquid water, molecular hydrogen (pointing to alkaline seafloor hydrothermal vents), complex organics, and phosphates — assembling all key chemical ingredients for life',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'ganymede',
                'catalog_id' => 'SOL-V-III',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Ganimedes',
                    'en' => 'Ganymede',
                ],
                'tagline' => [
                    'pt' => 'A maior lua do Sistema Solar — maior que o planeta Mercúrio e a única com campo magnético próprio',
                    'en' => 'The largest moon in the Solar System — bigger than Mercury and the only moon generating its own magnetic field',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000665,
                'distance_label' => [
                    'pt' => '~35 min-luz (sistema de Júpiter)',
                    'en' => '~35 light-min (Jupiter system)',
                ],
                'apparent_magnitude' => 4.6,
                'spectral_class' => 'Lua oceânica magnetizada',
                'physical_metrics' => [
                    'diameter_km' => 5_268,
                    'radius_earth' => 0.413,
                    'mass_earth' => 0.025,
                    'orbital_period_days' => 7.15,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Se orbitasse o Sol sozinha em vez de Júpiter, Ganimedes seria classificada sem discussão como um planeta: ela supera Mercúrio em diâmetro e é mais de duas vezes mais massiva que a nossa Lua',
                        'en' => 'Had it orbited the Sun directly instead of Jupiter, Ganymede would easily count as a planet: it outspans Mercury in diameter and carries over twice the mass of Earth’s Moon',
                    ],
                    'conceptual' => [
                        'pt' => 'Sua superfície mistura regiões escuras antiquíssimas (com 4 bilhões de anos) e sulcos claros mais jovens de gelo tectônico. Graças a um núcleo metálico líquido, gera sua própria magnetosfera — com direito a auroras polares observadas pelo Hubble',
                        'en' => 'Its surface blends ancient 4-billion-year-old dark terrain with younger grooved ice belts. Driven by a liquid iron core, it sustains its own magnetosphere — complete with polar auroras spotted by Hubble',
                    ],
                    'technical' => [
                        'pt' => 'Observações do oscilamento das auroras (Hubble, 2015) confirmaram um oceano subterrâneo salgado profundo, possivelmente em múltiplas camadas separadas por gelos de alta pressão. Será o destino orbital principal da missão europeia JUICE (ESA) a partir de 2034',
                        'en' => 'Hubble auroral rocking measurements (2015) confirmed a deep salty subsurface ocean, likely stacked between high-pressure ice polymorphs. It will become the primary orbital target of ESA’s JUICE mission in 2034',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'callisto',
                'catalog_id' => 'SOL-V-IV',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Calisto',
                    'en' => 'Callisto',
                ],
                'tagline' => [
                    'pt' => 'A superfície mais antiga e cravejada de crateras do Sistema Solar — preservando um registro intacto há 4 bilhões de anos',
                    'en' => 'The oldest, most heavily cratered surface in the Solar System — preserving an intact 4-billion-year impact record',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.0000665,
                'distance_label' => [
                    'pt' => '~35 min-luz (sistema de Júpiter)',
                    'en' => '~35 light-min (Jupiter system)',
                ],
                'apparent_magnitude' => 5.65,
                'spectral_class' => 'Lua gelada primordial',
                'physical_metrics' => [
                    'diameter_km' => 4_821,
                    'radius_earth' => 0.378,
                    'mass_earth' => 0.018,
                    'orbital_period_days' => 16.69,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Quase do tamanho de Mercúrio, Calisto é a mais distante das quatro grandes luas descobertas por Galileu. Sem vulcões nem tectônica para apagar marcas, cada impacto de asteroide em sua história ficou gravado no gelo escuro',
                        'en' => 'Nearly Mercury’s size, Callisto is the outermost of Galileo’s four giant moons. With no volcanoes or tectonics to erase scars, virtually every asteroid strike in its history remains stamped into its dark icy crust',
                    ],
                    'conceptual' => [
                        'pt' => 'Sua marca registrada é Valhalla, uma bacia de impacto gigantesca cercada por anéis concêntricos de quase 4.000 km de extensão. Por ficar fora dos cinturões de radiação mais letais de Júpiter, é frequentemente citada como base futura mais segura do sistema joviano',
                        'en' => 'Its signature scar is Valhalla, a massive multi-ring impact basin nearly 4,000 km across. Orbiting outside Jupiter’s fiercest radiation belts, it is often proposed as the safest future human outpost in the Jovian system',
                    ],
                    'technical' => [
                        'pt' => 'Diferente de Io, Europa e Ganimedes, não participa da ressonância orbital de Laplace — mantendo interior apenas parcialmente diferenciado de rocha e gelo, mas ainda exibindo resposta magnética compatível com um oceano interno salgado profundo',
                        'en' => 'Unlike Io, Europa, and Ganymede, it sits outside the Laplace orbital resonance — keeping only a partially differentiated rock-ice interior, yet still showing magnetic induction hinting at a deep salty subsurface ocean',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'triton',
                'catalog_id' => 'SOL-VIII-I',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Tritão',
                    'en' => 'Triton',
                ],
                'tagline' => [
                    'pt' => 'Um mundo capturado do Cinturão de Kuiper girando na contramão de Netuno e disparando gêiseres de nitrogênio a −235 °C',
                    'en' => 'A captured Kuiper Belt world orbiting Neptune backward while erupting nitrogen geysers at −235 °C',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000459,
                'distance_label' => [
                    'pt' => '~4,0 horas-luz (sistema de Netuno)',
                    'en' => '~4.0 light-hours (Neptune system)',
                ],
                'apparent_magnitude' => 13.5,
                'spectral_class' => 'Lua capturada retrógrada',
                'physical_metrics' => [
                    'diameter_km' => 2_707,
                    'radius_earth' => 0.212,
                    'mass_earth' => 0.0036,
                    'orbital_period_days' => 5.88,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Maior lua de Netuno — e maior até que Plutão —, Tritão é a única grande lua do Sistema Solar que gira no sentido contrário à rotação de seu planeta, prova de que não nasceu ali: foi capturada pela gravidade de Netuno',
                        'en' => 'Neptune’s largest moon — and wider than Pluto — Triton is the only large Solar System moon orbiting opposite to its planet’s spin, smoking-gun proof that Neptune captured it from afar',
                    ],
                    'conceptual' => [
                        'pt' => 'Quando a Voyager 2 passou por lá em 1989, encontrou uma paisagem bizarra apelidada de “terreno de casca de melão” e plumas escuras de gelo de nitrogênio subindo 8 km na atmosfera gelada antes de serem carregadas pelo vento',
                        'en' => 'When Voyager 2 swept past in 1989, it revealed bizarre dimpled “cantaloupe terrain” alongside dark plumes of nitrogen ice shooting 8 km high before drifting downwind across its frozen plains',
                    ],
                    'technical' => [
                        'pt' => 'Com temperatura superficial de ~38 K (−235 °C) e composição irmã de Plutão, sua órbita retrógrada sofre decaimento contínuo por maré: em cerca de 3,6 bilhões de anos cruzará o limite de Roche de Netuno e se desintegrará num anel espetacular',
                        'en' => 'At ~38 K (−235 °C) with a Pluto-like bulk composition, its retrograde orbit steadily decays via tidal drag: in ~3.6 billion years it will cross Neptune’s Roche limit and shatter into a dazzling ring system',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'eris',
                'catalog_id' => '136199 Eris',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Éris',
                    'en' => 'Eris',
                ],
                'tagline' => [
                    'pt' => 'O planeta-anão gelado nos confins do Sistema Solar cuja descoberta provocou a reclassificação histórica de Plutão',
                    'en' => 'The distant icy dwarf planet whose discovery sparked the historic reclassification of Pluto',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.00151,
                'distance_label' => [
                    'pt' => '~13,2 horas-luz (~95 UA)',
                    'en' => '~13.2 light-hours (~95 AU)',
                ],
                'apparent_magnitude' => 18.7,
                'spectral_class' => 'Planeta-anão (Disco disperso)',
                'physical_metrics' => [
                    'diameter_km' => 2_326,
                    'radius_earth' => 0.183,
                    'mass_earth' => 0.0028,
                    'orbital_period_days' => 204_199,
                    'moons_count' => 1,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Batizada em homenagem à deusa grega da discórdia, Éris fez jus ao nome: encontrada em 2005 com massa 27% maior que a de Plutão, forçou a União Astronômica Internacional a definir formalmente em 2006 o que é um planeta',
                        'en' => 'Named after the Greek goddess of discord, Eris lived up to its title: discovered in 2005 with 27% more mass than Pluto, it forced the IAU in 2006 to formally define what qualifies as a planet',
                    ],
                    'conceptual' => [
                        'pt' => 'Éris percorre uma órbita extremamente inclinada e alongada que leva 559 anos terrestres, chegando quase a 100 vezes a distância da Terra ao Sol — tão longe que sua fina atmosfera de metano congela direto no chão como neve brilhante',
                        'en' => 'Eris traces a steeply tilted 559-year orbit stretching nearly 100 times farther from the Sun than Earth — so frigid that its thin methane atmosphere freezes straight onto the ground as bright frost',
                    ],
                    'technical' => [
                        'pt' => 'Planeta-anão mais massivo conhecido (1,66 × 10²² kg), acompanhado pela pequena lua Disnomia (diâmetro ~700 km). Espectroscopia do JWST (2024) mediu proporções isotópicas de D/H no gelo de metano indicando atividade geotérmica passada ou aquecimento interno no seu núcleo rochoso',
                        'en' => 'The most massive known dwarf planet (1.66 × 10²² kg), accompanied by its moon Dysnomia (~700 km wide). JWST spectroscopy (2024) measured methane D/H isotope ratios hinting at past internal heat or geochemical cycling in its rocky core',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'haumea',
                'catalog_id' => '136108 Haumea',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Haumea',
                    'en' => 'Haumea',
                ],
                'tagline' => [
                    'pt' => 'Um planeta-anão em forma de bola de rúgbi que gira tão rápido — em menos de 4 horas — que se esticou inteiro e tem anel próprio',
                    'en' => 'A rugby-ball-shaped dwarf planet spinning so fast — under 4 hours — that it stretched into an ellipsoid with its own ring',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.00079,
                'distance_label' => [
                    'pt' => '~6,9 horas-luz (~50 UA)',
                    'en' => '~6.9 light-hours (~50 AU)',
                ],
                'apparent_magnitude' => 17.3,
                'spectral_class' => 'Planeta-anão (Cinturão de Kuiper)',
                'physical_metrics' => [
                    'diameter_km' => 1_560,
                    'radius_earth' => 0.122,
                    'mass_earth' => 0.00067,
                    'orbital_period_days' => 103_410,
                    'moons_count' => 2,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Esqueça mundos redondos perfeitos: no Cinturão de Kuiper, Haumea dá uma volta inteira em torno de si mesma em apenas 3,9 horas — a rotação mais rápida de qualquer grande corpo do Sistema Solar, deformando-a num oval alongado',
                        'en' => 'Forget perfect spheres: out in the Kuiper Belt, Haumea completes a full spin in just 3.9 hours — the fastest rotation of any large Solar System body, stretching it into an elongated oval',
                    ],
                    'conceptual' => [
                        'pt' => 'Essa pirueta frenética provavelmente nasceu de um choque colossal há bilhões de anos, que arrancou grande parte de seu manto de gelo e espalhou duas pequenas luas (Hiʻiaka e Namaka) além de toda uma família de fragmentos gelados',
                        'en' => 'That furious spin likely began with a colossal ancient collision that blasted away much of its icy mantle, spawning two small moons (Hiʻiaka and Namaka) and an entire family of icy fragments',
                    ],
                    'technical' => [
                        'pt' => 'Elipsoide triaxial (~2.100 × 1.680 × 1.074 km) recoberto por gelo de água cristalino quase puro. Em 2017, uma ocultação estelar revelou um anel estreito de 70 km de largura orbitando a 2.287 km do centro — o primeiro anel descoberto ao redor de um objeto transnetuniano',
                        'en' => 'A triaxial ellipsoid (~2,100 × 1,680 × 1,074 km) coated in nearly pure crystalline water ice. In 2017, a stellar occultation uncovered a narrow 70-km-wide ring at 2,287 km radius — the first ring ever detected around a trans-Neptunian object',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'halleys-comet',
                'catalog_id' => '1P/Halley',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Cometa Halley',
                    'en' => 'Halley’s Comet',
                ],
                'tagline' => [
                    'pt' => 'O viajante gelado mais célebre da história, retornando ao céu da Terra a cada 75–76 anos desde a Antiguidade',
                    'en' => 'History’s most famous icy traveler, returning to Earth’s sky every 75–76 years since Antiquity',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.00055,
                'distance_label' => [
                    'pt' => '~4,8 horas-luz (atual, rumo ao Sol)',
                    'en' => '~4.8 light-hours (inbound)',
                ],
                'apparent_magnitude' => 2.1,
                'spectral_class' => 'Cometa periódico',
                'physical_metrics' => [
                    'diameter_km' => 11,
                    'orbital_period_days' => 27_510,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em 1705, Edmond Halley percebeu que cometas vistos em 1531, 1607 e 1682 eram o mesmo astro retornando em órbita elíptica e previu sua volta para 1758 — o triunfo definitivo da gravitação newtoniana',
                        'en' => 'In 1705, Edmond Halley realized comets recorded in 1531, 1607, and 1682 were the exact same body returning on an elliptical orbit and predicted its 1758 return — cementing Newton’s law of gravity',
                    ],
                    'conceptual' => [
                        'pt' => 'Seu núcleo tem apenas ~15 × 8 km e é mais escuro que carvão, mas quando se aproxima do Sol o gelo sublima em jatos furiosos que desenham duas caudas (poeira e plasma) de milhões de quilômetros — e seus detritos produzem as chuvas de meteoros Oriônidas e Eta Aquáridas',
                        'en' => 'Its nucleus is only ~15 × 8 km and darker than coal, yet near the Sun sublimating ices fire bright jets forming twin dust and ion tails millions of kilometers long — while its shed crumbs fuel the Orionid and Eta Aquariid meteor showers',
                    ],
                    'technical' => [
                        'pt' => 'Em 1986, a sonda europeia Giotto aproximou-se a apenas 596 km do núcleo, revelando pela primeira vez a anatomia real de um cometa. Halley atingiu seu afélio além de Netuno em dezembro de 2023 e já está de volta na viagem rumo ao próximo periélio em julho de 2061',
                        'en' => 'In 1986, ESA’s Giotto probe flew within 596 km of its nucleus, capturing the first close-up portrait of a comet’s core. Halley passed aphelion beyond Neptune in December 2023 and is already heading back toward its July 2061 perihelion',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'comet-67p',
                'catalog_id' => '67P/C-G',
                'object_type' => CelestialObjectType::SolarBody,
                'name' => [
                    'pt' => 'Cometa 67P/Churyumov–Gerasimenko',
                    'en' => 'Comet 67P/Churyumov–Gerasimenko',
                ],
                'tagline' => [
                    'pt' => 'O cometa bilobado em forma de “patinho de borracha” onde a humanidade realizou o primeiro pouso suave num cometa',
                    'en' => 'The rubber-duck-shaped comet where humanity achieved the first soft landing on a cometary nucleus',
                ],
                'constellation' => null,
                'ra_deg' => null,
                'dec_deg' => null,
                'distance_ly' => 0.000055,
                'distance_label' => [
                    'pt' => '~29 min-luz (órbita família de Júpiter)',
                    'en' => '~29 light-min (Jupiter-family orbit)',
                ],
                'apparent_magnitude' => 11.0,
                'spectral_class' => 'Cometa da família de Júpiter',
                'physical_metrics' => [
                    'diameter_km' => 4.1,
                    'orbital_period_days' => 2_352,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Com apenas 4 km de ponta a ponta, 67P revelou-se muito mais estranho do que qualquer bola de neve suja: são dois lobos unidos por um pescoço estreito, cheio de penhascos, dunas móveis e poços expelindo gás ao sol',
                        'en' => 'Only 4 km end to end, 67P turned out far stranger than a simple dirty snowball: twin lobes joined by a narrow neck, sculpted with towering cliffs, shifting dunes, and sun-driven gas pits',
                    ],
                    'conceptual' => [
                        'pt' => 'Em 2014, a missão Rosetta da Agência Espacial Europeia entrou em órbita ao redor do cometa e soltou o pequeno módulo Philae — que quicou duas vezes na gravidade minúscula antes de pousar e transmitir dados diretamente da superfície',
                        'en' => 'In 2014, ESA’s Rosetta spacecraft entered orbit around the comet and deployed the Philae lander — which bounced twice in its whisper-weak gravity before settling and transmitting data straight from the surface',
                    ],
                    'technical' => [
                        'pt' => 'Binário de contato altamente poroso (~72% de espaço vazio; densidade 0,53 g/cm³). O espectrômetro ROSINA detectou oxigênio molecular (O₂), glicina (o aminoácido mais simples) e fósforo — reforçando o papel de cometas na entrega de ingredientes prebióticos a planetas jovens',
                        'en' => 'A highly porous contact binary (~72% empty void; density 0.53 g/cm³). Rosetta’s ROSINA spectrometer detected molecular oxygen (O₂), glycine (the simplest amino acid), and phosphorus — underscoring comets’ role in delivering prebiotic ingredients',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── EXOPLANETAS EXTREMOS (6) ─────────────────────────────────
            [
                'slug' => 'k2-18b',
                'catalog_id' => 'K2-18b',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'K2-18b',
                    'en' => 'K2-18b',
                ],
                'tagline' => [
                    'pt' => 'Um sub-Netuno temperado rico em metano e CO₂ — o grande palco do debate do James Webb sobre mundos oceânicos “Hycean”',
                    'en' => 'A temperate sub-Neptune rich in methane and CO₂ — centerpiece of JWST’s debate over “Hycean” ocean worlds',
                ],
                'constellation' => 'Leo',
                'ra_deg' => 172.5605,
                'dec_deg' => 7.5884,
                'distance_ly' => 124,
                'distance_label' => [
                    'pt' => '~124 anos-luz',
                    'en' => '~124 light-years',
                ],
                'apparent_magnitude' => 13.5,
                'spectral_class' => 'Sub-Netuno (anã M2.8V)',
                'physical_metrics' => [
                    'radius_earth' => 2.61,
                    'mass_earth' => 8.63,
                    'orbital_period_days' => 32.94,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em Leão, a 124 anos-luz, K2-18b é 2,6 vezes maior que a Terra e orbita na zona temperada de sua anã vermelha — tornando-se o primeiro planeta de porte intermediário fora do Sistema Solar com química de carbono decodificada em detalhes',
                        'en' => '124 light-years away in Leo, K2-18b spans 2.6 times Earth’s radius inside its red dwarf’s temperate zone — becoming the first intermediate-size exoplanet to have its carbon chemistry decoded in sharp detail',
                    ],
                    'conceptual' => [
                        'pt' => 'Os dados do Telescópio Espacial James Webb confirmaram metano e dióxido de carbono sem amônia abundante — compatível com a hipótese de um planeta “Hycean” (oceano líquido global sob atmosfera espessa de hidrogênio), embora modelos de mini-Netuno gasoso ainda disputem a explicação',
                        'en' => 'James Webb data confirmed abundant methane and CO₂ alongside scarce ammonia — matching the proposed “Hycean” world model (a global ocean beneath a hydrogen sky), though deep gas-rich mini-Neptune interiors remain hotly debated',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto pelo Kepler K2 (2015) e estudado com NIRISS/NIRSpec/MIRI no JWST (2023–2025). Com massa de 8,63 M⊕ e densidade média ~2,67 g/cm³, também provocou intenso escrutínio científico em torno de possíveis traços tênues de sulfeto de dimetila (DMS), ainda em verificação independente',
                        'en' => 'Discovered by Kepler K2 (2015) and scrutinized by JWST NIRISS/NIRSpec/MIRI (2023–2025). With mass 8.63 M⊕ and bulk density ~2.67 g/cm³, tentative hints of dimethyl sulfide (DMS) remain under intense independent scrutiny',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => '55-cancri-e',
                'catalog_id' => '55 Cnc e',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => '55 Cancri e (Janssen)',
                    'en' => '55 Cancri e (Janssen)',
                ],
                'tagline' => [
                    'pt' => 'Uma super-Terra infernal a 2.400 °C com oceanos de magma e a primeira atmosfera secundária detectada num planeta rochoso',
                    'en' => 'A 2,400 °C lava-ocean super-Earth boasting the first secondary atmosphere detected around a rocky exoplanet',
                ],
                'constellation' => 'Cancer',
                'ra_deg' => 133.1492,
                'dec_deg' => 28.3308,
                'distance_ly' => 41,
                'distance_label' => [
                    'pt' => '~41 anos-luz',
                    'en' => '~41 light-years',
                ],
                'apparent_magnitude' => 5.95,
                'spectral_class' => 'Super-Terra ultracurta (G8V)',
                'physical_metrics' => [
                    'radius_earth' => 1.87,
                    'mass_earth' => 8.0,
                    'orbital_period_days' => 0.74,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Um ano em 55 Cancri e dura menos de 18 horas: ela raspa a atmosfera de sua estrela em Câncer tão de perto que seu hemisfério diurno inteiro ferve num oceano global de rocha derretida',
                        'en' => 'A year on 55 Cancri e lasts under 18 hours: it skims so close to its star in Cancer that its entire dayside boils as a planet-wide ocean of molten rock',
                    ],
                    'conceptual' => [
                        'pt' => 'Embora tenha ficado famosa anos atrás como um possível “planeta de diamante” rico em carbono, observações revolucionárias do James Webb em 2024 revelaram algo ainda mais importante: ela mantém uma atmosfera espessa de CO e CO₂ borbulhando diretamente do magma',
                        'en' => 'Once nicknamed a possible carbon-rich “diamond planet,” breakthrough 2024 James Webb observations revealed something even bigger: it holds a thick atmosphere of CO and CO₂ continuously outgassed from its magma ocean',
                    ],
                    'technical' => [
                        'pt' => 'Planeta de período ultracurto (P = 0,7365 dia, a = 0,0154 UA) orbitando uma estrela visível a olho nu. Espectros térmicos de eclipse secundário (JWST NIRCam + MIRI) mediram ~1.800 K no lado diurno — muito mais frio que uma rocha nua (~2.500 K), provando redistribuição de calor por atmosfera volátil',
                        'en' => 'An ultra-short-period super-Earth (P = 0.7365 day, a = 0.0154 AU) orbiting a naked-eye star. JWST NIRCam/MIRI secondary-eclipse spectra measured ~1,800 K on the dayside — far cooler than bare rock (~2,500 K), proving heat redistribution by a volatile atmosphere',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'wasp-121b',
                'catalog_id' => 'WASP-121b',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'WASP-121b (Tylos)',
                    'en' => 'WASP-121b (Tylos)',
                ],
                'tagline' => [
                    'pt' => 'Um Júpiter ultraquente deformado pela gravidade onde ferro gasoso evapora de dia e chove líquido — junto com rubis — à noite',
                    'en' => 'A tidally stretched ultra-hot Jupiter where gaseous iron boils by day and rains down — alongside liquid rubies — at night',
                ],
                'constellation' => 'Puppis',
                'ra_deg' => 107.6003,
                'dec_deg' => -39.0974,
                'distance_ly' => 858,
                'distance_label' => [
                    'pt' => '~858 anos-luz',
                    'en' => '~858 light-years',
                ],
                'apparent_magnitude' => 10.44,
                'spectral_class' => 'Júpiter ultraquente (F6V)',
                'physical_metrics' => [
                    'radius_earth' => 19.8,
                    'mass_jupiter' => 1.16,
                    'orbital_period_days' => 1.27,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na constelação austral da Popa, WASP-121b orbita tão colado à sua estrela (1,27 dia por ano) que as forças de maré o esticaram no formato de uma bola de futebol americano à beira de ser despedaçada',
                        'en' => 'In southern Puppis, WASP-121b hugs its star so closely (1.27 days per year) that fierce tidal forces have stretched it into a football shape on the verge of being torn apart',
                    ],
                    'conceptual' => [
                        'pt' => 'No lado diurno a temperatura passa de 2.500 °C — quente o bastante para rasgar moléculas de água e vaporizar ferro e magnésio. Ventos ferozes sopram esse vapor metálico para o lado noturno, onde ele condensa em nuvens de ferro líquido e coríndon (o mineral dos rubis e safiras)',
                        'en' => 'On the dayside, temperatures top 2,500 °C — hot enough to shred water molecules and vaporize iron and magnesium. Supersonic winds carry those metal vapors to the nightside, where they condense into clouds of liquid iron and corundum (the mineral of rubies and sapphires)',
                    ],
                    'technical' => [
                        'pt' => 'Primeiro exoplaneta com estratosfera térmica confirmada via emissão de vapor d’água (Hubble, 2017) e com mapa 3D da circulação atmosférica medido em 2025 pelos quatro telescópios do VLT (ESPRESSO), revelando correntes de jato independentes de ferro, sódio e titânio',
                        'en' => 'The first exoplanet with a confirmed thermal stratosphere via water emission (Hubble, 2017) and the first to receive a 3D atmospheric wind map using all four VLT units (ESPRESSO, 2025), resolving separate jet streams of iron, sodium, and titanium',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'kepler-452b',
                'catalog_id' => 'Kepler-452b',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'Kepler-452b',
                    'en' => 'Kepler-452b',
                ],
                'tagline' => [
                    'pt' => 'A famosa “prima mais velha da Terra”: um ano de 385 dias orbitando uma estrela gêmea do nosso Sol',
                    'en' => 'Earth’s famous “older cousin”: a 385-day year orbiting a near-twin of our own Sun',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 296.0037,
                'dec_deg' => 44.2776,
                'distance_ly' => 1_800,
                'distance_label' => [
                    'pt' => '~1.800 anos-luz',
                    'en' => '~1,800 light-years',
                ],
                'apparent_magnitude' => 13.4,
                'spectral_class' => 'Super-Terra (estrela G2V)',
                'physical_metrics' => [
                    'radius_earth' => 1.63,
                    'orbital_period_days' => 384.8,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Enquanto a maioria dos exoplanetas na zona habitável orbita anãs vermelhas frias em poucos dias, Kepler-452b gira em torno de uma estrela tipo G2 quase idêntica ao Sol — levando 385 dias para completar seu ano',
                        'en' => 'While most habitable-zone exoplanets hug cool red dwarfs in days, Kepler-452b orbits a G2 star nearly identical to our Sun — taking 385 days to complete its year',
                    ],
                    'conceptual' => [
                        'pt' => 'Sua estrela é cerca de 1,5 bilhão de anos mais velha e 20% mais luminosa que o Sol, oferecendo um vislumbre possível do futuro distante da própria Terra quando o nosso Sol ficar gradualmente mais brilhante',
                        'en' => 'Its host star is ~1.5 billion years older and 20% brighter than the Sun, offering a potential preview of Earth’s distant future as our own Sun gradually brightens',
                    ],
                    'technical' => [
                        'pt' => 'Com raio de ~1,63 R⊕ (próximo à transição entre super-Terras rochosas e sub-Netunos gasosos) e distância de ~550 pc, o sinal tênue de apenas 4 trânsitos registrados pelo Kepler segue listado como candidato de alta relevância aguardando confirmação futura por missões como PLATO',
                        'en' => 'At ~1.63 R⊕ (straddling the rocky super-Earth to gaseous sub-Neptune boundary) and ~550 pc away, its subtle 4-transit Kepler signal remains a landmark candidate awaiting next-generation verification by missions like ESA’s PLATO',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'toi-700-d',
                'catalog_id' => 'TOI-700 d',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'TOI-700 d',
                    'en' => 'TOI-700 d',
                ],
                'tagline' => [
                    'pt' => 'O primeiro planeta do tamanho da Terra na zona habitável descoberto pelo satélite caçador TESS — numa estrela calma do céu austral',
                    'en' => 'The first Earth-sized habitable-zone planet discovered by NASA’s TESS mission — orbiting a quiet southern star',
                ],
                'constellation' => 'Dorado',
                'ra_deg' => 97.0968,
                'dec_deg' => -65.5793,
                'distance_ly' => 101.4,
                'distance_label' => [
                    'pt' => '101,4 anos-luz',
                    'en' => '101.4 light-years',
                ],
                'apparent_magnitude' => 13.15,
                'spectral_class' => 'Planeta terrestre (anã M2V)',
                'physical_metrics' => [
                    'radius_earth' => 1.07,
                    'orbital_period_days' => 37.42,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A apenas 101 anos-luz na constelação austral de Dourado, TOI-700 d tem praticamente o tamanho exato da Terra (1,07 R⊕) e recebe cerca de 86% da energia solar que chega ao nosso planeta',
                        'en' => 'Just 101 light-years away in southern Dorado, TOI-700 d nearly matches Earth in size (1.07 R⊕) while receiving ~86% of the starlight Earth gets from the Sun',
                    ],
                    'conceptual' => [
                        'pt' => 'O grande diferencial do sistema TOI-700 é o temperamento tranquilo da estrela: ao contrário da maioria das anãs vermelhas violentas, ela não exibiu nenhum grande flare em anos de monitoramento — e ainda ganhou em 2023 um segundo irmão temperado (TOI-700 e)',
                        'en' => 'What sets TOI-700 apart is its star’s calm temperament: unlike most stormy red dwarfs, it fired zero major flares across years of monitoring — and gained a second temperate sibling (TOI-700 e) in 2023',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto pelo TESS (2020) e confirmado independentemente pelo telescópio infravermelho Spitzer pouco antes de sua aposentadoria. Por situar-se na zona de visualização contínua sul do TESS e a apenas 31 pc, é um alvo privilegiado para futuras medições atmosféricas',
                        'en' => 'Discovered by TESS (2020) and independently confirmed by the Spitzer Space Telescope shortly before its retirement. Lying in TESS’s southern continuous viewing zone just 31 pc away, it is a premier target for next-generation atmospheric studies',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'psr-j1719-1438-b',
                'catalog_id' => 'PSR J1719-1438 b',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'PSR J1719−1438 b (“Planeta de Diamante”)',
                    'en' => 'PSR J1719−1438 b (“Diamond Planet”)',
                ],
                'tagline' => [
                    'pt' => 'O núcleo cristalizado de carbono de uma estrela devorada — mais massivo que Júpiter e comprimido em menos da metade de seu tamanho',
                    'en' => 'The crystallized carbon core of a stripped star — heavier than Jupiter yet crushed to less than half its width',
                ],
                'constellation' => 'Serpens',
                'ra_deg' => 259.7920,
                'dec_deg' => -14.6336,
                'distance_ly' => 3_914,
                'distance_label' => [
                    'pt' => '~3.910 anos-luz',
                    'en' => '~3,910 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Planeta de pulsar (carbono cristalino)',
                'physical_metrics' => [
                    'diameter_km' => 55_000,
                    'mass_jupiter' => 1.02,
                    'orbital_period_days' => 0.0907,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Orbitando um pulsar de milissegundo na Serpente em apenas 2 horas e 10 minutos — tão perto que a órbita inteira caberia dentro do Sol —, este objeto bizarro tem a massa de Júpiter esmagada numa esfera densa de carbono e oxigênio',
                        'en' => 'Whipping around a millisecond pulsar in Serpens every 2 hours 10 minutes — an orbit tight enough to fit inside the Sun — this bizarre body packs Jupiter’s mass into a superdense sphere of carbon and oxygen',
                    ],
                    'conceptual' => [
                        'pt' => 'Ele não nasceu como um planeta comum: era originalmente uma anã branca da qual o pulsar vizinho sugou mais de 99% da massa, deixando exposto apenas o miolo ultradenso onde a pressão extrema cristaliza o carbono numa estrutura semelhante à do diamante',
                        'en' => 'It was never born as an ordinary planet: it began as a white dwarf stripped of over 99% of its mass by its pulsar neighbor, leaving behind an ultradense core where extreme pressure crystallizes carbon into a diamond-like lattice',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto em 2011 com o radiotelescópio Parkes (Austrália) ao cronometrar o pulsar de 5,79 ms. Para não ser rasgado pelas marés a apenas ~600.000 km do pulsar, precisa ter densidade média mínima de ~23 g/cm³ — impossível para um gigante de hidrogênio',
                        'en' => 'Discovered in 2011 with Australia’s Parkes radio telescope via timing of its 5.79 ms pulsar host. Surviving tidal disruption just ~600,000 km from the neutron star requires a minimum density of ~23 g/cm³ — impossible for a hydrogen giant',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── PULSARES RECORDISTAS (3) ─────────────────────────────────
            [
                'slug' => 'psr-j1748-2446ad',
                'catalog_id' => 'PSR J1748-2446ad',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'PSR J1748−2446ad',
                    'en' => 'PSR J1748−2446ad',
                ],
                'tagline' => [
                    'pt' => 'O pulsar mais rápido já descoberto no Universo: 716 rotações por segundo — equador girando a 24% da velocidade da luz',
                    'en' => 'The fastest-spinning pulsar ever discovered: 716 rotations per second — its equator racing at 24% the speed of light',
                ],
                'constellation' => 'Sagittarius',
                'ra_deg' => 267.0160,
                'dec_deg' => -24.7783,
                'distance_ly' => 18_000,
                'distance_label' => [
                    'pt' => '~18.000 anos-luz',
                    'en' => '~18,000 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Pulsar de milissegundo extremo',
                'physical_metrics' => [
                    'diameter_km' => 24,
                    'mass_solar' => 1.9,
                    'spin_period_ms' => 1.396,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Escondido dentro do denso aglomerado globular Terzan 5, em Sagitário, existe uma estrela de nêutrons que gira mais rápido que uma lâmina de liquidificador industrial: 716 voltas completas a cada único segundo',
                        'en' => 'Hidden inside the dense globular cluster Terzan 5 in Sagittarius sits a neutron star spinning faster than an industrial blender blade: 716 complete rotations every single second',
                    ],
                    'conceptual' => [
                        'pt' => 'Em seu equador, a crosta sólida se move a mais de 70.000 km por segundo — quase um quarto da velocidade da luz. Só a gravidade colossal da estrela de nêutrons impede que ela se desfaça em pedaços pela força centrífuga',
                        'en' => 'At its equator, the solid crust whips around at over 70,000 km per second — nearly a quarter of the speed of light. Only the neutron star’s crushing gravity stops centrifugal force from ripping it apart',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto em 2005 com o Green Bank Telescope (P = 1,39595 ms, f = 716,36 Hz). Esse recorde impõe um teto físico direto sobre o raio máximo de estrelas de nêutrons (< 16 km), ajudando a restringir a equação de estado da matéria nuclear ultradensa',
                        'en' => 'Discovered in 2005 with the Green Bank Telescope (P = 1.39595 ms, f = 716.36 Hz). Its spin rate places a direct physical ceiling on neutron-star radii (< 16 km), constraining the equation of state of supranuclear matter',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'hulse-taylor-pulsar',
                'catalog_id' => 'PSR B1913+16',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'Pulsar de Hulse–Taylor',
                    'en' => 'Hulse–Taylor Binary Pulsar',
                ],
                'tagline' => [
                    'pt' => 'O par de estrelas de nêutrons cuja espiral decadente forneceu a primeira prova das ondas gravitacionais e rendeu o Nobel de 1993',
                    'en' => 'The neutron-star binary whose shrinking orbit delivered the first proof of gravitational waves and won the 1993 Nobel Prize',
                ],
                'constellation' => 'Aquila',
                'ra_deg' => 288.8667,
                'dec_deg' => 16.1076,
                'distance_ly' => 21_000,
                'distance_label' => [
                    'pt' => '~21.000 anos-luz',
                    'en' => '~21,000 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Pulsar binário relativístico',
                'physical_metrics' => [
                    'diameter_km' => 20,
                    'mass_solar' => 1.44,
                    'spin_period_ms' => 59.03,
                    'orbital_period_days' => 0.323,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em 1974, Russell Hulse e Joseph Taylor descobriram o primeiro pulsar orbitando outra estrela de nêutrons — duas esferas ultradensas girando uma em volta da outra em apenas 7 horas e 45 minutos na constelação da Águia',
                        'en' => 'In 1974, Russell Hulse and Joseph Taylor uncovered the first pulsar orbiting a companion neutron star — twin ultradense spheres whirling around each other every 7 hours 45 minutes in Aquila',
                    ],
                    'conceptual' => [
                        'pt' => 'Acompanhando os pulsos como um relógio atômico cósmico por décadas, eles viram as duas estrelas se aproximarem cerca de 3,5 metros por ano — perdendo energia exatamente na taxa prevista por Einstein para a emissão de ondas gravitacionais',
                        'en' => 'Tracking its pulses like a cosmic atomic clock for decades, astronomers watched the pair spiral ~3.5 meters closer every year — bleeding energy at the exact rate Einstein predicted for gravitational-wave emission',
                    ],
                    'technical' => [
                        'pt' => 'Sistema duplo de nêutrons (1,44 M☉ + 1,39 M☉; e = 0,617) exibindo precessão do periastro de 4,2° por ano (35.000 vezes maior que a de Mercúrio!). O decaimento orbital concorda com a Relatividade Geral em melhor que 0,2%, culminando numa fusão daqui a ~300 milhões de anos',
                        'en' => 'Double neutron-star binary (1.44 M☉ + 1.39 M☉; e = 0.617) showing 4.2°/yr periastron advance (35,000× Mercury’s). Its orbital decay matches General Relativity to better than 0.2%, culminating in a kilonova merger ~300 million years from now',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'geminga',
                'catalog_id' => 'PSR J0633+1746',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'Geminga',
                    'en' => 'Geminga',
                ],
                'tagline' => [
                    'pt' => 'O misterioso pulsar “silencioso em rádio” em Gêmeos — um dos faróis de raios gama mais próximos da Terra',
                    'en' => 'The elusive “radio-quiet” pulsar in Gemini — one of the nearest gamma-ray lighthouses to Earth',
                ],
                'constellation' => 'Gemini',
                'ra_deg' => 98.4756,
                'dec_deg' => 17.7703,
                'distance_ly' => 815,
                'distance_label' => [
                    'pt' => '~815 anos-luz',
                    'en' => '~815 light-years',
                ],
                'apparent_magnitude' => 25.5,
                'spectral_class' => 'Pulsar de raios gama',
                'physical_metrics' => [
                    'diameter_km' => 20,
                    'mass_solar' => 1.4,
                    'spin_period_ms' => 237.1,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Descoberta em 1972 como uma fonte intensa de raios gama que não aparecia em nenhum telescópio óptico ou de rádio, Geminga ganhou um nome duplo: “Gemini gamma-ray source” e “gh’è minga” — que no dialeto milanês significa “não está lá”',
                        'en' => 'Found in 1972 as a blazing gamma-ray beacon missing from every optical and radio telescope, Geminga got a double pun name: “Gemini gamma-ray source” and “gh’è minga” — Milanese dialect for “it’s not there”',
                    ],
                    'conceptual' => [
                        'pt' => 'Foram precisos vinte anos de caçada até satélites de raios X detectarem suas piscadas a cada 0,237 segundo: era uma estrela de nêutrons próxima, remanescente de uma supernova que explodiu há ~300 mil anos e pode ter ajudado a esculpir a Bolha Local ao redor do Sol',
                        'en' => 'It took a twenty-year hunt before X-ray satellites caught it blinking every 0.237 seconds: a nearby neutron star left by a supernova ~300,000 years ago that may have helped carve the Local Bubble surrounding our Sun',
                    ],
                    'technical' => [
                        'pt' => 'Protótipo dos pulsares de raios gama silenciosos em rádio (d ≈ 250 pc via paralaxe do Hubble). Observações do observatório HAWC revelaram um halo difuso de pósitrons de altíssima energia de ~2° ao seu redor, peça-chave no estudo da antimatéria cósmica local',
                        'en' => 'Prototype of radio-quiet gamma-ray pulsars (d ≈ 250 pc via Hubble parallax). HAWC gamma-ray maps uncovered a sprawling ~2° halo of ultra-high-energy positrons around it, central to studying local cosmic-ray antimatter',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── BURACOS NEGROS (2) ───────────────────────────────────────
            [
                'slug' => 'v404-cygni',
                'catalog_id' => 'V404 Cygni',
                'object_type' => CelestialObjectType::BlackHole,
                'name' => [
                    'pt' => 'V404 Cygni',
                    'en' => 'V404 Cygni',
                ],
                'tagline' => [
                    'pt' => 'O microquasar temperamental no Cisne que acorda em explosões furiosas de jatos — e revelou viver num raro sistema triplo',
                    'en' => 'The volatile microquasar in Cygnus flaring with violent relativistic jets — recently revealed to live in a rare triple system',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 306.0159,
                'dec_deg' => 33.8672,
                'distance_ly' => 7_800,
                'distance_label' => [
                    'pt' => '~7.800 anos-luz',
                    'en' => '~7,800 light-years',
                ],
                'apparent_magnitude' => 18.4,
                'spectral_class' => 'Microquasar (BH + K0IV)',
                'physical_metrics' => [
                    'mass_solar' => 9.0,
                    'schwarzschild_radius_km' => 26.6,
                    'orbital_period_days' => 6.47,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Por décadas V404 Cygni dorme quietinho em Cisne — até que, de tempos em tempos (como em 1938, 1989 e junho de 2015), o gás roubado de sua estrela vizinha despenca de repente e o buraco negro explode ficando 50 vezes mais brilhante que a Nebulosa do Caranguejo em raios X',
                        'en' => 'For decades V404 Cygni slumbers quietly in Cygnus — until periodically (1938, 1989, and June 2015) stolen gas suddenly floods inward and the black hole erupts 50 times brighter than the Crab Nebula in X-rays',
                    ],
                    'conceptual' => [
                        'pt' => 'Durante o surto de 2015, radiotelescópios registraram seus jatos de plasma balançando rapidamente como um irrigador de jardim cósmico — efeito direto do espaço-tempo sendo arrastado pelo giro do buraco negro',
                        'en' => 'During its 2015 outburst, radio telescopes watched its plasma jets wobble wildly like a cosmic lawn sprinkler — a direct signature of spacetime being dragged by the spinning black hole',
                    ],
                    'technical' => [
                        'pt' => 'Com distância VLBI precisa de 2,39 kpc e massa ~9 M☉, surpreendeu a astrofísica em 2024 quando dados do Gaia revelaram uma terceira estrela orbitando o par a ~3.500 UA — prova de que o buraco negro nasceu por “colapso direto” suave, sem o chute violento de supernova que teria quebrado o trio',
                        'en' => 'At a precise VLBI distance of 2.39 kpc (~9 M☉), it stunned astrophysicists in 2024 when Gaia data revealed a wide third star orbiting at ~3,500 AU — proving the black hole formed via gentle “direct collapse” without a violent supernova kick',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'holmberg-15a',
                'catalog_id' => 'Holm 15A*',
                'object_type' => CelestialObjectType::BlackHole,
                'name' => [
                    'pt' => 'Holmberg 15A*',
                    'en' => 'Holmberg 15A*',
                ],
                'tagline' => [
                    'pt' => 'Um buraco negro ultramassivo de 40 bilhões de Sóis — o maior já pesado diretamente pela órbita das estrelas ao redor',
                    'en' => 'A 40-billion-solar-mass ultramassive black hole — the heaviest ever weighed directly via surrounding star orbits',
                ],
                'constellation' => 'Cetus',
                'ra_deg' => 10.4603,
                'dec_deg' => -9.3032,
                'distance_ly' => 700_000_000,
                'distance_label' => [
                    'pt' => '~700 milhões de anos-luz',
                    'en' => '~700 million light-years',
                ],
                'apparent_magnitude' => 13.7,
                'spectral_class' => 'UMBH (BCG Abell 85)',
                'physical_metrics' => [
                    'mass_solar' => 40_000_000_000,
                    'schwarzschild_radius_km' => 118_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No centro do aglomerado Abell 85, a galáxia supergigante Holmberg 15A guarda um buraco negro tão monstruoso que seu horizonte de eventos tem cerca de 790 Unidades Astronômicas de raio — engolindo com folga todas as órbitas de todos os planetas do Sistema Solar',
                        'en' => 'At the heart of galaxy cluster Abell 85, supergiant Holmberg 15A harbors a black hole so monstrous its event horizon spans ~790 AU in radius — easily swallowing every planet orbit in our Solar System many times over',
                    ],
                    'conceptual' => [
                        'pt' => 'O núcleo de sua galáxia hospedeira está estranhamente “vazio” e esmaecido: sinal de que Holmberg 15A* nasceu da fusão de duas galáxias elípticas gigantes cujos buracos negros centrais funcionaram como pás de batedeira arremessando estrelas para longe',
                        'en' => 'Its host galaxy’s core is eerily depleted and faint: the telltale scar of two giant ellipticals merging while their twin central black holes acted like gravitational eggbeaters flinging core stars outward',
                    ],
                    'technical' => [
                        'pt' => 'Pesado diretamente em 2019 por modelagem dinâmica estelar com o espectrógrafo MUSE no VLT (ESO) em 4,0 ± 0,8 × 10¹⁰ M☉ (z = 0,055) — superando M87* em mais de seis vezes e definindo o recorde de medição dinâmica direta no Universo local',
                        'en' => 'Directly weighed in 2019 via stellar-orbit dynamical modeling with VLT/MUSE (ESO) at 4.0 ± 0.8 × 10¹⁰ M☉ (z = 0.055) — over six times heavier than M87* and setting the local Universe’s direct-measurement record',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── QUASARES EXTREMOS (3) ────────────────────────────────────
            [
                'slug' => 'apm-08279-5255',
                'catalog_id' => 'APM 08279+5255',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => 'APM 08279+5255',
                    'en' => 'APM 08279+5255',
                ],
                'tagline' => [
                    'pt' => 'Um quasar a 12 bilhões de anos-luz cercado pelo maior reservatório de água já descoberto no Universo — 140 trilhões de oceanos',
                    'en' => 'A quasar 12 billion light-years away wrapped in the largest water reservoir ever found — 140 trillion Earth oceans',
                ],
                'constellation' => 'Lynx',
                'ra_deg' => 127.9238,
                'dec_deg' => 52.7548,
                'distance_ly' => 12_000_000_000,
                'distance_label' => [
                    'pt' => '~12 bilhões de anos-luz',
                    'en' => '~12 billion light-years',
                ],
                'apparent_magnitude' => 15.2,
                'spectral_class' => 'QSO Lenteado (z = 3.91)',
                'physical_metrics' => [
                    'mass_solar' => 20_000_000_000,
                    'luminosity_solar' => 1_000_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Quando o Universo tinha apenas 1,6 bilhão de anos, este quasar na constelação do Lince já brilhava com a luz de um quatrilhão de Sóis — ampliado por lente gravitacional e envolto em uma nuvem titânica de vapor d’água',
                        'en' => 'When the Universe was just 1.6 billion years old, this Lynx quasar was already blazing with the light of a quadrillion Suns — magnified by gravitational lensing and swathed in a titanic cloud of water vapor',
                    ],
                    'conceptual' => [
                        'pt' => 'A quantidade de vapor d’água medida ao redor de seu buraco negro equivale a 140 trilhões de vezes toda a água de todos os oceanos da Terra — provando que a molécula da água já era abundante nos primórdios da história cósmica',
                        'en' => 'The water vapor enveloping its black hole totals 140 trillion times all the water in Earth’s oceans — proving water was already abundant early in cosmic history',
                    ],
                    'technical' => [
                        'pt' => 'Quasar de linhas de absorção largas (BAL QSO) em z = 3,911 com buraco negro de ~2 × 10¹⁰ M☉. Observações submilimétricas (Z-Spec/CSO e Plateau de Bure) revelaram gás molecular quente (~220 K) estendendo-se por centenas de anos-luz em torno do núcleo ativo',
                        'en' => 'A broad-absorption-line (BAL) quasar at z = 3.911 powered by a ~2 × 10¹⁰ M☉ black hole. Submillimeter spectroscopy (Z-Spec/CSO and Plateau de Bure) traced warm molecular gas (~220 K) spanning hundreds of light-years around the AGN',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'j0313-1806',
                'catalog_id' => 'J0313-1806',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => 'J0313−1806',
                    'en' => 'J0313−1806',
                ],
                'tagline' => [
                    'pt' => 'Um dos quasares mais antigos do cosmos — já pesando 1,6 bilhão de Sóis apenas 670 milhões de anos após o Big Bang',
                    'en' => 'One of the earliest quasars in the cosmos — already weighing 1.6 billion Suns just 670 million years after the Big Bang',
                ],
                'constellation' => 'Eridanus',
                'ra_deg' => 48.4327,
                'dec_deg' => -18.1101,
                'distance_ly' => 13_030_000_000,
                'distance_label' => [
                    'pt' => '~13,03 bilhões de anos-luz',
                    'en' => '~13.03 billion light-years',
                ],
                'apparent_magnitude' => 20.9,
                'spectral_class' => 'QSO Primordial (z = 7.642)',
                'physical_metrics' => [
                    'mass_solar' => 1_600_000_000,
                    'luminosity_solar' => 10_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A luz que recebemos de J0313−1806 viajou por mais de 13 bilhões de anos — ela partiu quando o Universo ainda estava saindo da “idade das trevas” cósmica, com menos de 5% da idade atual',
                        'en' => 'Light from J0313−1806 has traveled for over 13 billion years — departing while the Universe was still emerging from its cosmic dark ages, at under 5% of its present age',
                    ],
                    'conceptual' => [
                        'pt' => 'Seu tamanho desafia a física clássica: se um buraco negro começasse a partir da morte de uma primeira estrela comum, não haveria tempo suficiente desde o Big Bang para ele crescer até 1,6 bilhão de massas solares — sugerindo “sementes pesadas” nascidas do colapso direto de nuvens primordiais',
                        'en' => 'Its heft challenges classic growth models: starting from an ordinary first-generation star leaves too little time since the Big Bang to reach 1.6 billion solar masses — pointing toward “heavy seeds” born from direct-collapse primordial clouds',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto em 2021 via observatórios Pan-STARRS, Gemini, Keck e ALMA em redshift z = 7,642. Exibe ventos relativísticos de saída a ~20% da velocidade da luz enquanto sua galáxia hospedeira forma estrelas a uma taxa feroz de ~200 M☉ por ano',
                        'en' => 'Discovered in 2021 with Pan-STARRS, Gemini, Keck, and ALMA at redshift z = 7.642. It drives relativistic outflows at ~20% of light speed while its host galaxy churns out ~200 M☉ of new stars every year',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => '3c-279',
                'catalog_id' => '3C 279',
                'object_type' => CelestialObjectType::Quasar,
                'name' => [
                    'pt' => '3C 279',
                    'en' => '3C 279',
                ],
                'tagline' => [
                    'pt' => 'O blazar furioso de Virgem cujo jato relativístico foi fotografado em altíssima resolução pelo Event Horizon Telescope',
                    'en' => 'The blazing Virgo quasar whose twisted relativistic jet was resolved in exquisite detail by the Event Horizon Telescope',
                ],
                'constellation' => 'Virgo',
                'ra_deg' => 194.0465,
                'dec_deg' => -5.7893,
                'distance_ly' => 5_300_000_000,
                'distance_label' => [
                    'pt' => '~5,3 bilhões de anos-luz',
                    'en' => '~5.3 billion light-years',
                ],
                'apparent_magnitude' => 17.8,
                'spectral_class' => 'OVV Blazar (z = 0.536)',
                'physical_metrics' => [
                    'mass_solar' => 800_000_000,
                    'luminosity_solar' => 2_000_000_000_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A mais de 5 bilhões de anos-luz em Virgem, 3C 279 é um dos objetos mais violentamente variáveis do céu — capaz de multiplicar seu brilho dezenas de vezes em questão de dias em ondas de rádio, óptico e raios gama',
                        'en' => 'Over 5 billion light-years away in Virgo, 3C 279 is one of the sky’s most violently variable objects — surging dozens of times brighter in days across radio, optical, and gamma rays',
                    ],
                    'conceptual' => [
                        'pt' => 'Por apontar seu jato de partículas quase diretamente na direção da Terra a 99,5% da velocidade da luz, cria uma ilusão óptica relativística famosa: bolhas de plasma parecem viajar pelo céu a mais de 10 vezes a velocidade da luz (“movimento superluminal”)',
                        'en' => 'Because its particle jet points almost straight toward Earth at 99.5% of light speed, it produces a famous relativistic illusion: plasma knots appear to race sideways at over 10 times light speed (“superluminal motion”)',
                    ],
                    'technical' => [
                        'pt' => 'Quasar opticamente muito variável (OVV) em z = 0,536 (~8 × 10⁸ M☉). Em 2020, o Event Horizon Telescope revelou detalhes inéditos na base do jato em escala sub-ano-luz, mostrando uma estrutura inesperadamente perpendicular à direção do jato principal — possível disco de acreção em ação',
                        'en' => 'An optically violently variable (OVV) quasar at z = 0.536 (~8 × 10⁸ M☉). In 2020, the Event Horizon Telescope resolved its jet base on sub-light-year scales, exposing an unexpected feature perpendicular to the main jet — possibly the accretion disk in action',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── AGLOMERADOS DE GALÁXIAS (2) ──────────────────────────────
            [
                'slug' => 'fornax-cluster',
                'catalog_id' => 'Fornax Cluster',
                'object_type' => CelestialObjectType::GalaxyCluster,
                'name' => [
                    'pt' => 'Aglomerado de Fornax',
                    'en' => 'Fornax Cluster',
                ],
                'tagline' => [
                    'pt' => 'O segundo aglomerado rico de galáxias mais próximo de nós — joia absoluta do céu austral em torno de NGC 1399 e NGC 1365',
                    'en' => 'Our second-closest rich galaxy cluster — a southern-sky showcase anchored by NGC 1399 and barred spiral NGC 1365',
                ],
                'constellation' => 'Fornax',
                'ra_deg' => 54.6212,
                'dec_deg' => -35.4507,
                'distance_ly' => 62_000_000,
                'distance_label' => [
                    'pt' => '~62 milhões de anos-luz',
                    'en' => '~62 million light-years',
                ],
                'apparent_magnitude' => 9.6,
                'spectral_class' => 'Aglomerado de galáxias austral',
                'physical_metrics' => [
                    'diameter_ly' => 6_000_000,
                    'mass_solar' => 70_000_000_000_000,
                    'member_galaxies' => 200,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Enquanto o Aglomerado de Virgem brilha no norte do equador celeste, o Aglomerado de Fornax é o seu irmão elegante no Hemisfério Sul: centenas de galáxias concentradas num campo compacto e deslumbrante na constelação da Fornalha',
                        'en' => 'While the Virgo Cluster shines north of the celestial equator, the Fornax Cluster is its sleek Southern Hemisphere sibling: hundreds of galaxies packed into a compact, rich field in Fornax',
                    ],
                    'conceptual' => [
                        'pt' => 'Liderado pela elíptica gigante NGC 1399 e pela espetacular espiral barrada NGC 1365, Fornax é menor e mais calmo que Virgem — o que o torna um laboratório perfeito para observar como galáxias anãs perdem seu gás ao cair num aglomerado',
                        'en' => 'Anchored by giant elliptical NGC 1399 and the stunning barred spiral NGC 1365, Fornax is smaller and calmer than Virgo — making it an ideal lab for watching dwarf galaxies get stripped of gas as they fall in',
                    ],
                    'technical' => [
                        'pt' => 'Distante ~19 Mpc (~7 × 10¹³ M☉), apresenta subestrutura em fusão liderada pela radiogaláxia Fornax A (NGC 1316) a sudoeste. Sua riqueza de aglomerados globulares em torno de NGC 1399 (mais de 6.000!) ajuda a calibrar a constante de Hubble no céu austral',
                        'en' => 'At ~19 Mpc (~7 × 10¹³ M☉), it includes an infalling subgroup led by radio galaxy Fornax A (NGC 1316) to the southwest. NGC 1399’s swarm of over 6,000 globular clusters helps calibrate the Hubble constant in the southern sky',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'el-gordo',
                'catalog_id' => 'ACT-CL J0102-4915',
                'object_type' => CelestialObjectType::GalaxyCluster,
                'name' => [
                    'pt' => 'El Gordo (ACT-CL J0102−4915)',
                    'en' => 'El Gordo (ACT-CL J0102−4915)',
                ],
                'tagline' => [
                    'pt' => 'Um titã de 2 quatrilhões de massas solares em colisão a 7 bilhões de anos-luz — o aglomerado mais pesado do Universo distante',
                    'en' => 'A 2-quadrillion-solar-mass colliding titan 7 billion light-years away — the heaviest cluster known in the distant Universe',
                ],
                'constellation' => 'Phoenix',
                'ra_deg' => 15.7188,
                'dec_deg' => -49.2494,
                'distance_ly' => 7_200_000_000,
                'distance_label' => [
                    'pt' => '~7,2 bilhões de anos-luz',
                    'en' => '~7.2 billion light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Fusão de aglomerados (z = 0.87)',
                'physical_metrics' => [
                    'diameter_ly' => 10_000_000,
                    'mass_solar' => 2_100_000_000_000_000,
                    'member_galaxies' => 500,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Apelidado em espanhol de “El Gordo” pelos astrônomos que o encontraram no deserto do Atacama, este aglomerado colossal na constelação da Fênix existia quando o Universo tinha apenas metade da idade atual',
                        'en' => 'Nicknamed “El Gordo” (“the Fat One”) by astronomers observing from Chile’s Atacama Desert, this colossal cluster in Phoenix already existed when the Universe was only half its present age',
                    ],
                    'conceptual' => [
                        'pt' => 'Assim como o Aglomerado da Bala, El Gordo são dois aglomerados massivos colidindo em altíssima velocidade — curvando a luz de galáxias ao fundo em arcos bizarros apelidados pelo time do Webb de “O Anzol” e “A Fina”',
                        'en' => 'Like the Bullet Cluster, El Gordo is two massive clusters smashing together at blistering speed — warping background galaxies into striking gravitational-lens arcs nicknamed “El Anzuelo” (the Fishhook) and “La Flaca” by JWST scientists',
                    ],
                    'technical' => [
                        'pt' => 'Detectado via efeito Sunyaev–Zeldovich pelo Atacama Cosmology Telescope (z = 0,870) e pesado em ~2,1 × 10¹⁵ M☉ por lente gravitacional profunda do JWST (2023), que também descobriu nele uma estrela supergigante vermelha individual (“Quyllur”) a quase 11 bilhões de anos-luz',
                        'en' => 'Detected via the Sunyaev–Zeldovich effect by the Atacama Cosmology Telescope (z = 0.870) and weighed at ~2.1 × 10¹⁵ M☉ via deep JWST lensing (2023), which also magnified a single red supergiant star (“Quyllur”) nearly 11 billion light-years away',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── ANÃ BRANCA HISTÓRICA (1) ─────────────────────────────────
            [
                'slug' => '40-eridani-b',
                'catalog_id' => '40 Eri B',
                'object_type' => CelestialObjectType::WhiteDwarf,
                'name' => [
                    'pt' => '40 Eridani B',
                    'en' => '40 Eridani B',
                ],
                'tagline' => [
                    'pt' => 'A primeira anã branca descoberta na história — e o ponto mais fácil para ver matéria degenerada num telescópio amador',
                    'en' => 'The first white dwarf ever discovered — and the easiest place to spot degenerate matter through a backyard telescope',
                ],
                'constellation' => 'Eridanus',
                'ra_deg' => 63.8408,
                'dec_deg' => -7.6581,
                'distance_ly' => 16.34,
                'distance_label' => [
                    'pt' => '16,3 anos-luz',
                    'en' => '16.3 light-years',
                ],
                'apparent_magnitude' => 9.52,
                'spectral_class' => 'DA4 (Anã branca)',
                'physical_metrics' => [
                    'diameter_km' => 17_800,
                    'mass_solar' => 0.57,
                    'surface_temp_k' => 16_500,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Ao contrário de Sirius B, que fica escondida no clarão da estrela mais brilhante do céu, 40 Eridani B orbita bem afastada de sua vizinha principal — podendo ser vista com facilidade até em pequenos telescópios amadores',
                        'en' => 'Unlike Sirius B hiding inside the glare of the night sky’s brightest star, 40 Eridani B sits widely separated from its primary — easily spotted even through modest backyard telescopes',
                    ],
                    'conceptual' => [
                        'pt' => 'Avistada por William Herschel em 1783, ela intrigou os astrônomos em 1910 ao se mostrar quente e branca (16.500 K) porém minúscula em brilho: foi a pista que inaugurou o conceito de anãs brancas. Na cultura pop, o sistema triplo 40 Eridani (Keid) é famoso como o lar fictício do planeta Vulcano, de Star Trek',
                        'en' => 'Spotted by William Herschel in 1783, it baffled astronomers in 1910 by glowing hot white (16,500 K) despite being faint — sparking the discovery of white dwarfs. In pop culture, the 40 Eridani (Keid) triple system is famously home to Star Trek’s fictional planet Vulcan',
                    ],
                    'technical' => [
                        'pt' => 'Componente de um sistema triplo próximo (5,01 pc) com a anã K0.5V 40 Eri A e a anã vermelha 40 Eri C (com quem forma uma binária de 252 anos). Medições de redshift gravitacional e paralaxe Gaia cravam sua massa em 0,573 M☉ e diâmetro de ~17.800 km (~1,4× o da Terra)',
                        'en' => 'Member of a nearby triple system (5.01 pc) with K0.5V dwarf 40 Eri A and red dwarf 40 Eri C (orbiting C every 252 years). Gravitational redshift and Gaia parallax pin its mass to 0.573 M☉ and diameter to ~17,800 km (~1.4× Earth)',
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
