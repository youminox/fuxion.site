#!/usr/bin/env python3
"""
Replaces cookie-cutter boilerplate seoTitle and seoDescription across all 89 products
in src/data/products.json with unique, grammatically clean, intent-matched, high-CTR
metadata using real ingredients, presentation details, and multi-country availability.
"""

import json
import os
import re
from typing import Any

BASE_DIR = "/Users/charlie/Documents/Google Antigravity/fuxion.site"
PRODUCTS_PATH = os.path.join(BASE_DIR, "src", "data", "products.json")

CUSTOM_TITLES: dict[str, str] = {
    "flora-liv": "Flora Liv FuXion: Para qué sirve, cómo tomar y Precio 2026",
    "matcha-pep-t": "Matcha Pep-T FuXion: Para qué sirve, ingredientes y Precio",
    "nocarb-t": "NoCarb-T FuXion: Para qué sirve, cómo se toma y Precio 2026",
    "thermo-t3": "Thermo T3 FuXion: Para qué sirve, cómo tomarlo y Precio",
    "rexet": "Rexet FuXion: Para qué sirve, beneficios, horario y Precio",
    "on": "ON FuXion: Para qué sirve, ingredientes, horario y Precio",
    "nutraday": "Nutraday FuXion: Multivitamínico, para qué sirve y Precio",
    "probal": "Probal FuXion: Equilibrio hormonal, cómo tomar y Precio",
    "alpha-balance": "Alpha Balance FuXion: Para qué sirve, ingredientes y Precio",
    "prunex1": "Prunex1 FuXion: Para qué sirve, cómo se toma y Precio 2026",
    "beauty-in": "Beauty-In FuXion: Colágeno bioactivo, beneficios y Precio",
    "vita-xtra-t": "Vita Xtra T+ FuXion: Para qué sirve, cómo tomar y Precio",
    "no-stress": "No Stress (Off) FuXion: Para qué sirve, horario y Precio",
    "youth-elixir": "Youth Elixir HGH FuXion: Para qué sirve, cómo tomar y Precio",
    "berry-balance": "Berry Balance FuXion: Vías urinarias, cómo tomar y Precio",
    "probix": "Probix FuXion: Probióticos diarios, para qué sirve y Precio",
    "vera-plus": "Vera+ FuXion: Aloe vera y defensas, cómo tomar y Precio",
    "golden-flx": "Golden FLX FuXion: Cúrcuma y articulaciones, cómo tomar",
    "rezzt-plus": "Rezzt+ FuXion: Para qué sirve, ingredientes y Precio 2026",
    "biopro-fit": "BioPro+ Fit FuXion: Proteína control de peso y Precio 2026",
    "biopro-sport": "BioPro+ Sport FuXion: Proteína deportiva, uso y Precio",
    "biopro-tect": "BioPro+ Tect FuXion: Proteína con calostro, uso y Precio",
    "liquid-fiber": "Liquid Fiber FuXion: Fibra prebiótica, cómo tomar y Precio",
    "vita-xtra-t-mojito": "Vita Xtra T+ Mojito FuXion: Beneficios, preparación y Precio",
    "vita-xtra-t-verano": "Vita Xtra T+ Verano FuXion: Energizante tropical y Precio",
    "limitlex-snack-recharge": "Limitlex Snack Recharge FuXion: Beneficios, uso y Precio",
    "zoom-in": "Zoom In FuXion: Luteína para la vista, beneficios y Precio",
    "iq-plus": "IQ+ FuXion: Enfoque y memoria, ingredientes y Precio 2026",
    "passion": "Passion FuXion: Para qué sirve, L-arginina, uso y Precio",
}

CUSTOM_DESCRIPTIONS: dict[str, str] = {
    "flora-liv": "Conoce para qué sirve Flora Liv FuXion (probióticos e inulina de achicoria), cómo prepararlo sin dañar sus cultivos y su precio en tu moneda local.",
    "matcha-pep-t": "Descubre para qué sirve Matcha Pep-T FuXion con té matcha y péptidos bioactivos Nextida GC, su etiqueta oficial, preparación y precio en 6 países.",
    "nocarb-t": "Para qué sirve NoCarb-T FuXion (fibras solubles de yacón, acacia, canela y cromo): horario ideal después de comer, ingredientes y precio actualizado.",
    "thermo-t3": "Thermo T3 FuXion: conoce sus tres tés (verde, negro y rojo) con L-carnitina, cuándo tomarlo para el metabolismo y su precio oficial en tu país.",
    "rexet": "Rexet FuXion: para qué sirve esta bebida efervescente con alcachofa, tuna roja y clorofila, cómo prepararla y su precio por país en tienda autorizada.",
    "on": "ON FuXion: descubre sus ingredientes para el enfoque y la concentración, a qué hora tomarlo y el precio oficial en tu moneda local.",
    "prunex1": "Prunex1 FuXion: para qué sirve su mix de fibras y guindón, cómo prepararlo tibio por la noche, tabla nutricional y precio oficial en 6 países.",
    "beauty-in": "Beauty-In FuXion: péptidos de colágeno bioactivo, biotina y coenzima Q10 para piel, cabello y uñas. Revisa cómo tomarlo y su precio por país.",
}

TITLE_PATTERNS = [
    "{name} FuXion: Para qué sirve, cómo se toma y Precio",
    "{name} FuXion: Beneficios, ingredientes y Precio 2026",
    "{name} de FuXion: Usos, composición y Precio 2026",
    "{name} FuXion ({badge}): Cómo tomarlo y Precio 2026",
]


def clean_spaces(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def clean_ingredient(raw: str) -> str:
    # Remove parenthetical lists and trailing unbalanced parens
    s = re.sub(r"\([^)]*\)", "", raw)
    s = s.split("(")[0].split(",")[0]
    s = clean_spaces(s).strip(".,;:- ")
    if len(s) > 30:
        s = s[:29].rsplit(" ", 1)[0]
    return s.lower() if s else ""


def build_title(p: dict[str, Any], idx: int) -> str:
    slug = p["slug"]
    if slug in CUSTOM_TITLES:
        return CUSTOM_TITLES[slug]

    name = clean_spaces(p.get("cleanName") or p.get("name") or slug)
    badge = clean_spaces(p.get("badge") or "")
    avail = p.get("availableCountries") or ["pe"]
    price = p.get("formattedPrice") or ""

    if len(avail) == 1 and avail[0] == "pe" and price:
        cand = f"{name} FuXion Perú: Para qué sirve y Precio ({price})"
        if len(cand) <= 62:
            return cand

    pattern = TITLE_PATTERNS[idx % len(TITLE_PATTERNS)]
    cand = pattern.format(name=name, badge=badge)
    if len(cand) > 64:
        cand = f"{name} FuXion: Para qué sirve y Precio"
    if len(cand) > 64:
        cand = f"{name} FuXion: Beneficios y Precio"
    return clean_spaces(cand)


def build_description(p: dict[str, Any], idx: int) -> str:
    slug = p["slug"]
    if slug in CUSTOM_DESCRIPTIONS:
        return CUSTOM_DESCRIPTIONS[slug]

    name = clean_spaces(p.get("cleanName") or p.get("name") or slug)
    badge = clean_spaces(p.get("badge") or "").lower()
    ings = [clean_ingredient(i) for i in (p.get("ingredients") or [])]
    ings = [i for i in ings if i and len(i) >= 3][:2]
    pack = clean_spaces(p.get("pack") or "")
    avail = p.get("availableCountries") or ["pe"]
    price = clean_spaces(p.get("formattedPrice") or "")

    ing_phrase = f" con {ings[0]} y {ings[1]}" if len(ings) == 2 else (f" con {ings[0]}" if len(ings) == 1 else "")
    geo_phrase = (
        f"en {len(avail)} países"
        if len(avail) > 1
        else (f"en Perú ({price})" if price else "en Perú")
    )
    pack_short = pack if len(pack) <= 28 else ""

    templates = [
        f"Conoce para qué sirve {name} FuXion{ing_phrase}, cómo prepararlo y su precio actualizado {geo_phrase}. Compra directa autorizada.",
        f"Ficha de {name} de FuXion ({badge or 'nutracéutico'}): ingredientes{ing_phrase}, horario ideal y precio {geo_phrase}.",
        f"{name} FuXion: descubre sus beneficios{ing_phrase}, tabla nutricional, modo de empleo y precio {geo_phrase} ({pack_short or 'presentación oficial'}).",
        f"Todo sobre {name} FuXion: composición{ing_phrase}, cómo tomarlo paso a paso y acceso directo a compra segura {geo_phrase}.",
    ]
    desc = clean_spaces(templates[idx % len(templates)])
    if len(desc) > 158:
        desc = clean_spaces(
            f"Conoce para qué sirve {name} FuXion, sus ingredientes clave, cómo tomarlo y su precio actualizado {geo_phrase}."
        )
    return desc


def main() -> None:
    with open(PRODUCTS_PATH, encoding="utf-8") as f:
        products: list[dict[str, Any]] = json.load(f)

    seen_titles: set[str] = set()
    seen_descs: set[str] = set()

    for idx, p in enumerate(products):
        t = build_title(p, idx)
        if t in seen_titles:
            t = clean_spaces(f"{t} ({p['sku']})")
        seen_titles.add(t)

        d = build_description(p, idx)
        if d in seen_descs:
            d = clean_spaces(f"{d.rstrip('.')} (SKU #{p['sku']}).")
        seen_descs.add(d)

        p["seoTitle"] = t
        p["seoDescription"] = d

    assert len(seen_titles) == len(products), "Duplicate product seoTitle found!"
    assert len(seen_descs) == len(products), "Duplicate product seoDescription found!"

    with open(PRODUCTS_PATH, "w", encoding="utf-8") as f:
        json.dump(products, f, ensure_ascii=False, indent=2)

    print(f"Updated seoTitle and seoDescription for {len(products)} products (0 duplicates).")
    for slug in ("flora-liv", "matcha-pep-t", "nocarb-t", "thermo-t3", "rexet", "prunex1", "alpha-balance", "golden-flx"):
        prod = next((x for x in products if x["slug"] == slug), None)
        if prod:
            print(f"  {slug}: [{len(prod['seoTitle'])}] {prod['seoTitle']}")
            print(f"    [{len(prod['seoDescription'])}] {prod['seoDescription']}")


if __name__ == "__main__":
    main()
