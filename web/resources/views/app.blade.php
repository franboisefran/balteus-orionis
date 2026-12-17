<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title inertia>{{ config('app.name', 'Balteus Orionis') }}</title>

    {{-- Favicons adaptativos ao tema do navegador --}}
    <link rel="icon" type="image/svg+xml" href="/brand/balteus-icon-transparent-light-raspberry.svg" media="(prefers-color-scheme: light)">
    <link rel="icon" type="image/svg+xml" href="/brand/balteus-icon-transparent-dark-raspberry.svg" media="(prefers-color-scheme: dark)">

    {{-- Tipografia: Fraunces, Space Grotesk, Plus Jakarta Sans e IBM Plex Mono --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
</head>
<body class="bg-cream text-ink font-sans antialiased selection:bg-raspberry selection:text-paper">
    @inertia
</body>
</html>