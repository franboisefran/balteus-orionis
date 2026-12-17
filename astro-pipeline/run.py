from __future__ import annotations

import argparse
import io
import json
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import numpy as np
import requests
from astropy.coordinates import SkyCoord
from astropy.io import fits
from astropy.visualization import AsinhStretch, PercentileInterval
from astroquery.simbad import Simbad
from PIL import Image

from balteus_pipeline.surveys import SURVEYS, SurveySpec

HIPS2FITS_URL = "https://alasky.cds.unistra.fr/hips-image-services/hips2fits"


def resolve_target(query: str, ra_override: float | None, dec_override: float | None) -> dict[str, Any]:
    """Resolve coordenadas via Astropy Sesame/SIMBAD e coleta metadados básicos."""
    if ra_override is not None and dec_override is not None:
        coord = SkyCoord(ra=ra_override, dec=dec_override, unit="deg", frame="icrs")
    else:
        coord = SkyCoord.from_name(query)

    meta: dict[str, Any] = {
        "query": query,
        "ra_deg": round(float(coord.ra.deg), 6),
        "dec_deg": round(float(coord.dec.deg), 6),
        "simbad_main_id": None,
        "simbad_otype": None,
    }

    try:
        table = Simbad.query_object(query)
        if table is not None and len(table) > 0:
            row = table[0]
            for col in ("main_id", "MAIN_ID"):
                if col in table.colnames:
                    val = row[col]
                    meta["simbad_main_id"] = val.decode() if isinstance(val, bytes) else str(val)
                    break
            for col in ("otype", "OTYPE"):
                if col in table.colnames:
                    meta["simbad_otype"] = str(row[col])
                    break
    except Exception as exc:  # noqa: BLE001
        meta["simbad_warning"] = str(exc)

    return meta


def render_fits_to_webp(
    fits_bytes: bytes,
    out_path: Path,
    tint_rgb: tuple[float, float, float] | None,
) -> dict[str, Any] | None:
    """Abre um FITS real com Astropy, extrai telemetria e exporta WebP."""
    with fits.open(io.BytesIO(fits_bytes)) as hdul:
        hdu = hdul[0]
        data = hdu.data
        header = hdu.header

        if data is None:
            return None

        arr = np.asarray(data)

        # Caso 1: cubo RGB (3, H, W) vindo de HiPS coloridos (DSS2, 2MASS, AllWISE)
        if arr.ndim == 3 and arr.shape[0] == 3:
            rgb = np.transpose(arr, (1, 2, 0)).astype(np.float32)
            finite_mask = np.isfinite(rgb)
            valid_fraction = float(finite_mask.mean())
            if valid_fraction < 0.05:
                return None

            rgb = np.nan_to_num(rgb, nan=0.0)
            if rgb.max() <= 1.0:
                rgb = rgb * 255.0
            rgb_u8 = np.clip(rgb, 0, 255).astype(np.uint8)
            rgb_u8 = np.flipud(rgb_u8)  # FITS tem origem embaixo à esquerda

            stats = {
                "axes": list(arr.shape),
                "mode": "rgb_cube",
                "valid_fraction": round(valid_fraction, 4),
            }

        # Caso 2: matriz científica 2D monocromática (ex.: rádio NVSS)
        elif arr.ndim == 2:
            img2d = arr.astype(np.float64)
            finite_mask = np.isfinite(img2d)
            valid_fraction = float(finite_mask.mean())
            if valid_fraction < 0.05:
                return None

            valid_vals = img2d[finite_mask]
            fill_val = float(np.median(valid_vals))
            clean = np.where(finite_mask, img2d, fill_val)

            # Stretch astrofísico com Astropy (Asinh + percentil)
            interval = PercentileInterval(99.5)
            vmin, vmax = interval.get_limits(clean)
            if vmax <= vmin:
                return None

            norm = np.clip((clean - vmin) / (vmax - vmin), 0.0, 1.0)
            stretched = AsinhStretch(a=0.06)(norm)
            stretched = np.flipud(stretched)

            # Mapeia sobre o preto da câmara escura (#0B0E14)
            r_tint, g_tint, b_tint = tint_rgb or (0.91, 0.925, 0.957)
            bg = np.array([11.0, 14.0, 20.0], dtype=np.float64)
            fg = np.array([r_tint * 255.0, g_tint * 255.0, b_tint * 255.0], dtype=np.float64)

            rgb = bg[None, None, :] + stretched[:, :, None] * (fg - bg)[None, None, :]
            rgb_u8 = np.clip(rgb, 0, 255).astype(np.uint8)

            stats = {
                "axes": list(arr.shape),
                "mode": "scientific_2d_asinh",
                "valid_fraction": round(valid_fraction, 4),
                "flux_min": round(float(valid_vals.min()), 6),
                "flux_median": round(fill_val, 6),
                "flux_max": round(float(valid_vals.max()), 6),
                "stretch_vmin": round(float(vmin), 6),
                "stretch_vmax": round(float(vmax), 6),
            }
        else:
            return None

        pixel_scale = abs(float(header.get("CDELT1", 0.0))) * 3600.0 if "CDELT1" in header else None

        image = Image.fromarray(rgb_u8, mode="RGB")
        out_path.parent.mkdir(parents=True, exist_ok=True)
        image.save(out_path, format="WEBP", quality=88, method=6)

        return {
            **stats,
            "width": int(image.width),
            "height": int(image.height),
            "pixel_scale_arcsec": round(pixel_scale, 3) if pixel_scale else None,
        }


def fetch_survey_layer(
    spec: SurveySpec,
    slug: str,
    ra_deg: float,
    dec_deg: float,
    fov_deg: float,
    width: int,
    height: int,
    output_root: Path,
) -> dict[str, Any] | None:
    is_color_hips = spec.hips_id.endswith("/color")
    req_format = "png" if is_color_hips else "fits"

    params = {
        "hips": spec.hips_id,
        "ra": ra_deg,
        "dec": dec_deg,
        "fov": fov_deg,
        "width": width,
        "height": height,
        "projection": "TAN",
        "format": req_format,
    }

    print(f"  → Buscando {req_format.upper()} [{spec.key}] {spec.hips_id} (FOV {fov_deg}°)...")

    response: requests.Response | None = None
    for attempt in range(1, 5):
        try:
            response = requests.get(HIPS2FITS_URL, params=params, timeout=60)
            if response.status_code == 200:
                break
            print(f"    ! Tentativa {attempt}/4 ({spec.key}): HTTP {response.status_code}")
        except requests.RequestException as exc:
            print(f"    ! Tentativa {attempt}/4 ({spec.key}): erro de rede ({exc.__class__.__name__})")

        if attempt < 4:
            wait_s = 2 ** attempt
            print(f"      aguardando {wait_s}s antes de tentar novamente...")
            time.sleep(wait_s)

    if response is None or response.status_code != 200:
        print(f"    ! Ignorado ({spec.key}): falhou após 4 tentativas")
        return None

    time.sleep(1.0)

    filename = f"{spec.key}.webp"
    out_path = output_root / slug / filename

    if is_color_hips:
        image = Image.open(io.BytesIO(response.content)).convert("RGB")
        out_path.parent.mkdir(parents=True, exist_ok=True)
        image.save(out_path, format="WEBP", quality=88, method=6)
        stats: dict[str, Any] | None = {
            "mode": "hips_color_png",
            "width": int(image.width),
            "height": int(image.height),
        }
    else:
        stats = render_fits_to_webp(response.content, out_path, spec.tint_rgb)
        if stats is None:
            print(f"    ! Ignorado ({spec.key}): cobertura vazia ou inválida nesta coordenada")
            return None

    print(f"    ✓ Gerado {out_path} ({stats['width']}×{stats['height']}, {stats['mode']})")

    return {
        "key": spec.key,
        "band": spec.band,
        "mission": spec.mission,
        "instrument": spec.instrument,
        "wavelength_label": spec.wavelength_label,
        "title": {"pt": spec.title_pt, "en": spec.title_en},
        "description": {"pt": spec.description_pt, "en": spec.description_en},
        "image_path": f"/media/atlas/{slug}/{filename}",
        "fits_source_url": response.url,
        "credit": spec.credit,
        "sort_order": spec.sort_order,
        "fits_stats": stats,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Balteus Orionis · astro-pipeline multi-espectro")
    parser.add_argument("--slug", required=True, help="Slug do objeto no Postgres (ex.: m42-orion-nebula)")
    parser.add_argument("--query", required=True, help="Identificador astronômico (ex.: M42, M1, 'IC 434')")
    parser.add_argument("--fov", type=float, default=0.5, help="Campo de visão em graus (ex.: 0.75)")
    parser.add_argument("--bands", nargs="+", default=["optical", "infrared_near", "infrared_mid", "radio"])
    parser.add_argument("--ra", type=float, default=None, help="Override opcional de RA em graus")
    parser.add_argument("--dec", type=float, default=None, help="Override opcional de DEC em graus")
    parser.add_argument("--width", type=int, default=1200)
    parser.add_argument("--height", type=int, default=900)
    parser.add_argument("--output", type=Path, default=Path("/output"))
    args = parser.parse_args()

    started_at = datetime.now(timezone.utc)
    print(f"=== Balteus astro-pipeline · {args.slug} ({args.query}) ===")

    target = resolve_target(args.query, args.ra, args.dec)
    print(f"  Coordenadas ICRS: RA {target['ra_deg']}° · DEC {target['dec_deg']}°")

    layers: list[dict[str, Any]] = []
    for band_key in args.bands:
        spec = SURVEYS.get(band_key)
        if spec is None:
            print(f"  ! Banda desconhecida ignorada: {band_key}")
            continue

        result = fetch_survey_layer(
            spec=spec,
            slug=args.slug,
            ra_deg=target["ra_deg"],
            dec_deg=target["dec_deg"],
            fov_deg=args.fov,
            width=args.width,
            height=args.height,
            output_root=args.output,
        )
        if result is not None:
            layers.append(result)

    finished_at = datetime.now(timezone.utc)

    manifest = {
        "pipeline_name": "hips_multispectral_v1",
        "slug": args.slug,
        "target_query": args.query,
        "fov_deg": args.fov,
        "started_at": started_at.isoformat(),
        "finished_at": finished_at.isoformat(),
        "target": target,
        "layers": layers,
    }

    manifest_path = args.output / args.slug / "manifest.json"
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"✓ Manifesto salvo em {manifest_path} ({len(layers)} camadas)")


DEFAULT_FOV_BY_TYPE: dict[str, float] = {
    "nebula": 0.6,
    "remnant": 0.25,
    "star": 0.35,
    "black_hole": 0.25,
}


def process_target(
    *,
    slug: str,
    query: str,
    fov: float,
    bands: list[str],
    ra: float | None,
    dec: float | None,
    width: int,
    height: int,
    output_root: Path,
    skip_simbad: bool = False,
) -> None:
    started_at = datetime.now(timezone.utc)
    print(f"\n=== Balteus astro-pipeline · {slug} ({query}) ===")

    if ra is not None and dec is not None and skip_simbad:
        target: dict[str, Any] = {
            "query": query,
            "ra_deg": round(float(ra), 6),
            "dec_deg": round(float(dec), 6),
            "simbad_main_id": None,
            "simbad_otype": None,
        }
    else:
        target = resolve_target(query, ra, dec)

    print(f"  Coordenadas ICRS: RA {target['ra_deg']}° · DEC {target['dec_deg']}°")

    layers: list[dict[str, Any]] = []
    for band_key in bands:
        spec = SURVEYS.get(band_key)
        if spec is None:
            print(f"  ! Banda desconhecida ignorada: {band_key}")
            continue

        result = fetch_survey_layer(
            spec=spec,
            slug=slug,
            ra_deg=target["ra_deg"],
            dec_deg=target["dec_deg"],
            fov_deg=fov,
            width=width,
            height=height,
            output_root=output_root,
        )
        if result is not None:
            layers.append(result)

    finished_at = datetime.now(timezone.utc)

    manifest = {
        "pipeline_name": "hips_multispectral_v1",
        "slug": slug,
        "target_query": query,
        "fov_deg": fov,
        "started_at": started_at.isoformat(),
        "finished_at": finished_at.isoformat(),
        "target": target,
        "layers": layers,
    }

    manifest_path = output_root / slug / "manifest.json"
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"✓ Manifesto salvo em {manifest_path} ({len(layers)} camadas)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Balteus Orionis · astro-pipeline multi-espectro")
    parser.add_argument("--slug", help="Slug do objeto no Postgres (ex.: m42-orion-nebula)")
    parser.add_argument("--query", help="Identificador astronômico (ex.: M42, M1, 'Barnard 33')")
    parser.add_argument("--batch", type=Path, help="Arquivo JSON com lista de alvos para processar em lote")
    parser.add_argument("--force", action="store_true", help="Reprocessa mesmo se já existir manifest.json")
    parser.add_argument("--skip-simbad", action="store_true", help="Pula consulta extra no SIMBAD quando RA/DEC já existem")
    parser.add_argument("--fov", type=float, default=0.5, help="Campo de visão em graus (ex.: 0.75)")
    parser.add_argument("--bands", nargs="+", default=["optical", "infrared_near", "infrared_mid", "radio"])
    parser.add_argument("--ra", type=float, default=None, help="Override opcional de RA em graus")
    parser.add_argument("--dec", type=float, default=None, help="Override opcional de DEC em graus")
    parser.add_argument("--width", type=int, default=1200)
    parser.add_argument("--height", type=int, default=900)
    parser.add_argument("--output", type=Path, default=Path("/output"))
    args = parser.parse_args()

    if args.batch:
        items = json.loads(args.batch.read_text(encoding="utf-8"))
        for item in items:
            slug = item["slug"]
            manifest_path = args.output / slug / "manifest.json"
            if manifest_path.exists() and not args.force:
                print(f"↷ Pulando {slug} (manifest.json já existe; use --force para refazer)")
                continue

            fov = float(item.get("fov") or DEFAULT_FOV_BY_TYPE.get(item.get("object_type", ""), args.fov))
            try:
                process_target(
                    slug=slug,
                    query=item["query"],
                    fov=fov,
                    bands=args.bands,
                    ra=item.get("ra"),
                    dec=item.get("dec"),
                    width=args.width,
                    height=args.height,
                    output_root=args.output,
                    skip_simbad=args.skip_simbad,
                )
            except Exception as exc:  # noqa: BLE001
                print(f"✗ Erro ao processar {slug}: {exc}")
        return

    if not args.slug or not args.query:
        parser.error("Informe --batch <arquivo.json> ou --slug e --query")

    process_target(
        slug=args.slug,
        query=args.query,
        fov=args.fov,
        bands=args.bands,
        ra=args.ra,
        dec=args.dec,
        width=args.width,
        height=args.height,
        output_root=args.output,
        skip_simbad=args.skip_simbad,
    )


if __name__ == "__main__":
    main()