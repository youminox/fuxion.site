#!/usr/bin/env python3
"""
Curates src/data/articles.json into 3 SEO tiers without deleting any content or images:
  - "indexed":  ~138 high-intent flagship product guides & GSC winners (active in sitemap & site hubs)
  - "redirect": protocol/dosis guides + duplicate topic clones -> permanent redirects in next.config.ts
  - "vault":    remaining articles preserved intact, rendered with noindex/follow for future drip-feed

Also assigns categorySlug to Core/Batch-2 articles so all 20 blogCategories feature flagship guides,
normalizes pre-domain backdated publishedAt timestamps, sets indexed updatedAt to 2026-12-11,
rewrites internal markdown links inside articles so indexed articles never link to redirect/vault URLs,
and generates src/data/article_redirects.json.
"""

import collections
import json
import os
import re
import unicodedata
from typing import Any

BASE_DIR = "/Users/charlie/Documents/Google Antigravity/fuxion.site"
ARTICLES_PATH = os.path.join(BASE_DIR, "src", "data", "articles.json")
PRODUCTS_PATH = os.path.join(BASE_DIR, "src", "data", "products.json")
BLOG_CATS_PATH = os.path.join(BASE_DIR, "src", "data", "blogCategories.json")
REDIRECTS_PATH = os.path.join(BASE_DIR, "src", "data", "article_redirects.json")
GSC_OUTPUT_PATH = (
    "/Users/charlie/.gemini/antigravity/brain/8f108b4c-f286-4249-a40f-4eb663aaf0a6"
    "/.system_generated/steps/108/output.txt"
)

LEGACY_MERGED = [
    {
        "from": "como-quitar-la-ansiedad-por-comer-dulces-en-la-tarde-o-noche-con-biopro-fit-fuxion-peru",
        "to": "/blog/ansiedad-por-comer-dulces-tarde-frenar-antojos-proteina/",
    },
    {
        "from": "cafe-verde-clorogenico-para-bajar-de-peso-en-peru-como-funciona-cafe-cafe-fit-fuxion-peru",
        "to": "/blog/cafe-verde-para-adelgazar-acido-clorogenico-cafe-fit-fuxion/",
    },
]

STOPWORDS = {
    "a", "al", "algo", "ante", "asi", "bajo", "bebida", "bebidas", "beneficio", "beneficios",
    "bien", "cada", "casi", "como", "con", "contra", "cual", "cuando", "de", "del", "desde",
    "dia", "dias", "donde", "dos", "el", "ella", "en", "entre", "es", "esa", "ese", "eso",
    "esta", "estas", "este", "estos", "forma", "funciona", "funcional", "funcionales",
    "fuxion", "guia", "hacia", "hasta", "hay", "la", "las", "lo", "los", "mas", "mejor",
    "mejores", "menos", "mi", "mis", "mucho", "muy", "natural", "naturales", "ni", "no",
    "nos", "nuestro", "o", "para", "parte", "pero", "peru", "peruana", "peruano", "poco",
    "por", "porque", "producto", "productos", "puede", "puedes", "que", "quien", "real",
    "recomienda", "salud", "se", "segun", "ser", "si", "siempre", "sin", "sirve", "sobre",
    "solo", "son", "su", "suplemento", "suplementos", "sus", "tambien", "te", "tener",
    "tiene", "todo", "todos", "tomar", "tomarlo", "tu", "tus", "un", "una", "unas", "uno",
    "unos", "usar", "uso", "vez", "y", "ya", "precio", "oficial", "soles", "lima",
}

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


def norm_ascii(text: str) -> str:
    nfd = unicodedata.normalize("NFD", text.lower())
    return "".join(c for c in nfd if unicodedata.category(c) != "Mn")


def stem(w: str) -> str:
    return w[:6] if len(w) > 6 else w


def topic_tokens(art: dict[str, Any], prod_tokens: set[str]) -> set[str]:
    raw = f"{art.get('title', '')} {art.get('slug', '').replace('-', ' ')}"
    words = re.findall(r"[a-z0-9]+", norm_ascii(raw))
    return {
        stem(w)
        for w in words
        if len(w) >= 3 and w not in STOPWORDS and w not in prod_tokens and not w.isdigit()
    }


def load_gsc_metrics() -> dict[str, tuple[int, int]]:
    metrics: dict[str, tuple[int, int]] = {}
    if not os.path.exists(GSC_OUTPUT_PATH):
        return metrics
    with open(GSC_OUTPUT_PATH, encoding="utf-8") as f:
        for line in f:
            if line.startswith("| https://fuxion.site/blog/"):
                parts = [p.strip() for p in line.strip().strip("|").split("|")]
                if len(parts) >= 3:
                    url = parts[0]
                    m = re.match(r"https://fuxion\.site/blog/([^/]+)/?$", url)
                    if m and m.group(1) != "categoria":
                        slug = m.group(1)
                        clicks = int(parts[1].replace(",", ""))
                        imps = int(parts[2].replace(",", ""))
                        metrics[slug] = (clicks, imps)
    return metrics


def best_blog_category(art: dict[str, Any], blog_cats: list[dict[str, Any]]) -> str:
    if art.get("categorySlug"):
        return art["categorySlug"]
    cslug = art.get("clusterSlug", "")
    text = norm_ascii(f"{art.get('title', '')} {art.get('slug', '')} {art.get('focusTopic', '')}")
    words = set(re.findall(r"[a-z0-9]+", text))

    same_cluster = [bc for bc in blog_cats if bc.get("clusterSlug") == cslug]
    pool = same_cluster if same_cluster else blog_cats

    best_bc = pool[0]["slug"]
    best_score = -1
    for bc in pool:
        bc_text = norm_ascii(f"{bc['slug'].replace('-', ' ')} {bc['name']} {bc['headline']} {bc['seoDescription']}")
        bc_words = {w for w in re.findall(r"[a-z0-9]+", bc_text) if len(w) >= 4 and w not in STOPWORDS}
        sc = len(words & bc_words) * 3 + sum(1 for w in bc_words if w[:5] in text)
        if sc > best_score:
            best_score = sc
            best_bc = bc["slug"]
    return best_bc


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
    with open(BLOG_CATS_PATH, encoding="utf-8") as f:
        blog_cats: list[dict[str, Any]] = json.load(f)

    valid_product_slugs = {p["slug"] for p in products}
    product_map = {p["slug"]: p for p in products}
    art_by_slug = {a["slug"]: a for a in articles}
    gsc = load_gsc_metrics()
    print(f"Loaded {len(articles)} articles, {len(products)} products, {len(gsc)} GSC blog rows.")

    # Assign categorySlug to all articles that don't have one so blogCategories include flagship guides
    assigned_cat = 0
    for art in articles:
        if not art.get("categorySlug"):
            art["categorySlug"] = best_blog_category(art, blog_cats)
            assigned_cat += 1
    print(f"Assigned categorySlug to {assigned_cat} Core/Batch-2 articles.")

    status: dict[str, str] = {}
    redirect_to: dict[str, str] = {}

    # Rule 2a: All protocolo-uso-horario-dosis-* -> /productos/<primaryProductSlug>/
    for art in articles:
        slug = art["slug"]
        if slug.startswith("protocolo-uso-horario-dosis-"):
            pslug = art.get("primaryProductSlug", "")
            target = f"/productos/{pslug}/" if pslug in valid_product_slugs else "/tienda/"
            status[slug] = "redirect"
            redirect_to[slug] = target

    proto_count = sum(1 for v in status.values() if v == "redirect")

    # Rule 2b: Duplicate topic clones sharing the same primaryProductSlug
    # Strongly prefer Core (id <= 105) and higher GSC clicks/impressions as canonical winner
    by_prod: dict[str, list[dict[str, Any]]] = collections.defaultdict(list)
    for art in articles:
        if art["slug"] not in status:
            by_prod[art.get("primaryProductSlug", "")].append(art)

    clone_redirects: dict[str, str] = {}
    for pslug, group in by_prod.items():
        prod = product_map.get(pslug, {})
        prod_tokens = set(
            re.findall(r"[a-z0-9]+", norm_ascii(f"{pslug} {prod.get('cleanName', '')}"))
        )
        group_sorted = sorted(
            group,
            key=lambda a: (
                1 if a["id"] <= 105 else 0,
                gsc.get(a["slug"], (0, 0))[0],
                gsc.get(a["slug"], (0, 0))[1],
                0 if a["slug"].endswith("-fuxion-peru") else 1,
                len(a.get("blocks") or []),
                -a["id"],
            ),
            reverse=True,
        )
        kept: list[tuple[dict[str, Any], set[str]]] = []
        for art in group_sorted:
            toks = topic_tokens(art, prod_tokens)
            is_batch2_peru = (106 <= art["id"] <= 405) and art["slug"].endswith("-fuxion-peru")
            matched_winner = None
            best_score = 0.0
            for winner, wtoks in kept:
                if not toks or not wtoks:
                    continue
                inter = toks & wtoks
                union = toks | wtoks
                jacc = len(inter) / len(union) if union else 0.0
                overlap_coef = len(inter) / min(len(toks), len(wtoks))
                # Batch 2 (-fuxion-peru) frequently clones Core guides with slightly longer wording
                is_dup = (
                    jacc >= 0.30
                    or (overlap_coef >= 0.50 and len(inter) >= 2)
                    or (is_batch2_peru and winner["id"] <= 105 and overlap_coef >= 0.34 and len(inter) >= 2)
                )
                if is_dup and (jacc + overlap_coef) > best_score:
                    best_score = jacc + overlap_coef
                    matched_winner = winner
            if matched_winner is not None:
                # Don't redirect a high-click distinct winner (>2 clicks) unless same exact topic
                art_clicks = gsc.get(art["slug"], (0, 0))[0]
                if art_clicks >= 4 and best_score < 0.85:
                    kept.append((art, toks))
                else:
                    status[art["slug"]] = "redirect"
                    clone_redirects[art["slug"]] = matched_winner["slug"]
                    redirect_to[art["slug"]] = f"/blog/{matched_winner['slug']}/"
            else:
                kept.append((art, toks))

    clone_count = len(clone_redirects)
    print(f"Initial redirects -> protocolo-*: {proto_count}, topic clones: {clone_count}, total: {proto_count + clone_count}")

    # Step 3: Score remaining non-redirected candidates
    candidates = [a for a in articles if a["slug"] not in status]
    scores: dict[str, float] = {}
    for art in candidates:
        slug = art["slug"]
        aid = int(art["id"])
        title_low = art.get("title", "").lower()
        slug_low = slug.lower()
        clicks, imps = gsc.get(slug, (0, 0))
        pslug = art.get("primaryProductSlug", "")
        prod = product_map.get(pslug, {})
        clean_name = prod.get("cleanName", "").lower()
        pslug_words = pslug.replace("-", " ").lower()

        is_core = aid <= 105
        is_batch3 = aid > 405
        mentions_brand_or_prod = (
            "fuxion" in title_low
            or "fuxion" in slug_low
            or (bool(clean_name) and clean_name in title_low)
            or (bool(pslug_words) and pslug_words in title_low)
            or (bool(pslug) and pslug in slug_low)
        )
        has_clinical = any(
            term in slug_low or term in title_low for term in CLINICAL_YMYL_TERMS
        )

        sc = clicks * 700.0 + min(imps, 500) * 2.0
        if is_core:
            sc += 420.0
        if mentions_brand_or_prod:
            sc += 110.0
        if is_batch3 and clicks == 0 and not mentions_brand_or_prod:
            sc -= 220.0
        if clicks == 0 and has_clinical:
            sc -= 260.0
        if not slug.endswith("-fuxion-peru"):
            sc += 10.0
        scores[slug] = sc

    selected: set[str] = set()
    selected_per_prod: collections.Counter[str] = collections.Counter()

    def select_slug(s: str) -> None:
        if s not in selected:
            selected.add(s)
            a = art_by_slug[s]
            selected_per_prod[a.get("primaryProductSlug", "")] += 1

    # 3.1 Must-include legacy redirect targets if valid candidates
    for leg in LEGACY_MERGED:
        m = re.match(r"^/blog/([^/]+)/$", leg["to"])
        if m and m.group(1) in scores:
            select_slug(m.group(1))

    # 3.2 Must-include strong GSC winners (clicks >= 2, OR clicks >= 1 from Core/Batch-2)
    for art in candidates:
        c, _ = gsc.get(art["slug"], (0, 0))
        if c >= 2 or (c >= 1 and art["id"] <= 405):
            select_slug(art["slug"])

    # 3.3 Guarantee at least 1 flagship article per primaryProductSlug (picking highest-scored candidate)
    cand_by_prod: dict[str, list[dict[str, Any]]] = collections.defaultdict(list)
    for art in candidates:
        cand_by_prod[art.get("primaryProductSlug", "")].append(art)

    for pslug, group in cand_by_prod.items():
        if selected_per_prod[pslug] == 0:
            best = max(group, key=lambda a: (scores[a["slug"]], -a["id"]))
            select_slug(best["slug"])

    # 3.4 Guarantee ALL non-clinical Core (id <= 105) flagship guides that mention FuXion/product
    for art in sorted(candidates, key=lambda a: (scores[a["slug"]], -a["id"]), reverse=True):
        if art["id"] <= 105 and scores[art["slug"]] >= 450:
            select_slug(art["slug"])

    # 3.5 Ensure at least 3 articles per blogCategory across all 20 blogCategories
    cand_by_bcat: dict[str, list[dict[str, Any]]] = collections.defaultdict(list)
    for art in candidates:
        bcat = art.get("categorySlug")
        if bcat:
            cand_by_bcat[bcat].append(art)

    for bcat_obj in blog_cats:
        bc_slug = bcat_obj["slug"]
        group = sorted(
            cand_by_bcat.get(bc_slug, []),
            key=lambda a: (scores[a["slug"]], -a["id"]),
            reverse=True,
        )
        current_count = sum(1 for a in group if a["slug"] in selected)
        for art in group:
            if current_count >= 3:
                break
            if art["slug"] not in selected:
                select_slug(art["slug"])
                current_count += 1

    # 3.6 Fill up to TARGET_INDEXED = 138 if below target
    TARGET_INDEXED = 138
    remaining_sorted = sorted(
        [a for a in candidates if a["slug"] not in selected],
        key=lambda a: (scores[a["slug"]], -a["id"]),
        reverse=True,
    )
    for art in remaining_sorted:
        if len(selected) >= TARGET_INDEXED:
            break
        pslug = art.get("primaryProductSlug", "")
        if selected_per_prod[pslug] >= 4:
            continue
        select_slug(art["slug"])

    for art in candidates:
        slug = art["slug"]
        status[slug] = "indexed" if slug in selected else "vault"

    # Build primary indexed guide per product
    primary_indexed_by_prod: dict[str, str] = {}
    for pslug, group in cand_by_prod.items():
        idx_group = [a for a in group if status.get(a["slug"]) == "indexed"]
        if idx_group:
            best = max(idx_group, key=lambda a: (scores[a["slug"]], -a["id"]))
            primary_indexed_by_prod[pslug] = best["slug"]

    # Resolve all redirect targets -> live indexed article or valid product page (zero chains!)
    for slug, dest in list(redirect_to.items()):
        if dest.startswith("/blog/"):
            target_slug = dest.strip("/").split("/")[-1]
            seen = {slug}
            while target_slug in redirect_to and target_slug not in seen:
                seen.add(target_slug)
                nxt = redirect_to[target_slug]
                if nxt.startswith("/blog/"):
                    target_slug = nxt.strip("/").split("/")[-1]
                else:
                    dest = nxt
                    target_slug = ""
                    break
            if target_slug:
                if status.get(target_slug) == "indexed":
                    dest = f"/blog/{target_slug}/"
                else:
                    pslug = art_by_slug[slug].get("primaryProductSlug", "")
                    if pslug in primary_indexed_by_prod:
                        dest = f"/blog/{primary_indexed_by_prod[pslug]}/"
                    elif pslug in valid_product_slugs:
                        dest = f"/productos/{pslug}/"
                    else:
                        dest = "/blog/"
            redirect_to[slug] = dest

    final_redirects: list[dict[str, str]] = []
    seen_from: set[str] = set()
    for leg in LEGACY_MERGED:
        frm = leg["from"]
        to = leg["to"]
        m = re.match(r"^/blog/([^/]+)/$", to)
        if m:
            tslug = m.group(1)
            if status.get(tslug) != "indexed":
                if tslug in redirect_to:
                    to = redirect_to[tslug]
                elif tslug in art_by_slug:
                    pslug = art_by_slug[tslug].get("primaryProductSlug", "")
                    if pslug in primary_indexed_by_prod:
                        to = f"/blog/{primary_indexed_by_prod[pslug]}/"
                    elif pslug in valid_product_slugs:
                        to = f"/productos/{pslug}/"
        if frm not in seen_from:
            seen_from.add(frm)
            final_redirects.append({"from": frm, "to": to})

    for art in articles:
        slug = art["slug"]
        if status[slug] == "redirect" and slug not in seen_from:
            seen_from.add(slug)
            final_redirects.append({"from": slug, "to": redirect_to[slug]})

    # Strict assertions
    from_set = {r["from"] for r in final_redirects}
    for r in final_redirects:
        to = r["to"]
        assert to.startswith("/") and to.endswith("/"), f"Bad redirect target format: {r}"
        if to.startswith("/blog/"):
            tslug = to.strip("/").split("/")[-1]
            assert tslug not in from_set, f"Redirect chain detected: {r}"
            assert status.get(tslug) == "indexed", f"Redirect target not indexed: {r}"
        elif to.startswith("/productos/"):
            pslug = to.strip("/").split("/")[-1]
            assert pslug in valid_product_slugs, f"Invalid product target: {r}"

    # Apply fields, sanitize dates, and rewrite internal markdown links
    link_pattern = re.compile(r"\[([^\]]+)\]\((/blog/([^/)]+)/?)\)")

    def make_rewriter(current_slug: str):
        def rewrite_str(text: str) -> tuple[str, int]:
            count = 0

            def repl(match: re.Match[str]) -> str:
                nonlocal count
                label = match.group(1)
                full_url = match.group(2)
                tslug = match.group(3)
                if tslug == "categoria":
                    return match.group(0)
                if status.get(tslug) == "indexed":
                    norm_url = f"/blog/{tslug}/"
                    if full_url != norm_url:
                        count += 1
                        return f"[{label}]({norm_url})"
                    return match.group(0)
                if tslug in redirect_to:
                    new_url = redirect_to[tslug]
                elif tslug in art_by_slug:
                    pslug = art_by_slug[tslug].get("primaryProductSlug", "")
                    if pslug in primary_indexed_by_prod and primary_indexed_by_prod[pslug] != current_slug:
                        new_url = f"/blog/{primary_indexed_by_prod[pslug]}/"
                    elif pslug in valid_product_slugs:
                        new_url = f"/productos/{pslug}/"
                    else:
                        new_url = "/blog/"
                else:
                    new_url = "/blog/"
                count += 1
                return f"[{label}]({new_url})"

            new_text = link_pattern.sub(repl, text)
            return new_text, count

        return rewrite_str

    dates_fixed = 0
    links_rewritten = 0
    for art in articles:
        slug = art["slug"]
        st = status[slug]
        art["seoStatus"] = st
        if st == "redirect":
            art["redirectTo"] = redirect_to[slug]
        else:
            art.pop("redirectTo", None)

        pub = str(art.get("publishedAt", ""))[:10]
        if not pub or pub < "2026-11-10":
            art["publishedAt"] = f"2026-11-{10 + (int(art.get('id', 0)) % 5):02d}"
            dates_fixed += 1

        if st == "indexed":
            art["updatedAt"] = "2026-12-11"
        else:
            art["updatedAt"] = max(art["publishedAt"], "2026-12-08")

        rewriter = make_rewriter(slug)
        for field in ("blocks", "faqs", "excerpt", "cardContextNote", "introHtml", "beforeCardHtml", "afterCardHtml"):
            val = art.get(field)
            if isinstance(val, str):
                new_v, c = rewriter(val)
                if c:
                    art[field] = new_v
                    links_rewritten += c
            elif isinstance(val, (dict, list)):
                links_rewritten += rewrite_markdown_links(val, rewriter)

    with open(ARTICLES_PATH, "w", encoding="utf-8") as f:
        json.dump(articles, f, ensure_ascii=False, indent=2)

    with open(REDIRECTS_PATH, "w", encoding="utf-8") as f:
        json.dump(final_redirects, f, ensure_ascii=False, indent=2)

    counts = collections.Counter(a["seoStatus"] for a in articles)
    bcat_counts = collections.Counter(
        a.get("categorySlug") for a in articles if a["seoStatus"] == "indexed"
    )
    print("\n=== CURATION SUMMARY ===")
    print(f"Total articles preserved: {len(articles)}")
    print(f"  indexed:  {counts['indexed']}")
    print(f"  redirect: {counts['redirect']} (article_redirects.json entries: {len(final_redirects)})")
    print(f"  vault:    {counts['vault']}")
    for lo, hi, lbl in [(1, 105, "Core 1-105"), (106, 405, "Batch2 106-405"), (406, 9999, "Batch3 406-903")]:
        c = collections.Counter(a["seoStatus"] for a in articles if lo <= a["id"] <= hi)
        print(f"  {lbl}: {dict(c)}")
    print(f"Backdated publishedAt normalized: {dates_fixed}")
    print(f"Internal markdown links rewritten away from redirect/vault: {links_rewritten}")
    print(f"Blog categories with >= 1 indexed article: {sum(1 for c in blog_cats if bcat_counts[c['slug']] >= 1)} / {len(blog_cats)}")
    min_bcat = min((bcat_counts[c["slug"]], c["slug"]) for c in blog_cats)
    print(f"Minimum indexed articles in a blogCategory: {min_bcat[0]} ({min_bcat[1]})")


if __name__ == "__main__":
    main()
