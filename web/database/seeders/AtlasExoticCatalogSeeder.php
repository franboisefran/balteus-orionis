<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Database\Seeder;

class AtlasExoticCatalogSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();

        $objects = [
            // ── PULSARES & ESTRELAS DE NÊUTRONS (5) ──────────────────────
            [
                'slug' => 'vela-pulsar',
                'catalog_id' => 'PSR B0833-45',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'Pulsar de Vela',
                    'en' => 'Vela Pulsar',
                ],
                'tagline' => [
                    'pt' => 'Um farol cósmico de 20 km no céu austral girando 11 vezes por segundo dentro dos restos de uma supernova',
                    'en' => 'A 20-km cosmic lighthouse in the southern sky spinning 11 times a second inside supernova debris',
                ],
                'constellation' => 'Vela',
                'ra_deg' => 128.8359,
                'dec_deg' => -45.1764,
                'distance_ly' => 936,
                'distance_label' => [
                    'pt' => '~936 anos-luz',
                    'en' => '~936 light-years',
                ],
                'apparent_magnitude' => 23.6,
                'spectral_class' => 'Pulsar (Estrela de nêutrons)',
                'physical_metrics' => [
                    'diameter_km' => 20,
                    'mass_solar' => 1.4,
                    'spin_period_ms' => 89.3,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'No coração da constelação austral de Vela, o núcleo esmagado de uma estrela que explodiu há cerca de 11 mil anos gira mais rápido que uma hélice de helicóptero — varrendo a Terra com pulsos de rádio e raios gama onze vezes a cada segundo',
                        'en' => 'At the heart of the southern constellation Vela, the crushed core of a star that exploded ~11,000 years ago spins faster than a helicopter rotor — sweeping Earth with radio and gamma-ray pulses eleven times every second',
                    ],
                    'conceptual' => [
                        'pt' => 'Imagine comprimir uma massa maior que a do Sol inteiro dentro de uma esfera do tamanho de uma cidade pequena. Uma única colher de chá da matéria do Pulsar de Vela pesaria centenas de milhões de toneladas na Terra',
                        'en' => 'Imagine squeezing more mass than the entire Sun into a sphere the size of a small city. A single teaspoon of Vela Pulsar matter would weigh hundreds of millions of tons on Earth',
                    ],
                    'technical' => [
                        'pt' => 'Com período de rotação de 89,33 ms e paralaxe VLBI precisa de 287 pc (~936 al), é a fonte persistente mais brilhante do céu em raios gama de alta energia (Fermi-LAT) e famosa por seus “glitches” — acelerações súbitas causadas por vórtices no superfluido interno de nêutrons',
                        'en' => 'Spinning every 89.33 ms at a VLBI parallax distance of 287 pc (~936 ly), it is the brightest persistent high-energy gamma-ray source in the sky (Fermi-LAT) and famous for sudden spin-up glitches driven by superfluid neutron vortices inside its crust',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'crab-pulsar',
                'catalog_id' => 'PSR B0531+21',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'Pulsar do Caranguejo',
                    'en' => 'Crab Pulsar',
                ],
                'tagline' => [
                    'pt' => 'O dínamo central da Nebulosa do Caranguejo, girando 30 vezes por segundo desde a supernova de 1054 d.C.',
                    'en' => 'The central engine of the Crab Nebula, spinning 30 times a second since the supernova of 1054 CE',
                ],
                'constellation' => 'Taurus',
                'ra_deg' => 83.6331,
                'dec_deg' => 22.0145,
                'distance_ly' => 6_500,
                'distance_label' => [
                    'pt' => '~6.500 anos-luz',
                    'en' => '~6,500 light-years',
                ],
                'apparent_magnitude' => 16.5,
                'spectral_class' => 'Pulsar jovem (M1)',
                'physical_metrics' => [
                    'diameter_km' => 20,
                    'mass_solar' => 1.4,
                    'spin_period_ms' => 33.5,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Bem no centro da Nebulosa do Caranguejo (M1), uma estrela de nêutrons recém-nascida — menos de mil anos de idade — pisca trinta vezes por segundo em todas as faixas do espectro, do rádio aos raios gama',
                        'en' => 'Right at the center of the Crab Nebula (M1), a newborn neutron star — under a thousand years old — flashes thirty times per second across the entire spectrum, from radio to gamma rays',
                    ],
                    'conceptual' => [
                        'pt' => 'Enquanto desacelera milissegundo a milissegundo, sua energia rotacional é convertida em ventos de partículas quase à velocidade da luz que mantêm toda a Nebulosa do Caranguejo brilhando quase mil anos após a explosão',
                        'en' => 'As it gradually slows down, its rotational energy powers near-light-speed particle winds that keep the entire Crab Nebula glowing nearly a millennium after the original detonation',
                    ],
                    'technical' => [
                        'pt' => 'Primeiro pulsar diretamente associado a um remanescente de supernova histórica (SN 1054). Com período de 33,5 ms e campo magnético superficial de ~3,8 × 10¹² G, injeta ~5 × 10³⁸ erg/s na nebulosa de vento de pulsar — cerca de 100.000 vezes a luminosidade do Sol',
                        'en' => 'The first pulsar directly linked to a historical supernova remnant (SN 1054). With a 33.5 ms period and ~3.8 × 10¹² G surface magnetic field, it injects ~5 × 10³⁸ erg/s into its pulsar wind nebula — roughly 100,000 times the Sun’s luminosity',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'psr-b1919-21',
                'catalog_id' => 'PSR B1919+21',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'PSR B1919+21 (LGM-1)',
                    'en' => 'PSR B1919+21 (LGM-1)',
                ],
                'tagline' => [
                    'pt' => 'O primeiro pulsar descoberto na história por Jocelyn Bell Burnell — inicialmente apelidado de “Pequenos Homens Verdes”',
                    'en' => 'The first pulsar ever discovered by Jocelyn Bell Burnell — originally nicknamed “Little Green Men 1”',
                ],
                'constellation' => 'Vulpecula',
                'ra_deg' => 290.4367,
                'dec_deg' => 21.8840,
                'distance_ly' => 2_283,
                'distance_label' => [
                    'pt' => '~2.280 anos-luz',
                    'en' => '~2,280 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Radiopulsar',
                'physical_metrics' => [
                    'diameter_km' => 20,
                    'mass_solar' => 1.4,
                    'spin_period_ms' => 1_337.3,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em 1967, examinando quilômetros de rolos de papel de um radiotelescópio em Cambridge, a doutoranda Jocelyn Bell Burnell notou um “rabisco” que se repetia com precisão absurda a cada 1,337 segundo — o primeiro pulsar jamais detectado',
                        'en' => 'In 1967, scanning miles of chart paper from a Cambridge radio telescope, graduate student Jocelyn Bell Burnell spotted a tiny “scruff” repeating with uncanny precision every 1.337 seconds — the first pulsar ever detected',
                    ],
                    'conceptual' => [
                        'pt' => 'O sinal era tão regular que a equipe brincou chamando-o de LGM-1 (“Little Green Men”), até encontrar outros pulsares em regiões opostas do céu. Suas ondas empilhadas ficaram eternizadas na icônica capa do álbum Unknown Pleasures, do Joy Division',
                        'en' => 'The beat was so clockwork-steady that the team jokingly labeled it LGM-1 (“Little Green Men”) until more pulsars appeared across the sky. Its stacked radio waveforms later became iconic on the cover of Joy Division’s Unknown Pleasures',
                    ],
                    'technical' => [
                        'pt' => 'Também catalogado como CP 1919 (Cambridge Pulsar), tem período P = 1,337302 s, derivada dP/dt = 1,35 × 10⁻¹⁵ s/s e idade característica de ~16 Ma. Confirmou experimentalmente a existência de estrelas de nêutrons previstas teoricamente em 1934',
                        'en' => 'Also designated CP 1919 (Cambridge Pulsar), it has a spin period P = 1.337302 s, spindown rate dP/dt = 1.35 × 10⁻¹⁵ s/s, and characteristic age ~16 Myr — delivering the first observational proof of neutron stars predicted in 1934',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'psr-b1257-12',
                'catalog_id' => 'PSR B1257+12',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'Lich (PSR B1257+12)',
                    'en' => 'Lich (PSR B1257+12)',
                ],
                'tagline' => [
                    'pt' => 'Um pulsar de milissegundo que abriga os primeiros exoplanetas confirmados fora do Sistema Solar',
                    'en' => 'A millisecond pulsar orbited by the very first confirmed exoplanets beyond our Solar System',
                ],
                'constellation' => 'Virgo',
                'ra_deg' => 195.0139,
                'dec_deg' => 12.6825,
                'distance_ly' => 2_300,
                'distance_label' => [
                    'pt' => '~2.300 anos-luz',
                    'en' => '~2,300 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Pulsar de milissegundo',
                'physical_metrics' => [
                    'diameter_km' => 20,
                    'mass_solar' => 1.4,
                    'spin_period_ms' => 6.22,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Três anos antes da famosa descoberta em 51 Pegasi, astrônomos encontraram os primeiros planetas fora do Sistema Solar no lugar mais improvável possível: orbitando um cadáver estelar que gira 161 vezes por segundo',
                        'en' => 'Three years before the famous 51 Pegasi discovery, astronomers found the first confirmed planets outside our Solar System in the least hospitable place imaginable: orbiting a stellar corpse spinning 161 times a second',
                    ],
                    'conceptual' => [
                        'pt' => 'Seus três mundos — Draugr, Poltergeist e Phobetor — provavelmente se condensaram a partir dos destroços deixados pela explosão que criou o pulsar, sendo banhados constantemente por radiação de alta energia',
                        'en' => 'Its three worlds — Draugr, Poltergeist, and Phobetor — likely condensed from debris left behind after the progenitor exploded, bathed relentlessly in high-energy radiation',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto em 1990 por Aleksander Wolszczan no Radiotelescópio de Arecibo (P = 6,219 ms). Pequenas variações nos tempos de chegada dos pulsos revelaram em 1992–1994 três planetas, incluindo Draugr, com apenas ~0,02 M⊕ (duas vezes a massa da Lua)',
                        'en' => 'Discovered in 1990 by Aleksander Wolszczan with the Arecibo telescope (P = 6.219 ms). Minute pulse-arrival timing shifts revealed three planets in 1992–1994, including Draugr at just ~0.02 M⊕ (twice the Moon’s mass)',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'sgr-1806-20',
                'catalog_id' => 'SGR 1806-20',
                'object_type' => CelestialObjectType::Pulsar,
                'name' => [
                    'pt' => 'Magnetar SGR 1806−20',
                    'en' => 'Magnetar SGR 1806−20',
                ],
                'tagline' => [
                    'pt' => 'Um dos maiores ímãs do Universo — cuja erupção em 2004 atingiu e ionizou a atmosfera da Terra a 28 mil anos-luz',
                    'en' => 'One of the strongest magnets in the Universe — whose 2004 starquake ionized Earth’s upper atmosphere from 28,000 light-years away',
                ],
                'constellation' => 'Sagittarius',
                'ra_deg' => 272.1638,
                'dec_deg' => -20.4111,
                'distance_ly' => 28_000,
                'distance_label' => [
                    'pt' => '~28.000 anos-luz',
                    'en' => '~28,000 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Magnetar (SGR)',
                'physical_metrics' => [
                    'diameter_km' => 20,
                    'mass_solar' => 1.4,
                    'spin_period_ms' => 7_547.7,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em 27 de dezembro de 2004, um clarão de raios gama vindo do outro lado da Via Láctea saturava todos os detectores espaciais em órbita e expandia temporariamente a ionosfera da Terra — tudo por causa de um “terremoto estelar” numa esfera de 20 km',
                        'en' => 'On December 27, 2004, a gamma-ray flash from across the Milky Way saturated every space detector in orbit and measurably disturbed Earth’s ionosphere — all triggered by a “starquake” on a 20-km sphere',
                    ],
                    'conceptual' => [
                        'pt' => 'Magnetares são estrelas de nêutrons com campos magnéticos trilhões de vezes mais fortes que os da Terra: a meio caminho entre a Terra e a Lua, SGR 1806−20 apagaria todos os cartões magnéticos do planeta num instante',
                        'en' => 'Magnetars are neutron stars with magnetic fields trillions of times stronger than Earth’s: placed halfway to the Moon, SGR 1806−20 would wipe every magnetic strip on Earth in an instant',
                    ],
                    'technical' => [
                        'pt' => 'Repetidor de raios gama moles com campo magnético dipolar estimado em ~2 × 10¹⁵ G e período de 7,55 s. Em 0,2 segundo, o clarão gigante de 2004 liberou tanta energia (~10⁴⁶ erg) quanto o Sol irradia em cerca de 250 mil anos',
                        'en' => 'A soft gamma repeater with an estimated dipolar field of ~2 × 10¹⁵ G and a 7.55 s rotation period. In just 0.2 seconds, its 2004 giant flare released ~10⁴⁶ erg — more energy than the Sun emits in roughly 250,000 years',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── EXOPLANETAS (5) ──────────────────────────────────────────
            [
                'slug' => 'proxima-centauri-b',
                'catalog_id' => 'Proxima Cen b',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'Proxima Centauri b',
                    'en' => 'Proxima Centauri b',
                ],
                'tagline' => [
                    'pt' => 'O exoplaneta mais próximo da Terra: um mundo rochoso na zona temperada da nossa estrela vizinha',
                    'en' => 'The closest known exoplanet to Earth: a rocky world in the temperate zone of our nearest neighboring star',
                ],
                'constellation' => 'Centaurus',
                'ra_deg' => 217.4290,
                'dec_deg' => -62.6795,
                'distance_ly' => 4.2465,
                'distance_label' => [
                    'pt' => '4,25 anos-luz',
                    'en' => '4.25 light-years',
                ],
                'apparent_magnitude' => 11.13,
                'spectral_class' => 'Planeta terrestre (anã M5.5V)',
                'physical_metrics' => [
                    'radius_earth' => 1.07,
                    'mass_earth' => 1.07,
                    'orbital_period_days' => 11.19,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Orbitando a estrela mais próxima do Sol, Proxima Centauri b está a apenas 4,25 anos-luz de nós — e tem massa e tamanho muito parecidos com os da Terra, recebendo energia compatível com água líquida',
                        'en' => 'Orbiting the star nearest to our Sun, Proxima Centauri b lies just 4.25 light-years away — closely matching Earth’s mass and size while receiving starlight compatible with liquid water',
                    ],
                    'conceptual' => [
                        'pt' => 'Um ano lá dura apenas 11 dias terrestres e o planeta provavelmente mantém sempre a mesma face voltada para sua anã vermelha. O grande mistério é se sua atmosfera sobreviveu às intensas erupções estelares de Proxima',
                        'en' => 'A year there lasts just 11 Earth days and the world is likely tidally locked to its red dwarf host. The big open question is whether its atmosphere survived Proxima’s fierce stellar flares',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto em 2016 pela campanha Pale Red Dot (HARPS/ESO) via velocidade radial e refinado pelo espectrógrafo ESPRESSO no VLT: massa mínima m sin i = 1,07 ± 0,06 M⊕, semieixo maior de 0,0486 UA e fluxo incidente de ~65% do fluxo solar terrestre',
                        'en' => 'Discovered in 2016 by the Pale Red Dot campaign (HARPS/ESO) via radial velocity and refined by ESPRESSO at the VLT: minimum mass m sin i = 1.07 ± 0.06 M⊕, semi-major axis 0.0486 AU, receiving ~65% of Earth’s solar irradiance',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'trappist-1e',
                'catalog_id' => 'TRAPPIST-1e',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'TRAPPIST-1e',
                    'en' => 'TRAPPIST-1e',
                ],
                'tagline' => [
                    'pt' => 'Um dos sete planetas rochosos compactados em volta de uma estrela anã do tamanho de Júpiter — forte candidato à habitabilidade',
                    'en' => 'One of seven rocky worlds packed tightly around a Jupiter-sized dwarf star — a prime habitability candidate',
                ],
                'constellation' => 'Aquarius',
                'ra_deg' => 346.6223,
                'dec_deg' => -5.0414,
                'distance_ly' => 40.66,
                'distance_label' => [
                    'pt' => '40,7 anos-luz',
                    'en' => '40.7 light-years',
                ],
                'apparent_magnitude' => 18.8,
                'spectral_class' => 'Planeta terrestre (anã M8V)',
                'physical_metrics' => [
                    'radius_earth' => 0.92,
                    'mass_earth' => 0.69,
                    'orbital_period_days' => 6.1,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'O sistema TRAPPIST-1 é um sistema solar em miniatura com sete planetas do tamanho da Terra, todos cabendo dentro da órbita de Mercúrio. No meio desse desfile, TRAPPIST-1e ocupa o ponto ideal de temperatura',
                        'en' => 'The TRAPPIST-1 system is a miniature solar system of seven Earth-sized worlds all fitting inside Mercury’s orbit. Right in the middle sits TRAPPIST-1e in the temperature sweet spot',
                    ],
                    'conceptual' => [
                        'pt' => 'Se você estivesse de pé na superfície de TRAPPIST-1e, os planetas vizinhos cruzariam o céu maiores do que a nossa Lua cheia — com fases, nuvens e continentes visíveis a olho nu sob um sol vermelho-alaranjado',
                        'en' => 'Standing on TRAPPIST-1e, neighboring planets would sweep across the sky appearing larger than Earth’s full Moon — displaying phases and weather to the naked eye beneath a deep orange-red sun',
                    ],
                    'technical' => [
                        'pt' => 'Em cadeia de ressonância orbital com seus seis irmãos, tem raio de 0,92 R⊕, massa de 0,692 M⊕ e densidade de ~4,9 g/cm³ (compatível com núcleo de ferro denso). É um dos alvos prioritários de espectroscopia de transmissão do Telescópio Espacial James Webb',
                        'en' => 'Locked in a resonant orbital chain with its six siblings, it measures 0.92 R⊕, 0.692 M⊕, and ~4.9 g/cm³ density (consistent with an iron-rich core). It is a premier transmission-spectroscopy target for the James Webb Space Telescope',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => '51-pegasi-b',
                'catalog_id' => '51 Peg b',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => '51 Pegasi b (Dimidium)',
                    'en' => '51 Pegasi b (Dimidium)',
                ],
                'tagline' => [
                    'pt' => 'O “Júpiter quente” que inaugurou a era dos exoplanetas ao redor de estrelas tipo solar e rendeu o Nobel de Física de 2019',
                    'en' => 'The “hot Jupiter” that launched the exoplanet era around Sun-like stars and earned the 2019 Nobel Prize in Physics',
                ],
                'constellation' => 'Pegasus',
                'ra_deg' => 344.3666,
                'dec_deg' => 20.7688,
                'distance_ly' => 50.6,
                'distance_label' => [
                    'pt' => '50,6 anos-luz',
                    'en' => '50.6 light-years',
                ],
                'apparent_magnitude' => 5.46,
                'spectral_class' => 'Júpiter quente (estrela G2IV)',
                'physical_metrics' => [
                    'radius_earth' => 14.2,
                    'mass_jupiter' => 0.47,
                    'orbital_period_days' => 4.23,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em 1995, Michel Mayor e Didier Queloz sacudiram a astronomia ao anunciar um gigante gasoso com metade da massa de Júpiter orbitando colado a uma estrela parecida com o Sol — completando uma volta inteira em pouco mais de 4 dias',
                        'en' => 'In 1995, Michel Mayor and Didier Queloz shook astronomy by announcing a gas giant half Jupiter’s mass hugging a Sun-like star — whipping around a full orbit in just over 4 days',
                    ],
                    'conceptual' => [
                        'pt' => 'Até então, todos achavam que gigantes gasosos só podiam existir longe da estrela, como Júpiter e Saturno. 51 Pegasi b provou que planetas migram dramaticamente através de seus discos protoplanetários, reescrevendo os livros de formação planetária',
                        'en' => 'Until then, everyone assumed gas giants could only reside far from their star like Jupiter and Saturn. 51 Pegasi b proved planets migrate dramatically through protoplanetary disks, rewriting planet-formation theory',
                    ],
                    'technical' => [
                        'pt' => 'Detectado pelo espectrógrafo ELODIE (Observatório de Haute-Provence) com amplitude de velocidade radial de ~56 m/s, orbita a 0,0527 UA (temperatura de equilíbrio ~1.280 K). Sua estrela hospedeira, 51 Pegasi, é visível a olho nu em Pégaso',
                        'en' => 'Detected with the ELODIE spectrograph (Observatoire de Haute-Provence) via a ~56 m/s radial-velocity wobble, it orbits at 0.0527 AU (equilibrium temperature ~1,280 K). Its host star 51 Pegasi is visible to the naked eye in Pegasus',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'hd-189733-b',
                'catalog_id' => 'HD 189733 b',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'HD 189733 b',
                    'en' => 'HD 189733 b',
                ],
                'tagline' => [
                    'pt' => 'Um gigante azul-cobalto enganador: seus ventos de 8.700 km/h carregam chuvas horizontais de vidro derretido',
                    'en' => 'A deceptively cobalt-blue giant: its 8,700 km/h winds whip molten silicate glass sideways like rain',
                ],
                'constellation' => 'Vulpecula',
                'ra_deg' => 300.1821,
                'dec_deg' => 22.7109,
                'distance_ly' => 64.5,
                'distance_label' => [
                    'pt' => '64,5 anos-luz',
                    'en' => '64.5 light-years',
                ],
                'apparent_magnitude' => 7.65,
                'spectral_class' => 'Júpiter quente (estrela K2V)',
                'physical_metrics' => [
                    'radius_earth' => 12.7,
                    'mass_jupiter' => 1.13,
                    'orbital_period_days' => 2.22,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'De longe, HD 189733 b lembra um ponto azul profundo parecido com a Terra — mas não há oceanos lá. A cor vem de nuvens escaldantes de partículas de silicato espalhando luz azul numa atmosfera a cerca de 1.000 °C',
                        'en' => 'From afar, HD 189733 b resembles a deep blue dot like Earth — yet it holds no oceans. Its hue comes from scorching clouds of silicate particles scattering blue light in a ~1,000 °C atmosphere',
                    ],
                    'conceptual' => [
                        'pt' => 'Foi o primeiro exoplaneta a ter sua cor verdadeira medida diretamente pelo Hubble e um dos primeiros a receber um mapa térmico global — revelando um ponto mais quente deslocado para leste por ventos supersônicos',
                        'en' => 'It was the first exoplanet to have its true visible color measured directly by Hubble and one of the first mapped thermally — revealing a hot spot shifted eastward by supersonic jet streams',
                    ],
                    'technical' => [
                        'pt' => 'Júpiter quente em trânsito (P = 2,2186 dias, a = 0,031 UA, massa 1,13 M♃). Observações recentes do JWST (2024) detectaram sulfeto de hidrogênio (H₂S), água, CO₂ e CO em sua atmosfera, consolidando-o como padrão de referência em atmosferas exoplanetárias',
                        'en' => 'A transiting hot Jupiter (P = 2.2186 days, a = 0.031 AU, mass 1.13 M♃). Recent JWST spectroscopy (2024) detected hydrogen sulfide (H₂S), water, CO₂, and CO in its atmosphere, cementing its status as an exoplanet-atmosphere benchmark',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'kepler-186f',
                'catalog_id' => 'Kepler-186f',
                'object_type' => CelestialObjectType::Exoplanet,
                'name' => [
                    'pt' => 'Kepler-186f',
                    'en' => 'Kepler-186f',
                ],
                'tagline' => [
                    'pt' => 'O primeiro planeta do tamanho da Terra confirmado na zona habitável de outra estrela',
                    'en' => 'The first confirmed Earth-sized planet discovered in the habitable zone of another star',
                ],
                'constellation' => 'Cygnus',
                'ra_deg' => 298.6527,
                'dec_deg' => 43.9550,
                'distance_ly' => 582,
                'distance_label' => [
                    'pt' => '~582 anos-luz',
                    'en' => '~582 light-years',
                ],
                'apparent_magnitude' => 14.6,
                'spectral_class' => 'Planeta terrestre (anã M1V)',
                'physical_metrics' => [
                    'radius_earth' => 1.17,
                    'mass_earth' => 1.4,
                    'orbital_period_days' => 129.9,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Anunciado em 2014 a partir dos dados do telescópio espacial Kepler, Kepler-186f foi o marco histórico que mostrou que mundos quase do tamanho exato da Terra realmente existem em órbitas temperadas ao redor de outras estrelas',
                        'en' => 'Announced in 2014 from Kepler Space Telescope data, Kepler-186f was the milestone proving that nearly Earth-sized worlds truly exist in temperate orbits around other stars',
                    ],
                    'conceptual' => [
                        'pt' => 'Ele fica na borda externa da zona habitável de uma anã vermelha, recebendo cerca de um terço da luz que a Terra recebe do Sol — parecido com o brilho do fim de tarde terrestre mesmo ao meio-dia local',
                        'en' => 'It orbits near the outer edge of a red dwarf’s habitable zone, receiving roughly one-third the sunlight Earth gets — like late-afternoon brightness on Earth even at local noon',
                    ],
                    'technical' => [
                        'pt' => 'Quinto planeta de um sistema compacto em Cisne (P = 129,94 dias, raio = 1,17 ± 0,08 R⊕). Por estar abaixo do limiar de ~1,5 R⊕, modelos internos indicam alta probabilidade de composição rochosa de ferro e silicatos, embora sua massa exata ainda aguarde medição direta',
                        'en' => 'The fifth planet of a compact system in Cygnus (P = 129.94 days, radius 1.17 ± 0.08 R⊕). Sitting below the ~1.5 R⊕ radius gap, interior models strongly favor a rocky iron-silicate composition, though its exact mass awaits direct measurement',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── AGLOMERADOS DE GALÁXIAS (5) ──────────────────────────────
            [
                'slug' => 'virgo-cluster',
                'catalog_id' => 'Virgo Cluster',
                'object_type' => CelestialObjectType::GalaxyCluster,
                'name' => [
                    'pt' => 'Aglomerado de Virgem',
                    'en' => 'Virgo Cluster',
                ],
                'tagline' => [
                    'pt' => 'A metrópole gravitacional mais próxima de nós: mais de 1.300 galáxias puxando o nosso Grupo Local',
                    'en' => 'Our nearest cosmic metropolis: over 1,300 galaxies gravitationally tugging on our own Local Group',
                ],
                'constellation' => 'Virgo',
                'ra_deg' => 186.7500,
                'dec_deg' => 12.7200,
                'distance_ly' => 53_800_000,
                'distance_label' => [
                    'pt' => '~53,8 milhões de anos-luz',
                    'en' => '~53.8 million light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Aglomerado rico de galáxias',
                'physical_metrics' => [
                    'diameter_ly' => 15_000_000,
                    'mass_solar' => 1_200_000_000_000_000,
                    'member_galaxies' => 1_300,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Se a Via Láctea e Andrômeda formam uma pequena vila (o Grupo Local), o Aglomerado de Virgem é a capital da província: mais de mil galáxias concentradas numa mesma região do céu — incluindo a gigante M87 bem no centro',
                        'en' => 'If the Milky Way and Andromeda form a small village (the Local Group), the Virgo Cluster is the regional capital: over a thousand galaxies crowded into one patch of sky — anchored by giant M87 at its heart',
                    ],
                    'conceptual' => [
                        'pt' => 'O Aglomerado de Virgem ocupa o centro do Superaglomerado de Virgem, do qual fazemos parte. Sua gravidade é tão colossal (~1,2 quatrilhão de massas solares) que freia a expansão cósmica da nossa vizinhança',
                        'en' => 'The Virgo Cluster forms the gravitational core of our home Virgo Supercluster. Its colossal ~1.2-quadrillion-solar-mass pull measurably slows the cosmic expansion around our neighborhood',
                    ],
                    'technical' => [
                        'pt' => 'Distante ~16,5 Mpc e espalhado por ~8° no céu (abrigando 16 objetos do catálogo Messier, incluindo a Cadeia de Markarian), exibe estrutura ainda em montagem com múltiplos subgrupos e um meio intraglomerado a ~30 milhões de K brilhando intensamente em raios X',
                        'en' => 'At ~16.5 Mpc spanning ~8° on the sky (containing 16 Messier galaxies including Markarian’s Chain), it is still dynamically assembling from multiple subgroups immersed in ~30-million-kelvin X-ray-emitting intracluster gas',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'coma-cluster',
                'catalog_id' => 'Abell 1656',
                'object_type' => CelestialObjectType::GalaxyCluster,
                'name' => [
                    'pt' => 'Aglomerado de Coma',
                    'en' => 'Coma Cluster',
                ],
                'tagline' => [
                    'pt' => 'Onde Fritz Zwicky percebeu em 1933 que faltava massa no Universo — o nascimento do conceito de matéria escura',
                    'en' => 'Where Fritz Zwicky noticed in 1933 that the Universe was missing mass — giving birth to the concept of dark matter',
                ],
                'constellation' => 'Coma Berenices',
                'ra_deg' => 194.9531,
                'dec_deg' => 27.9807,
                'distance_ly' => 321_000_000,
                'distance_label' => [
                    'pt' => '~321 milhões de anos-luz',
                    'en' => '~321 million light-years',
                ],
                'apparent_magnitude' => 11.5,
                'spectral_class' => 'Aglomerado rico (Abell 1656)',
                'physical_metrics' => [
                    'diameter_ly' => 20_000_000,
                    'mass_solar' => 1_000_000_000_000_000,
                    'member_galaxies' => 1_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A mais de 300 milhões de anos-luz, o Aglomerado de Coma reúne mais de mil galáxias densamente empacotadas em torno de duas supergaláxias elípticas (NGC 4874 e NGC 4889) — quase cada pontinho numa foto profunda ali é uma galáxia inteira',
                        'en' => 'Over 300 million light-years away, the Coma Cluster packs more than a thousand galaxies tightly around two supergiant ellipticals (NGC 4874 and NGC 4889) — almost every speck in a deep photo there is an entire galaxy',
                    ],
                    'conceptual' => [
                        'pt' => 'Em 1933, o astrofísico Fritz Zwicky mediu a velocidade frenética das galáxias em Coma e concluiu que elas deveriam escapar voando para o espaço, a menos que houvesse uma enorme quantidade de “dunkle Materie” (matéria escura) segurando tudo junto',
                        'en' => 'In 1933, astrophysicist Fritz Zwicky measured the frantic speeds of Coma’s galaxies and realized they should fly apart unless vast amounts of invisible “dunkle Materie” (dark matter) held the cluster together',
                    ],
                    'technical' => [
                        'pt' => 'Aglomerado rico e virializado a z = 0,0231 (~99 Mpc) com dispersão de velocidades ~1.000 km/s. Dominado por elípticas e lenticulares (efeito morfologia–densidade), abriga ainda dezenas de galáxias ultradifusas (UDGs) e um halo de gás a ~10⁸ K visível em raios X',
                        'en' => 'A rich, virialized cluster at z = 0.0231 (~99 Mpc) with a ~1,000 km/s velocity dispersion. Dominated by ellipticals and lenticulars (morphology–density relation), it also hosts dozens of ultra-diffuse galaxies (UDGs) and ~10⁸ K X-ray plasma',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'stephans-quintet',
                'catalog_id' => 'HCG 92',
                'object_type' => CelestialObjectType::GalaxyCluster,
                'name' => [
                    'pt' => 'Quinteto de Stephan',
                    'en' => 'Stephan’s Quintet',
                ],
                'tagline' => [
                    'pt' => 'Um engavetamento cósmico de galáxias rasgando ondas de choque maiores que a Via Láctea',
                    'en' => 'A cosmic pile-up of colliding galaxies ripping shockwaves larger than the entire Milky Way',
                ],
                'constellation' => 'Pegasus',
                'ra_deg' => 338.9937,
                'dec_deg' => 33.9658,
                'distance_ly' => 290_000_000,
                'distance_label' => [
                    'pt' => '~290 milhões de anos-luz',
                    'en' => '~290 million light-years',
                ],
                'apparent_magnitude' => 12.6,
                'spectral_class' => 'Grupo compacto de galáxias',
                'physical_metrics' => [
                    'diameter_ly' => 210_000,
                    'member_galaxies' => 5,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Descoberto em 1877 e imortalizado no primeiro grande mosaico do Telescópio Espacial James Webb, o Quinteto de Stephan mostra cinco galáxias amontoadas numa dança gravitacional caótica em Pégaso',
                        'en' => 'Discovered in 1877 and immortalized in one of the James Webb Space Telescope’s first landmark mosaics, Stephan’s Quintet captures five galaxies locked in a chaotic gravitational dance in Pegasus',
                    ],
                    'conceptual' => [
                        'pt' => 'Há uma pegadinha de perspectiva: quatro delas (NGC 7317, 7318A, 7318B e 7319) realmente colidem a 290 milhões de anos-luz, enquanto NGC 7320 está sete vezes mais perto, só posando na frente da foto',
                        'en' => 'There is a neat perspective trick: four members (NGC 7317, 7318A, 7318B, and 7319) are truly colliding 290 million light-years away, while NGC 7320 sits seven times closer, photobombing the foreground',
                    ],
                    'technical' => [
                        'pt' => 'Primeiro grupo compacto catalogado (Hickson Compact Group 92). A invasora NGC 7318B atravessa o grupo a ~800 km/s, gerando uma frente de choque intergaláctica gigante rica em hidrogênio molecular quente, enquanto NGC 7319 alimenta um núcleo ativo Seyfert 2 de ~2,4 × 10⁷ M☉',
                        'en' => 'The first compact galaxy group ever cataloged (Hickson Compact Group 92). Intruder NGC 7318B plunges through at ~800 km/s, driving a giant intergalactic shock front glowing in warm molecular hydrogen, while NGC 7319 powers a ~2.4 × 10⁷ M☉ Seyfert 2 AGN',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'bullet-cluster',
                'catalog_id' => '1E 0657-56',
                'object_type' => CelestialObjectType::GalaxyCluster,
                'name' => [
                    'pt' => 'Aglomerado da Bala',
                    'en' => 'Bullet Cluster',
                ],
                'tagline' => [
                    'pt' => 'Dois aglomerados de galáxias colidindo frontalmente — fornecendo a prova visual mais famosa da matéria escura',
                    'en' => 'Two galaxy clusters smashing head-on — delivering the most iconic direct visual evidence for dark matter',
                ],
                'constellation' => 'Carina',
                'ra_deg' => 104.6296,
                'dec_deg' => -55.9469,
                'distance_ly' => 3_700_000_000,
                'distance_label' => [
                    'pt' => '~3,7 bilhões de anos-luz',
                    'en' => '~3.7 billion light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Fusão de aglomerados (z = 0.296)',
                'physical_metrics' => [
                    'diameter_ly' => 7_000_000,
                    'mass_solar' => 1_500_000_000_000_000,
                    'member_galaxies' => 40,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Na constelação austral de Carina, dois aglomerados inteiros de galáxias atravessaram um ao outro a mais de 4.500 km/s — deixando no gás quente uma onda de choque em formato de ponta de bala',
                        'en' => 'In the southern constellation Carina, two entire galaxy clusters plowed straight through each other at over 4,500 km/s — sculpting a dramatic bullet-shaped bow shock in the superheated gas',
                    ],
                    'conceptual' => [
                        'pt' => 'A colisão funcionou como uma centrífuga cósmica: o gás normal (visível em raios X) freou no centro pelo atrito, mas o mapa de lente gravitacional revelou que a maior parte da massa passou direto sem desacelerar — separando fisicamente a matéria escura da matéria comum',
                        'en' => 'The crash acted as a cosmic centrifuge: ordinary gas (seen in X-rays) slowed down at the center through friction, while gravitational lensing revealed that most of the mass sailed straight through — physically separating dark matter from normal matter',
                    ],
                    'technical' => [
                        'pt' => 'Sistema em fusão a z = 0,296 (~150 Ma após a passagem pericêntrica). Comparando a massa bariônica em raios X (Chandra) com a distribuição total de massa reconstruída via lente gravitacional fraca e forte (Hubble/Magellan), o deslocamento de 8σ estabeleceu um limite rígido para a autointeração da matéria escura',
                        'en' => 'A post-core-passage merger at z = 0.296 (~150 Myr after collision). Comparing Chandra X-ray baryonic gas maps with weak- and strong-lensing total mass maps (Hubble/Magellan) revealed an 8σ spatial offset, tightly constraining dark matter self-interaction cross-sections',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'smacs-0723',
                'catalog_id' => 'SMACS J0723.3-7327',
                'object_type' => CelestialObjectType::GalaxyCluster,
                'name' => [
                    'pt' => 'SMACS 0723 (Campo Profundo do Webb)',
                    'en' => 'SMACS 0723 (Webb’s First Deep Field)',
                ],
                'tagline' => [
                    'pt' => 'O aglomerado-lupa que estrelou a primeira imagem científica do Telescópio Espacial James Webb',
                    'en' => 'The cosmic magnifying-glass cluster that starred in the James Webb Space Telescope’s first deep field',
                ],
                'constellation' => 'Volans',
                'ra_deg' => 110.8375,
                'dec_deg' => -73.4547,
                'distance_ly' => 4_600_000_000,
                'distance_label' => [
                    'pt' => '~4,6 bilhões de anos-luz',
                    'en' => '~4.6 billion light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Aglomerado lente (z = 0.39)',
                'physical_metrics' => [
                    'diameter_ly' => 6_000_000,
                    'mass_solar' => 800_000_000_000_000,
                    'member_galaxies' => 100,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Num pedacinho de céu austral do tamanho de um grão de areia segurado na ponta do braço, SMACS 0723 curva o espaço-tempo e amplia milhares de galáxias remotas atrás dele — algumas brilhando há mais de 13 bilhões de anos',
                        'en' => 'In a patch of southern sky no bigger than a grain of sand held at arm’s length, SMACS 0723 warps spacetime to magnify thousands of background galaxies — some shining from over 13 billion years ago',
                    ],
                    'conceptual' => [
                        'pt' => 'As listras alaranjadas encurvadas ao redor do centro branco do aglomerado não são galáxias tortas de verdade: são imagens esticadas e espelhadas de galáxias antiquíssimas distorcidas pela gravidade de SMACS 0723',
                        'en' => 'The curved orange arcs encircling the cluster’s bright white core are not physically bent galaxies — they are stretched, mirrored images of ancient galaxies magnified by SMACS 0723’s gravity',
                    ],
                    'technical' => [
                        'pt' => 'Aglomerado massivo em Volans a z = 0,390 (~8 × 10¹⁴ M☉) observado por 12,5 horas com NIRCam/JWST em julho de 2022. Espectroscopia NIRSpec de arcos lenteados confirmou linhas de emissão de oxigênio e hidrogênio em galáxias até z = 8,5 (apenas ~600 Ma após o Big Bang)',
                        'en' => 'A massive Volans cluster at z = 0.390 (~8 × 10¹⁴ M☉) imaged for 12.5 hours by JWST/NIRCam in July 2022. NIRSpec spectroscopy of lensed arcs confirmed oxygen and hydrogen emission lines in background galaxies out to z = 8.5 (~600 Myr after the Big Bang)',
                    ],
                ],
                'is_featured' => true,
            ],

            // ── ANÃS BRANCAS (5) ─────────────────────────────────────────
            [
                'slug' => 'sirius-b',
                'catalog_id' => 'α CMa B',
                'object_type' => CelestialObjectType::WhiteDwarf,
                'name' => [
                    'pt' => 'Sirius B (O Filhote)',
                    'en' => 'Sirius B (The Pup)',
                ],
                'tagline' => [
                    'pt' => 'A massa inteira do Sol comprimida no tamanho da Terra, escondida no brilho ofuscante de Sirius',
                    'en' => 'The entire mass of the Sun squeezed into the size of Earth, hiding inside Sirius’s blinding glare',
                ],
                'constellation' => 'Canis Major',
                'ra_deg' => 101.2885,
                'dec_deg' => -16.7131,
                'distance_ly' => 8.6,
                'distance_label' => [
                    'pt' => '8,6 anos-luz',
                    'en' => '8.6 light-years',
                ],
                'apparent_magnitude' => 8.44,
                'spectral_class' => 'DA2 (Anã branca)',
                'physical_metrics' => [
                    'diameter_km' => 11_700,
                    'mass_solar' => 1.02,
                    'surface_temp_k' => 25_000,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Sirius, a estrela mais brilhante do céu noturno, não está sozinha: ao seu lado orbita Sirius B, um pontinho 10.000 vezes mais apagado — mas com quase a mesma massa do Sol esmagada num globo menor que a Terra',
                        'en' => 'Sirius, the brightest star in the night sky, is not alone: beside it orbits Sirius B, a speck 10,000 times fainter — yet packing just over a full solar mass into a globe smaller than Earth',
                    ],
                    'conceptual' => [
                        'pt' => 'Há cerca de 120 milhões de anos, Sirius B já foi uma estrela azul muito maior e mais brilhante que Sirius A. Ela viveu rápido, ejetou suas camadas externas e virou o retrato antecipado do destino que aguarda o nosso próprio Sol',
                        'en' => 'Around 120 million years ago, Sirius B was a hot blue star far brighter than Sirius A. It burned fast, shed its outer layers, and became a preview of the fate awaiting our own Sun',
                    ],
                    'technical' => [
                        'pt' => 'Prevista gravitacionalmente por Bessel (1844) e avistada por Alvan Graham Clark (1862), tem massa de 1,018 M☉, diâmetro de ~11.700 km, temperatura efetiva de ~25.000 K e gravidade superficial 350.000 vezes maior que a da Terra — sendo a anã branca mais próxima de nós',
                        'en' => 'Predicted gravitationally by Bessel (1844) and spotted by Alvan Graham Clark (1862), it has mass 1.018 M☉, diameter ~11,700 km, T_eff ~25,000 K, and surface gravity 350,000× Earth’s — making it the nearest known white dwarf',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'procyon-b',
                'catalog_id' => 'α CMi B',
                'object_type' => CelestialObjectType::WhiteDwarf,
                'name' => [
                    'pt' => 'Procyon B',
                    'en' => 'Procyon B',
                ],
                'tagline' => [
                    'pt' => 'A discreta companheira degenerada de Procyon, com uma atmosfera rara dominada por hélio puro',
                    'en' => 'Procyon’s elusive degenerate companion, wrapped in a rare pure-helium atmosphere',
                ],
                'constellation' => 'Canis Minor',
                'ra_deg' => 114.8255,
                'dec_deg' => 5.2250,
                'distance_ly' => 11.46,
                'distance_label' => [
                    'pt' => '11,5 anos-luz',
                    'en' => '11.5 light-years',
                ],
                'apparent_magnitude' => 10.7,
                'spectral_class' => 'DQZ (Anã branca)',
                'physical_metrics' => [
                    'diameter_km' => 17_200,
                    'mass_solar' => 0.6,
                    'surface_temp_k' => 7_740,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Assim como Sirius, a brilhante estrela Procyon esconde uma anã branca em sua sombra. Muito mais fria e apagada que Sirius B, Procyon B é um dos testes mais difíceis para telescópios amadores grandes',
                        'en' => 'Just like Sirius, bright Procyon hides a white dwarf in its glare. Much cooler and dimmer than Sirius B, Procyon B is one of the toughest visual challenges for large amateur telescopes',
                    ],
                    'conceptual' => [
                        'pt' => 'Curiosamente, anãs brancas obedecem a uma regra invertida: quanto menor a massa, maior o tamanho. Por ter só 60% da massa do Sol, Procyon B é quase 50% maior em diâmetro do que a mais pesada Sirius B',
                        'en' => 'White dwarfs obey an upside-down rule: the lower their mass, the wider they get. With only 60% of the Sun’s mass, Procyon B is nearly 50% wider across than heavier Sirius B',
                    ],
                    'technical' => [
                        'pt' => 'Orbita Procyon A em 40,84 anos (~15 UA de semieixo maior). Classificada como tipo DQZ (atmosfera de hélio contaminada por traços de carbono e elementos pesados) com idade de resfriamento de ~1,37 Ga e temperatura efetiva de ~7.740 K',
                        'en' => 'Orbits Procyon A every 40.84 years (~15 AU semi-major axis). Classified DQZ (helium atmosphere dredged with trace carbon and heavy metals) with a cooling age of ~1.37 Gyr and effective temperature ~7,740 K',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'van-maanens-star',
                'catalog_id' => 'WD 0046+051',
                'object_type' => CelestialObjectType::WhiteDwarf,
                'name' => [
                    'pt' => 'Estrela de Van Maanen',
                    'en' => 'Van Maanen’s Star',
                ],
                'tagline' => [
                    'pt' => 'A anã branca solitária mais próxima da Terra — e primeira pista acidental de destroços planetários ao redor de estrelas mortas',
                    'en' => 'The closest solitary white dwarf to Earth — and the first accidental clue to planetary debris around dead stars',
                ],
                'constellation' => 'Pisces',
                'ra_deg' => 12.2912,
                'dec_deg' => 5.3886,
                'distance_ly' => 14.07,
                'distance_label' => [
                    'pt' => '14,1 anos-luz',
                    'en' => '14.1 light-years',
                ],
                'apparent_magnitude' => 12.37,
                'spectral_class' => 'DZ8 (Anã branca)',
                'physical_metrics' => [
                    'diameter_km' => 15_300,
                    'mass_solar' => 0.68,
                    'surface_temp_k' => 6_130,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Diferente de Sirius B e Procyon B, a Estrela de Van Maanen viaja completamente sozinha pelo espaço em Peixes — sendo a anã branca isolada mais próxima do Sistema Solar, a apenas 14 anos-luz',
                        'en' => 'Unlike Sirius B and Procyon B, Van Maanen’s Star drifts completely alone through Pisces — making it the closest solitary white dwarf to our Solar System at just 14 light-years',
                    ],
                    'conceptual' => [
                        'pt' => 'Mais de cem anos atrás, uma chapa fotográfica de 1917 já mostrava cálcio e ferro “poluindo” sua atmosfera pura. Só décadas depois percebemos o que era: restos de asteroides ou pequenos planetas engolidos pela estrela morta',
                        'en' => 'Over a century ago, a 1917 photographic plate already recorded calcium and iron “polluting” its pristine atmosphere. Only decades later did astronomers realize it was the first evidence of shredded asteroids falling onto a dead star',
                    ],
                    'technical' => [
                        'pt' => 'Descoberta em 1917 por Adriaan van Maanen pelo alto movimento próprio (~2,98″/ano). Tipo espectral DZ8 com T_eff ≈ 6.130 K, massa ~0,68 M☉ e idade de resfriamento superior a 3 Ga — mantendo linhas metálicas contínuas via acreção de um disco circunstelar de detritos',
                        'en' => 'Discovered in 1917 by Adriaan van Maanen via its high proper motion (~2.98″/yr). Spectral type DZ8 with T_eff ≈ 6,130 K, mass ~0.68 M☉, and cooling age over 3 Gyr — its persistent metal lines imply ongoing accretion from a circumstellar debris disk',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'bpm-37093-lucy',
                'catalog_id' => 'BPM 37093',
                'object_type' => CelestialObjectType::WhiteDwarf,
                'name' => [
                    'pt' => 'BPM 37093 (“Lucy”)',
                    'en' => 'BPM 37093 (“Lucy”)',
                ],
                'tagline' => [
                    'pt' => 'Um diamante estelar de 4.000 km no coração de uma anã branca pulsante em Centauro',
                    'en' => 'A 4,000-km stellar diamond crystallized inside a pulsating white dwarf in Centaurus',
                ],
                'constellation' => 'Centaurus',
                'ra_deg' => 189.7075,
                'dec_deg' => -49.8002,
                'distance_ly' => 48.2,
                'distance_label' => [
                    'pt' => '48,2 anos-luz',
                    'en' => '48.2 light-years',
                ],
                'apparent_magnitude' => 13.96,
                'spectral_class' => 'DAV (ZZ Ceti)',
                'physical_metrics' => [
                    'diameter_km' => 8_400,
                    'mass_solar' => 1.1,
                    'surface_temp_k' => 11_730,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Apelidada de “Lucy” em homenagem à canção “Lucy in the Sky with Diamonds”, dos Beatles, BPM 37093 é uma anã branca ultramassiva cujo interior de carbono esfriou o bastante para se cristalizar em escala planetária',
                        'en' => 'Nicknamed “Lucy” after the Beatles song “Lucy in the Sky with Diamonds,” BPM 37093 is an ultramassive white dwarf whose carbon core has cooled enough to crystallize on a planetary scale',
                    ],
                    'conceptual' => [
                        'pt' => 'Como ninguém pode abrir uma estrela para olhar dentro, astrônomos ouviram suas “batidas”: pulsações sísmicas regulares na superfície revelaram que entre 50% e 90% do núcleo já virou um cristal sólido densíssimo',
                        'en' => 'Since nobody can crack a star open to look inside, astronomers listened to its heartbeat: rhythmic surface pulsations revealed that 50% to 90% of its core has already frozen into an ultradense solid crystal',
                    ],
                    'technical' => [
                        'pt' => 'Variável pulsante V886 Centauri (tipo ZZ Ceti / DAV) com massa de ~1,1 M☉ e raio de apenas ~4.200 km. Foi o primeiro teste astrossísmico direto da teoria de cristalização de plasmas degenerados de carbono-oxigênio (Metcalfe et al., 2004)',
                        'en' => 'Pulsating variable V886 Centauri (ZZ Ceti / DAV) with mass ~1.1 M☉ and radius just ~4,200 km. It delivered the first direct asteroseismic test of carbon-oxygen degenerate plasma crystallization theory (Metcalfe et al., 2004)',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'ik-pegasi-b',
                'catalog_id' => 'HR 8210 B',
                'object_type' => CelestialObjectType::WhiteDwarf,
                'name' => [
                    'pt' => 'IK Pegasi B',
                    'en' => 'IK Pegasi B',
                ],
                'tagline' => [
                    'pt' => 'Uma anã branca escaldante de 1,15 M☉ — o candidato a supernova mais próximo conhecido da Terra',
                    'en' => 'A scorching 1.15 M☉ white dwarf — the closest known future supernova candidate to Earth',
                ],
                'constellation' => 'Pegasus',
                'ra_deg' => 321.6108,
                'dec_deg' => 19.3756,
                'distance_ly' => 154,
                'distance_label' => [
                    'pt' => '~154 anos-luz',
                    'en' => '~154 light-years',
                ],
                'apparent_magnitude' => 6.08,
                'spectral_class' => 'DA1.4 (Anã branca)',
                'physical_metrics' => [
                    'diameter_km' => 8_350,
                    'mass_solar' => 1.15,
                    'surface_temp_k' => 35_500,
                    'orbital_period_days' => 21.72,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'A apenas 154 anos-luz em Pégaso, IK Pegasi B é uma das anãs brancas mais quentes e pesadas da nossa vizinhança — tão perto do limite máximo de massa (1,4 M☉) que pode um dia detonar como supernova Tipo Ia',
                        'en' => 'Just 154 light-years away in Pegasus, IK Pegasi B is one of the hottest, heaviest white dwarfs in our neighborhood — close enough to the 1.4 M☉ Chandrasekhar limit that it could someday detonate as a Type Ia supernova',
                    ],
                    'conceptual' => [
                        'pt' => 'Não há motivo para pânico: isso só acontecerá quando sua vizinha IK Pegasi A inchar em gigante vermelha daqui a centenas de milhões de anos — e até lá o sistema inteiro já terá se afastado com segurança do Sistema Solar',
                        'en' => 'No need to panic: that will only happen once its companion IK Pegasi A swells into a red giant hundreds of millions of years from now — by which time the system will have drifted safely away from Earth',
                    ],
                    'technical' => [
                        'pt' => 'Binária pós-envoltório comum (A8m + DA) em órbita circular de 21,72 dias (~0,21 UA). Com T_eff ≈ 35.500 K, brilha intensamente no ultravioleta extremo (EUVE) e tem massa de ~1,15 M☉ — precisando acrescer apenas ~0,25 M☉ para atingir a ignição termonuclear',
                        'en' => 'A post-common-envelope binary (A8m + DA) in a 21.72-day circular orbit (~0.21 AU). At T_eff ≈ 35,500 K it blazes in extreme UV (EUVE) and carries ~1.15 M☉ — needing only ~0.25 M☉ of transferred mass to trigger thermonuclear runaway',
                    ],
                ],
                'is_featured' => false,
            ],

            // ── ANÃS MARRONS (5) ─────────────────────────────────────────
            [
                'slug' => 'luhman-16',
                'catalog_id' => 'WISE J1049-5319',
                'object_type' => CelestialObjectType::BrownDwarf,
                'name' => [
                    'pt' => 'Luhman 16 (Par binário)',
                    'en' => 'Luhman 16 (Binary Pair)',
                ],
                'tagline' => [
                    'pt' => 'As anãs marrons mais próximas do Sol — a apenas 6,5 anos-luz, envoltas em tempestades de nuvens de ferro',
                    'en' => 'The closest known brown dwarfs to the Sun — just 6.5 light-years away, wrapped in iron-cloud storms',
                ],
                'constellation' => 'Vela',
                'ra_deg' => 162.3288,
                'dec_deg' => -53.3195,
                'distance_ly' => 6.5,
                'distance_label' => [
                    'pt' => '6,5 anos-luz',
                    'en' => '6.5 light-years',
                ],
                'apparent_magnitude' => 23.2,
                'spectral_class' => 'L7.5 + T0.5',
                'physical_metrics' => [
                    'diameter_km' => 120_000,
                    'mass_jupiter' => 33.5,
                    'surface_temp_k' => 1_350,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Mesmo sendo o terceiro sistema mais próximo do Sol — atrás apenas de Alpha Centauri e da Estrela de Barnard —, Luhman 16 ficou escondido até 2013 por ser quase invisível em luz visível, saltando só nas câmeras infravermelhas do telescópio WISE',
                        'en' => 'Despite being the third-closest system to the Sun — behind only Alpha Centauri and Barnard’s Star — Luhman 16 went unnoticed until 2013 because it is virtually dark in visible light, jumping out only in WISE infrared maps',
                    ],
                    'conceptual' => [
                        'pt' => 'É uma dupla de “estrelas falhas” dançando uma em volta da outra a cada 27 anos. Mapas de brilho do VLT e do Webb revelaram bandas climáticas turbulentas em Luhman 16B feitas de nuvens de silicatos e gotículas de ferro líquido',
                        'en' => 'It is a binary pair of “failed stars” orbiting each other every 27 years. Brightness maps from the VLT and JWST uncovered stormy weather bands on Luhman 16B woven from silicate clouds and molten iron droplets',
                    ],
                    'technical' => [
                        'pt' => 'Descoberto por Kevin Luhman em imagens AllWISE de alto movimento próprio (2,78″/ano). Luhman 16A (L7.5, ~33,5 M♃) e 16B (T0.5, ~28,6 M♃) situam-se exatamente na transição espectral L/T, servindo de laboratório de referência para atmosferas subestelares',
                        'en' => 'Discovered by Kevin Luhman in high-proper-motion AllWISE frames (2.78″/yr). Luhman 16A (L7.5, ~33.5 M♃) and 16B (T0.5, ~28.6 M♃) straddle the L/T spectral transition, acting as the gold-standard benchmark for substellar weather',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'wise-0855-0714',
                'catalog_id' => 'WISE 0855-0714',
                'object_type' => CelestialObjectType::BrownDwarf,
                'name' => [
                    'pt' => 'WISE 0855−0714',
                    'en' => 'WISE 0855−0714',
                ],
                'tagline' => [
                    'pt' => 'A anã marrom mais fria já descoberta: temperatura de −25 °C e nuvens de água congelada a 7,4 anos-luz',
                    'en' => 'The coldest known brown dwarf: a −25 °C sub-stellar nomad wrapped in water-ice clouds 7.4 light-years away',
                ],
                'constellation' => 'Hydra',
                'ra_deg' => 133.7867,
                'dec_deg' => -7.2450,
                'distance_ly' => 7.43,
                'distance_label' => [
                    'pt' => '7,43 anos-luz',
                    'en' => '7.43 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'Anã Y (Y4)',
                'physical_metrics' => [
                    'diameter_km' => 140_000,
                    'mass_jupiter' => 6.5,
                    'surface_temp_k' => 250,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Quarto sistema mais próximo do Sol, WISE 0855−0714 é tão frio quanto o Polo Norte da Terra no inverno (entre −48 °C e −13 °C) — completamente invisível no óptico e detectável apenas pelo seu leve calor no infravermelho médio',
                        'en' => 'The fourth-closest system to our Sun, WISE 0855−0714 is as chilly as Earth’s Arctic winter (−48 °C to −13 °C) — pitch black in visible light and detectable only by its faint mid-infrared warmth',
                    ],
                    'conceptual' => [
                        'pt' => 'Com apenas 3 a 10 vezes a massa de Júpiter, ele borra completamente a fronteira entre uma anã marrom ultraleve e um planeta errante flutuando livremente pela galáxia sem estrela nenhuma',
                        'en' => 'Weighing just 3 to 10 times Jupiter’s mass, it blurs the boundary between an ultra-light brown dwarf and a rogue planet drifting freely through the Milky Way without a parent star',
                    ],
                    'technical' => [
                        'pt' => 'Anã espectral classe Y extrema (T_eff ≈ 250–285 K, movimento próprio de 8,1″/ano). Espectroscopia do JWST (NIRSpec/MIRI) confirmou nuvens de vapor e gelo de água, metano abundante e a ausência inesperada de fosfina (PH₃), contrastando com a química atmosférica de Júpiter',
                        'en' => 'An extreme Y-type brown dwarf (T_eff ≈ 250–285 K, proper motion 8.1″/yr). JWST spectroscopy (NIRSpec/MIRI) confirmed water-vapor and water-ice clouds, abundant methane, and a puzzling absence of phosphine (PH₃) compared to Jupiter',
                    ],
                ],
                'is_featured' => true,
            ],
            [
                'slug' => 'gliese-229b',
                'catalog_id' => 'Gliese 229B',
                'object_type' => CelestialObjectType::BrownDwarf,
                'name' => [
                    'pt' => 'Gliese 229B',
                    'en' => 'Gliese 229B',
                ],
                'tagline' => [
                    'pt' => 'A primeira anã marrom fria com metano confirmada pela astronomia — recentemente revelada como um par ultracompacto',
                    'en' => 'The first confirmed methane-bearing T-type brown dwarf — recently revealed to be an ultra-tight binary pair',
                ],
                'constellation' => 'Lepus',
                'ra_deg' => 92.6442,
                'dec_deg' => -21.8646,
                'distance_ly' => 18.8,
                'distance_label' => [
                    'pt' => '18,8 anos-luz',
                    'en' => '18.8 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'T7p (Binária Ba + Bb)',
                'physical_metrics' => [
                    'diameter_km' => 115_000,
                    'mass_jupiter' => 71,
                    'surface_temp_k' => 950,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em 1995 — no mesmo ano da descoberta de 51 Pegasi b —, Gliese 229B encerrou décadas de busca ao exibir assinatura inconfundível de metano na atmosfera: fria demais para ser estrela, quente demais para ser um planeta comum',
                        'en' => 'In 1995 — the very same year 51 Pegasi b was announced — Gliese 229B ended decades of searching by showing unmistakable atmospheric methane: far too cool to be a star, yet too massive to be an ordinary planet',
                    ],
                    'conceptual' => [
                        'pt' => 'Por quase 30 anos ela intrigou os cientistas por parecer pesada demais para o seu brilho tímido. Em 2024, o interferômetro GRAVITY (VLT) resolveu o mistério: Gliese 229B são na verdade duas anãs marrons girando coladinhas em apenas 12 dias',
                        'en' => 'For nearly 30 years it puzzled astronomers by seeming too heavy for its dim glow. In 2024, the VLT’s GRAVITY interferometer cracked the riddle: Gliese 229B is actually two brown dwarfs whirling around each other every 12 days',
                    ],
                    'technical' => [
                        'pt' => 'Protótipo da classe espectral T (T7p) orbitando a anã vermelha Gliese 229A a ~39 UA. A decomposição interferométrica revelou os componentes Ba (~38 M♃) e Bb (~34 M♃) separados por apenas ~0,042 UA (cerca de 16 vezes a distância Terra–Lua)',
                        'en' => 'The prototype T dwarf (T7p) orbiting red dwarf Gliese 229A at ~39 AU. Interferometric resolution split it into Ba (~38 M♃) and Bb (~34 M♃) separated by just ~0.042 AU (roughly 16 times the Earth–Moon distance)',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => 'teide-1',
                'catalog_id' => 'Teide 1',
                'object_type' => CelestialObjectType::BrownDwarf,
                'name' => [
                    'pt' => 'Teide 1',
                    'en' => 'Teide 1',
                ],
                'tagline' => [
                    'pt' => 'A primeira anã marrom verificada na história — escondida no berçário jovem das Plêiades',
                    'en' => 'The first verified brown dwarf in history — hiding inside the young Pleiades star cluster',
                ],
                'constellation' => 'Taurus',
                'ra_deg' => 56.8258,
                'dec_deg' => 24.3755,
                'distance_ly' => 400,
                'distance_label' => [
                    'pt' => '~400 anos-luz',
                    'en' => '~400 light-years',
                ],
                'apparent_magnitude' => null,
                'spectral_class' => 'M8 (Anã marrom jovem)',
                'physical_metrics' => [
                    'diameter_km' => 145_000,
                    'mass_jupiter' => 55,
                    'surface_temp_k' => 2_600,
                    'age_myr' => 120,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Escondida entre as brilhantes estrelas azuis das Plêiades (M45), Teide 1 foi o primeiro objeto confirmado oficialmente como anã marrom em 1995 — por ser jovem (~120 milhões de anos), ainda brilha quente em vermelho escuro',
                        'en' => 'Tucked among the dazzling blue stars of the Pleiades (M45), Teide 1 became the first officially verified brown dwarf in 1995 — still young (~120 million years old), it glows warm in deep red',
                    ],
                    'conceptual' => [
                        'pt' => 'O truque que provou que Teide 1 não era uma estrela comum foi o “teste do lítio”: estrelas de verdade consomem todo o seu lítio rapidamente no núcleo, mas Teide 1 preservou o elemento intacto por nunca ter ficado quente o bastante',
                        'en' => 'The smoking gun proving Teide 1 was no true star was the “lithium test”: real stars quickly burn away all their lithium, whereas Teide 1 kept its lithium intact because its core never got hot enough',
                    ],
                    'technical' => [
                        'pt' => 'Descoberta por Rafael Rebolo, María Rosa Zapatero Osorio e Eduardo Martín no Observatório do Teide (Ilhas Canárias). Com massa ~55 M♃ (~0,052 M☉) e T_eff ≈ 2.600 K, esfriará continuamente pelos próximos bilhões de anos passando pelas classes L, T e Y',
                        'en' => 'Discovered by Rafael Rebolo, María Rosa Zapatero Osorio, and Eduardo Martín at Teide Observatory (Canary Islands). At ~55 M♃ (~0.052 M☉) and T_eff ≈ 2,600 K, it will steadily cool over billions of years through spectral classes L, T, and Y',
                    ],
                ],
                'is_featured' => false,
            ],
            [
                'slug' => '2m1207',
                'catalog_id' => '2M1207',
                'object_type' => CelestialObjectType::BrownDwarf,
                'name' => [
                    'pt' => '2M1207',
                    'en' => '2M1207',
                ],
                'tagline' => [
                    'pt' => 'Uma anã marrom jovem no céu do Sul acompanhada pelo primeiro objeto de massa planetária fotografado diretamente',
                    'en' => 'A young southern brown dwarf accompanied by the first planetary-mass companion ever directly imaged',
                ],
                'constellation' => 'Centaurus',
                'ra_deg' => 181.8894,
                'dec_deg' => -39.5483,
                'distance_ly' => 210,
                'distance_label' => [
                    'pt' => '~210 anos-luz',
                    'en' => '~210 light-years',
                ],
                'apparent_magnitude' => 20.15,
                'spectral_class' => 'M8V (Anã marrom jovem)',
                'physical_metrics' => [
                    'diameter_km' => 170_000,
                    'mass_jupiter' => 25,
                    'surface_temp_k' => 2_550,
                    'age_myr' => 10,
                ],
                'layers_content' => [
                    'intro' => [
                        'pt' => 'Em 2004, o Very Large Telescope no Chile capturou uma foto histórica em infravermelho: ao lado da pequena anã marrom 2M1207, um pontinho avermelhado separado no espaço marcou a primeira imagem direta de um companheiro de massa planetária fora do Sistema Solar',
                        'en' => 'In 2004, Chile’s Very Large Telescope captured a historic infrared snapshot: beside the young brown dwarf 2M1207, a faint reddish dot marked the first direct image of a planetary-mass companion beyond our Solar System',
                    ],
                    'conceptual' => [
                        'pt' => 'O sistema tem apenas ~10 milhões de anos — tão recém-nascido que tanto a anã marrom (~25 Júpiteres) quanto seu companheiro 2M1207b (~5 Júpiteres) ainda irradiam forte calor da formação, facilitando fotografá-los no infravermelho',
                        'en' => 'The system is only ~10 million years old — so newborn that both the brown dwarf (~25 Jupiters) and its companion 2M1207b (~5 Jupiters) still glow brightly with residual formation heat in infrared light',
                    ],
                    'technical' => [
                        'pt' => 'Membro da associação jovem TW Hydrae (~64,5 pc). 2M1207A mantém disco circunstelar com jatos bipolares de acreção, enquanto 2M1207b orbita a ~55 UA — recentemente caracterizado em detalhes pelo espectrógrafo NIRSpec do JWST com nuvens de silicatos e vapor d’água',
                        'en' => 'Member of the young TW Hydrae association (~64.5 pc). 2M1207A still hosts an accreting circumstellar disk with bipolar jets, while 2M1207b orbits at ~55 AU — recently characterized in detail by JWST/NIRSpec revealing silicate clouds and water vapor',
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
