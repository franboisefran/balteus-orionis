import type { Locale } from '../../lib/i18n';
import type { RealEvidence } from '../../lib/nbody';

interface TheoryNotePanelProps {
    evidence: RealEvidence;
    locale: Locale;
    onBackToSimulation: () => void;
    onBreakSymmetry: (bodyId: string, factor: number) => void;
}

export default function TheoryNotePanel({
    evidence,
    locale,
    onBackToSimulation,
    onBreakSymmetry,
}: TheoryNotePanelProps) {
    const timeline = evidence.timeline ?? [];
    const requirements = evidence.requirements ?? [];
    const action = evidence.symmetryBreak;

    return (
        <div className="flex min-h-110 flex-col justify-between border border-gridline bg-[#06080D] p-6 sm:min-h-130">
            <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber">
                    {locale === 'pt'
                        ? 'NOTA MATEMÁTICA · SEM REGISTRO OBSERVACIONAL'
                        : 'MATHEMATICAL NOTE · NO OBSERVATIONAL RECORD'}
                </p>

                <h3 className="mt-2 font-editorial text-3xl font-bold text-starlight">
                    {evidence.title[locale]}
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-starlight/85">
                    {evidence.summary[locale]}
                </p>

                <div className="mt-6 grid gap-5 lg:grid-cols-12">
                    {/* Linha do tempo da descoberta */}
                    <div className="border border-gridline bg-[#04060A] p-5 lg:col-span-7">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">
                            {locale === 'pt'
                                ? 'Linha do tempo da descoberta'
                                : 'Discovery timeline'}
                        </p>

                        <ol className="mt-4 space-y-4 border-l border-gridline pl-4">
                            {timeline.map((item) => (
                                <li key={`${item.year}-${item.author}`} className="relative">
                                    <span
                                        aria-hidden="true"
                                        className="absolute -left-5.25 top-1.5 h-2 w-2 rounded-full border border-emerald bg-[#04060A]"
                                    />
                                    <div className="flex flex-wrap items-baseline gap-2 font-mono text-xs">
                                        <span className="font-bold text-amber">{item.year}</span>
                                        <span className="text-starlight/40">·</span>
                                        <span className="font-bold text-starlight">
                                            {item.author}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-starlight/75">
                                        {item.note[locale]}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* Requisitos quase impossíveis na natureza */}
                    <div className="border border-gridline bg-[#04060A] p-5 lg:col-span-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber">
                            {locale === 'pt'
                                ? 'Os 3 requisitos quase impossíveis no espaço'
                                : '3 nearly impossible conditions in space'}
                        </p>

                        <ul className="mt-4 space-y-3">
                            {requirements.map((req) => (
                                <li
                                    key={req.symbol}
                                    className="border border-gridline/80 bg-[#06080D] p-3"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-display text-sm font-bold text-starlight">
                                            {req.title[locale]}
                                        </span>
                                        <span className="shrink-0 border border-amber/40 bg-amber/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber">
                                            {req.symbol}
                                        </span>
                                    </div>
                                    <p className="mt-1.5 text-xs leading-relaxed text-starlight/70">
                                        {req.detail[locale]}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gridline pt-4 font-mono text-xs">
                <span className="text-starlight/60">
                    {locale === 'pt' ? 'Referências:' : 'References:'} {evidence.credit}
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={onBackToSimulation}
                        className="cursor-pointer border border-emerald px-3 py-1.5 font-bold text-emerald transition-colors hover:bg-emerald hover:text-chamber"
                    >
                        ← {locale === 'pt' ? 'Voltar à simulação' : 'Back to simulation'}
                    </button>

                    {action && (
                        <button
                            type="button"
                            onClick={() => onBreakSymmetry(action.bodyId, action.factor)}
                            className="cursor-pointer border border-amber bg-amber px-3 py-1.5 font-bold text-chamber transition-opacity hover:opacity-90"
                        >
                            {action.label[locale]}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}