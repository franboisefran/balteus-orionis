<p align="right">
  <a href="./README.md">🇺🇸 English</a> · <strong>🇧🇷 Português</strong>
</p>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/balteus-lockup-dark.png" />
  <img src="docs/brand/balteus-lockup-light.png" alt="Balteus Orionis" width="420" />
</picture>

<p>
  <strong>Onde o universo faz sentido — e de vez em quando explode</strong><br />
  <em>Um observatório web bilíngue e multiespectral reunindo dados científicos reais (FITS/HiPS, NASA/ESA, SIMBAD), instrumentos interativos e astrofísica em três camadas de profundidade</em>
</p>

<p>
  <a href="#visao-geral">✨ visão geral</a> •
  <a href="#tour-visual">📸 tour visual</a> •
  <a href="#arquitetura">🏗️ arquitetura</a> •
  <a href="#rodar">🚀 rodar localmente</a> •
  <a href="#pipeline">🛰️ pipeline</a> •
  <a href="#testes">🧪 testes</a> •
  <a href="#creditos">🌌 créditos</a>
</p>

<p>
  <a href="https://github.com/franboisefran/balteus-orionis/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/franboisefran/balteus-orionis/ci.yml?branch=main&style=for-the-badge&label=CI&labelColor=18181B" alt="CI · Balteus Orionis" /></a>
  <img src="https://img.shields.io/badge/LICENSE-MIT-FACC15?style=for-the-badge&labelColor=18181B" alt="Licença MIT" />
  <img src="https://img.shields.io/badge/I18N-EN%20%7C%20PT--BR-00A86B?style=for-the-badge&labelColor=18181B" alt="Bilíngue EN / PT-BR" />
</p>

<p>
  <img src="https://img.shields.io/badge/Laravel-13-FF2D20?style=for-the-badge&labelColor=18181B" alt="Laravel 13" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&labelColor=18181B" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&labelColor=18181B" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&labelColor=18181B" alt="PostgreSQL 16" />
  <img src="https://img.shields.io/badge/Astropy-FITS%2FHiPS-E11D74?style=for-the-badge&labelColor=18181B" alt="Pipeline Astropy" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&labelColor=18181B" alt="Docker Compose" />
</p>

</div>

---

<a id="visao-geral"></a>
## ✨ Visão geral

**Balteus Orionis** (homenagem às Três Marias do Cinturão de Órion — *Alnitak*, *Alnilam* e *Mintaka*) é um observatório astronômico interativo bilíngue (**PT-BR / EN**) e plataforma de curadoria construído com **Laravel 13**, **Inertia.js v3**, **React 19**, **PostgreSQL 16** e um **pipeline científico próprio em Python/Astropy**

Em vez de dados fictícios, os objetos de céu profundo do catálogo são processados a partir de recortes reais de levantamentos astronômicos multiespectrais (DSS2 óptico, 2MASS infravermelho próximo, AllWISE infravermelho médio e NVSS rádio em 1,4 GHz), canais solares da NASA SDO e retratos oficiais de sondas do Sistema Solar

### Em números (`v1.0.0`)

| Módulo | Volume | Detalhes |
| :--- | :---: | :--- |
| **Atlas Celeste** | **150** | Objetos distribuídos em **14 categorias** (nebulosas, galáxias, aglomerados de galáxias, estrelas, sistemas estelares, aglomerados estelares, remanescentes de supernova, pulsares, buracos negros, quasares, anãs brancas, anãs marrons, exoplanetas e corpos do Sistema Solar) |
| **Camadas Espectrais** | **504** | Imagens WebP multiespectrais geradas a partir de FITS/HiPS reais, canais da NASA SDO e sondas planetárias |
| **Gênese (Evolução Estelar)** | **12** | Trilhas evolutivas reais, de anãs vermelhas longevas (`0,25 M☉`) até supernovas por instabilidade de pares (`150 M☉`) |
| **Expedições Guiadas** | **18** | Missões interativas em **5 categorias** (*Buraco negro*, *Escala cósmica*, *Tempo relativístico*, *Morte estelar*, *Mundos & Oceanos*) somando **68 waypoints de telemetria** |
| **Instrumentos do Observatório** | **6** | *No céu esta noite*, *Carta celeste*, *Mesa de luz*, *Comparador de escala*, *Máquina do tempo da luz* e *Caderno de campo* |
| **Glossário Astronômico** | **36** | Termos bilíngues categorizados, com busca sem acento, notação científica e índice A–Z |

---

<a id="tour-visual"></a>
## 📸 Tour visual

### Página inicial & Telemetria viva
<p align="center">
  <img src="docs/screenshots/01-home.png" alt="Home do Balteus Orionis" width="100%" />
</p>

### Atlas multiespectral & Ficha do objeto
Explore os 150 astros por categoria, constelação, banda espectral global ou visibilidade noturna — e navegue por cada objeto em **três camadas de profundidade** (*Introdução*, *Conceitual*, *Técnico*)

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

### Instrumentos interativos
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

### Expedições guiadas & Gênese estelar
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

<a id="arquitetura"></a>
## 🏗️ Arquitetura & Stack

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
├── docker/                     # Dockerfiles de PHP 8.5, Nginx 1.27 e Python 3.14
└── .github/workflows/ci.yml    # CI paralelo de Backend (PostgreSQL 16) + Frontend
```

### Destaques técnicos

* **Pipeline científico FITS/HiPS (`astro-pipeline`):** Consulta o serviço `hips2fits` do CDS (e SIMBAD/Sesame quando não há coordenadas), processa matrizes FITS 2D com `Astropy` (`PercentileInterval` + `AsinhStretch`) e cubos RGB em WebP otimizados, gerando `manifest.json` importado via `php artisan balteus:import-pipeline`.
* **Busca bilíngue em `jsonb` no PostgreSQL:** Conteúdo PT-BR/EN armazenado em colunas `jsonb` com busca `ILIKE` integrada em objetos, modelos estelares e expedições via Command Palette global (`Ctrl+K`).
* **Cálculos astronômicos no cliente:** Bibliotecas TypeScript puras e testadas calculam diâmetros físicos por 7 estratégias (incluindo raios de Schwarzschild e Stefan–Boltzmann), eras de viagem da luz (de 1,3 segundo-luz até 13 bilhões de anos-luz), curvas de altitude por hemisfério e projeções da eclíptica e do plano galáctico.
* **Studio de curadoria integrado (`/studio`):** Painel autenticado com consulta ao SIMBAD, edição e promoção de camadas espectrais e gerador de comando Docker pronto para rodar o `astro-pipeline` por objeto.

---

<a id="rodar"></a>
## 🚀 Rodando localmente (Docker)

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

<a id="pipeline"></a>
## 🛰️ Rodando o pipeline científico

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

<a id="testes"></a>
## 🧪 Testes & CI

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

<a id="creditos"></a>
## 🌌 Créditos de dados

As imagens astronômicas e metadados provêm de arquivos científicos abertos:
* **CDS (Centre de Données astronomiques de Strasbourg):** SIMBAD, Sesame e HiPS2FITS (`DSS2`, `2MASS`, `AllWISE`, `NVSS`)
* **NASA / ESA / JPL-Caltech / STScI / NRAO:** Solar Dynamics Observatory (SDO), Hubble, JWST, Cassini, Galileo, MESSENGER, Dawn, Voyager 2, New Horizons, Apollo 17 e Rosetta

---

<a id="licenca"></a>
## 📄 Licença

Distribuído sob a licença **MIT**. Consulte o arquivo [`LICENSE`](LICENSE) para mais informações.

---

<p align="center">
  Feito com ☕ e poeira estelar por <a href="https://franboisefran.github.io/thats_that_me_fran/">Fran</a> • <a href="https://www.linkedin.com/in/francieleferrari/">LinkedIn</a>
</p>
