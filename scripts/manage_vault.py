#!/usr/bin/env python3
"""
Inspect or manage the SEO article drip-feed vault in src/data/articles.json.

Usage:
  python3 scripts/manage_vault.py status
  python3 scripts/manage_vault.py status --as-of 2027-02-28
  python3 scripts/manage_vault.py release --count 5
"""

import argparse
import collections
import datetime
import json
import os
from typing import Any

BASE_DIR = "/Users/charlie/Documents/Google Antigravity/fuxion.site"
ARTICLES_PATH = os.path.join(BASE_DIR, "src", "data", "articles.json")


def is_published(art: dict[str, Any], as_of: str) -> bool:
    st = art.get("seoStatus", "indexed")
    if st == "indexed":
        return True
    if st == "vault" and art.get("releaseAt"):
        return as_of >= art["releaseAt"]
    return False


def main() -> None:
    parser = argparse.ArgumentParser(description="Inspect or drip-release articles from the SEO vault.")
    sub = parser.add_subparsers(dest="cmd", required=True)

    st_p = sub.add_parser("status", help="Show active, scheduled, quarantined, and redirected counts")
    st_p.add_argument(
        "--as-of",
        default=datetime.date.today().isoformat(),
        help="Evaluate active counts as of YYYY-MM-DD (default: today)",
    )

    rel = sub.add_parser("release", help="Manually promote next N scheduled vault articles to indexed immediately")
    rel.add_argument("--count", type=int, default=5, help="Number of vault articles to release (default: 5)")
    args = parser.parse_args()

    with open(ARTICLES_PATH, encoding="utf-8") as f:
        articles: list[dict[str, Any]] = json.load(f)

    if args.cmd == "status":
        as_of = args.as_of
        active = [a for a in articles if is_published(a, as_of)]
        day1_indexed = [a for a in articles if a.get("seoStatus", "indexed") == "indexed"]
        unlocked_from_vault = [
            a for a in articles if a.get("seoStatus") == "vault" and a.get("releaseAt") and as_of >= a["releaseAt"]
        ]
        pending_scheduled = sorted(
            [a for a in articles if a.get("seoStatus") == "vault" and a.get("releaseAt") and as_of < a["releaseAt"]],
            key=lambda a: (a["releaseAt"], a.get("id", 0)),
        )
        quarantined = [a for a in articles if a.get("seoStatus") == "vault" and not a.get("releaseAt")]
        redirected = [a for a in articles if a.get("seoStatus") == "redirect"]

        print(f"=== SEO VAULT STATUS (as of {as_of}) ===")
        print(f"Total articles in repo:        {len(articles)}")
        print(f"  Active & indexable now:      {len(active)} ({len(day1_indexed)} Day-1 + {len(unlocked_from_vault)} unlocked from vault)")
        print(f"  Scheduled in drip calendar:  {len(pending_scheduled)}")
        print(f"  Permanent YMYL quarantine:   {len(quarantined)} (noindex)")
        print(f"  Permanent redirects (301):   {len(redirected)}")

        if pending_scheduled:
            by_month = collections.Counter(a["releaseAt"][:7] for a in pending_scheduled)
            print("\nUpcoming monthly schedule (first 8 months):")
            for ym in sorted(by_month.keys())[:8]:
                print(f"  {ym}: +{by_month[ym]} articles")
            print("\nNext 8 scheduled releases:")
            for a in pending_scheduled[:8]:
                print(f"  {a['releaseAt']} | [{a.get('primaryProductSlug')}] /blog/{a['slug']}/")
        return

    if args.cmd == "release":
        today = datetime.date.today().isoformat()
        pending = sorted(
            [a for a in articles if a.get("seoStatus") == "vault" and a.get("releaseAt") and today < a["releaseAt"]],
            key=lambda a: (a["releaseAt"], a.get("id", 0)),
        )
        n = max(0, min(args.count, len(pending)))
        promoted = pending[:n]
        for a in promoted:
            a["seoStatus"] = "indexed"
            a.pop("releaseAt", None)
            a["publishedAt"] = today
            a["updatedAt"] = today
        with open(ARTICLES_PATH, "w", encoding="utf-8") as f:
            json.dump(articles, f, ensure_ascii=False, indent=2)
        print(f"Manually promoted {len(promoted)} articles to indexed (date={today}):")
        for a in promoted:
            print(f"  + /blog/{a['slug']}/ ({a['title'][:70]})")


if __name__ == "__main__":
    main()
