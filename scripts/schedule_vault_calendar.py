#!/usr/bin/env python3
"""
Assigns a tiered, Round-Robin drip-feed release calendar (releaseAt: YYYY-MM-DD)
to the 641 vault articles in src/data/articles.json without deleting any content:

  - Etapa 0  (2026-12-11 -> 2027-01-17): 0 releases (base re-indexing window at 264 URLs)
  - Etapa 1A (2027-01-18 -> 2027-02-28): 18 Level-1 direct product guides (3/week: Mon, Wed, Fri)
  - Etapa 1B (2027-03-01 -> ~2027-09-17): remaining Level-1 guides (5/week: 1/weekday Mon-Fri)
  - Etapa 2  (next weekday onward):      all Level-2 wellness/habit guides (10/week: 2/weekday Mon-Fri)
  - Level 3  (Permanent YMYL quarantine): clinical disease terms stay vault with no releaseAt (noindex)

Also synchronizes publishedAt/updatedAt of scheduled vault articles to their releaseAt date
and ensures zero forward-in-time internal markdown links to unreleased noindex pages.
"""

from __future__ import annotations

import collections
import datetime
import json
import os
import re
from typing import Any

BASE_DIR = "/Users/charlie/Documents/Google Antigravity/fuxion.site"
ARTICLES_PATH = os.path.join(BASE_DIR, "src", "data", "articles.json")
PRODUCTS_PATH = os.path.join(BASE_DIR, "src", "data", "products.json")

CLINICAL_YMYL_TERMS = [
    "prediabetes",
    "diabetes",
    "gastritis-cronica",
    "gastritis crónica",
    "higado-graso",
    "hígado graso",
    "artritis",
    "hipertension",
    "hipertensión",
    "colitis",
    "ulcera",
    "úlcera",
    "infeccion",
    "infección",
    "hemorroides",
    "migran",
    "migrañ",
    "asma",
]


def round_robin_by_product(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    buckets: dict[str, list[dict[str, Any]]] = collections.defaultdict(list)
    for a in items:
        buckets[a.get("primaryProductSlug", "other")].append(a)

    for pslug in buckets:
        buckets[pslug].sort(key=lambda a: (-len(a.get("blocks") or []), int(a.get("id", 0))))

    ordered_keys = sorted(buckets.keys(), key=lambda k: (-len(buckets[k]), k))
    result: list[dict[str, Any]] = []
    while True:
        added = False
        for k in ordered_keys:
            if buckets[k]:
                result.append(buckets[k].pop(0))
                added = True
        if not added:
            break
    return result


def iter_dates(start: datetime.date, allowed_weekdays: set[int]):
    d = start
    while True:
        if d.weekday() in allowed_weekdays:
            yield d
        d += datetime.timedelta(days=1)


def rewrite_markdown_links(obj: Any, rewrite_fn) -> int:
    changed = 0
    if isinstance(obj, dict):
        for k, v in obj.items():
            if isinstance(v, str):
                new_v, c = rewrite_fn(v)
                if c:
                    obj[k] = new_v
                    changed += c
            elif isinstance(v, (dict, list)):
                changed += rewrite_markdown_links(v, rewrite_fn)
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            if isinstance(item, str):
                new_v, c = rewrite_fn(item)
                if c:
                    obj[i] = new_v
                    changed += c
            elif isinstance(item, (dict, list)):
                changed += rewrite_markdown_links(item, rewrite_fn)
    return changed


def main() -> None:
    with open(ARTICLES_PATH, encoding="utf-8") as f:
        articles: list[dict[str, Any]] = json.load(f)
    with open(PRODUCTS_PATH, encoding="utf-8") as f:
        products: list[dict[str, Any]] = json.load(f)

    prod_map = {p["slug"]: p for p in products}
    valid_product_slugs = set(prod_map.keys())
    art_by_slug = {a["slug"]: a for a in articles}

    # Clear releaseAt from indexed & redirect articles
    vault_articles: list[dict[str, Any]] = []
    for a in articles:
        st = a.get("seoStatus", "indexed")
        if st != "vault":
            a.pop("releaseAt", None)
        else:
            vault_articles.append(a)

    level1: list[dict[str, Any]] = []
    level2: list[dict[str, Any]] = []
    level3_quarantine: list[dict[str, Any]] = []

    for a in vault_articles:
        t = a.get("title", "").lower()
        s = a.get("slug", "").lower()
        pslug = a.get("primaryProductSlug", "")
        cname = prod_map.get(pslug, {}).get("cleanName", "").lower()
        pslug_w = pslug.replace("-", " ").lower()

        is_clin = any(term in s or term in t for term in CLINICAL_YMYL_TERMS)
        has_brand = (
            "fuxion" in t
            or "fuxion" in s
            or (bool(cname) and cname in t)
            or (bool(pslug_w) and pslug_w in t)
            or int(a.get("id", 9999)) <= 405
        )
        if is_clin:
            level3_quarantine.append(a)
        elif has_brand:
            level1.append(a)
        else:
            level2.append(a)

    # Permanent YMYL quarantine: no releaseAt
    for a in level3_quarantine:
        a.pop("releaseAt", None)

    l1_ordered = round_robin_by_product(level1)
    l2_ordered = round_robin_by_product(level2)

    # Etapa 1A: 2027-01-18 -> 2027-02-28 (6 weeks, 3/week: Mon=0, Wed=2, Fri=4 -> 18 articles)
    mwf_gen = iter_dates(datetime.date(2027, 1, 18), {0, 2, 4})
    stage_1a = l1_ordered[:18]
    for a in stage_1a:
        rel_date = next(mwf_gen).isoformat()
        a["releaseAt"] = rel_date
        a["publishedAt"] = rel_date
        a["updatedAt"] = rel_date

    # Etapa 1B: starting 2027-03-01, 1 per weekday Mon-Fri (5/week)
    wd_gen = iter_dates(datetime.date(2027, 3, 1), {0, 1, 2, 3, 4})
    stage_1b = l1_ordered[18:]
    last_l1_date = datetime.date(2027, 2, 26)
    for a in stage_1b:
        d = next(wd_gen)
        last_l1_date = d
        rel_date = d.isoformat()
        a["releaseAt"] = rel_date
        a["publishedAt"] = rel_date
        a["updatedAt"] = rel_date

    # Etapa 2: starting next weekday after Etapa 1B finishes, 2 per weekday Mon-Fri (10/week)
    l2_gen = iter_dates(last_l1_date + datetime.timedelta(days=1), {0, 1, 2, 3, 4})
    last_l2_date = last_l1_date
    for idx in range(0, len(l2_ordered), 2):
        d = next(l2_gen)
        last_l2_date = d
        rel_date = d.isoformat()
        for a in l2_ordered[idx : idx + 2]:
            a["releaseAt"] = rel_date
            a["publishedAt"] = rel_date
            a["updatedAt"] = rel_date

    # Primary Day-1 indexed guide per product for rewriting any forward-in-time links
    primary_indexed_by_prod: dict[str, str] = {}
    for a in articles:
        if a.get("seoStatus") == "indexed":
            pslug = a.get("primaryProductSlug", "")
            if pslug not in primary_indexed_by_prod:
                primary_indexed_by_prod[pslug] = a["slug"]

    # Ensure zero forward-in-time links or links to quarantined/redirect articles
    link_pat = re.compile(r"\[([^\]]+)\]\((/blog/([^/)]+)/?)\)")
    forward_links_fixed = 0

    for a in articles:
        st = a.get("seoStatus", "indexed")
        if st == "redirect":
            continue
        my_eff_date = "2026-12-11" if st == "indexed" else a.get("releaseAt")

        def make_rewriter(curr_slug: str, eff_date: str | None):
            def rewrite_str(text: str) -> tuple[str, int]:
                cnt = 0

                def repl(m: re.Match[str]) -> str:
                    nonlocal cnt
                    label, _url, tslug = m.group(1), m.group(2), m.group(3)
                    if tslug == "categoria":
                        return m.group(0)
                    target = art_by_slug.get(tslug)
                    if target is not None:
                        tst = target.get("seoStatus", "indexed")
                        if tst == "indexed":
                            return m.group(0)
                        if tst == "vault" and target.get("releaseAt") and eff_date and target["releaseAt"] <= eff_date:
                            return m.group(0)
                        # Needs rewrite (redirect, quarantine, or future releaseAt)
                        if tst == "redirect" and target.get("redirectTo"):
                            cnt += 1
                            return f"[{label}]({target['redirectTo']})"
                        pslug = target.get("primaryProductSlug", "")
                        if pslug in primary_indexed_by_prod and primary_indexed_by_prod[pslug] != curr_slug:
                            cnt += 1
                            return f"[{label}](/blog/{primary_indexed_by_prod[pslug]}/)"
                        if pslug in valid_product_slugs:
                            cnt += 1
                            return f"[{label}](/productos/{pslug}/)"
                    cnt += 1
                    return f"[{label}](/blog/)"

                return link_pat.sub(repl, text), cnt

            return rewrite_str

        rw = make_rewriter(a["slug"], my_eff_date)
        for field in ("blocks", "faqs", "excerpt", "cardContextNote"):
            val = a.get(field)
            if isinstance(val, str):
                new_v, c = rw(val)
                if c:
                    a[field] = new_v
                    forward_links_fixed += c
            elif isinstance(val, (dict, list)):
                forward_links_fixed += rewrite_markdown_links(val, rw)

    with open(ARTICLES_PATH, "w", encoding="utf-8") as f:
        json.dump(articles, f, ensure_ascii=False, indent=2)

    print("=== DRIP-FEED CALENDAR SCHEDULED ===")
    print(f"Day-1 indexed:              {sum(1 for a in articles if a.get('seoStatus') == 'indexed')}")
    print(f"Redirected (301/308):       {sum(1 for a in articles if a.get('seoStatus') == 'redirect')}")
    print(f"Vault Level 1 (Etapa 1A):   {len(stage_1a)} ({stage_1a[0]['releaseAt']} -> {stage_1a[-1]['releaseAt']})")
    print(f"Vault Level 1 (Etapa 1B):   {len(stage_1b)} ({stage_1b[0]['releaseAt']} -> {last_l1_date.isoformat()})")
    print(f"Vault Level 2 (Etapa 2):    {len(l2_ordered)} ({l2_ordered[0]['releaseAt']} -> {last_l2_date.isoformat()})")
    print(f"Vault Level 3 (Quarantine): {len(level3_quarantine)} (permanent noindex)")
    print(f"Forward/invalid links fixed: {forward_links_fixed}")


if __name__ == "__main__":
    main()
