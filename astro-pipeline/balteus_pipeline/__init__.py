from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class SurveySpec:
    key: str
    band: str
    hips_id: str
    mission: str
    instrument: str
    wavelength_label: str
    credit: str
    title_pt: str
    title_en: str
    description_pt: str
    description_en: str
    sort_order: int
    # FITS monocromáticos (2D)
    tint_rgb: tuple[float, float, float] | None = None


SURVEYS: dict[str, SurveySpec] = {
    "optical": SurveySpec(
        key="optical",
        band="optical",
        hips_id="CDS/P/DSS2/color",
        mission="DSS2",
        instrument="Digitized Sky Survey",
        wavelength_label="400–700 nm",
        credit="CDS / STScI / Digitized Sky Survey 2",
        title_pt="Luz visível (DSS2)",
        title_en="Visible light (DSS2)",
        description_pt="Emissão óptica capturada por placas fotográficas digitalizadas, destacando nuvens de gás ionizado e a silhueta da poeira fria.",
        description_en="Optical emission from digitized sky survey plates, highlighting ionized gas clouds and silhouettes of cold dust.",
        sort_order=1,
    ),
    "infrared_near": SurveySpec(
        key="infrared_near",
        band="infrared",
        hips_id="CDS/P/2MASS/color",
        mission="2MASS",
        instrument="J · H · Ks",
        wavelength_label="1,25–2,17 μm",
        credit="2MASS / UMass / IPAC-Caltech / NASA / NSF",
        title_pt="Infravermelho próximo (2MASS)",
        title_en="Near-infrared (2MASS)",
        description_pt="Atravessa parte da poeira interestelar que bloqueia a luz visível, revelando estrelas jovens ocultas no interior das nuvens.",
        description_en="Pierces part of the interstellar dust that blocks visible light, uncovering young stars hidden inside dense clouds.",
        sort_order=2,
    ),
    "infrared_mid": SurveySpec(
        key="infrared_mid",
        band="infrared",
        hips_id="CDS/P/allWISE/color",
        mission="AllWISE",
        instrument="WISE W1–W4",
        wavelength_label="3,4–22 μm",
        credit="NASA / JPL-Caltech / UCLA (AllWISE)",
        title_pt="Infravermelho médio (AllWISE)",
        title_en="Mid-infrared (AllWISE)",
        description_pt="Mapeia o brilho térmico da própria poeira aquecida por estrelas massivas e frentes de fotodissociação.",
        description_en="Maps the thermal glow of dust heated by massive stars and photodissociation fronts.",
        sort_order=3,
    ),
    "radio": SurveySpec(
        key="radio",
        band="radio",
        hips_id="CDS/P/NVSS",
        mission="NVSS",
        instrument="VLA",
        wavelength_label="21 cm · 1,4 GHz",
        credit="NRAO / VLA Sky Survey (NVSS)",
        title_pt="Rádio em 1,4 GHz (NVSS)",
        title_en="1.4 GHz radio (NVSS)",
        description_pt="Detecta emissão síncrotron e gás ionizado livre de extinção por poeira, revelando choques e ventos relativísticos.",
        description_en="Detects synchrotron emission and ionized gas free from dust extinction, tracing shocks and relativistic winds.",
        sort_order=4,
        tint_rgb=(0.165, 0.820, 0.639),  # Esmeralda da câmara escura (#2AD1A3)
    ),
}