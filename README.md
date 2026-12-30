<p align="right">
  <strong>🇺🇸 English</strong> · <a href="./README.pt-BR.md">🇧🇷 Português</a>
</p>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/balteus-lockup-dark.png" />
  <img src="docs/brand/balteus-lockup-light.png" alt="Balteus Orionis" width="420" />
</picture>

<p>
  <strong>Where the universe makes sense — and occasionally explodes</strong><br />
  <em>A bilingual multispectral web observatory uniting real astronomical data (FITS/HiPS, NASA/ESA, SIMBAD), interactive instruments, and three-layer astrophysics</em>
</p>

<p>
  <a href="#overview">✨ overview</a> •
  <a href="#visual-tour">📸 visual tour</a> •
  <a href="#architecture">🏗️ architecture</a> •
  <a href="#setup">🚀 setup</a> •
  <a href="#pipeline">🛰️ pipeline</a> •
  <a href="#testing">🧪 testing</a> •
  <a href="#credits">🌌 credits</a>
</p>

<p>
  <a href="https://github.com/franboisefran/balteus-orionis/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/franboisefran/balteus-orionis/ci.yml?branch=main&style=for-the-badge&label=CI&labelColor=18181B" alt="CI · Balteus Orionis" /></a>
  <img src="https://img.shields.io/badge/LICENSE-MIT-FACC15?style=for-the-badge&labelColor=18181B" alt="MIT License" />
  <img src="https://img.shields.io/badge/I18N-EN%20%7C%20PT--BR-00A86B?style=for-the-badge&labelColor=18181B" alt="Bilingual EN / PT-BR" />
</p>

<p>
  <img src="https://img.shields.io/badge/Laravel-13-FF2D20?style=for-the-badge&labelColor=18181B" alt="Laravel 13" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&labelColor=18181B" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&labelColor=18181B" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&labelColor=18181B" alt="PostgreSQL 16" />
  <img src="https://img.shields.io/badge/Astropy-FITS%2FHiPS-E11D74?style=for-the-badge&labelColor=18181B" alt="Astropy Pipeline" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&labelColor=18181B" alt="Docker Compose" />
</p>

</div>

---

<a id="overview"></a>
## ✨ Overview

**Balteus Orionis** (named after the three stars of Orion's Belt — *Alnitak*, *Alnilam*, and *Mintaka*) is an interactive bilingual (**PT-BR / EN**) astronomical observatory and curation platform built with **Laravel 13**, **Inertia.js v3**, **React 19**, **PostgreSQL 16**, and a dedicated **Python/Astropy scientific imaging pipeline**

Instead of static mock data, every deep-sky target in the catalog is backed by real multi-wavelength survey cutouts (DSS2 optical, 2MASS near-infrared, AllWISE mid-infrared, and NVSS 1.4 GHz radio), live solar imagery (NASA SDO), and spacecraft portraits of Solar System bodies

### By the Numbers (`v1.0.0`)

| Domain | Volume | Details |
| :--- | :---: | :--- |
| **Celestial Atlas** | **150** | Objects across **14 categories** (nebulae, galaxies, galaxy clusters, stars, star systems, clusters, supernova remnants, pulsars, black holes, quasars, white dwarfs, brown dwarfs, exoplanets, and Solar System bodies) |
| **Spectral Layers** | **504** | Multi-wavelength WebP renders generated from real FITS/HiPS cutouts, NASA SDO channels, and spacecraft imagery |
| **Genesis (Stellar Evolution)** | **12** | Real evolutionary tracks from long-lived red dwarfs (`0.25 M☉`) to pair-instability supernovae (`150 M☉`) |
| **Guided Expeditions** | **18** | Interactive missions across **5 categories** (*Black Hole*, *Cosmic Scale*, *Relativistic Time*, *Stellar Death*, *Worlds & Oceans*) totaling **68 telemetry waypoints** |
| **Observatory Instruments** | **6** | *In the Sky Tonight*, *Interactive Sky Map*, *Spectral Lightbox*, *Scale Comparator*, *Light-Time Machine*, and *Field Notebook* |
| **Astronomical Glossary** | **36** | Categorized, searchable bilingual terms with scientific notation and A–Z index |

---

<a id="visual-tour"></a>
## 📸 Visual Tour

### Observatory Home & Live Telemetry
<p align="center">
  <img src="docs/screenshots/01-home.png" alt="Balteus Orionis Home" width="100%" />
</p>

### Multispectral Atlas & Object Deep-Dive
Explore 150 objects by category, constellation, global spectral band, or real-time visibility — and inspect every entry across **three layers of depth** (*Intro*, *Conceptual*, *Technical*)

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/02-atlas.png" alt="Atlas Catalog" width="100%" />
      <p align="center"><sub><strong>Atlas</strong> · 150 objects, 14 categories, global spectrum switcher</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/03-object-detail.png" alt="Celestial Object Detail" width="100%" />
      <p align="center"><sub><strong>Object Sheet</strong> · Multispectral viewer & layered astrophysics</sub></p>
    </td>
  </tr>
</table>

### Interactive Scientific Instruments
<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/04-lightbox.png" alt="Spectral Lightbox" width="100%" />
      <p align="center"><sub><strong>Spectral Lightbox</strong> · Side-by-side DSS2, 2MASS, AllWISE & NVSS comparison</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/05-sky-map.png" alt="Interactive Sky Map" width="100%" />
      <p align="center"><sub><strong>Sky Map</strong> · Equatorial chart with galactic plane, ecliptic & asterisms</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/06-compare.png" alt="Scale Comparator" width="100%" />
      <p align="center"><sub><strong>Scale Comparator</strong> · From 20-km pulsars to ultramassive event horizons</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/07-light-time.png" alt="Light-Time Machine" width="100%" />
      <p align="center"><sub><strong>Light-Time Machine</strong> · Match starlight travel time to Earth & cosmic history</sub></p>
    </td>
  </tr>
</table>

### Guided Expeditions & Stellar Genesis
<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/08-expedition.png" alt="Guided Expeditions" width="100%" />
      <p align="center"><sub><strong>Expeditions</strong> · Step-by-step telemetry missions across extreme environments</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/09-genesis.png" alt="Genesis Stellar Evolution" width="100%" />
      <p align="center"><sub><strong>Genesis</strong> · Interactive stellar lifecycles, temperatures, radii & remnants</sub></p>
    </td>
  </tr>
</table>

---

<a id="architecture"></a>
## 🏗️ Architecture & Tech Stack

```text
balteus-orionis/
├── web/                        # Laravel 13 + Inertia.js v3 + React 19 + TypeScript
│   ├── app/
│   │   ├── Console/Commands/   # balteus:import-pipeline manifest importer
│   │   ├── Enums/              # 14 object types, 5 expedition categories, bands, accents
│   │   ├── Http/Controllers/   # Atlas, Genesis, Expeditions, Learn, Search & Studio CMS
│   │   └── Models/             # CelestialObject, SpectralLayer, StellarModel, Expedition...
│   ├── database/
│   │   ├── migrations/         # PostgreSQL jsonb bilingual schemas
│   │   └── seeders/            # Idempotent seeders for all 150 objects, 12 tracks & 18 missions
│   ├── resources/js/
│   │   ├── Components/         # Multispectral viewers, Command Palette, Studio widgets
│   │   ├── Pages/              # Atlas, Genesis, Expeditions, Instruments, Learn & Studio
│   │   └── lib/                # Pure TS math: scaleCompare, lightTime, skyMap, skyVisibility
│   └── tests/                  # Pest 4 feature suite (PostgreSQL) & Vitest 5 unit suite
├── astro-pipeline/             # Standalone Python scientific imaging pipeline
│   ├── balteus_pipeline/       # Survey specs (DSS2, 2MASS, AllWISE, NVSS)
│   ├── run.py                  # HiPS2FITS downloader + Astropy AsinhStretch -> WebP + manifest
│   ├── fetch_sun.py            # NASA SDO multi-channel solar importer (HMI & AIA)
│   ├── fetch_solar_system.py   # Spacecraft portraits for planets, moons, dwarf planets & comets
│   └── targets-wave*.json      # Reproducible batch manifests
├── docker/                     # PHP 8.5, Nginx 1.27 & Python 3.14 Dockerfiles
└── .github/workflows/ci.yml    # Parallel Backend (PostgreSQL 16) + Frontend CI
```

### Key Technical Highlights

* **Scientific FITS/HiPS Pipeline (`astro-pipeline`):** Queries CDS `hips2fits` (and SIMBAD/Sesame when coordinates are omitted), processes raw 2D scientific FITS matrices with `Astropy` (`PercentileInterval` + `AsinhStretch`) and RGB cubes into optimized WebP assets, and emits a structured `manifest.json` imported via `php artisan balteus:import-pipeline`;
* **Bilingual PostgreSQL `jsonb` Search:** Full PT-BR / EN content stored in structured `jsonb` columns with `ILIKE` search across objects, stellar models, and expeditions via a global `Ctrl+K` Command Palette;
* **Client-Side Astronomical Math:** Pure, unit-tested TypeScript engines compute physical diameters across 7 strategies (including Schwarzschild horizons and Stefan–Boltzmann stellar radii), light-travel epochs from 1.3 light-seconds to 13 billion light-years, equatorial-to-horizontal altitude curves by hemisphere, and galactic/ecliptic projections;
* **Built-In Curatorial Studio (`/studio`):** Authenticated CMS with SIMBAD lookup, spectral layer management, hero cover promotion, and ready-to-copy `astro-pipeline` Docker commands per object

---

<a id="setup"></a>
## 🚀 Local Setup (Docker)

### Prerequisites
* Docker & Docker Compose

### 1. Boot the environment
```bash
git clone [https://github.com/franboisefran/balteus-orionis.git](https://github.com/franboisefran/balteus-orionis.git)
cd balteus-orionis
cp .env.example .env
cp web/.env.example web/.env

docker compose up -d --build
```

### 2. Install dependencies, migrate & seed the full catalog
```bash
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
docker compose exec app php artisan balteus:import-pipeline

docker compose exec node npm install
docker compose exec node npm run build
```

Open **`http://localhost:8085`** in your browser.

| Service | Host Port (default) | Notes |
| :--- | :---: | :--- |
| **Web App (Nginx)** | `8085` | Main application & `/studio` |
| **Vite HMR** | `5175` | Hot module reload in dev |
| **PostgreSQL 16** | `5435` | Database `balteus_orionis` |
| **Redis 7** | `6385` | Cache / queue service |

---

<a id="pipeline"></a>
## 🛰️ Running the Scientific Pipeline

The `pipeline` service uses a Docker Compose profile so it stays out of the way during normal web development:

```bash
# Process a single deep-sky object from CDS HiPS2FITS
docker compose --profile pipeline run --rm pipeline \
  python run.py --slug m42-orion-nebula --query M42 --fov 1.2

# Process a full batch wave (skips existing manifests unless --force is passed)
docker compose --profile pipeline run --rm pipeline \
  python run.py --batch targets-wave4.json --skip-simbad

# Fetch live NASA SDO solar channels & Solar System spacecraft portraits
docker compose --profile pipeline run --rm pipeline python fetch_sun.py
docker compose --profile pipeline run --rm pipeline python fetch_solar_system.py

# Import all generated manifests into PostgreSQL
docker compose exec app php artisan balteus:import-pipeline
```

---

<a id="testing"></a>
## 🧪 Testing & CI

Both suites run automatically on every push and pull request via [GitHub Actions](.github/workflows/ci.yml) against a live **PostgreSQL 16** service container

Create the isolated test database once locally:
```bash
docker compose exec postgres sh -c 'createdb -U "$POSTGRES_USER" balteus_orionis_test'
```

Run the full quality gate:
```bash
# Backend style + Pest feature tests (25 tests · 196 assertions)
docker compose exec app ./vendor/bin/pint --test
docker compose exec app php artisan test

# Frontend TypeScript check + Vitest unit tests (13 tests) + production build
docker compose exec node npm run typecheck
docker compose exec node npm test
docker compose exec node npm run build
```

---

<a id="credits"></a>
## 🌌 Data Credits & Attribution

Astronomical imagery and catalog data are sourced from open scientific archives:
* **CDS (Centre de Données astronomiques de Strasbourg):** SIMBAD, Sesame, and HiPS2FITS (`DSS2`, `2MASS`, `AllWISE`, `NVSS`)
* **NASA / ESA / JPL-Caltech / STScI / NRAO:** Solar Dynamics Observatory (SDO), Hubble, JWST, Cassini, Galileo, MESSENGER, Dawn, Voyager 2, New Horizons, Apollo 17, and Rosetta mission imagery

---

<a id="license"></a>
## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<p align="center">
  Made with ☕ and stardust by <a href="https://franboisefran.github.io/thats_that_me_fran/">Fran</a> • <a href="https://www.linkedin.com/in/francielleferrari/">LinkedIn</a>
</p>
