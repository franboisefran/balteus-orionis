import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import type { Locale, SharedPageProps } from '../lib/i18n';

interface BeltStar {
    greek: string;
    bayer: string;
    name: string;
    pillar: Record<Locale, string>;
    href: string;
    objectHref: string;
    accentClass: string;
    dotColor: string;
    distance: Record<Locale, string>;
    role: Record<Locale, string>;
}

const BELT_STARS: BeltStar[] = [
    {
        greek: 'ζ',
        bayer: 'ζ ORI',
        name: 'Alnitak',
        pillar: { pt: 'Atlas', en: 'Atlas' },
        href: '/atlas',
        objectHref: '/atlas/alnitak',
        accentClass: 'text-raspberry',
        dotColor: '#E84A7F',
        distance: { pt: '~1.260 anos-luz', en: '~1,260 light-years' },
        role: {
            pt: 'A ponta leste do cinturão — um sistema triplo que inunda de ultravioleta a Nebulosa da Chama e recorta a Cabeça de Cavalo. Por iluminar o entorno, batiza o nosso catálogo de referência',
            en: 'The eastern edge of the belt — a triple star system flooding the Flame Nebula with ultraviolet light and silhouetting the Horsehead. Because it illuminates everything around it, it anchors our catalog',
        },
    },
    {
        greek: 'ε',
        bayer: 'ε ORI',
        name: 'Alnilam',
        pillar: { pt: 'Gênese', en: 'Genesis' },
        href: '/genesis',
        objectHref: '/atlas/alnilam',
        accentClass: 'text-amber-ink',
        dotColor: '#F59E0B',
        distance: { pt: '~2.000 anos-luz', en: '~2,000 light-years' },
        role: {
            pt: 'A estrela central e, paradoxalmente, a mais distante — uma supergigante azul de meio milhão de sóis em plena perda de massa. É o emblema perfeito para a nossa bancada de evolução estelar',
            en: 'The center star and, paradoxically, the farthest — a half-million-sun blue supergiant shedding mass furiously. It is the natural emblem for our stellar evolution lab',
        },
    },
    {
        greek: 'δ',
        bayer: 'δ ORI',
        name: 'Mintaka',
        pillar: { pt: 'Expedições', en: 'Expeditions' },
        href: '/expeditions',
        objectHref: '/atlas/mintaka',
        accentClass: 'text-cobalt',
        dotColor: '#3B82F6',
        distance: { pt: '~1.200 anos-luz', en: '~1,200 light-years' },
        role: {
            pt: 'Quase exatamente sobre o equador celeste (e levemente deslocada do eixo das outras duas), nasce no leste e se põe no oeste no mundo inteiro — nossa bússola para cruzar escalas cósmicas',
            en: 'Sitting almost directly on the celestial equator (and subtly offset from the line of its two siblings), it rises due east and sets due west worldwide — our compass for cosmic journeys',
        },
    },
];

export default function About() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    return (
        <AppLayout>
            <Head
                title={
                    locale === 'pt'
                        ? 'Sobre · Balteus Orionis'
                        : 'About · Balteus Orionis'
                }
            />

            <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
                {/* Cabeçalho editorial */}
                <header className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs tracking-[0.14em] text-raspberry shadow-brutal-sm">
                        <span>δ · ε · ζ ORI · BALTEUS ORIONIS</span>
                    </div>

                    <h1 className="mt-5 text-balance font-editorial text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {locale === 'pt'
                            ? 'Por que Balteus Orionis?'
                            : 'Why Balteus Orionis?'}
                    </h1>

                    <p className="mt-4 font-display text-lg font-semibold leading-relaxed text-ink/85">
                        {locale === 'pt'
                            ? 'Em latim astronômico, Balteus Orionis significa “o Cinturão de Órion” — as nossas Três Marias. O nome nasceu de uma soma improvável de coincidências pessoais, folclore do céu e arquitetura de software'
                            : 'In astronomical Latin, Balteus Orionis means “Orion’s Belt.” The name grew out of an unlikely convergence of personal coincidences, sky folklore, and software architecture'}
                    </p>
                </header>

                {/* História da desenvolvedora */}
                <section className="mt-10 grid gap-6 lg:grid-cols-12">
                    <article className="border-2 border-ink bg-paper p-6 shadow-brutal-sm sm:p-8 lg:col-span-7">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry">
                            {locale === 'pt'
                                ? '01 · A escolha da desenvolvedora'
                                : '01 · Why the developer chose it'}
                        </p>
                        <h2 className="mt-2 font-editorial text-2xl font-bold text-ink sm:text-3xl">
                            {locale === 'pt'
                                ? '6 de janeiro, as Três Marias e constelações na pele'
                                : 'January 6th, the Three Kings, and constellations on skin'}
                        </h2>

                        <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/85 sm:text-[15px]">
                            <p>
                                {locale === 'pt'
                                    ? 'O projeto começou sem nome fixo — só com a vontade de construir um observatório didático rigoroso, bonito e acessível. Quando chegou a hora de batizá-lo, o Cinturão de Órion apareceu como resposta quase inevitável por causa de duas coincidências que acompanham a Fran desde sempre'
                                    : 'The project began without a fixed name — just the drive to build a rigorous, vivid, and approachable educational observatory. When it came time to name it, Orion’s Belt felt almost inevitable because of two lifelong coincidences'}
                            </p>

                            <p>
                                {locale === 'pt'
                                    ? 'A primeira está no calendário: ela faz aniversário em 6 de janeiro, o Dia de Reis — justamente a data tradicionalmente associada aos Três Reis Magos, um dos nomes populares mais antigos das três estrelas do cinturão. No Hemisfério Sul, começo de janeiro também é o auge de Órion alto no céu noturno de verão'
                                    : 'The first lives on the calendar: her birthday falls on January 6th — Epiphany, traditionally linked to the Three Kings (Os Três Reis Magos), one of the oldest popular names for the Belt’s three stars. In the Southern Hemisphere, early January is also peak Orion season high in the summer night sky'}
                            </p>

                            <p>
                                {locale === 'pt'
                                    ? 'A segunda está literalmente na pele: em vários pontos do corpo, pintinhas se agrupam desenhando exatamente a geometria do Cinturão de Órion — duas alinhadas em linha reta e a terceira levemente deslocada. No céu real, é exatamente assim que o asterismo se desenha: Alnitak e Alnilam traçam a régua, enquanto Mintaka quebra sutilmente o alinhamento para o norte'
                                    : 'The second is literally on her skin: in several spots across her body, tiny freckles cluster in the exact geometry of Orion’s Belt — two lined up straight and the third slightly offset. In the real sky, the asterism behaves the exact same way: Alnitak and Alnilam draw the line, while Mintaka subtly steps off-axis to the north'}
                            </p>
                        </div>
                    </article>

                    {/* Cartão darkroom: geometria real vs. coincidências */}
                    <aside
                        data-surface="darkroom"
                        className="flex flex-col justify-between border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal-sm lg:col-span-5"
                    >
                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald">
                                {locale === 'pt'
                                    ? 'Assinatura celeste'
                                    : 'Celestial signature'}
                            </p>
                            <h3 className="mt-2 font-display text-lg font-bold text-starlight">
                                {locale === 'pt'
                                    ? 'Duas na linha, a terceira deslocada'
                                    : 'Two in a line, the third offset'}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-starlight/75">
                                {locale === 'pt'
                                    ? 'Mesmo visto a olho nu, o cinturão tem esse charme sutil: o desvio angular de Mintaka (δ Ori) em relação ao eixo Alnitak–Alnilam'
                                    : 'Even to the naked eye, the belt carries that subtle signature: Mintaka’s (δ Ori) slight angular offset from the Alnitak–Alnilam line'}
                            </p>
                        </div>

                        {/* Mini mapa do asterismo real */}
                        <div className="my-6 border border-gridline bg-[#06080D] p-4">
                            <svg
                                viewBox="0 0 320 130"
                                role="img"
                                aria-label={
                                    locale === 'pt'
                                        ? 'Geometria das três estrelas do Cinturão de Órion: Alnitak, Alnilam e Mintaka levemente deslocada'
                                        : 'Geometry of Orion’s Belt: Alnitak, Alnilam, and subtly offset Mintaka'
                                }
                                className="h-auto w-full"
                            >
                                {/* Eixo de referência Alnitak -> Alnilam */}
                                <line
                                    x1="58"
                                    y1="88"
                                    x2="262"
                                    y2="52"
                                    stroke="#243047"
                                    strokeWidth="1"
                                    strokeDasharray="4 4"
                                />
                                {/* Conexão real passando por Mintaka deslocada */}
                                <polyline
                                    points="72,85 160,70 248,40"
                                    fill="none"
                                    stroke="#475569"
                                    strokeWidth="1.25"
                                />

                                {/* Zeta - Alnitak */}
                                <circle cx="72" cy="85" r="11" fill="#E84A7F" opacity="0.22" />
                                <circle cx="72" cy="85" r="5" fill="#E84A7F" />
                                <text
                                    x="72"
                                    y="112"
                                    textAnchor="middle"
                                    fill="#E2E8F0"
                                    fontSize="10"
                                    fontFamily="monospace"
                                >
                                    ζ Alnitak
                                </text>

                                {/* Epsilon - Alnilam */}
                                <circle cx="160" cy="70" r="13" fill="#F59E0B" opacity="0.22" />
                                <circle cx="160" cy="70" r="6" fill="#F59E0B" />
                                <text
                                    x="160"
                                    y="98"
                                    textAnchor="middle"
                                    fill="#E2E8F0"
                                    fontSize="10"
                                    fontFamily="monospace"
                                >
                                    ε Alnilam
                                </text>

                                {/* Delta - Mintaka (levemente deslocada para cima) */}
                                <circle cx="248" cy="40" r="11" fill="#3B82F6" opacity="0.24" />
                                <circle cx="248" cy="40" r="5" fill="#3B82F6" />
                                <text
                                    x="248"
                                    y="22"
                                    textAnchor="middle"
                                    fill="#E2E8F0"
                                    fontSize="10"
                                    fontFamily="monospace"
                                >
                                    δ Mintaka
                                </text>

                                {/* Indicador do desvio */}
                                <line
                                    x1="248"
                                    y1="45"
                                    x2="248"
                                    y2="54"
                                    stroke="#3CE8B5"
                                    strokeWidth="1.2"
                                />
                            </svg>
                        </div>

                        <dl className="grid grid-cols-2 gap-3 border-t border-gridline pt-4 font-mono text-[11px]">
                            <div>
                                <dt className="text-starlight/50">
                                    {locale === 'pt' ? 'Data-chave' : 'Key date'}
                                </dt>
                                <dd className="mt-0.5 font-semibold text-emerald">
                                    {locale === 'pt' ? '06 de janeiro' : 'January 6th'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-starlight/50">
                                    {locale === 'pt' ? 'Abertura no céu' : 'Angular span'}
                                </dt>
                                <dd className="mt-0.5 font-semibold text-starlight">
                                    ~2,7° · 05h 36m
                                </dd>
                            </div>
                        </dl>
                    </aside>
                </section>

                {/* Três estrelas, três pilares */}
                <section className="mt-12">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-ink">
                                {locale === 'pt'
                                    ? '02 · Arquitetura celeste'
                                    : '02 · Celestial architecture'}
                            </p>
                            <h2 className="mt-1 font-editorial text-2xl font-bold text-ink sm:text-3xl">
                                {locale === 'pt'
                                    ? 'Três estrelas, três pilares do observatório'
                                    : 'Three stars, three pillars of the observatory'}
                            </h2>
                        </div>
                        <span className="font-mono text-xs text-muted">
                            {locale === 'pt'
                                ? 'Cada letra grega na barra superior aponta para uma estrela real'
                                : 'Each Greek letter in the top bar maps to a real star'}
                        </span>
                    </div>

                    <div className="mt-6 grid gap-6 md:grid-cols-3">
                        {BELT_STARS.map((star) => (
                            <div
                                key={star.bayer}
                                className="flex flex-col justify-between border-2 border-ink bg-paper p-5 shadow-brutal-sm"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                                        <span className={`font-bold ${star.accentClass}`}>
                                            {star.bayer} · {star.name}
                                        </span>
                                        <span className="text-muted">
                                            {star.distance[locale]}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 flex items-center gap-2 font-editorial text-2xl font-bold text-ink">
                                        <span
                                            aria-hidden="true"
                                            className="inline-block h-3 w-3 rounded-full border border-ink"
                                            style={{ backgroundColor: star.dotColor }}
                                        />
                                        <span>{star.pillar[locale]}</span>
                                    </h3>

                                    <p className="mt-3 text-sm leading-relaxed text-muted">
                                        {star.role[locale]}
                                    </p>
                                </div>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 pt-3 font-mono text-xs">
                                    <Link
                                        href={star.href}
                                        className="font-semibold text-ink hover:text-raspberry"
                                    >
                                        {locale === 'pt'
                                            ? `Abrir ${star.pillar.pt} →`
                                            : `Open ${star.pillar.en} →`}
                                    </Link>
                                    <Link
                                        href={star.objectHref}
                                        className="text-cobalt hover:underline"
                                    >
                                        {locale === 'pt'
                                            ? `Ficha de ${star.name}`
                                            : `${star.name} record`}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Diagrama 3D da profundidade real */}
                <section
                    data-surface="darkroom"
                    className="mt-12 border-2 border-ink bg-chamber p-6 text-starlight shadow-brutal-sm sm:p-8"
                >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald">
                                {locale === 'pt'
                                    ? '03 · Perspectiva em profundidade'
                                    : '03 · Depth perspective'}
                            </p>
                            <h2 className="mt-1 font-editorial text-2xl font-bold text-starlight sm:text-3xl">
                                {locale === 'pt' ? (
                                    <>
                                        Lado a lado no céu, separadas por{' '}
                                        <span className="whitespace-nowrap">700 anos-luz</span>
                                    </>
                                ) : (
                                    <>
                                        Side by side in the sky,{' '}
                                        <span className="whitespace-nowrap">700 light-years</span>{' '}
                                        apart
                                    </>
                                )}
                            </h2>
                        </div>

                        <Link
                            href="/expeditions/traversing-orions-belt"
                            className="shrink-0 border border-emerald bg-emerald px-4 py-2 font-mono text-xs font-bold text-chamber transition-opacity hover:opacity-90"
                        >
                            {locale === 'pt'
                                ? 'Fazer a expedição 3D →'
                                : 'Take the 3D expedition →'}
                        </Link>
                    </div>

                    <p className="mt-3 max-w-4xl text-pretty text-sm leading-relaxed text-starlight/75">
                        {locale === 'pt'
                            ? 'As constelações parecem coladas em uma abóbada plana, mas Alnilam está muito mais funda na Via Láctea do que Mintaka e Alnitak — e só empata em brilho conosco por ser um monstro de meio milhão de sóis'
                            : 'Constellations look painted onto a flat dome, yet Alnilam hangs far deeper inside the Milky Way than Mintaka and Alnitak — matching their brightness only because it blazes at half a million suns'}
                    </p>

                    <div className="mt-6 overflow-x-auto border border-gridline bg-[#06080D] p-4">
                        <svg
                            viewBox="0 0 760 170"
                            role="img"
                            aria-label={
                                locale === 'pt'
                                    ? 'Escala de distância da Terra até Mintaka, Alnitak e Alnilam em anos-luz'
                                    : 'Distance scale from Earth to Mintaka, Alnitak, and Alnilam in light-years'
                            }
                            className="h-auto min-w-540px w-full"
                        >
                            {/* Linha de distância */}
                            <line
                                x1="56"
                                y1="108"
                                x2="710"
                                y2="108"
                                stroke="#243047"
                                strokeWidth="1.5"
                            />

                            {/* Marcas de escala */}
                            {[
                                { x: 56, label: '0 ly' },
                                { x: 210, label: '500 ly' },
                                { x: 364, label: '1.000 ly' },
                                { x: 518, label: '1.500 ly' },
                                { x: 672, label: '2.000 ly' },
                            ].map((tick) => (
                                <g key={tick.label}>
                                    <line
                                        x1={tick.x}
                                        y1="102"
                                        x2={tick.x}
                                        y2="114"
                                        stroke="#475569"
                                        strokeWidth="1"
                                    />
                                    <text
                                        x={tick.x}
                                        y="134"
                                        textAnchor="middle"
                                        fill="#94A3B8"
                                        fontSize="10"
                                        fontFamily="monospace"
                                    >
                                        {tick.label}
                                    </text>
                                </g>
                            ))}

                            {/* Terra */}
                            <circle cx="56" cy="78" r="6" fill="#3CE8B5" />
                            <line
                                x1="56"
                                y1="84"
                                x2="56"
                                y2="108"
                                stroke="#3CE8B5"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />
                            <text
                                x="56"
                                y="58"
                                textAnchor="middle"
                                fill="#3CE8B5"
                                fontSize="11"
                                fontFamily="monospace"
                                fontWeight="bold"
                            >
                                {locale === 'pt' ? 'Terra' : 'Earth'}
                            </text>

                            {/* Mintaka (~1200 ly -> x = 426) */}
                            <circle cx="426" cy="54" r="10" fill="#3B82F6" opacity="0.24" />
                            <circle cx="426" cy="54" r="5" fill="#3B82F6" />
                            <line
                                x1="426"
                                y1="60"
                                x2="426"
                                y2="108"
                                stroke="#3B82F6"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />
                            <text
                                x="412"
                                y="32"
                                textAnchor="end"
                                fill="#93C5FD"
                                fontSize="11"
                                fontFamily="monospace"
                            >
                                δ Mintaka (~1.200 ly)
                            </text>

                            {/* Alnitak (~1260 ly -> x = 445) */}
                            <circle cx="445" cy="78" r="10" fill="#E84A7F" opacity="0.24" />
                            <circle cx="445" cy="78" r="5" fill="#E84A7F" />
                            <line
                                x1="445"
                                y1="84"
                                x2="445"
                                y2="108"
                                stroke="#E84A7F"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />
                            <text
                                x="458"
                                y="82"
                                textAnchor="start"
                                fill="#F9A8D4"
                                fontSize="11"
                                fontFamily="monospace"
                            >
                                ζ Alnitak (~1.260 ly)
                            </text>

                            {/* Alnilam (~2000 ly -> x = 672) */}
                            <circle cx="672" cy="64" r="14" fill="#F59E0B" opacity="0.25" />
                            <circle cx="672" cy="64" r="6.5" fill="#F59E0B" />
                            <line
                                x1="672"
                                y1="71"
                                x2="672"
                                y2="108"
                                stroke="#F59E0B"
                                strokeWidth="1"
                                strokeDasharray="3 3"
                            />
                            <text
                                x="672"
                                y="40"
                                textAnchor="middle"
                                fill="#FCD34D"
                                fontSize="11"
                                fontFamily="monospace"
                                fontWeight="bold"
                            >
                                ε Alnilam (~2.000 ly)
                            </text>
                        </svg>
                    </div>
                </section>

                {/* Manifesto global + Colofão */}
                <section className="mt-12 grid gap-6 md:grid-cols-2">
                    <div className="border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cobalt">
                            {locale === 'pt'
                                ? '04 · Céu sem fronteiras'
                                : '04 · A borderless sky'}
                        </p>
                        <h2 className="mt-2 font-editorial text-2xl font-bold text-ink">
                            {locale === 'pt'
                                ? 'Um observatório olhando dos dois hemisférios'
                                : 'An observatory looking from both hemispheres'}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                            {locale === 'pt'
                                ? 'A astronomia moderna é um esforço planetário. Por isso o Balteus Orionis reúne referências e bancos abertos de cinco grandes polos — EUA (NASA), Atacama (ESO), Europa (ESA), Ásia (NAOJ/Subaru, JAXA, ISRO, FAST) e Hemisfério Sul (MeerKAT, ASKAP, LNA/SOAR no Brasil)'
                                : 'Modern astronomy is a planetary effort. That is why Balteus Orionis brings together open archives and references across five regional hubs — the US (NASA), Atacama (ESO), Europe (ESA), Asia (NAOJ/Subaru, JAXA, ISRO, FAST), and the Southern Hemisphere (MeerKAT, ASKAP, and Brazil’s LNA/SOAR)'}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs">
                            <Link
                                href="/learn/gallery"
                                className="font-semibold text-raspberry hover:underline"
                            >
                                {locale === 'pt'
                                    ? 'Explorar banco global →'
                                    : 'Explore global gallery →'}
                            </Link>
                            <Link
                                href="/learn/sources"
                                className="font-semibold text-cobalt hover:underline"
                            >
                                {locale === 'pt'
                                    ? 'Ver fontes & licenças →'
                                    : 'View sources & licenses →'}
                            </Link>
                        </div>
                    </div>

                    <div className="border-2 border-ink bg-paper p-6 shadow-brutal-sm">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-ink">
                            {locale === 'pt' ? '05 · Como foi feito' : '05 · How it’s built'}
                        </p>
                        <h2 className="mt-2 font-editorial text-2xl font-bold text-ink">
                            {locale === 'pt'
                                ? 'Caderno editorial + câmara escura'
                                : 'Editorial field guide + darkroom'}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                            {locale === 'pt'
                                ? 'Criado por Fran como um atlas vivo que combina rigor astrofísico (dados SIMBAD, NASA, ESO, ESA e Wikimedia Commons sob licenças abertas) com visual neo-brutalista editorial em papel creme e câmara escura para imagens reais do céu'
                                : 'Crafted by Fran as a living atlas pairing astrophysical rigor (SIMBAD, NASA, ESO, ESA, and Wikimedia Commons open data) with a neo-brutalist editorial look in cream paper and darkroom frames for real astronomical imagery'}
                        </p>
                        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-ink/15 pt-4 font-mono text-xs">
                            <div>
                                <dt className="text-muted">Stack</dt>
                                <dd className="mt-0.5 font-semibold text-ink">
                                    Laravel · Inertia · React · TS
                                </dd>
                            </div>
                            <div>
                                <dt className="text-muted">
                                    {locale === 'pt' ? 'Idiomas' : 'Languages'}
                                </dt>
                                <dd className="mt-0.5 font-semibold text-ink">
                                    PT-BR · EN
                                </dd>
                            </div>
                        </dl>
                    </div>
                </section>
                {/* Espécime de identidade visual */}
                <section className="mt-12 border-2 border-ink bg-paper p-6 shadow-brutal-sm sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry">
                                {locale === 'pt'
                                    ? '06 · Identidade visual'
                                    : '06 · Visual identity'}
                            </p>
                            <h2 className="mt-1 font-editorial text-2xl font-bold text-ink sm:text-3xl">
                                {locale === 'pt'
                                    ? 'A assinatura e o monograma'
                                    : 'The lockup and monogram'}
                            </h2>
                        </div>

                        <span className="shrink-0 border-2 border-ink bg-cream px-3 py-1 font-mono text-[11px] font-semibold text-ink">
                            {locale === 'pt'
                                ? 'Manual da marca · em breve'
                                : 'Brand guidelines · coming soon'}
                        </span>
                    </div>

                    <p className="mt-3 max-w-4xl text-pretty text-sm leading-relaxed text-muted">
                        {locale === 'pt'
                            ? 'A marca principal une a tipografia editorial ao cinturão inclinado de δ, ε e ζ Ori; no monograma, as três estrelas atravessam as iniciais BO preservando o desvio sutil do asterismo real.'
                            : 'The primary lockup pairs editorial typography with the angled belt of δ, ε, and ζ Ori; in the monogram, the three stars thread through the BO initials while preserving the real asterism’s subtle offset.'}
                    </p>

                    <div className="mt-6 grid gap-6 md:grid-cols-12">
                        {/* Assinatura principal (lockup horizontal) */}
                        <figure className="flex flex-col justify-between border-2 border-ink bg-cream p-6 md:col-span-8">
                            <div className="flex min-h-40 items-center justify-center py-4">
                                <img
                                    src="/brand/balteus-lockup-light.svg"
                                    alt="Balteus Orionis — lockup"
                                    className="max-h-24 w-auto max-w-full object-contain"
                                />
                            </div>
                            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 pt-3 font-mono text-[11px] text-muted">
                                <span className="font-semibold text-ink">
                                    {locale === 'pt'
                                        ? 'Assinatura horizontal'
                                        : 'Horizontal lockup'}
                                </span>
                                <span>balteus-lockup-light.svg</span>
                            </figcaption>
                        </figure>

                        {/* Monograma */}
                        <figure className="flex flex-col justify-between border-2 border-ink bg-cream p-6 md:col-span-4">
                            <div className="flex min-h-40 items-center justify-center py-4">
                                <img
                                    src="/brand/balteus-monogram-light-raspberry.svg"
                                    alt="Balteus Orionis — monograma BO"
                                    className="max-h-28 w-auto max-w-full object-contain"
                                />
                            </div>
                            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 pt-3 font-mono text-[11px] text-muted">
                                <span className="font-semibold text-ink">
                                    {locale === 'pt' ? 'Monograma' : 'Monogram'}
                                </span>
                                <span>light · raspberry</span>
                            </figcaption>
                        </figure>
                    </div>

                    {/* Faixa compacta da paleta */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4 font-mono text-[11px] text-muted">
                        <div className="flex flex-wrap items-center gap-3">
                            {[
                                { name: 'Cream', swatch: 'bg-cream' },
                                { name: 'Chamber', swatch: 'bg-chamber' },
                                { name: 'Raspberry', swatch: 'bg-raspberry' },
                                { name: 'Emerald', swatch: 'bg-emerald' },
                                { name: 'Cobalt', swatch: 'bg-cobalt' },
                            ].map((token) => (
                                <span
                                    key={token.name}
                                    className="inline-flex items-center gap-1.5"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`inline-block h-3.5 w-3.5 border border-ink ${token.swatch}`}
                                    />
                                    <span>{token.name}</span>
                                </span>
                            ))}
                        </div>
                        <span>
                            {locale === 'pt'
                                ? '8 variações vetoriais (claro · escuro)'
                                : '8 vector variants (light · dark)'}
                        </span>
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}