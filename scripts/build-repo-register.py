#!/usr/bin/env python3
"""Rejestr repozytoriów. Analiza tylko tego, co jest w załącznikach."""

from __future__ import annotations

import hashlib
import json
import re
import zipfile
from pathlib import Path

OUT = Path("/workspace/obsidian-nexus/repositories")
SPIS = "SPIS_TRESCI.md"
AUD = Path("/workspace/attachments/10_Audyty_i_raporty.zip")
ETER = Path("/workspace/attachments/08_Eterion.zip")

MAIN = [
    ("nexus-os-rb007", "28e9f3d", "Spis nazywa to produkcją z 24.11. Commit nie znaczy, że proces żył."),
    ("nexus-os-dojrzaly", "92fce0b", "Spis nazywa to dokiem dojrzałym. Zgodne z audytem 24.11 jako etykieta, nie jako pomiar procesu."),
    ("nexus-os", "12b8ac0", "Spis podaje HEAD. Drzewa tu nie ma."),
    ("nexus-bridge", "UNKNOWN", "Nazwa ze spisu. Fragment w audycie nie jest tym drzewem, dopóki nie ma wspólnego commita."),
    ("telegram-boty", "UNKNOWN", "Nazwa ze spisu."),
    ("telegram-control-center", "UNKNOWN", "Nazwa ze spisu."),
    ("nexus-family-src", "UNKNOWN", "Nazwa ze spisu."),
    ("nxl-communicator-src", "UNKNOWN", "Nazwa ze spisu."),
    ("komunikator-src", "UNKNOWN", "Nazwa ze spisu."),
    ("interior-src", "UNKNOWN", "Nazwa ze spisu."),
    ("neural-link", "UNKNOWN", "Nazwa ze spisu."),
    ("kronos-core", "UNKNOWN", "Nazwa ze spisu."),
    ("kronos-cloud", "UNKNOWN", "Nazwa ze spisu."),
    ("kronos-warstwa-testowa", "UNKNOWN", "Nazwa ze spisu."),
    ("eterniverse-os-v73", "UNKNOWN", "Nazwa ze spisu."),
    ("kaisa-online-nxl", "UNKNOWN", "Nazwa ze spisu. Paczka KAISA-ONLINE nie jest automatycznie tym drzewem."),
    ("kaisa-online-e3", "UNKNOWN", "Nazwa ze spisu."),
    ("nexus-revolution", "UNKNOWN", "Nazwa ze spisu."),
    ("nexus-key-hardened", "UNKNOWN", "Nazwa ze spisu."),
    ("nexus-key-src", "UNKNOWN", "Nazwa ze spisu."),
    ("nexus-daschbords", "UNKNOWN", "Nazwa ze spisu."),
]

WORKING = [
    "nexus-os-bodyguard", "nexus-os-budzet", "nexus-os-bypass-tests", "nexus-os-dane-prywatne",
    "nexus-os-decision-db", "nexus-os-gate", "nexus-os-integracja", "nexus-os-media",
    "nexus-os-naprawa", "nexus-os-nxl", "nexus-os-poprawki", "nexus-os-rejestr",
    "nexus-os-sectests", "nexus-os-snapshot", "nexus-os-uszczelnienia", "nexus-os-vercel",
    "nexus-os-wattpad", "nexus-os-backup-20261006-121831", "kowal-manifest", "kowal-plan-v1",
    "kowal-plan-v1-argus", "kowal-karta-inka", "nexus-clean-snapshot", "nexus-desktop-weryfikacja",
    "nexus-scratch-weryfikacja", "nexus-integracja", "nexus-kaisa-naprawy", "nexus-rfc02-wdrozenie",
    "nexus-rodzina-agenci", "nxl-integracja", "nxl-audyt", "nxl-v11-etykiety", "nxl-v11-poprawki",
    "argus-audyt-testy", "argus-audyt-testy-decision", "argus-asercje-decision",
]

FN = re.compile(r"(?:async\s+)?function\s+([A-Za-z_][A-Za-z0-9_]*)")
REQ = re.compile(r"require\(\s*['\"]([^'\"]+)['\"]\s*\)")
ROUTE = re.compile(r"\.(?:command|on)\(\s*['\"]([^'\"]+)")


def hid(kind: str, key: str) -> str:
    return "NX-" + kind + "-" + hashlib.sha256(key.encode()).hexdigest()[:12]


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    nodes = []
    rels = []

    def add(node: dict) -> str:
        nodes.append(node)
        return node["id"]

    root = add({
        "id": hid("LVL", "repo-root"),
        "level": 1,
        "name": "Drzewa kodu",
        "type": "SYSTEM",
        "status": "SOURCE_REGISTERED",
        "analysis": "PENDING",
        "evidence": SPIS,
        "notes": "Poziom systemów. Brak drzewa nie jest analizą drzewa.",
    })

    def repo_node(name: str, group: str, commit: str, note: str) -> str:
        nid = add({
            "id": hid("REPO", name),
            "level": 2,
            "name": name,
            "type": "REPOSITORY",
            "parent": root,
            "group": group,
            "commit": commit,
            "status": "SOURCE_NOT_COPIED",
            "on_box": "REPORTED_NOT_VERIFIED",
            "analysis": "PENDING",
            "evidence": SPIS,
            "notes": note,
        })
        rels.append({
            "from": root, "to": nid, "type": "CONTAINS",
            "evidence": SPIS, "status": "REPORTED",
        })
        return nid

    for name, commit, note in MAIN:
        repo_node(name, "SPIS_07", commit, note + " Plików tego repozytorium w załącznikach: 0.")
    for name in WORKING:
        repo_node(
            name, "DRZEWO_ROBOCZE", "UNKNOWN",
            "Protokół mówi, że drzewo jest na boxie i nie zostało skopiowane. Obecności na boxie nie sprawdzałem. W załącznikach go nie ma.",
        )

    # Fragment mostu
    bridge_root = add({
        "id": hid("FRAG", "audit-bridge"),
        "level": 2,
        "name": "Fragment mostu z audytu 24.11",
        "type": "FRAGMENT",
        "parent": root,
        "commit": "UNKNOWN",
        "status": "SOURCE_PRESENT",
        "analysis": "PARTIAL",
        "evidence": "10_Audyty_i_raporty.zip audyt-nexus-2026-11-24/bridge",
        "notes": "To nie jest repozytorium nexus-bridge ani telegram-boty. Nie ma tu gita. README fragmentu mówi o procesie nexus-telegram-boty. Tożsamości z drzewem ze spisu nie dowodzę.",
    })
    rels.append({"from": root, "to": bridge_root, "type": "CONTAINS", "evidence": "10_Audyty", "status": "OBSERVED"})
    rels.append({
        "from": hid("REPO", "nexus-bridge"), "to": bridge_root, "type": "NOT_EQUATED",
        "evidence": "brak wspólnego commita", "status": "OBSERVED",
    })

    prefix = "10_Audyty_i_raporty/audyt-nexus-2026-11-24/bridge/"
    with zipfile.ZipFile(AUD) as zf:
        infos = [i for i in zf.infolist() if i.filename.startswith(prefix) and not i.is_dir()]
        for info in infos:
            rel_path = info.filename[len(prefix):]
            parent = bridge_root
            folder = str(Path(rel_path).parent)
            if folder != ".":
                parent = hid("DIR", "bridge:" + folder)
                if not any(n["id"] == parent for n in nodes):
                    add({
                        "id": parent, "level": 3, "name": folder, "type": "DIRECTORY",
                        "parent": bridge_root, "status": "SOURCE_PRESENT", "analysis": "PARTIAL",
                        "evidence": info.filename, "notes": "Katalog fragmentu.",
                    })
                    rels.append({"from": bridge_root, "to": parent, "type": "CONTAINS", "evidence": prefix, "status": "OBSERVED"})
            data = zf.read(info)
            fid = add({
                "id": hid("FILE", info.filename),
                "level": 4,
                "name": Path(rel_path).name,
                "type": "FILE",
                "parent": parent,
                "path": rel_path,
                "sha256": sha(data),
                "bytes": info.file_size,
                "status": "SOURCE_PRESENT",
                "analysis": "HASHED" if not rel_path.endswith(".js") else "PARTIAL",
                "evidence": info.filename,
                "notes": "Treść nie kopiowana do karty. Suma jest dowodem pliku.",
            })
            rels.append({"from": parent, "to": fid, "type": "CONTAINS", "evidence": rel_path, "status": "OBSERVED"})
            if rel_path.endswith(".js") and "package-lock" not in rel_path:
                text = data.decode("utf-8", "replace")
                for name in sorted(set(FN.findall(text))):
                    fn_id = add({
                        "id": hid("FN", info.filename + ":" + name),
                        "level": 6, "name": name, "type": "FUNCTION", "parent": fid,
                        "status": "SOURCE_PRESENT", "analysis": "NAME_ONLY",
                        "evidence": rel_path, "notes": "Nazwa. Ciała nie kopiowano.",
                    })
                    rels.append({"from": fid, "to": fn_id, "type": "DECLARES", "evidence": rel_path, "status": "OBSERVED"})
                for spec in sorted(set(REQ.findall(text))):
                    if spec.startswith("."):
                        target = (Path(rel_path).parent / spec).as_posix()
                        rels.append({
                            "from": fid, "to": hid("FILE", prefix + target + ".js") if not target.endswith(".js") else hid("FILE", prefix + target),
                            "type": "IMPORTS", "evidence": rel_path + " -> " + spec, "status": "INFERRED",
                        })
                        continue
                    dep_id = hid("DEP", spec)
                    if not any(n["id"] == dep_id for n in nodes):
                        add({
                            "id": dep_id, "level": 2, "name": spec, "type": "PACKAGE",
                            "parent": bridge_root, "status": "SOURCE_PRESENT", "analysis": "IMPORT_ONLY",
                            "evidence": rel_path, "notes": "Nazwa z require. Wersji z locka nie rozstrzygam.",
                        })
                    rels.append({"from": fid, "to": dep_id, "type": "DEPENDS_ON", "evidence": rel_path, "status": "OBSERVED"})
                for cmd in sorted(set(ROUTE.findall(text))):
                    rid = add({
                        "id": hid("ROUTE", rel_path + ":" + cmd),
                        "level": 5, "name": cmd, "type": "COMMAND", "parent": fid,
                        "status": "SOURCE_PRESENT", "analysis": "PARTIAL",
                        "evidence": rel_path, "notes": "Komenda lub zdarzenie bota. Nie jest trasą HTTP.",
                    })
                    rels.append({"from": fid, "to": rid, "type": "DECLARES", "evidence": rel_path, "status": "OBSERVED"})

    # Name collision
    bnb = add({
        "id": hid("FRAG", "bnb-nexus-os"),
        "level": 2,
        "name": "Teczka nexus-os wewnątrz analizy BNB",
        "type": "FRAGMENT",
        "parent": root,
        "commit": "UNKNOWN",
        "status": "SOURCE_PRESENT",
        "analysis": "LISTED_NOT_EQUATED",
        "evidence": "08_Eterion/analizy/bnb-analiza/src/nexus-os/",
        "notes": "Ta sama nazwa co repozytorium ze spisu. Brak dowodu, że to HEAD 12b8ac0. Nie łączę.",
    })
    rels.append({"from": root, "to": bnb, "type": "CONTAINS", "evidence": "08_Eterion.zip", "status": "OBSERVED"})
    rels.append({
        "from": hid("REPO", "nexus-os"), "to": bnb, "type": "NOT_EQUATED",
        "evidence": "brak commita 12b8ac0 w tej teczce", "status": "OBSERVED",
    })
    bnb_prefix = "08_Eterion/analizy/bnb-analiza/src/nexus-os/"
    with zipfile.ZipFile(ETER) as zf:
        for info in zf.infolist():
            if not info.filename.startswith(bnb_prefix) or info.is_dir():
                continue
            rel_path = info.filename[len(bnb_prefix):]
            fid = add({
                "id": hid("FILE", info.filename),
                "level": 4, "name": Path(rel_path).name or rel_path, "type": "FILE",
                "parent": bnb, "path": rel_path, "sha256": sha(zf.read(info)),
                "bytes": info.file_size, "status": "SOURCE_PRESENT", "analysis": "HASHED",
                "evidence": info.filename, "notes": "Plik obcej teczki. Treść nie kopiowana.",
            })
            rels.append({"from": bnb, "to": fid, "type": "CONTAINS", "evidence": rel_path, "status": "OBSERVED"})

    # control server fact
    sec = add({
        "id": hid("SEC", "bridge-loopback"),
        "level": 5, "name": "Nasłuch mostu na pętli", "type": "SECURITY",
        "parent": bridge_root, "status": "OBSERVED", "analysis": "PARTIAL",
        "evidence": "bridge/src/control-server.js",
        "notes": "W tym pliku listen jest na 127.0.0.1. Tablicy tras HTTP ten skaner nie wyciągnął. Sekretów nie zapisuję.",
    })
    rels.append({"from": bridge_root, "to": sec, "type": "HAS_RISK", "evidence": "control-server.js", "status": "OBSERVED"})

    ids = {n["id"] for n in nodes}
    rels = [r for r in rels if r["from"] in ids and (r["to"] in ids or r["type"] != "IMPORTS")]
    rels = [r for r in rels if r["to"] in ids]

    (OUT / "code-nodes.jsonl").write_text("\n".join(json.dumps(n, ensure_ascii=False) for n in nodes) + "\n", encoding="utf-8")
    (OUT / "code-relations.jsonl").write_text("\n".join(json.dumps(r, ensure_ascii=False) for r in rels) + "\n", encoding="utf-8")

    repos = [n for n in nodes if n["type"] == "REPOSITORY"]
    pending = [n for n in repos if n["analysis"] == "PENDING"]
    files = [n for n in nodes if n["type"] == "FILE"]
    fns = [n for n in nodes if n["type"] == "FUNCTION"]
    cmds = [n for n in nodes if n["type"] == "COMMAND"]

    index = ["# REPOSITORY MASTER INDEX", "", f"Repozytoria zarejestrowane: {len(repos)}.", f"Z nich nie skopiowane i nie analizowane: {len(pending)}.", ""]
    for n in repos:
        index.append(f"- {n['name']} · commit {n['commit']} · {n['status']} · analiza {n['analysis']}")
    (OUT / "REPOSITORY-MASTER-INDEX.md").write_text("\n".join(index) + "\n", encoding="utf-8")

    (OUT / "UNANALYZED-SOURCE-REGISTER.md").write_text(
        "# UNANALYZED SOURCE REGISTER\n\n"
        "Te węzły nie były analizowane. Lista nazw nie jest drzewem plików.\n\n"
        + "\n".join(f"- {n['name']} · {n['group']} · on_box {n['on_box']}" for n in pending)
        + "\n",
        encoding="utf-8",
    )

    (OUT / "VERSION-DIFFERENCE-MAP.md").write_text(
        "# VERSION DIFFERENCE MAP\n\n"
        "Porównania plików, funkcji i API między drzewami **nie wykonano**.\n"
        "Powód: drzew nie ma w załącznikach. Najnowszy commit nie jest uznany za produkcję.\n\n"
        "| Drzewo | Identyfikator ze spisu | Pliki w ręku | Diff |\n|---|---|---|---|\n"
        "| nexus-os-rb007 | 28e9f3d | 0 | NOT PERFORMED |\n"
        "| nexus-os-dojrzaly | 92fce0b | 0 | NOT PERFORMED |\n"
        "| nexus-os | 12b8ac0 | 0 | NOT PERFORMED |\n"
        "| Teczka BNB o nazwie nexus-os | brak | "
        + str(sum(1 for n in files if n["parent"] == bnb))
        + " | NOT EQUATED |\n",
        encoding="utf-8",
    )

    (OUT / "SOURCE-TREE-ATLAS.md").write_text(
        "# SOURCE TREE ATLAS\n\n"
        "Poziom 0 to istniejący skarbiec. Poziom 1 to ten rejestr.\n"
        "Poziom 2: 57 nazw bez plików oraz dwa fragmenty, które naprawdę leżą w zipach.\n"
        "Poziom 3–6 istnieje tylko dla fragmentu mostu i listy plików teczki BNB.\n"
        "Poziom 7 (pola i rekordy) oraz pełny poziom 8 (historia zmian) — nie powstały, bo nie ma gita tych drzew.\n\n"
        f"- Pliki zsumowane: {len(files)}\n"
        f"- Nazwy funkcji: {len(fns)}\n"
        f"- Komendy bota: {len(cmds)}\n",
        encoding="utf-8",
    )

    (OUT / "DEPENDENCY-GRAPH.md").write_text(
        "# DEPENDENCY GRAPH\n\n"
        "Krawędź DEPENDS_ON jest tylko tam, gdzie plik fragmentu ma require pakietu zewnętrznego.\n"
        "Krawędź NOT_EQUATED łączy nazwę ze spisu z fragmentem o podobnej nazwie. To dowód braku utożsamienia, nie pochodzenie.\n"
        "Nie ma relacji COPIED_FROM ani DERIVED_FROM. Brak wspólnego commita.\n\n"
        "Relacje: `code-relations.jsonl`.\n",
        encoding="utf-8",
    )

    api_lines = ["# API RELATION MAP", "", "Komendy znalezione w fragmentcie mostu. Trasy HTTP panelu nie zostały wyciągnięte (inny styl zapisu).", ""]
    for n in cmds:
        api_lines.append(f"- {n['name']} · {n['evidence']}")
    (OUT / "API-RELATION-MAP.md").write_text("\n".join(api_lines) + "\n", encoding="utf-8")

    fn_lines = ["# FUNCTION RELATION MAP", "", "Tylko nazwy z fragmentu mostu. Ciała nie kopiowane. Innych repozytoriów nie ma.", ""]
    for n in fns:
        fn_lines.append(f"- {n['name']} · {n['evidence']}")
    (OUT / "FUNCTION-RELATION-MAP.md").write_text("\n".join(fn_lines) + "\n", encoding="utf-8")

    (OUT / "SECURITY-REGISTER.md").write_text(
        "# SECURITY NODE REGISTER\n\n"
        "- Fragment mostu: nasłuch w control-server.js na 127.0.0.1. Wartości sekretów nie czytano i nie zapisano.\n"
        "- Skrypt scripts/secret-scan.js jest w fragmentcie. Nie był uruchamiany.\n"
        "- Drzew ze spisu nie skanowano, bo ich nie ma.\n"
        "- Spis sam mówi, że sekrety zostały wycięte ze zrzutu. Tego zrzutu poza indeksem i laboratorium Riemanna tu nie ma.\n",
        encoding="utf-8",
    )

    (OUT / "PROVENANCE.md").write_text(
        "# SOURCE PROVENANCE REGISTER\n\n"
        "| Źródło | Co daje | Czego nie daje |\n|---|---|---|\n"
        "| SPIS_TRESCI.md, 25.11.2026 23:21 | Nazwy 21 drzew i trzy commity | Plików, diffu, dowodu że proces żył |\n"
        "| Protokół drzew roboczych | 36 nazw, twierdzenie że są na boxie | Sprawdzenia boxa |\n"
        "| 10_Audyty, katalog bridge |  pliki, sumy, nazwy funkcji, komendy | Gita i tożsamości z repozytorium |\n"
        "| 08_Eterion, teczka bnb-analiza/src/nexus-os | Pliki i sumy | Utożsamienia z HEAD 12b8ac0 |\n",
        encoding="utf-8",
    )

    print("repos", len(repos), "pending", len(pending), "files", len(files), "fn", len(fns), "cmd", len(cmds), "rels", len(rels))


if __name__ == "__main__":
    main()
