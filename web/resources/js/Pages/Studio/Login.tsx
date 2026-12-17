import { Head, Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import type { Locale, SharedPageProps } from '../../lib/i18n';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

export default function StudioLogin() {
    const { props } = usePage<SharedPageProps>();
    const locale: Locale = props.locale === 'en' ? 'en' : 'pt';

    const { data, setData, post, processing, errors } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: true,
    });

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        post('/studio/login');
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 py-12 text-ink">
            <Head title="Login · Studio · Balteus Orionis" />

            <div className="w-full max-w-md border-2 border-ink bg-paper shadow-brutal">
                <div className="border-b-2 border-ink bg-chamber px-6 py-5 text-starlight">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-raspberry">
                        Balteus Orionis · Studio
                    </p>
                    <h1 className="mt-1 font-editorial text-2xl font-bold tracking-tight">
                        {locale === 'pt' ? 'Acesso de curadoria' : 'Curator sign in'}
                    </h1>
                    <p className="mt-1 font-mono text-xs text-starlight/65">
                        {locale === 'pt'
                            ? 'Edição bilíngue do catálogo e monitoramento do astro-pipeline'
                            : 'Bilingual catalog curation and astro-pipeline monitoring'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-6">
                    <div>
                        <label
                            htmlFor="email"
                            className="block font-mono text-xs font-medium uppercase tracking-wider text-ink"
                        >
                            E-mail
                        </label>
                        <input
                            id="email"
                            type="email"
                            required
                            autoFocus
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="fran@balteus.local"
                            className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-sm text-ink focus:border-raspberry focus:outline-none"
                        />
                        {errors.email && (
                            <p className="mt-1.5 font-mono text-xs text-raspberry">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block font-mono text-xs font-medium uppercase tracking-wider text-ink"
                        >
                            {locale === 'pt' ? 'Senha' : 'Password'}
                        </label>
                        <input
                            id="password"
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="mt-1.5 w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-sm text-ink focus:border-raspberry focus:outline-none"
                        />
                        {errors.password && (
                            <p className="mt-1.5 font-mono text-xs text-raspberry">{errors.password}</p>
                        )}
                    </div>

                    <label className="flex cursor-pointer items-center gap-2 font-mono text-xs text-muted">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="h-4 w-4 accent-raspberry"
                        />
                        <span>{locale === 'pt' ? 'Manter sessão conectada' : 'Keep me signed in'}</span>
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full cursor-pointer border-2 border-ink bg-raspberry px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-paper shadow-brutal-sm transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                    >
                        {processing
                            ? locale === 'pt'
                                ? 'Autenticando...'
                                : 'Signing in...'
                            : locale === 'pt'
                              ? 'Entrar no Studio →'
                              : 'Enter Studio →'}
                    </button>
                </form>

                <div className="border-t border-ink/15 bg-cream px-6 py-3.5 text-center font-mono text-xs">
                    <Link href="/" className="text-muted transition-colors hover:text-ink">
                        ← {locale === 'pt' ? 'Voltar ao observatório público' : 'Back to public observatory'}
                    </Link>
                </div>
            </div>
        </div>
    );
}