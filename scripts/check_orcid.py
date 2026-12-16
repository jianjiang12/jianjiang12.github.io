"""Compare public ORCID works with the local bibliography without editing either."""

import json
from pathlib import Path
from urllib.request import Request, urlopen

import yaml


def compare(groups, papers, exclusions):
    listed = {
        paper[key].strip().lower()
        for paper in papers
        for key in ("doi", "preprintDoi", "correctionDoi")
        if paper.get(key)
    }
    excluded = {doi.strip().lower() for doi in exclusions}
    matched = skipped = 0
    pending = []
    for group in groups:
        ids = {
            item["external-id-value"].strip().lower()
            for item in group["external-ids"]["external-id"]
            if item["external-id-type"] == "doi"
            and item.get("external-id-relationship", "self") == "self"
        }
        if ids & listed:
            matched += 1
        elif ids & excluded:
            skipped += 1
        else:
            work = group["work-summary"][0]
            links = " ".join("https://doi.org/" + doi for doi in sorted(ids))
            pending.append((work["title"]["title"]["value"], links or "无 DOI，请到 ORCID 核实"))
    return matched, skipped, pending


def main():
    data = Path(__file__).resolve().parents[1] / "data"
    profile = yaml.safe_load((data / "profile.yaml").read_text(encoding="utf-8"))
    papers = yaml.safe_load((data / "publications.yaml").read_text(encoding="utf-8"))
    url = f"https://pub.orcid.org/v3.0/{profile['orcid']}/works"
    try:
        with urlopen(Request(url, headers={"Accept": "application/json"}), timeout=20) as response:
            groups = json.load(response)["group"]
    except (OSError, ValueError, KeyError) as error:
        raise SystemExit(f"未能读取 ORCID 公开记录，请稍后重试。{error}")
    matched, skipped, pending = compare(groups, papers, profile.get("orcidExclude", []))
    print(f"ORCID 公开记录 {len(groups)} 条，站内已关联 {matched} 条，"
          f"已排除 {skipped} 条，待核实 {len(pending)} 条。")
    for title, links in pending:
        print(f"• {title}\n  {links}")


if __name__ == "__main__":
    main()
