"""Generate js/menu.js and menu.json from menu.yaml and recherche.yaml.

Usage:
    python scripts/build_menu.py           # write the generated files
    python scripts/build_menu.py --check   # fail if they are out of date
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "menu.yaml"
SEARCH_SOURCE = ROOT / "recherche.yaml"
COMPONENT = ROOT / "src" / "arc-menu.js"
SEARCH_COMPONENT = ROOT / "src" / "arc-recherche.js"
TARGET_JS = ROOT / "js" / "menu.js"
TARGET_JSON = ROOT / "menu.json"

VALID_ID = re.compile(r"^[a-z][a-z0-9-]*$")
# A synonym is one plain word: lowercase letters and digits, no accent
VALID_WORD = re.compile(r"^[a-z0-9]+$")
STYLES = {"bouton"}
JS_HEADER = (
    "/*\n"
    " * Menu commun - Compagnie d'archers de Pontoise\n"
    " * GENERATED FILE: edit menu.yaml, recherche.yaml or src/,"
    " then run scripts/build_menu.py\n"
    " */\n"
)


class MenuError(ValueError):
    """Invalid menu.yaml."""


def _text(value: object, where: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise MenuError(f"{where}: expected a non-empty string")
    return value.strip()


def _url(value: object, where: str) -> str:
    url = _text(value, where)
    if not url.startswith("https://"):
        raise MenuError(f"{where}: links must use https:// ({url})")
    return url


def load(source: Path) -> dict:
    """Load, validate and normalise the menu."""
    data = yaml.safe_load(source.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise MenuError("menu.yaml: expected a mapping")
    entries = data.get("entrees")
    if not isinstance(entries, list) or not entries:
        raise MenuError("menu.yaml: 'entrees' must be a non-empty list")

    menu = {"libelle": _text(data.get("libelle"), "libelle"), "entrees": []}
    seen: set[str] = set()
    for index, raw in enumerate(entries):
        where = f"entrees[{index}]"
        if not isinstance(raw, dict):
            raise MenuError(f"{where}: expected a mapping")
        entry_id = _text(raw.get("id"), f"{where}.id")
        if not VALID_ID.match(entry_id) or entry_id in seen:
            raise MenuError(f"{where}.id: invalid or duplicate id {entry_id!r}")
        seen.add(entry_id)
        entry = {"id": entry_id, "libelle": _text(raw.get("libelle"), f"{where}.libelle")}

        has_link, has_links = "lien" in raw, "liens" in raw
        if has_link == has_links:
            raise MenuError(f"{where}: needs exactly one of 'lien' or 'liens'")
        if has_link:
            entry["lien"] = _url(raw["lien"], f"{where}.lien")
        else:
            links = raw["liens"]
            if not isinstance(links, list) or not links:
                raise MenuError(f"{where}.liens: must be a non-empty list")
            entry["liens"] = []
            for sub_index, link in enumerate(links):
                sub = f"{where}.liens[{sub_index}]"
                if not isinstance(link, dict):
                    raise MenuError(f"{sub}: expected a mapping")
                item = {
                    "libelle": _text(link.get("libelle"), f"{sub}.libelle"),
                    "lien": _url(link.get("lien"), f"{sub}.lien"),
                }
                if "description" in link:
                    item["description"] = _text(link["description"], f"{sub}.description")
                entry["liens"].append(item)
            if "origine" in raw:
                entry["origine"] = _text(raw["origine"], f"{where}.origine")

        if "style" in raw:
            style = _text(raw["style"], f"{where}.style")
            if style not in STYLES or not has_link:
                raise MenuError(f"{where}.style: unknown style or not a direct link")
            entry["style"] = style

        unknown = set(raw) - {"id", "libelle", "lien", "liens", "origine", "style"}
        if unknown:
            raise MenuError(f"{where}: unknown keys {sorted(unknown)}")
        menu["entrees"].append(entry)
    return menu


def load_search(source: Path) -> dict:
    """Load and validate the shared search settings."""
    data = yaml.safe_load(source.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise MenuError("recherche.yaml: expected a mapping")
    unknown = set(data) - {"index", "synonymes"}
    if unknown:
        raise MenuError(f"recherche.yaml: unknown keys {sorted(unknown)}")
    indexes = data.get("index")
    if not isinstance(indexes, list) or not indexes:
        raise MenuError("recherche.yaml: 'index' must be a non-empty list")
    search = {"index": [_url(url, f"index[{i}]") for i, url in enumerate(indexes)], "synonymes": []}
    groups = data.get("synonymes") or []
    if not isinstance(groups, list):
        raise MenuError("recherche.yaml: 'synonymes' must be a list")
    seen: set[str] = set()
    for index, group in enumerate(groups):
        where = f"synonymes[{index}]"
        if not isinstance(group, list) or len(group) < 2:
            raise MenuError(f"{where}: expected a list of at least two words")
        words = [str(word) for word in group]
        for word in words:
            if not VALID_WORD.match(word) or word in seen:
                raise MenuError(f"{where}: invalid or repeated word {word!r}")
            seen.add(word)
        search["synonymes"].append(words)
    return search


def render_json(menu: dict) -> str:
    return json.dumps(menu, ensure_ascii=False, indent=2) + "\n"


def _module(name: str, data: dict, component: str) -> str:
    """One component in its own scope, with its data as a constant."""
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    # "</" can never close a <script> element, even if the file is inlined
    text = text.replace("</", "<\\/")
    return f'(() => {{\n"use strict";\nconst {name} = {text};\n\n{component.rstrip()}\n}})();\n'


def render_js(menu: dict, component: str, search: dict, search_component: str) -> str:
    return (
        JS_HEADER
        + _module("ARC_MENU", menu, component)
        + _module("ARC_RECHERCHE", search, search_component)
    )


def main() -> int:
    """Entry point."""
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="only verify the generated files")
    args = parser.parse_args()

    menu = load(SOURCE)
    search = load_search(SEARCH_SOURCE)
    outputs = {
        TARGET_JSON: render_json(menu),
        TARGET_JS: render_js(
            menu,
            COMPONENT.read_text(encoding="utf-8"),
            search,
            SEARCH_COMPONENT.read_text(encoding="utf-8"),
        ),
    }
    if args.check:
        stale = [
            path.relative_to(ROOT)
            for path, content in outputs.items()
            if not path.exists() or path.read_text(encoding="utf-8") != content
        ]
        for path in stale:
            print(f"{path} is out of date, run scripts/build_menu.py")
        return 1 if stale else 0

    for path, content in outputs.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
        print(f"{path.relative_to(ROOT)} written")
    return 0


if __name__ == "__main__":
    sys.exit(main())
