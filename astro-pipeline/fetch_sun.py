from __future__ import annotations

import io
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import requests
from PIL import Image

SDO_CHANNELS: list[dict[str, Any]] = [
    {
        "filename": "optical-sdo-hmi.webp",
        "url": "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_HMIIC.jpg",
        "band": "optical",
        "mission": "SDO HMI",
        "instrument": "HMI Continuum",
        "wavelength_label": "6173 Å · Óptico",
        "title": {
            "pt": "Fotosfera (SDO HMI)",
            "en": "Photosphere (SDO HMI)",
        },
        "description": {
            "pt": "Superfície visível do Sol a ~5.778 K, revelando manchas solares e regiões magneticamente ativas",
            "en": "Visible surface of the Sun at ~5,778 K, revealing sunspots and magnetically active regions",
        },
    },
    {
        "filename": "uv-sdo-aia304.webp",
        "url": "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0304.jpg",
        "band": "ultraviolet",
        "mission": "SDO AIA 304",
        "instrument": "AIA 304 Å",
        "wavelength_label": "304 Å · EUV (50.000 K)",
        "title": {
            "pt": "Cromosfera e proeminências (304 Å)",
            "en": "Chromosphere & prominences (304 Å)",
        },
        "description": {
            "pt": "Luz emitida por hélio ionizado na cromosfera e região de transição, destacando filamentos e ejeções na borda solar",
            "en": "Light emitted by ionized helium in the chromosphere and transition region, highlighting filaments and limb prominences",
        },
    },
    {
        "filename": "uv-sdo-aia171.webp",
        "url": "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0171.jpg",
        "band": "ultraviolet",
        "mission": "SDO AIA 171",
        "instrument": "AIA 171 Å",
        "wavelength_label": "171 Å · EUV (600.000 K)",
        "title": {
            "pt": "Arcos coronais (171 Å)",
            "en": "Coronal loops (171 Å)",
        },
        "description": {
            "pt": "Corona solar silenciosa dominada por ferro altamente ionizado (Fe IX), desenhando arcos magnéticos gigantes",
            "en": "Quiet solar corona dominated by highly ionized iron (Fe IX), tracing giant magnetic loops",
        },
    },
    {
        "filename": "uv-sdo-aia94.webp",
        "url": "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0094.jpg",
        "band": "ultraviolet",
        "mission": "SDO AIA 94",
        "instrument": "AIA 94 Å",
        "wavelength_label": "94 Å · EUV (6.000.000 K)",
        "title": {
            "pt": "Regiões de flares extremos (94 Å)",
            "en": "Extreme flare regions (94 Å)",
        },
        "description": {
            "pt": "Plasma superaquecido acima de 6 milhões de Kelvin (Fe XVIII), destacando núcleos ativos e erupções solares",
            "en": "Superheated plasma above 6 million Kelvin (Fe XVIII), isolating active cores and solar flares",
        },
    },
]

CREDIT = "NASA / SDO and the AIA, EVE, and HMI science teams"


def frame_solar_disk(raw_bytes: bytes, out_path: Path, width: int = 1200, height: int = 900) -> None:
    with Image.open(io.BytesIO(raw_bytes)) as src:
        img = src.convert("RGB")
        # Remove pequena margem inferior de carimbo/metadado se houver e centraliza num canvas 4:3 preto
        disk_size = min(width, height) - 32
        img.thumbnail((disk_size, disk_size), Image.Resampling.LANCZOS)

        canvas = Image.new("RGB", (width, height), (0, 0, 0))
        offset_x = (width - img.width) // 2
        offset_y = (height - img.height) // 2
        canvas.paste(img, (offset_x, offset_y))
        canvas.save(out_path, format="WEBP", quality=90, method=6)


def main() -> None:
    started_at = datetime.now(timezone.utc)
    slug = "sun"
    out_dir = Path("/output") / slug
    out_dir.mkdir(parents=True, exist_ok=True)

    print("=== Balteus astro-pipeline · sun (NASA SDO) ===")
    layers: list[dict[str, Any]] = []

    for index, channel in enumerate(SDO_CHANNELS, start=1):
        url = channel["url"]
        print(f"  ↓ Baixando {channel['mission']} ({url})...")
        resp = requests.get(url, timeout=30, headers={"User-Agent": "BalteusOrionis/1.0"})
        resp.raise_for_status()

        out_file = out_dir / channel["filename"]
        frame_solar_disk(resp.content, out_file)

        layers.append(
            {
                "band": channel["band"],
                "mission": channel["mission"],
                "instrument": channel["instrument"],
                "wavelength_label": channel["wavelength_label"],
                "title": channel["title"],
                "description": channel["description"],
                "image_path": f"/media/atlas/{slug}/{channel['filename']}",
                "fits_source_url": url,
                "credit": CREDIT,
                "sort_order": index,
            }
        )
        print(f"    ✓ Salvo {out_file.name}")

    manifest = {
        "slug": slug,
        "target_query": "Sol",
        "pipeline_name": "sdo_solar_v1",
        "fov_deg": 0.53,
        "started_at": started_at.isoformat(),
        "finished_at": datetime.now(timezone.utc).isoformat(),
        "layers": layers,
    }

    manifest_path = out_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"✓ Manifesto salvo em {manifest_path} ({len(layers)} camadas)")


if __name__ == "__main__":
    main()