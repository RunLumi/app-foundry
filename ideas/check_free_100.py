"""Validate the free alternatives intake against local catalogs without network access."""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def records(path):
    with (ROOT / path).open(encoding="utf-8", newline="") as stream:
        return list(csv.DictReader(stream))


def main():
    rows = records("ideas/free-100.csv")
    index = (ROOT / "ideas/free-100.md").read_text(encoding="utf-8")
    refs = {r["id"] for r in records("ideas/mobile-500.csv")}
    refs.update("Q" + r["rank"] for r in records("docs/ideas/top-250.csv"))
    refs.update("AF-" + r["id"] for r in json.loads(
        (ROOT / "docs/ideas/ideas.json").read_text(encoding="utf-8"))["ideas"])
    refs.update(json.loads((ROOT / "package-lock.json").read_text(encoding="utf-8"))["packages"])
    assert {r["id"] for r in rows} == {f"FREE-{n:03}" for n in range(1, 101)}
    assert len(rows) == len({r["title"] for r in rows}) == 100
    store_ids = set()
    for row in rows:
        key = row["id"]
        assert None not in row and all(row.values()), key
        assert row["wave"] in {"1", "2", "3"} and row["size"] in {"S", "M"}, key
        assert row["model"] in {"period", "IAP", "permanent IAP", "download"}, key
        assert re.search(r"\$\d+\.\d{2}$", row["offer"]), key
        match = re.fullmatch(r"https://apps\.apple\.com/us/app/[^/]+/id(\d+)", row["url"])
        assert match and match[1] not in store_ids, key
        store_ids.add(match[1])
        links = row["links"].split()
        assert links == ["-"] or set(links) <= refs, (key, set(links) - refs)
        route = "extend" if "apps/" in row["links"] else "screen" if links == ["-"] else "compare"
        assert route == row["route"], key
        lines = [line for line in index.split("## Build index", 1)[1].splitlines() if line.startswith(f"| {key} |")]
        assert len(lines) == 1 and all(row[k] in lines[0] for k in ("title", "scope", "url", "offer")), key
    print(f"{len(rows)} workflows, {len(store_ids)} distinct Apple IDs, references and index verified")


if __name__ == "__main__":
    main()
