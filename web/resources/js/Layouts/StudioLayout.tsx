import { Link, router, usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import type { Locale, SharedPageProps } from '../lib/i18n';

export type StudioPageProps = SharedPageProps & {
    auth?: {
        user: {
            id: number;
            name: string;
            email: string;
        } | null;
    };
    flash?: {
        success?: string | null;
        error?: string | null;
    };
};

export default function StudioLayout({ children }: PropsWithChildren) {
    const { url, props } = usePage<StudioPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';
    const user = props.auth?.user ?? null;
    const flashSuccess = props.flash?.success;
    const flashError = props.flash?.error;

    const logout = () => {
        router.post('/studio/logout');
    };

    return (
        <div className="flex min-h-screen flex-col bg-cream text-ink">
            <header className="sticky top-0 z-30 border-b-2 border-ink bg-chamber text-starlight">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
                    <div className="flex items-center gap-4">
                        <Link href="/studio" className="group flex items-center gap-3">
                            <span className="border-2 border-raspberry bg-raspberry px-2 py-0.5 font-mono text-xs font-bold text-paper">
                                STUDIO
                            </span>
                            <div className="leading-none">
                                <span className="block font-editorial text-lg font-bold tracking-tight text-starlight">
                                    Balteus Orionis
                                </span>
                                <span className="mt-0.5 block font-mono text-[10px] tracking-[0.16em] text-emerald">
                                    {locale === 'pt' ? 'MESA DE CURADORIA' : 'CURATION DESK'}
                                </span>
                            </div>
                        </Link>

                        <nav aria-label="Studio" className="hidden items-center gap-2 sm:flex">
                            <Link
                                href="/studio"
                                className={`border px-3 py-1 font-mono text-xs transition-colors ${
                                    url === '/studio'
                                        ? 'border-emerald bg-emerald font-semibold text-chamber'
                                        : 'border-gridline text-starlight/80 hover:border-starlight/50'
                                }`}
                            >
                                {locale === 'pt' ? 'Painel' : 'Dashboard'}
                            </Link>
                            <Link
                                href="/atlas"
                                className="border border-gridline px-3 py-1 font-mono text-xs text-starlight/75 transition-colors hover:border-raspberry hover:text-starlight"
                            >
                                {locale === 'pt' ? 'Ver Atlas ↗' : 'View Atlas ↗'}
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs">
                        {user && (
                            <span className="hidden text-starlight/70 md:inline">
                                {user.name} · <span className="text-starlight/45">{user.email}</span>
                            </span>
                        )}

                        <button
                            type="button"
                            onClick={logout}
                            className="cursor-pointer border border-raspberry/70 px-3 py-1 text-raspberry transition-colors hover:bg-raspberry hover:text-paper"
                        >
                            {locale === 'pt' ? 'Sair' : 'Sign out'}
                        </button>
                    </div>
                </div>
            </header>

            {(flashSuccess || flashError) && (
                <div className="mx-auto mt-6 w-full max-w-6xl px-6">
                    {flashSuccess && (
                        <div className="border-2 border-ink bg-emerald px-4 py-3 font-mono text-xs font-medium text-ink shadow-brutal-sm">
                            ✓ {flashSuccess}
                        </div>
                    )}
                    {flashError && (
                        <div className="border-2 border-ink bg-raspberry px-4 py-3 font-mono text-xs font-medium text-paper shadow-brutal-sm">
                            ! {flashError}
                        </div>
                    )}
                </div>
            )}

            <div className="flex-1">{children}</div>
        </div>
    );
}