from __future__ import annotations

import argparse
import io
import json
import re
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import requests
from PIL import Image

USER_AGENT = "BalteusOrionis/1.0 (https://github.com/franboisefran/balteus-orionis; astronomical atlas)"
WIKI_SUMMARY_API = "https://en.wikipedia.org/api/rest_v1/page/summary/{title}"

SOLAR_TARGETS: list[dict[str, Any]] = [
    {
        "slug": "mercury",
        "wiki_title": "Mercury_(planet)",
        "query": "SOL-I",
        "mission": "MESSENGER",
        "instrument": "MDIS",
        "wavelength_label": "Óptico · Cor aprimorada",
        "title": {"pt": "Mercúrio (MESSENGER)", "en": "Mercury (MESSENGER)"},
        "description": {
            "pt": "Mosaico global capturado pela sonda MESSENGER revelando crateras e planícies vulcânicas",
            "en": "Global mosaic captured by NASA’s MESSENGER spacecraft revealing impact basins and volcanic plains",
        },
        "credit": "NASA / Johns Hopkins University Applied Physics Laboratory / Carnegie Institution of Washington",
    },
    {
        "slug": "venus",
        "wiki_title": "Venus",
        "query": "SOL-II",
        "mission": "Mariner 10 / Akatsuki",
        "instrument": "Imaging Science",
        "wavelength_label": "Óptico · Topo das nuvens",
        "title": {"pt": "Vênus (Nuvens globais)", "en": "Venus (Global cloud deck)"},
        "description": {
            "pt": "Cobertura global de nuvens de ácido sulfúrico ocultando a superfície escaldante do planeta",
            "en": "Global sulfuric-acid cloud deck concealing the planet’s scorching surface",
        },
        "credit": "NASA / JPL-Caltech / Wikimedia Commons",
    },
    {
        "slug": "earth",
        "wiki_title": "Earth",
        "query": "SOL-III",
        "mission": "Apollo 17",
        "instrument": "Hasselblad 70mm",
        "wavelength_label": "Óptico · Cor verdadeira",
        "title": {"pt": "A Bola de Gude Azul (Apollo 17)", "en": "The Blue Marble (Apollo 17)"},
        "description": {
            "pt": "Retrato icônico da Terra inteira iluminada capturado pela tripulação da Apollo 17 a caminho da Lua",
            "en": "Iconic full-disk portrait of Earth captured by the Apollo 17 crew en route to the Moon",
        },
        "credit": "NASA / Apollo 17 crew",
    },
    {
        "slug": "moon",
        "wiki_title": "Moon",
        "query": "SOL-IIIa",
        "mission": "Observação Óptica",
        "instrument": "Mosaico lunar",
        "wavelength_label": "Óptico · Face visível",
        "title": {"pt": "Lua cheia (face visível)", "en": "Full Moon (near side)"},
        "description": {
            "pt": "Mares basálticos escuros e terras altas cobertas de crateras na face sempre voltada para a Terra",
            "en": "Dark basaltic maria and cratered highlands across the hemisphere permanently facing Earth",
        },
        "credit": "NASA / Wikimedia Commons (Domínio público / CC BY-SA)",
    },
    {
        "slug": "mars",
        "wiki_title": "Mars",
        "query": "SOL-IV",
        "mission": "Rosetta / OSIRIS",
        "instrument": "OSIRIS Narrow Angle",
        "wavelength_label": "Óptico · Cor verdadeira",
        "title": {"pt": "Marte (cor verdadeira)", "en": "Mars (true color)"},
        "description": {
            "pt": "Superfície rica em óxido de ferro, calota polar e tênue atmosfera observadas em luz visível",
            "en": "Iron-oxide deserts, polar ice cap, and thin atmosphere captured in visible light",
        },
        "credit": "ESA / MPS / OSIRIS Team / NASA",
    },
    {
        "slug": "ceres",
        "wiki_title": "Ceres_(dwarf_planet)",
        "query": "1 Ceres",
        "mission": "Dawn",
        "instrument": "Framing Camera",
        "wavelength_label": "Óptico · Mapeamento orbital",
        "title": {"pt": "Ceres (sonda Dawn)", "en": "Ceres (Dawn spacecraft)"},
        "description": {
            "pt": "Superfície escura e repleta de crateras do planeta-anão do Cinturão de Asteroides",
            "en": "Dark, heavily cratered crust of the Asteroid Belt’s lone dwarf planet",
        },
        "credit": "NASA / JPL-Caltech / UCLA / MPS / DLR / IDA",
    },
    {
        "slug": "jupiter",
        "wiki_title": "Jupiter",
        "query": "SOL-V",
        "mission": "Hubble Space Telescope",
        "instrument": "WFC3",
        "wavelength_label": "Óptico · Cor verdadeira",
        "title": {"pt": "Júpiter (Hubble WFC3)", "en": "Jupiter (Hubble WFC3)"},
        "description": {
            "pt": "Faixas equatoriais turbulentas e a Grande Mancha Vermelha em alta resolução óptica",
            "en": "Turbulent equatorial cloud belts and the Great Red Spot in sharp optical detail",
        },
        "credit": "NASA / ESA / A. Simon (Goddard Space Flight Center)",
    },
    {
        "slug": "europa",
        "wiki_title": "Europa_(moon)",
        "query": "SOL-V-II",
        "mission": "Galileo",
        "instrument": "Solid-State Imaging",
        "wavelength_label": "Óptico · Cor natural",
        "title": {"pt": "Europa (sonda Galileo)", "en": "Europa (Galileo spacecraft)"},
        "description": {
            "pt": "Crosta brilhante de gelo de água sulcada por fraturas avermelhadas sobre um oceano global oculto",
            "en": "Bright water-ice shell scored by reddish fractures above a hidden global ocean",
        },
        "credit": "NASA / JPL-Caltech / SETI Institute",
    },
    {
        "slug": "io",
        "wiki_title": "Io_(moon)",
        "query": "SOL-V-I",
        "mission": "Galileo",
        "instrument": "Solid-State Imaging",
        "wavelength_label": "Óptico · Cor verdadeira",
        "title": {"pt": "Io (sonda Galileo)", "en": "Io (Galileo spacecraft)"},
        "description": {
            "pt": "Depósitos vulcânicos de enxofre e silicatos recobrindo continuamente a lua mais ativa do Sistema Solar",
            "en": "Sulfur and silicate volcanic deposits constantly resurfacing the Solar System’s most active moon",
        },
        "credit": "NASA / JPL / University of Arizona",
    },
    {
        "slug": "saturn",
        "wiki_title": "Saturn",
        "query": "SOL-VI",
        "mission": "Cassini",
        "instrument": "Imaging Science Subsystem",
        "wavelength_label": "Óptico · Equinócio",
        "title": {"pt": "Saturno e seus anéis (Cassini)", "en": "Saturn and its rings (Cassini)"},
        "description": {
            "pt": "O gigante gasoso e seu vasto sistema de anéis de gelo fotografados em órbita pela missão Cassini",
            "en": "The gas giant and its vast icy ring system photographed in orbit by the Cassini mission",
        },
        "credit": "NASA / JPL / Space Science Institute",
    },
    {
        "slug": "titan",
        "wiki_title": "Titan_(moon)",
        "query": "SOL-VI-VI",
        "mission": "Cassini",
        "instrument": "ISS Natural Color",
        "wavelength_label": "Óptico · Névoa atmosférica",
        "title": {"pt": "Titã (sonda Cassini)", "en": "Titan (Cassini spacecraft)"},
        "description": {
            "pt": "Névoa espessa alaranjada de nitrogênio e hidrocarbonetos envolvendo a maior lua de Saturno",
            "en": "Thick golden nitrogen-hydrocarbon haze shrouding Saturn’s largest moon",
        },
        "credit": "NASA / JPL-Caltech / Space Science Institute",
    },
    {
        "slug": "uranus",
        "wiki_title": "Uranus",
        "query": "SOL-VII",
        "mission": "Voyager 2",
        "instrument": "ISS",
        "wavelength_label": "Óptico · Cor natural",
        "title": {"pt": "Urano (Voyager 2)", "en": "Uranus (Voyager 2)"},
        "description": {
            "pt": "Atmosfera azul-ciano serena rica em metano registrada durante o único sobrevoo da Voyager 2",
            "en": "Serene cyan methane-rich atmosphere captured during Voyager 2’s lone flyby",
        },
        "credit": "NASA / JPL-Caltech",
    },
    {
        "slug": "neptune",
        "wiki_title": "Neptune",
        "query": "SOL-VIII",
        "mission": "Voyager 2",
        "instrument": "ISS",
        "wavelength_label": "Óptico · Sobrevoo de 1989",
        "title": {"pt": "Netuno (Voyager 2)", "en": "Neptune (Voyager 2)"},
        "description": {
            "pt": "Nuvens altas de gelo de metano e ventos supersônicos no planeta mais externo do Sistema Solar",
            "en": "High-altitude methane-ice clouds and supersonic winds on the outermost major planet",
        },
        "credit": "NASA / JPL-Caltech",
    },
    {
        "slug": "pluto",
        "wiki_title": "Pluto",
        "query": "134340 Pluto",
        "mission": "New Horizons",
        "instrument": "MVIC / LORRI",
        "wavelength_label": "Óptico · Cor verdadeira",
        "title": {"pt": "Plutão (New Horizons)", "en": "Pluto (New Horizons)"},
        "description": {
            "pt": "Retrato em alta resolução revelando a planície glacial em forma de coração Sputnik Planitia",
            "en": "High-resolution portrait revealing the heart-shaped nitrogen-ice glacier Sputnik Planitia",
        },
        "credit": "NASA / Johns Hopkins University Applied Physics Laboratory / Southwest Research Institute",
    },
    {
        "slug": "enceladus",
        "wiki_title": "Enceladus",
        "query": "SOL-VI-II",
        "mission": "Cassini",
        "instrument": "Imaging Science Subsystem",
        "wavelength_label": "Óptico · Mosaico global",
        "title": {"pt": "Encélado (sonda Cassini)", "en": "Enceladus (Cassini spacecraft)"},
        "description": {
            "pt": "Crosta brilhante de gelo de água e fraturas polares ativas expelindo plumas oceânicas",
            "en": "Bright water-ice shell and active south polar fractures venting subsurface ocean plumes",
        },
        "credit": "NASA / JPL-Caltech / Space Science Institute",
    },
    {
        "slug": "ganymede",
        "wiki_title": "Ganymede_(moon)",
        "query": "SOL-V-III",
        "mission": "Galileo",
        "instrument": "Solid-State Imaging",
        "wavelength_label": "Óptico · Cor natural",
        "title": {"pt": "Ganimedes (sonda Galileo)", "en": "Ganymede (Galileo spacecraft)"},
        "description": {
            "pt": "Terrenos antigos escuros e faixas claras de gelo tectônico na maior lua do Sistema Solar",
            "en": "Ancient dark cratered regions and lighter grooved ice belts on the Solar System’s largest moon",
        },
        "credit": "NASA / JPL / DLR",
    },
    {
        "slug": "callisto",
        "wiki_title": "Callisto_(moon)",
        "query": "SOL-V-IV",
        "mission": "Galileo",
        "instrument": "Solid-State Imaging",
        "wavelength_label": "Óptico · Cor natural",
        "title": {"pt": "Calisto (sonda Galileo)", "en": "Callisto (Galileo spacecraft)"},
        "description": {
            "pt": "Crosta escura e ancestral pontilhada por impactos brilhantes de gelo exposto",
            "en": "Ancient dark crust speckled with bright fresh ice excavated by asteroid impacts",
        },
        "credit": "NASA / JPL / DLR",
    },
    {
        "slug": "triton",
        "wiki_title": "Triton_(moon)",
        "query": "SOL-VIII-I",
        "mission": "Voyager 2",
        "instrument": "ISS",
        "wavelength_label": "Óptico · Sobrevoo de 1989",
        "title": {"pt": "Tritão (Voyager 2)", "en": "Triton (Voyager 2)"},
        "description": {
            "pt": "Calota polar de gelo de nitrogênio e marcas escuras deixadas por gêiseres criovulcânicos",
            "en": "Nitrogen-ice polar cap streaked by dark windblown deposits from cryovolcanic geysers",
        },
        "credit": "NASA / JPL / USGS",
    },
    {
        "slug": "eris",
        "wiki_title": "Eris_(dwarf_planet)",
        "query": "136199 Eris",
        "mission": "Hubble Space Telescope",
        "instrument": "ACS",
        "wavelength_label": "Óptico · Alta resolução",
        "title": {"pt": "Éris e sua lua Disnomia (Hubble)", "en": "Eris and its moon Dysnomia (Hubble)"},
        "description": {
            "pt": "O planeta-anão gelado nos confins do Sistema Solar acompanhado pela lua Disnomia",
            "en": "The distant icy dwarf planet accompanied by its moon Dysnomia",
        },
        "credit": "NASA / ESA / M. Brown (Caltech)",
    },
    {
        "slug": "haumea",
        "wiki_title": "Haumea",
        "query": "136108 Haumea",
        "mission": "Hubble / Concepção científica",
        "instrument": "Observação & modelagem",
        "wavelength_label": "Óptico · Modelo de rotação",
        "title": {"pt": "Haumea e seu anel", "en": "Haumea and its ring"},
        "description": {
            "pt": "Representação científica do planeta-anão alongado em rotação ultrarrápida e seu anel estreito",
            "en": "Scientific visualization of the rapidly spinning ellipsoidal dwarf planet and its narrow ring",
        },
        "credit": "IAA-CSIC / NASA / Wikimedia Commons",
    },
    {
        "slug": "halleys-comet",
        "wiki_title": "Halley%27s_Comet",
        "query": "1P/Halley",
        "mission": "Observação Óptica",
        "instrument": "Passagem de 1986",
        "wavelength_label": "Óptico · Coma e cauda",
        "title": {"pt": "Cometa Halley (1986)", "en": "Halley’s Comet (1986)"},
        "description": {
            "pt": "Coma brilhante e cauda de gás e poeira registradas durante a passagem histórica de 1986",
            "en": "Glowing coma and sweeping dust and ion tails captured during the historic 1986 apparition",
        },
        "credit": "NASA / W. Liller (Easter Island)",
    },
    {
        "slug": "comet-67p",
        "wiki_title": "67P%2FChuryumov%E2%80%93Gerasimenko",
        "query": "67P/C-G",
        "mission": "Rosetta",
        "instrument": "NavCam / OSIRIS",
        "wavelength_label": "Óptico · Mosaico orbital",
        "title": {"pt": "Cometa 67P (sonda Rosetta)", "en": "Comet 67P (Rosetta spacecraft)"},
        "description": {
            "pt": "Os dois lobos escarpados do núcleo fotografados de perto pela missão europeia Rosetta",
            "en": "The cliff-lined twin lobes of the cometary nucleus imaged up close by ESA’s Rosetta mission",
        },
        "credit": "ESA / Rosetta / NAVCAM",
    },
]


def resolve_wiki_image_url(wiki_title: str) -> str:
    url = WIKI_SUMMARY_API.format(title=wiki_title)
    resp = requests.get(url, timeout=30, headers={"User-Agent": USER_AGENT})
    resp.raise_for_status()
    data = resp.json()

    original = data.get("originalimage") or {}
    thumb = data.get("thumbnail") or {}

    orig_url = original.get("source")
    orig_w = int(original.get("width") or 0)
    thumb_url = thumb.get("source")

    # Se o original já tiver tamanho razoável, usa direto; se for gigante, pede miniatura de 1280px
    if orig_url and 0 < orig_w <= 2400:
        return str(orig_url)

    if thumb_url:
        sized = re.sub(r"/\d+px-", "/1280px-", str(thumb_url))
        return sized

    if orig_url:
        return str(orig_url)

    raise RuntimeError(f"Nenhuma imagem encontrada no resumo da Wikipedia para {wiki_title}")


def download_image(url: str, fallback_url: str | None = None) -> bytes:
    for candidate in [u for u in (url, fallback_url) if u]:
        for attempt in range(1, 4):
            try:
                resp = requests.get(candidate, timeout=45, headers={"User-Agent": USER_AGENT})
                if resp.status_code == 200:
                    return resp.content
                print(f"    ! Tentativa {attempt}/3: HTTP {resp.status_code} ({candidate})")
            except requests.RequestException as exc:
                print(f"    ! Tentativa {attempt}/3: {exc.__class__.__name__}")
            time.sleep(1.5 * attempt)

    raise RuntimeError(f"Falha ao baixar imagem: {url}")


def frame_portrait(raw_bytes: bytes, out_path: Path, width: int = 1200, height: int = 900) -> None:
    with Image.open(io.BytesIO(raw_bytes)) as src:
        rgba = src.convert("RGBA")
        black_bg = Image.new("RGBA", rgba.size, (0, 0, 0, 255))
        flattened = Image.alpha_composite(black_bg, rgba).convert("RGB")

        flattened.thumbnail((width - 48, height - 48), Image.Resampling.LANCZOS)

        canvas = Image.new("RGB", (width, height), (0, 0, 0))
        offset_x = (width - flattened.width) // 2
        offset_y = (height - flattened.height) // 2
        canvas.paste(flattened, (offset_x, offset_y))

        out_path.parent.mkdir(parents=True, exist_ok=True)
        canvas.save(out_path, format="WEBP", quality=90, method=6)


def main() -> None:
    parser = argparse.ArgumentParser(description="Balteus Orionis · retratos oficiais do Sistema Solar")
    parser.add_argument("--force", action="store_true", help="Rebaixa mesmo se manifest.json já existir")
    parser.add_argument("--output", type=Path, default=Path("/output"))
    args = parser.parse_args()

    print("=== Balteus astro-pipeline · Sistema Solar (14 corpos) ===")

    for item in SOLAR_TARGETS:
        slug = item["slug"]
        out_dir = args.output / slug
        manifest_path = out_dir / "manifest.json"

        if manifest_path.exists() and not args.force:
            print(f"↷ Pulando {slug} (manifest.json já existe; use --force para refazer)")
            continue

        started_at = datetime.now(timezone.utc)
        print(f"\n→ Processando {slug} ({item['mission']})...")

        try:
            image_url = resolve_wiki_image_url(item["wiki_title"])
            # Fallback caso o redimensionamento de 1280px não exista para imagem menor
            fallback_url = (
                WIKI_SUMMARY_API.format(title=item["wiki_title"])
            )
            raw_summary = requests.get(fallback_url, timeout=30, headers={"User-Agent": USER_AGENT}).json()
            orig_fallback = (raw_summary.get("originalimage") or {}).get("source")

            raw_bytes = download_image(image_url, fallback_url=orig_fallback)
            filename = "optical-spacecraft.webp"
            out_file = out_dir / filename
            frame_portrait(raw_bytes, out_file)

            manifest = {
                "slug": slug,
                "target_query": item["query"],
                "pipeline_name": "solar_system_portraits_v1",
                "fov_deg": None,
                "started_at": started_at.isoformat(),
                "finished_at": datetime.now(timezone.utc).isoformat(),
                "layers": [
                    {
                        "band": "optical",
                        "mission": item["mission"],
                        "instrument": item["instrument"],
                        "wavelength_label": item["wavelength_label"],
                        "title": item["title"],
                        "description": item["description"],
                        "image_path": f"/media/atlas/{slug}/{filename}",
                        "fits_source_url": (orig_fallback or image_url).split("?")[0],
                        "credit": item["credit"],
                        "sort_order": 1,
                    }
                ],
            }

            manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
            print(f"  ✓ Salvo {out_file} + manifest.json")
            time.sleep(0.6)
        except Exception as exc:  # noqa: BLE001
            print(f"  ✗ Erro em {slug}: {exc}")


if __name__ == "__main__":
    main()