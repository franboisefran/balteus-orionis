<p align="right">
  <a href="./README.md">🇺🇸 English</a> · <strong>🇧🇷 Português</strong>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/balteus-lockup-dark.png" />
    <img src="docs/brand/balteus-lockup-light.png" alt="Balteus Orionis" width="420" />
  </picture>
</p>

<p align="center">
  <strong>Onde o universo faz sentido — e de vez em quando explode.</strong><br />
  Um observatório web bilíngue e multiespectral reunindo dados científicos reais (FITS/HiPS, NASA/ESA, SIMBAD), instrumentos interativos e astrofísica em três camadas de profundidade.
</p>

<p align="center">
  <a href="https://github.com/franboisefran/balteus-orionis/actions/workflows/ci.yml">
    <img src="https://github.com/franboisefran/balteus-orionis/actions/workflows/ci.yml/badge.svg" alt="CI · Balteus Orionis" />
  </a>
  <img src="https://img.shields.io/badge/Laravel-13-FF2D20?style=flat&logo=laravel&logoColor=white" alt="Laravel 13" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=0B0E14" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat&logo=postgresql&logoColor=white" alt="PostgreSQL 16" />
  <img src="https://img.shields.io/badge/Astropy-FITS%2FHiPS-E11D74?style=flat&logo=python&logoColor=white" alt="Pipeline Astropy" />
</p>

---

## Visão Geral

**Balteus Orionis** (homenagem às Três Marias do Cinturão de Órion — *Alnitak*, *Alnilam* e *Mintaka*) é um observatório astronômico interativo bilíngue (**PT-BR / EN**) e plataforma de curadoria construído com **Laravel 13**, **Inertia.js v3**, **React 19**, **PostgreSQL 16** e um **pipeline científico próprio em Python/Astropy**.

Em vez de dados fictícios, os objetos de céu profundo do catálogo são processados a partir de recortes reais de levantamentos astronômicos multiespectrais (DSS2 óptico, 2MASS infravermelho próximo, AllWISE infravermelho médio e NVSS rádio em 1,4 GHz), canais solares da NASA SDO e retratos oficiais de sondas do Sistema Solar.

### Em Números (`v1.0.0`)

| Módulo | Volume | Detalhes |
| :--- | :---: | :--- |
| **Atlas Celeste** | **150** | Objetos distribuídos em **14 categorias** (nebulosas, galáxias, aglomerados de galáxias, estrelas, sistemas estelares, aglomerados estelares, remanescentes de supernova, pulsares, buracos negros, quasares, anãs brancas, anãs marrons, exoplanetas e corpos do Sistema Solar) |
| **Camadas Espectrais** | **504** | Imagens WebP multiespectrais geradas a partir de FITS/HiPS reais, canais da NASA SDO e sondas planetárias |
| **Gênese (Evolução Estelar)** | **12** | Trilhas evolutivas reais, de anãs vermelhas longevas (`0,25 M☉`) até supernovas por instabilidade de pares (`150 M☉`) |
| **Expedições Guiadas** | **18** | Missões interativas em **5 categorias** (*Buraco negro*, *Escala cósmica*, *Tempo relativístico*, *Morte estelar*, *Mundos & Oceanos*) somando **68 waypoints de telemetria** |
| **Instrumentos do Observatório** | **6** | *No céu esta noite*, *Carta celeste*, *Mesa de luz*, *Comparador de escala*, *Máquina do tempo da luz* e *Caderno de campo* |
| **Glossário Astronômico** | **36** | Termos bilíngues categorizados, com busca sem acento, notação científica e índice A–Z |

---

## Tour Visual

### Página Inicial & Telemetria Viva
<p align="center">
  <img src="docs/screenshots/01-home.png" alt="Home do Balteus Orionis" width="100%" />
</p>

### Atlas Multiespectral & Ficha do Objeto
Explore os 150 astros por categoria, constelação, banda espectral global ou visibilidade noturna — e navegue por cada objeto em **três camadas de profundidade** (*Introdução*, *Conceitual*, *Técnico*).

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/02-atlas.png" alt="Catálogo do Atlas" width="100%" />
      <p align="center"><sub><strong>Atlas</strong> · 150 astros, 14 categorias e seletor global de espectro</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/03-object-detail.png" alt="Ficha do Objeto Celeste" width="100%" />
      <p align="center"><sub><strong>Ficha do Objeto</strong> · Visor multiespectral e texto em camadas</sub></p>
    </td>
  </tr>
</table>

### Instrumentos Interativos
<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/04-lightbox.png" alt="Mesa de Luz Espectral" width="100%" />
      <p align="center"><sub><strong>Mesa de Luz</strong> · Comparação lado a lado de DSS2, 2MASS, AllWISE e NVSS</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/05-sky-map.png" alt="Carta Celeste Interativa" width="100%" />
      <p align="center"><sub><strong>Carta Celeste</strong> · Projeção equatorial com plano galáctico, eclíptica e asterismos</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/06-compare.png" alt="Comparador de Escala" width="100%" />
      <p align="center"><sub><strong>Comparador de Escala</strong> · De pulsares de 20 km a horizontes de eventos ultramassivos</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/07-light-time.png" alt="Máquina do Tempo da Luz" width="100%" />
      <p align="center"><sub><strong>Tempo da Luz</strong> · Cruza o tempo de viagem da luz com a história da Terra e do cosmos</sub></p>
    </td>
  </tr>
</table>

### Expedições Guiadas & Gênese Estelar
<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/08-expedition.png" alt="Expedições Guiadas" width="100%" />
      <p align="center"><sub><strong>Expedições</strong> · Missões passo a passo com telemetria real em ambientes extremos</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/09-genesis.png" alt="Gênese — Evolução Estelar" width="100%" />
      <p align="center"><sub><strong>Gênese</strong> · Ciclos de vida estelares interativos, temperaturas, raios e remanescentes</sub></p>
    </td>
  </tr>
</table>

---

## Arquitetura & Stack

```text
balteus-orionis/
├── web/                        # Laravel 13 + Inertia.js v3 + React 19 + TypeScript
│   ├── app/
│   │   ├── Console/Commands/   # Importador balteus:import-pipeline
│   │   ├── Enums/              # 14 tipos celestes, 5 categorias de expedição, bandas e cores
│   │   ├── Http/Controllers/   # Atlas, Gênese, Expedições, Caderno, Busca e Studio CMS
│   │   └── Models/             # CelestialObject, SpectralLayer, StellarModel, Expedition...
│   ├── database/
│   │   ├── migrations/         # Schemas bilíngues em jsonb no PostgreSQL
│   │   └── seeders/            # Seeders idempotentes (150 astros, 12 trilhas e 18 expedições)
│   ├── resources/js/
│   │   ├── Components/         # Visores multiespectrais, Command Palette e componentes do Studio
│   │   ├── Pages/              # Atlas, Gênese, Expedições, Instrumentos, Caderno e Studio
│   │   └── lib/                # Motores TS puros: scaleCompare, lightTime, skyMap, skyVisibility
│   └── tests/                  # Suíte Pest 4 (PostgreSQL) e testes unitários Vitest 5
├── astro-pipeline/             # Pipeline científico offline em Python
│   ├── balteus_pipeline/       # Especificações de surveys (DSS2, 2MASS, AllWISE, NVSS)
│   ├── run.py                  # HiPS2FITS + Astropy AsinhStretch -> WebP + manifest.json
│   ├── fetch_sun.py            # Importador multicanal do Sol (NASA SDO HMI/AIA)
│   ├── fetch_solar_system.py   # Retratos de sondas para planetas, luas, anões e cometas
│   └── targets-wave*.json      # Lotes reprodutíveis de processamento
├── docker/                     # Dockerfiles de PHP 8.3, Nginx 1.27 e Python 3.14
└── .github/workflows/ci.yml    # CI paralelo de Backend (PostgreSQL 16) + Frontend
```

### Destaques Técnicos

* **Pipeline Científico FITS/HiPS (`astro-pipeline`):** Consulta o serviço `hips2fits` do CDS (e SIMBAD/Sesame quando não há coordenadas), processa matrizes FITS 2D com `Astropy` (`PercentileInterval` + `AsinhStretch`) e cubos RGB em WebP otimizados, gerando `manifest.json` importado via `php artisan balteus:import-pipeline`.
* **Busca Bilíngue em `jsonb` no PostgreSQL:** Conteúdo PT-BR/EN armazenado em colunas `jsonb` com busca `ILIKE` integrada em objetos, modelos estelares e expedições via Command Palette global (`Ctrl+K`).
* **Cálculos Astronômicos no Cliente:** Bibliotecas TypeScript puras e testadas calculam diâmetros físicos por 7 estratégias (incluindo raios de Schwarzschild e Stefan–Boltzmann), eras de viagem da luz (de 1,3 segundo-luz até 13 bilhões de anos-luz), curvas de altitude por hemisfério e projeções da eclíptica e do plano galáctico.
* **Studio de Curadoria Integrado (`/studio`):** Painel autenticado com consulta ao SIMBAD, edição e promoção de camadas espectrais e gerador de comando Docker pronto para rodar o `astro-pipeline` por objeto.

---

## Executando Localmente (Docker)

### Pré-requisitos
* Docker e Docker Compose

### 1. Subir o ambiente
```bash
git clone [https://github.com/franboisefran/balteus-orionis.git](https://github.com/franboisefran/balteus-orionis.git)
cd balteus-orionis
cp .env.example .env
cp web/.env.example web/.env

docker compose up -d --build
```

### 2. Instalar dependências, migrar e popular o catálogo completo
```bash
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
docker compose exec app php artisan balteus:import-pipeline

docker compose exec node npm install
docker compose exec node npm run build
```

Acesse **`http://localhost:8085`** no navegador.

| Serviço | Porta local (padrão) | Função |
| :--- | :---: | :--- |
| **Aplicação Web (Nginx)** | `8085` | Observatório e `/studio` |
| **Vite HMR** | `5175` | Hot reload em desenvolvimento |
| **PostgreSQL 16** | `5435` | Banco `balteus_orionis` |
| **Redis 7** | `6385` | Cache e filas |

---

## Rodando o Pipeline Científico

O serviço `pipeline` usa um profile opcional no Docker Compose para não consumir recursos durante o desenvolvimento web comum:

```bash
# Processar um único objeto de céu profundo via CDS HiPS2FITS
docker compose --profile pipeline run --rm pipeline \
  python run.py --slug m42-orion-nebula --query M42 --fov 1.2

# Processar uma onda inteira em lote (pula manifestos já gerados, a menos que use --force)
docker compose --profile pipeline run --rm pipeline \
  python run.py --batch targets-wave4.json --skip-simbad

# Baixar canais solares da NASA SDO e retratos do Sistema Solar
docker compose --profile pipeline run --rm pipeline python fetch_sun.py
docker compose --profile pipeline run --rm pipeline python fetch_solar_system.py

# Importar todos os manifestos gerados para o PostgreSQL
docker compose exec app php artisan balteus:import-pipeline
```

---

## Testes & CI

As duas suítes rodam automaticamente a cada push e pull request no [GitHub Actions](.github/workflows/ci.yml) com um container **PostgreSQL 16** dedicado.

Crie o banco isolado de testes localmente uma única vez:
```bash
docker compose exec postgres sh -c 'createdb -U "$POSTGRES_USER" balteus_orionis_test'
```

Execute todas as verificações:
```bash
# Estilo de código + testes de feature Pest (25 testes · 196 assertions)
docker compose exec app ./vendor/bin/pint --test
docker compose exec app php artisan test

# TypeScript + testes unitários Vitest (13 testes) + build de produção
docker compose exec node npm run typecheck
docker compose exec node npm test
docker compose exec node npm run build
```

---

## Créditos de Dados

As imagens astronômicas e metadados provêm de arquivos científicos abertos:
* **CDS (Centre de Données astronomiques de Strasbourg):** SIMBAD, Sesame e HiPS2FITS (`DSS2`, `2MASS`, `AllWISE`, `NVSS`)
* **NASA / ESA / JPL-Caltech / STScI / NRAO:** Solar Dynamics Observatory (SDO), Hubble, JWST, Cassini, Galileo, MESSENGER, Dawn, Voyager 2, New Horizons, Apollo 17 e Rosetta

---

## Autoria

Desenvolvido por **Francielle Ferrari Floriano (Fran)** · [@franboisefran](https://github.com/franboisefran)