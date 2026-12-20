import type { Locale } from './i18n';
import { formatCompactNumber } from './scaleCompare';

export const EARTH_AGE_YEARS = 4_540_000_000;
export const UNIVERSE_AGE_YEARS = 13_800_000_000;

export type LightEraId =
    | 'solar_neighborhood'
    | 'modern_medieval'
    | 'antiquity'
    | 'prehistory'
    | 'deep_earth'
    | 'before_earth';

export interface LightEraMeta {
    id: LightEraId;
    label: Record<Locale, string>;
    rangeLabel: Record<Locale, string>;
    colorHex: string;
    badgeClass: string;
}

export const LIGHT_ERAS: LightEraMeta[] = [
    {
        id: 'solar_neighborhood',
        label: { pt: 'Vizinhança & Era Atual', en: 'Neighborhood & Modern Era' },
        rangeLabel: { pt: '< 100 al', en: '< 100 ly' },
        colorHex: '#3CE8B5',
        badgeClass: 'border-emerald bg-emerald/15 text-ink',
    },
    {
        id: 'modern_medieval',
        label: { pt: 'Idade Média & Renascença', en: 'Medieval & Early Modern' },
        rangeLabel: { pt: '100 – 999 al', en: '100 – 999 ly' },
        colorHex: '#60A5FA',
        badgeClass: 'border-cobalt bg-cobalt/15 text-cobalt',
    },
    {
        id: 'antiquity',
        label: { pt: 'Antiguidade', en: 'Antiquity' },
        rangeLabel: { pt: '1k – 5k al', en: '1k – 5k ly' },
        colorHex: '#F59E0B',
        badgeClass: 'border-amber-ink/70 bg-amber/15 text-amber-ink',
    },
    {
        id: 'prehistory',
        label: { pt: 'Pré-História & Era Glacial', en: 'Prehistory & Ice Age' },
        rangeLabel: { pt: '5k – 100k al', en: '5k – 100k ly' },
        colorHex: '#E84A7F',
        badgeClass: 'border-raspberry bg-raspberry/15 text-raspberry',
    },
    {
        id: 'deep_earth',
        label: { pt: 'Tempo Geológico da Terra', en: 'Deep Earth History' },
        rangeLabel: { pt: '100k – 4,5 bi al', en: '100k – 4.5B ly' },
        colorHex: '#C084FC',
        badgeClass: 'border-ink bg-ink/10 text-ink',
    },
    {
        id: 'before_earth',
        label: { pt: 'Antes da Terra Existir', en: 'Before Earth Existed' },
        rangeLabel: { pt: '> 4,54 bi al', en: '> 4.54B ly' },
        colorHex: '#FB7185',
        badgeClass: 'border-raspberry bg-raspberry text-paper',
    },
];

export interface LightTimePreset {
    slug: string;
    label: Record<Locale, string>;
}

export const LIGHT_TIME_PRESETS: LightTimePreset[] = [
    { slug: 'sun', label: { pt: 'Sol · 8 min', en: 'Sun · 8 min' } },
    { slug: 'betelgeuse', label: { pt: 'Betelgeuse · séc. XV', en: 'Betelgeuse · 15th c.' } },
    { slug: 'm42-orion-nebula', label: { pt: 'Órion (M42) · séc. VII', en: 'Orion (M42) · 7th c.' } },
    { slug: 'sagittarius-a-star', label: { pt: 'Sgr A* · Era Glacial', en: 'Sgr A* · Ice Age' } },
    { slug: 'm31-andromeda-galaxy', label: { pt: 'Andrômeda · 2,5 Ma', en: 'Andromeda · 2.5 Myr' } },
    { slug: 'm87-virgo-a', label: { pt: 'M87* · 55 Ma', en: 'M87* · 55 Myr' } },
    { slug: 'ton-618', label: { pt: 'TON 618 · 10,4 Ga', en: 'TON 618 · 10.4 Gyr' } },
];

export interface LightTimeAnalysis {
    era: LightEraMeta;
    departureHeadline: string;
    departureSublabel: string;
    earthTitle: string;
    earthNarrative: string;
    reverseView: string;
    beforeEarth: boolean;
    isCosmological: boolean;
}

export function getEraForDistance(distanceLy: number): LightEraMeta {
    if (distanceLy < 100) return LIGHT_ERAS[0];
    if (distanceLy < 1_000) return LIGHT_ERAS[1];
    if (distanceLy < 5_000) return LIGHT_ERAS[2];
    if (distanceLy < 100_000) return LIGHT_ERAS[3];
    if (distanceLy <= EARTH_AGE_YEARS) return LIGHT_ERAS[4];
    return LIGHT_ERAS[5];
}

/**
 * Mapeia a distância (em anos-luz) para 0..100% na régua logarítmica darkroom.
 * O Sol fica ancorado em 2%, e o intervalo 1 al .. 15 bi al cobre 8% .. 97%.
 */
export function computeTimelinePercent(distanceLy: number): number {
    if (distanceLy <= 0) return 1.5;

    if (distanceLy < 0.01) {
        // Escala do Sistema Solar: ~1 segundo-luz (3e-8 al) até ~1 dia-luz (2.7e-3 al) -> 2% .. 10%
        const minLog = Math.log10(3e-8);
        const maxLog = Math.log10(3e-3);
        const clamped = Math.max(minLog, Math.min(maxLog, Math.log10(distanceLy)));
        return 2 + ((clamped - minLog) / (maxLog - minLog)) * 8;
    }

    const maxLog = Math.log10(1.5e10);
    const clampedLog = Math.max(0, Math.min(maxLog, Math.log10(distanceLy)));
    return 13 + (clampedLog / maxLog) * 84;
}

export function formatDepartureShort(
    distanceLy: number,
    currentYear: number,
    locale: Locale,
): string {
    const tag = locale === 'pt' ? 'pt-BR' : 'en-US';

    if (distanceLy < 0.01) {
        const seconds = distanceLy * 365.25 * 24 * 3600;
        if (seconds < 90) {
            const formatted = new Intl.NumberFormat(tag, {
                maximumFractionDigits: seconds < 10 ? 1 : 0,
            }).format(seconds);
            return locale === 'pt' ? `há ${formatted} s` : `${formatted} s ago`;
        }

        const minutes = seconds / 60;
        if (minutes < 90) {
            const formatted = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(
                minutes,
            );
            return locale === 'pt' ? `há ${formatted} min` : `${formatted} min ago`;
        }

        const hours = minutes / 60;
        const formatted = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(hours);
        return locale === 'pt' ? `há ${formatted} h` : `${formatted} h ago`;
    }

    if (distanceLy < 10_000) {
        const departureYear = Math.round(currentYear - distanceLy);
        if (departureYear >= 1) {
            return locale === 'pt' ? `~${departureYear} d.C.` : `~${departureYear} CE`;
        }
        const bce = Math.abs(departureYear) + 1;
        return locale === 'pt'
            ? `~${new Intl.NumberFormat(tag).format(bce)} a.C.`
            : `~${new Intl.NumberFormat(tag).format(bce)} BCE`;
    }

    if (distanceLy < 1_000_000) {
        const kyr = formatCompactNumber(distanceLy / 1_000, locale, 1);
        return locale === 'pt' ? `há ${kyr} mil anos` : `${kyr}k years ago`;
    }

    const formatted = formatCompactNumber(distanceLy, locale, 2);
    return locale === 'pt' ? `há ${formatted} anos` : `${formatted} years ago`;
}

export function analyzeLightTime(
    distanceLy: number,
    currentYear: number,
    locale: Locale,
): LightTimeAnalysis {
    const era = getEraForDistance(distanceLy);
    const beforeEarth = distanceLy > EARTH_AGE_YEARS;
    const isCosmological = distanceLy >= 100_000_000;
    const departureHeadline = formatDepartureShort(distanceLy, currentYear, locale);

    let departureSublabel: string;
    if (distanceLy < 0.01) {
        departureSublabel =
            locale === 'pt'
                ? 'Tempo de voo da fotosfera solar até a Terra'
                : 'Flight time from the solar photosphere to Earth';
    } else if (beforeEarth) {
        const deltaBefore = formatCompactNumber(distanceLy - EARTH_AGE_YEARS, locale, 1);
        departureSublabel =
            locale === 'pt'
                ? `${deltaBefore} anos antes do nascimento da Terra`
                : `${deltaBefore} years before Earth formed`;
    } else if (distanceLy < 10_000) {
        departureSublabel =
            locale === 'pt'
                ? `Janela histórica aproximada (base ${currentYear})`
                : `Approximate historical epoch (base ${currentYear})`;
    } else {
        departureSublabel =
            locale === 'pt'
                ? 'Escala pré-histórica / geológica'
                : 'Prehistoric / geological timescale';
    }

    // Faixa 1: Sistema Solar (< 0,01 al — de segundos a horas-luz)
    if (distanceLy < 0.01) {
        const minutes = distanceLy * 365.25 * 24 * 60;
        const isSeconds = minutes < 1.5;
        const isHours = minutes >= 60;

        return {
            era,
            departureHeadline,
            departureSublabel:
                locale === 'pt'
                    ? 'Tempo de voo da luz dentro do Sistema Solar'
                    : 'Light-travel time inside the Solar System',
            earthTitle: isSeconds
                ? locale === 'pt'
                    ? 'Um piscar de olhos atrás'
                    : 'A blink of an eye ago'
                : isHours
                  ? locale === 'pt'
                      ? 'Algumas horas atrás, hoje mesmo'
                      : 'A few hours ago, earlier today'
                  : locale === 'pt'
                    ? 'Minutos atrás, hoje mesmo'
                    : 'Minutes ago, today',
            earthNarrative: isSeconds
                ? locale === 'pt'
                    ? 'Mesmo na vizinhança imediata da Terra, a velocidade da luz impõe atraso: é por isso que conversas por rádio com astronautas na Lua têm aquela pequena pausa audível entre pergunta e resposta'
                    : 'Even right next door to Earth, the speed of light imposes a delay — that is why radio conversations with astronauts on the Moon have a noticeable pause between question and reply'
                : isHours
                  ? locale === 'pt'
                      ? 'Nos confins do Sistema Solar, os comandos enviados por antenas na Terra levam horas para chegar às sondas espaciais — e outras horas para a confirmação voltar. Ninguém pilota uma nave ali em tempo real'
                      : 'In the outer Solar System, radio commands sent from Earth take hours to reach spacecraft — and hours more for telemetry to come back. No probe out there can be steered in real time'
                  : locale === 'pt'
                    ? 'A luz do Sol e dos planetas interiores cruza dezenas a centenas de milhões de quilômetros em poucos minutos — o tempo de passar um café enquanto o sinal viaja pelo vácuo interplanetário'
                    : 'Light from the Sun and inner planets crosses tens to hundreds of millions of kilometers in just minutes — roughly the time it takes to brew a cup of coffee while photons race through interplanetary space',
            reverseView:
                locale === 'pt'
                    ? `Um observador ali veria a Terra quase ao vivo — com um atraso de ${departureHeadline.replace(/^há\s+/i, '')}.`
                    : `An observer there would see Earth nearly live — delayed by just ${departureHeadline.replace(/\s+ago$/i, '')}.`,
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 2: Vizinhança estelar imediata (< 15 al: α Cen, Sirius)
    if (distanceLy < 15) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Na última década na Terra'
                    : 'Within the last decade on Earth',
            earthNarrative:
                locale === 'pt'
                    ? 'Quando esses fótons deixaram sua estrela, o telescópio James Webb estava sendo finalizado ou recém-lançado ao espaço, e a colaboração Event Horizon Telescope revelava a primeira imagem direta da sombra de um buraco negro'
                    : 'When these photons left their star, the James Webb Space Telescope was being readied or newly launched, and the Event Horizon Telescope was capturing the first direct image of a black hole’s shadow',
            reverseView:
                locale === 'pt'
                    ? 'Um telescópio hipotético lá fora estaria captando sinais de rádio e luz solar refletida da última década'
                    : 'A hypothetical telescope there would be receiving sunlight and radio broadcasts from the past decade',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 3: Décadas recentes (15 a 45 al: Vega, Arcturus)
    if (distanceLy < 45) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Virada do século XX para o XXI'
                    : 'Turn of the 20th into the 21st century',
            earthNarrative:
                locale === 'pt'
                    ? 'A luz partiu entre o fim dos anos 1980 e o início dos anos 2000 — época da passagem da sonda Voyager 2 por Netuno, do nascimento da World Wide Web no CERN e das primeiras expedições permanentes à Estação Espacial Internacional'
                    : 'This light departed between the late 1980s and early 2000s — the era of Voyager 2’s flyby of Neptune, the birth of the World Wide Web at CERN, and the first permanent crews aboard the ISS',
            reverseView:
                locale === 'pt'
                    ? 'Quem observasse a Terra dali hoje veria as transmissões e o brilho urbano da virada do milênio'
                    : 'An observer looking back at Earth from there today would witness the turn of the millennium',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 4: Corrida Espacial (45 a 100 al: Aldebaran)
    if (distanceLy < 100) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt' ? 'Alvorada da Era Espacial' : 'Dawn of the Space Age',
            earthNarrative:
                locale === 'pt'
                    ? 'Esses fótons saíram no início dos anos 1960, quando Yuri Gagarin completou a primeira órbita humana em torno da Terra, os primeiros quasares eram descobertos e a humanidade preparava as missões Apollo rumo à Lua'
                    : 'These photons set out in the early 1960s, as Yuri Gagarin completed the first human orbit around Earth, astronomers identified the first quasars, and the Apollo program geared up for the Moon',
            reverseView:
                locale === 'pt'
                    ? 'Um observador ali estaria recebendo hoje as primeiras transmissões de rádio da Corrida Espacial'
                    : 'An observer there would only now be intercepting the first radio waves of the Space Race',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 5: Iluminismo / século XVIII (100 a 350 al: Bellatrix)
    if (distanceLy < 350) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Iluminismo e o catálogo de Messier'
                    : 'The Enlightenment & Messier’s catalog',
            earthNarrative:
                locale === 'pt'
                    ? 'Quando esta luz partiu, Charles Messier estava em Paris catalogando nebulosas para não confundi-las com cometas, a Revolução Industrial ganhava força e William Herschel estava prestes a descobrir Urano'
                    : 'When this light departed, Charles Messier was in Paris cataloging nebulae so they wouldn’t be mistaken for comets, the Industrial Revolution was accelerating, and William Herschel was about to discover Uranus',
            reverseView:
                locale === 'pt'
                    ? 'De lá, a Terra hoje aparece sob o céu pré-industrial do final do século XVIII'
                    : 'From there, Earth today appears in the pre-industrial twilight of the late 18th century',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 6: Renascimento tardio / século XVI (350 a 500 al: Polaris, Plêiades)
    if (distanceLy < 500) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Antes da luneta de Galileu'
                    : 'Just before Galileo’s telescope',
            earthNarrative:
                locale === 'pt'
                    ? 'Estes fótons viajaram desde o final do século XVI: o calendário gregoriano acabava de entrar em vigor, Tycho Brahe media posições estelares a olho nu na Dinamarca e faltavam poucos anos para Galileu apontar a primeira luneta para Júpiter'
                    : 'These photons have been traveling since the late 16th century: the Gregorian calendar had just been adopted, Tycho Brahe was charting stars by naked eye, and Galileo was still years away from aiming a telescope at Jupiter',
            reverseView:
                locale === 'pt'
                    ? 'Um telescópio impossivelmente potente ali veria caravelas cruzando o Atlântico no século XVI'
                    : 'An impossibly powerful telescope there would see 16th-century ships crossing the Atlantic',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 7: Séculos XIV–XV (500 a 700 al: Betelgeuse, Antares, Hélice)
    if (distanceLy < 700) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Renascimento e Império Inca'
                    : 'The Renaissance & Inca Empire',
            earthNarrative:
                locale === 'pt'
                    ? 'Esta luz saiu entre o final da Idade Média e o século XV: a prensa de tipos móveis de Gutenberg começava a espalhar livros impressos, o Império Inca consolidava suas estradas nos Andes e a Europa vivia as vésperas das Grandes Navegações'
                    : 'This light departed between the late Middle Ages and the 15th century: Gutenberg’s printing press was beginning to spread books, the Inca Empire was expanding across the Andes, and Europe stood on the eve of ocean-crossing voyages',
            reverseView:
                locale === 'pt'
                    ? 'Olhando para a Terra hoje a partir desse ponto, as Américas e a Europa ainda não haviam se encontrado'
                    : 'Looking back at Earth from that distance today, the Americas and Europe have not yet met',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 8: Século XII (700 a 1000 al: Rigel)
    if (distanceLy < 1_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Primeiras universidades e astronomia medieval'
                    : 'First universities & medieval astronomy',
            earthNarrative:
                locale === 'pt'
                    ? 'Quando esses fótons iniciaram a travessia no século XII, as primeiras universidades europeias (como Bolonha e Paris) tomavam forma, Angkor Wat erguia-se no Camboja e tratados astronômicos árabes chegavam traduzidos ao Ocidente'
                    : 'When these photons set out in the 12th century, Europe’s earliest universities were taking shape, Angkor Wat stood in Cambodia, and Arabic astronomical treatises were being translated across the Mediterranean',
            reverseView:
                locale === 'pt'
                    ? 'A imagem da Terra que chega até lá hoje pertence à Plena Idade Média'
                    : 'The image of Earth arriving there today belongs to the High Middle Ages',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 9: Séculos VII–IX (1000 a 1600 al: Mintaka, Alnitak, M42, IC 434)
    if (distanceLy < 1_600) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Astrônomos de Bagdá e cidades maias'
                    : 'Baghdad astronomers & Maya cities',
            earthNarrative:
                locale === 'pt'
                    ? 'A luz partiu entre os séculos VII e IX — justamente quando a astronomia islâmica florescia no Oriente Médio (dando nomes como Alnitak, Alnilam e Mintaka às estrelas de Órion) e os maias calculavam eclipses e ciclos de Vênus na Mesoamérica'
                    : 'This light departed between the 7th and 9th centuries — right as Islamic astronomy flourished in the Middle East (giving Orion’s Belt stars names like Alnitak, Alnilam, and Mintaka) and Maya scholars tracked Venus and eclipses',
            reverseView:
                locale === 'pt'
                    ? 'De lá, a Terra hoje é vista na Alta Idade Média, mil anos antes do primeiro telescópio'
                    : 'From there, Earth today appears in the Early Middle Ages, a millennium before the telescope',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 10: Século I d.C. (1600 a 2200 al: Alnilam)
    if (distanceLy < 2_200) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Império Romano e Dinastia Han'
                    : 'Roman Empire & Han Dynasty',
            earthNarrative:
                locale === 'pt'
                    ? 'Esses fótons partiram por volta do século I d.C., quando o Império Romano dominava o Mediterrâneo e astrônomos da Dinastia Han na China registravam com rigor o aparecimento de cometas e "estrelas convidadas" (supernovas)'
                    : 'These photons left around the 1st century CE, as the Roman Empire spanned the Mediterranean and Han Dynasty astronomers in China carefully logged comets and "guest stars" (supernovae)',
            reverseView:
                locale === 'pt'
                    ? 'Um observador lá fora veria Roma no auge e a Rota da Seda conectando o mundo antigo'
                    : 'An observer there would see Rome at its height and the Silk Road linking the ancient world',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 11: Antiguidade Clássica (2200 a 3000 al: Véu Ocidental, M57)
    if (distanceLy < 3_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Grécia Clássica e Babilônia'
                    : 'Classical Greece & Babylon',
            earthNarrative:
                locale === 'pt'
                    ? 'Quando esta luz partiu, entre os séculos VI e IV a.C., filósofos gregos começavam a defender a esfericidade da Terra e a buscar causas físicas para os eclipses, enquanto escribas babilônios aperfeiçoavam tabelas matemáticas dos planetas'
                    : 'When this light left between the 6th and 4th centuries BCE, Greek philosophers were proposing a spherical Earth and natural causes for eclipses, while Babylonian scribes refined mathematical planetary tables',
            reverseView:
                locale === 'pt'
                    ? 'A Terra vista dali hoje ainda está na Antiguidade Clássica, séculos antes de nossa era'
                    : 'Earth as seen from there today is still in Classical Antiquity, centuries before the Common Era',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 12: Idade do Bronze (3000 a 5000 al: Olho de Gato, Borboleta, VY CMa)
    if (distanceLy < 5_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Idade do Bronze e Novo Império Egípcio'
                    : 'Bronze Age & New Kingdom Egypt',
            earthNarrative:
                locale === 'pt'
                    ? 'Estes fótons viajam desde o segundo milênio a.C.: na Terra, o Egito erguia grandes templos ao longo do Nilo, Stonehenge já marcava solstícios na Grã-Bretanha e tábuas cuneiformes da Mesopotâmia inauguravam os primeiros catálogos celestes'
                    : 'These photons have been traveling since the second millennium BCE: on Earth, Egypt built monumental temples along the Nile, Stonehenge tracked solstices, and Mesopotamian clay tablets preserved the earliest star catalogs',
            reverseView:
                locale === 'pt'
                    ? 'Um observador lá fora estaria vendo o esplendor da Idade do Bronze na Terra'
                    : 'An observer there would be watching the height of Earth’s Bronze Age',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 13: Invenção da escrita (5000 a 7000 al: Roseta, NML Cyg, Águia, UY Sct, Caranguejo)
    if (distanceLy < 7_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Alvorecer da escrita e das primeiras cidades'
                    : 'Dawn of writing & the first cities',
            earthNarrative:
                locale === 'pt'
                    ? 'Quando esta luz partiu, entre 4500 e 3000 a.C., a humanidade atravessava a fronteira entre a Pré-História e a História: surgiam as primeiras cidades da Suméria, a escrita cuneiforme e os hieróglifos no Egito antigo'
                    : 'When this light set out between 4500 and 3000 BCE, humanity stood on the threshold between Prehistory and History: the first Sumerian cities, cuneiform script, and Egyptian hieroglyphs were just emerging',
            reverseView:
                locale === 'pt'
                    ? 'Olhando para a Terra dali hoje, a humanidade está acabando de inventar a escrita'
                    : 'Looking at Earth from there today, humanity is only just inventing writing',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 14: Neolítico (7000 a 12000 al: Eta Carinae, Carina, Cas A)
    if (distanceLy < 12_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Revolução Neolítica e fim da Era Glacial'
                    : 'Neolithic Revolution & end of the Ice Age',
            earthNarrative:
                locale === 'pt'
                    ? 'A luz iniciou a jornada logo após o recuo das grandes geleiras: grupos humanos domesticavam grãos e animais, erguiam santuários megalíticos como Göbekli Tepe e fundavam os primeiros vilarejos agrícolas permanentes'
                    : 'This light began its journey just as the great ice sheets retreated: human groups were domesticating crops and animals, building megalithic sanctuaries like Göbekli Tepe, and founding permanent farming villages',
            reverseView:
                locale === 'pt'
                    ? 'A Terra vista dali ainda não tem cidades nem impérios — apenas os primeiros campos cultivados'
                    : 'Earth seen from there has no cities or empires yet — only the earliest cultivated fields',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 15: Paleolítico / Era Glacial (12000 a 100000 al: Stephenson 2-18, M13, Sgr A*)
    if (distanceLy < 100_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Auge da última Era Glacial'
                    : 'Peak of the Last Glacial Maximum',
            earthNarrative:
                locale === 'pt'
                    ? 'Quando esses fótons partiram, grandes mantos de gelo cobriam metade do Hemisfério Norte, o nível dos oceanos estava mais de 100 metros abaixo do atual e artistas do Paleolítico pintavam bisões e cavalos nas paredes de cavernas'
                    : 'When these photons departed, massive ice sheets blanketed half the Northern Hemisphere, sea levels sat over 100 meters lower than today, and Paleolithic artists painted bison and horses on cave walls',
            reverseView:
                locale === 'pt'
                    ? 'Um observador lá fora veria uma Terra branca de geleiras, onde mamutes ainda caminhavam pela tundra'
                    : 'An observer there would see a glacier-wrapped Earth where mammoths still roamed the tundra',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 16: Pleistoceno / primeiros hominídeos (100k a 5M al: Andrômeda)
    if (distanceLy < 5_000_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Início do Pleistoceno · antes do Homo sapiens'
                    : 'Dawn of the Pleistocene · before Homo sapiens',
            earthNarrative:
                locale === 'pt'
                    ? 'A luz de Andrômeda começou a viajar há 2,54 milhões de anos — no alvorecer do gênero Homo na África, quando os primeiros utensílios de pedra lascada apareciam. O Homo sapiens só surgiria mais de 2 milhões de anos depois'
                    : 'Andromeda’s light set out 2.54 million years ago — at the dawn of the genus Homo in Africa, when the earliest stone tools appeared. Modern Homo sapiens would not emerge for over 2 million more years',
            reverseView:
                locale === 'pt'
                    ? 'De lá, a Terra hoje não mostra nenhum sinal de civilização, agricultura ou seres humanos modernos'
                    : 'From there, Earth today shows no trace of civilization, agriculture, or modern humans',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 17: Era dos Mamíferos / Cenozoico (5M a 66M al: M51, M104, M87)
    if (distanceLy < 66_000_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Mundo pós-dinossauros e ascensão dos mamíferos'
                    : 'Post-dinosaur world & rise of mammals',
            earthNarrative:
                locale === 'pt'
                    ? 'Estes fótons saíram dezenas de milhões de anos atrás, depois da extinção dos dinossauros não-avianos (há 66 Ma). Florestas tropicais se espalhavam por latitudes altas, baleias ancestrais retornavam ao mar e a colisão da Índia com a Ásia erguia o Himalaia'
                    : 'These photons departed tens of millions of years ago, after the extinction of non-avian dinosaurs (66 Myr ago). Mammals were diversifying rapidly, early whales returned to the seas, and India’s collision with Asia was pushing up the Himalayas',
            reverseView:
                locale === 'pt'
                    ? 'Um observador ali veria continentes ainda em rearranjo e um planeta dominado por mamíferos ancestrais'
                    : 'An observer there would see continents still shifting and a planet ruled by ancient mammals',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 18: Terra Bola de Neve (66M a 1G al: Cygnus A)
    if (distanceLy < 1_000_000_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Terra Bola de Neve · antes dos animais complexos'
                    : 'Snowball Earth · before complex animals',
            earthNarrative:
                locale === 'pt'
                    ? 'Quando esta luz partiu, há centenas de milhões de anos, a Terra se aproximava das glaciações globais do Criogeniano. Não havia florestas, insetos, peixes nem dinossauros — a vida resumia-se a microrganismos e algas nos oceanos'
                    : 'When this light departed hundreds of millions of years ago, Earth was entering the global Cryogenian glaciations. There were no forests, fish, or dinosaurs — life consisted almost entirely of marine microbes and algae',
            reverseView:
                locale === 'pt'
                    ? 'Dali, a Terra hoje aparece como um mundo estéril nos continentes, quase irreconhecível em suas massas de terra'
                    : 'From there, Earth today appears barren on land, with unrecognizable supercontinent shapes',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 19: Grande Oxidação (1G a 3G al: 3C 273)
    if (distanceLy < 3_000_000_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'A Grande Oxidação da atmosfera'
                    : 'The Great Oxidation Event',
            earthNarrative:
                locale === 'pt'
                    ? 'Estes fótons viajam há mais de 2 bilhões de anos, desde a época em que cianobactérias fotossintetizantes inundaram os oceanos e a atmosfera da Terra com oxigênio livre pela primeira vez — uma revolução química que tornou possível toda a vida complexa futura'
                    : 'These photons have traveled for over 2 billion years, since photosynthetic cyanobacteria flooded Earth’s oceans and atmosphere with free oxygen for the first time — a chemical revolution that made all future complex life possible',
            reverseView:
                locale === 'pt'
                    ? 'A Terra vista dali hoje é um planeta inteiramente microbiano, com oceanos ricos em ferro oxidando'
                    : 'Earth seen from there today is an entirely microbial world with iron-rich oceans rusting',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 20: Terra Primitiva (3G a 4,54G al: 3C 48)
    if (distanceLy <= EARTH_AGE_YEARS) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'Terra recém-nascida e primeiros oceanos'
                    : 'Newborn Earth & the first oceans',
            earthNarrative:
                locale === 'pt'
                    ? 'A luz saiu há cerca de 4 bilhões de anos, quando a Terra jovem ainda esfriava sua crosta sob o Intenso Bombardeio Tardio de asteroides. Oceanos líquidos estavam se consolidando e surgiam os vestígios mais antigos de vida microbiana'
                    : 'This light left around 4 billion years ago, as young Earth cooled under the Late Heavy Bombardment of asteroids. Liquid oceans were stabilizing and the earliest traces of microbial life were just taking hold',
            reverseView:
                locale === 'pt'
                    ? 'Um observador lá fora veria uma Terra vulcânica sob uma atmosfera sem oxigênio e uma Lua muito mais próxima no céu'
                    : 'An observer there would see a volcanic Earth beneath an oxygen-free sky and a Moon looming much closer',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 21: Antes do Sol e da Terra (4,54G a 8G al: Phoenix A)
    if (distanceLy < 8_000_000_000) {
        return {
            era,
            departureHeadline,
            departureSublabel,
            earthTitle:
                locale === 'pt'
                    ? 'O Sistema Solar ainda não existia'
                    : 'The Solar System did not exist yet',
            earthNarrative:
                locale === 'pt'
                    ? 'Esta luz partiu mais de um bilhão de anos antes de a Terra e o Sol nascerem. Os átomos de carbono, oxigênio e ferro que hoje formam nosso planeta ainda flutuavam dispersos em nuvens interestelares da Via Láctea jovem'
                    : 'This light departed over a billion years before Earth and the Sun were born. The carbon, oxygen, and iron atoms that make up our planet today were still drifting in interstellar clouds across a younger Milky Way',
            reverseView:
                locale === 'pt'
                    ? 'Se alguém apontasse um telescópio para onde está a Terra hoje, veria apenas vazio e poeira difusa — ainda faltava mais de 1 bilhão de anos para o Sol se acender'
                    : 'Pointing a telescope toward our corner of the Milky Way today would reveal only drifting gas and dust — over a billion years before the Sun ignited',
            beforeEarth,
            isCosmological,
        };
    }

    // Faixa 22: Universo primordial (> 8G al: TON 618)
    const universeAgeAtEmission = Math.max(
        0.5,
        (UNIVERSE_AGE_YEARS - distanceLy) / 1_000_000_000,
    );
    const ageStr = new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
        maximumFractionDigits: 1,
    }).format(universeAgeAtEmission);

    return {
        era,
        departureHeadline,
        departureSublabel,
        earthTitle:
            locale === 'pt'
                ? `Universo com apenas ~${ageStr} bi de anos`
                : `Universe only ~${ageStr}B years old`,
        earthNarrative:
            locale === 'pt'
                ? `Estes fótons viajaram por mais de três quartos de toda a história do cosmos. Quando partiram, o Universo tinha apenas ~${ageStr} bilhões de anos, galáxias jovens colidiam freneticamente alimentando quasares colossais e a Terra ainda levaria bilhões de anos para existir`
                : `These photons have crossed over three-quarters of cosmic history. When they left, the Universe was only ~${ageStr} billion years old, young galaxies collided furiously to feed colossal quasars, and Earth would not exist for billions of years`,
        reverseView:
            locale === 'pt'
                ? 'Não existe Sol, Terra nem sequer a nuvem que daria origem ao Sistema Solar — apenas uma Via Láctea primordial ainda se montando'
                : 'There is no Sun, no Earth, nor even the cloud that would birth the Solar System — only an infant Milky Way still assembling itself',
        beforeEarth,
        isCosmological,
    };
}