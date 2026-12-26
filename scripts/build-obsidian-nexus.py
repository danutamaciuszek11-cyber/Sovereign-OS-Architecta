#!/usr/bin/env python3
"""Mapa Obsidian Nexus. Karty i relacje, bez treści literackiej i bez sekretów."""

from __future__ import annotations

import hashlib
import io
import json
import re
import zipfile
from collections import defaultdict
from pathlib import Path

ROOT = Path("/workspace/obsidian-nexus")
WATT = Path("/workspace/attachments/wattpad-work.zip")
MED = Path("/workspace/attachments/medium-routine.zip")

BANNED = re.compile(r"niko(?:sia|siu|dem|s\b|ś)", re.I)
EMAIL = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
SECRET = re.compile(r"AIza[0-9A-Za-z_\-]{10,}|8f4d2c1a9e5b7f3d", re.I)

LITERARY_EXT = {".txt", ".pdf", ".md"}


def hid(kind: str, key: str) -> str:
    return "NX-" + kind + "-" + hashlib.sha256(key.encode()).hexdigest()[:12]


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def clean_title(value: str) -> str:
    value = value.replace("\n", " ").strip()
    if not value:
        return "UNKNOWN"
    if BANNED.search(value) or EMAIL.search(value) or SECRET.search(value):
        return "EXCLUDED"
    if len(value) > 140:
        return "EXCLUDED"
    return value


def yaml(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


nodes: list[dict] = []
rels: list[dict] = []
seen: set[str] = set()


def add_node(**kw) -> str:
    node = {
        "id": kw["id"],
        "name": kw.get("name") or kw["id"],
        "type": kw.get("type") or "UNKNOWN",
        "parent": kw.get("parent") or "",
        "source": kw.get("source") or "",
        "location": kw.get("location") or "",
        "created": kw.get("created") or "UNKNOWN",
        "modified": kw.get("modified") or "UNKNOWN",
        "version": kw.get("version") or "UNKNOWN",
        "status": kw.get("status") or "OBSERVED",
        "confidence": kw.get("confidence") or "OBSERVED",
        "owner": kw.get("owner") or "UNKNOWN",
        "admin": kw.get("admin") or "UNKNOWN",
        "permissions": kw.get("permissions") or "UNKNOWN",
        "publication": kw.get("publication") or "UNKNOWN",
        "ingestion": kw.get("ingestion") or "NOT_INGESTED",
        "integrity": kw.get("integrity") or "UNKNOWN",
        "notes": kw.get("notes") or "",
        "shelf": kw.get("shelf") or "",
    }
    if node["id"] in seen:
        return node["id"]
    seen.add(node["id"])
    nodes.append(node)
    return node["id"]


def link(src: str, dst: str, kind: str, source: str, status: str = "OBSERVED") -> None:
    rels.append({"from": src, "to": dst, "type": kind, "source": source, "status": status})


def shelf_of_watt(path: str) -> str:
    if path.startswith("wattpad-work/") or path.startswith("wattpad-pdf/"):
        return "WYCIAGI"
    if path.startswith("splatanie/"):
        return "SPLATANIE"
    if path.startswith("projekty/"):
        return "SWIAT-BINARNY"
    if path.startswith("WELIN/"):
        return "WELIN"
    if path.startswith("WENA/"):
        return "WENA"
    if path.startswith("WIESC/"):
        return "WIESC"
    return "WATT-INNE"


def shelf_of_med(path: str) -> str:
    head = path.split("/")[0]
    return {
        "nexus-media": "NEXUS-MEDIA",
        "kaisa-plan": "KAISA-PLAN",
        "kaisa-wattpad": "KAISA-WATTPAD",
        "materialy-robocze": "MATERIALY",
        "medium-routine": "MEDIUM-ROUTINE",
    }.get(head, "MEDIUM-INNE")


def zip_date(info: zipfile.ZipInfo) -> str:
    y, m, d, hh, mm, ss = info.date_time
    return f"{y:04d}-{m:02d}-{d:02d} {hh:02d}:{mm:02d}:{ss:02d}"


SHELVES = {}


def ensure_shelf(code: str, pack: str, note: str) -> str:
    if code in SHELVES:
        return SHELVES[code]
    nid = add_node(
        id=hid("SHELF", code),
        name=code,
        type="SHELF",
        parent=hid("ROOT", "OBSIDIAN-NEXUS"),
        source=pack,
        location=pack,
        status="OBSERVED",
        confidence="OBSERVED",
        publication="NOT_PUBLISHED",
        ingestion="NOT_INGESTED",
        notes=note,
        shelf=code,
    )
    SHELVES[code] = nid
    link(hid("ROOT", "OBSIDIAN-NEXUS"), nid, "CONTAINS", pack, "OBSERVED")
    return nid


def walk_zip(zip_path: Path, pack: str, shelf_fn) -> dict[str, str]:
    mapping: dict[str, str] = {}
    folders: dict[str, str] = {}
    with zipfile.ZipFile(zip_path) as zf:
        names = zf.namelist()
        dirs: set[str] = set()
        for name in names:
            parts = name.split("/")
            for i in range(1, len(parts)):
                dirs.add("/".join(parts[:i]) + "/")
        for folder in sorted(dirs):
            shelf = shelf_fn(folder)
            parent_path = "/".join(folder.rstrip("/").split("/")[:-1])
            parent_path = (parent_path + "/") if parent_path else ""
            parent = folders.get(parent_path) or ensure_shelf(
                shelf, pack, "Półka paczki. Nie jest Nexusa z audytu 24.11."
            )
            nid = add_node(
                id=hid("DIR", pack + ":" + folder),
                name=folder.rstrip("/").split("/")[-1],
                type="FOLDER",
                parent=parent,
                source=pack,
                location=folder,
                status="OBSERVED",
                confidence="OBSERVED",
                publication="NOT_PUBLISHED",
                ingestion="NOT_INGESTED",
                integrity="PATH_ONLY",
                shelf=shelf,
            )
            folders[folder] = nid
            mapping[folder] = nid
            link(parent, nid, "CONTAINS", pack, "OBSERVED")
        for info in zf.infolist():
            if info.is_dir():
                continue
            path = info.filename
            shelf = shelf_fn(path)
            parent_path = path.rsplit("/", 1)[0] + "/" if "/" in path else ""
            parent = folders.get(parent_path) or ensure_shelf(
                shelf, pack, "Półka paczki. Nie jest Nexusa z audytu 24.11."
            )
            data = zf.read(info)
            digest = sha(data)
            literary = Path(path).suffix.lower() in LITERARY_EXT and shelf in {
                "WYCIAGI",
                "SPLATANIE",
                "WELIN",
                "WENA",
                "WIESC",
                "KAISA-WATTPAD",
            }
            nid = add_node(
                id=hid("FILE", pack + ":" + path),
                name=path.split("/")[-1],
                type="FILE",
                parent=parent,
                source=pack,
                location=path,
                modified=zip_date(info),
                status="OBSERVED",
                confidence="OBSERVED",
                publication="NOT_PUBLISHED",
                ingestion="EXCLUDED" if literary else "NOT_INGESTED",
                integrity=digest,
                notes=f"rozmiar {info.file_size} B. Treść nie skopiowana.",
                shelf=shelf,
            )
            mapping[path] = nid
            link(parent, nid, "CONTAINS", pack, "OBSERVED")
    return mapping


def main() -> None:
    ROOT.mkdir(parents=True, exist_ok=True)
    root = add_node(
        id=hid("ROOT", "OBSIDIAN-NEXUS"),
        name="OBSIDIAN NEXUS",
        type="ATLAS",
        source="generator lokalny",
        location="/workspace/obsidian-nexus",
        created="2026-12-23",
        status="OBSERVED",
        confidence="OBSERVED",
        publication="NOT_PUBLISHED",
        ingestion="NOT_INGESTED",
        notes="Mapa. Nie właściciel treści. Nie NEXUS z audytu 24.11.",
        shelf="ATLAS",
    )

    watt_map = walk_zip(WATT, "wattpad-work.zip", shelf_of_watt)
    med_map = walk_zip(MED, "medium-routine.zip", shelf_of_med)

    # Decyzja 46 — granica
    d46 = add_node(
        id=hid("DEC", "d46"),
        name="Decyzja 46",
        type="DECISION",
        parent=root,
        source="atlas Kierunek, decyzja 46",
        location="src/lib/atlas/stan-2410.ts",
        status="CONFIRMED",
        confidence="CONFIRMED",
        publication="NOT_PUBLISHED",
        ingestion="NOT_INGESTED",
        notes="Gałąź nie wpuszczona. Imię dziecka nie wchodzi. Nie odtwarzać wyłączonych danych.",
        shelf="ATLAS",
    )
    link(root, d46, "CONTAINS", "atlas", "CONFIRMED")
    link(d46, SHELVES["WYCIAGI"], "BOUNDS", "decyzja 46", "CONFIRMED")

    excl = add_node(
        id=hid("EXCL", "dziecko"),
        name="Wyłączenie imienia dziecka",
        type="EXCLUSION",
        parent=d46,
        source="decyzja 46",
        status="EXCLUDED",
        confidence="CONFIRMED",
        publication="EXCLUDED",
        ingestion="EXCLUDED",
        notes="Pole istnieje jako granica. Wartość nie jest w atlasie.",
        shelf="ATLAS",
    )
    link(d46, excl, "EXCLUDES", "decyzja 46", "CONFIRMED")

    emails = add_node(
        id=hid("EXCL", "piec-adresow"),
        name="Pięć adresów poza atlasem",
        type="EXCLUSION",
        parent=SHELVES["SWIAT-BINARNY"],
        source="projekty/-wiat-Binarny-RAPORT.md §4.3",
        location="projekty/-wiat-Binarny/firestore.rules",
        status="EXCLUDED",
        confidence="REPORTED",
        publication="EXCLUDED",
        ingestion="EXCLUDED",
        notes="Raport mówi o pięciu adresach w regułach i w UserContext. Adresów nie ma w atlasie.",
        shelf="SWIAT-BINARNY",
    )
    link(SHELVES["SWIAT-BINARNY"], emails, "EXCLUDES", "raport 21.10", "REPORTED")

    # Bezpieczeństwo Świata Binarnego
    sec_items = [
        ("bind", "Nasłuch na wszystkich interfejsach", "server.ts słucha 0.0.0.0:3000. Nie uruchamiano."),
        ("bundle", "Klucz modelu w bundlu", "vite.config.ts wkleja klucz do przeglądarki. Wartości nie ma w atlasie."),
        ("state", "Publiczny odczyt stanu", "system/state allow read: if true."),
        ("help", "Publiczny odczyt próśb o pomoc", "help_requests allow read: if true."),
    ]
    for key, name, note in sec_items:
        nid = add_node(
            id=hid("SEC", key),
            name=name,
            type="SECURITY",
            parent=SHELVES["SWIAT-BINARNY"],
            source="projekty/-wiat-Binarny-RAPORT.md",
            status="REPORTED",
            confidence="REPORTED",
            publication="NOT_PUBLISHED",
            ingestion="NOT_INGESTED",
            notes=note,
            shelf="SWIAT-BINARNY",
        )
        link(SHELVES["SWIAT-BINARNY"], nid, "HAS_RISK", "raport 21.10", "REPORTED")

    imp = add_node(
        id=hid("IMPORT", "raport"),
        name="Raport importu 104 plików",
        type="REPORT",
        parent=SHELVES["SWIAT-BINARNY"],
        source="projekty/-wiat-Binarny-RAPORT.md §5",
        created="2026-10-21",
        status="REPORTED",
        confidence="REPORTED",
        notes="Raport mówi o wgraniu 104 plików. To nie jest pomiar dzisiejszej bazy.",
        shelf="SWIAT-BINARNY",
    )
    mask = add_node(
        id=hid("IMPORT", "maska"),
        name="Raport maskowania klucza",
        type="REPORT",
        parent=imp,
        source="projekty/-wiat-Binarny-RAPORT.md §5",
        status="REPORTED",
        confidence="REPORTED",
        notes="Raport mówi, że klucz w kopii bazy zastąpiono maską. Wartości nie odtwarzam.",
        shelf="SWIAT-BINARNY",
    )
    live = add_node(
        id=hid("IMPORT", "weryfikacja"),
        name="Weryfikacja aktualnego stanu bazy",
        type="VERIFICATION",
        parent=imp,
        source="brak odczytu bazy",
        status="NOT_VERIFIED",
        confidence="UNVERIFIED",
        notes="Baza nie była sprawdzana. Sukces importu nie jest potwierdzony.",
        shelf="SWIAT-BINARNY",
    )
    link(SHELVES["SWIAT-BINARNY"], imp, "REPORTED_IN", "raport 21.10", "REPORTED")
    link(imp, mask, "DESCRIBES", "raport 21.10", "REPORTED")
    link(imp, live, "AWAITING", "brak odczytu", "UNVERIFIED")

    commit = add_node(
        id=hid("VER", "e6c77556"),
        name="Commit main 10.08.2026",
        type="VERSION",
        parent=SHELVES["SWIAT-BINARNY"],
        source="raport 21.10 §2",
        created="2026-08-10",
        version="e6c77556a1eab587bcc4a905d351b932208469a6",
        status="REPORTED",
        confidence="REPORTED",
        notes="Skopiowano tylko main. Gałęzie cursor nie były pobrane.",
        shelf="SWIAT-BINARNY",
    )
    copy = add_node(
        id=hid("VER", "kopia-21-10"),
        name="Kopia odczytu 21.10.2026",
        type="VERSION",
        parent=commit,
        source="raport 21.10",
        created="2026-10-21",
        status="REPORTED",
        confidence="REPORTED",
        notes="104 pliki, SHA-1 blob zgodne z drzewem według raportu. Historii git w kopii nie ma.",
        shelf="SWIAT-BINARNY",
    )
    link(SHELVES["SWIAT-BINARNY"], commit, "HAS_VERSION", "raport 21.10", "REPORTED")
    link(commit, copy, "COPIED_AS", "raport 21.10", "REPORTED")

    # Trasy
    routes = [
        "/", "/sector/hospice", "/sector/entertainment", "/sector/tech-support", "/sector/school",
        "/sector/waiting-room", "/sector/digital-legacy", "/sector/interest-groups", "/sector/human-help",
        "/sector/evolution-lab", "/sector/hall-of-fame", "/sector/guardians", "/sector/fulfillment",
        "/sector/constitution", "/agent-portal", "/resource-exchange", "/sanctuary", "/sector/psycho-lab",
        "/eterniverse-gates", "/eterion-chronicles", "/architect-console", "/sector/scientist-lab",
        "/sector/security-hub", "/sector/proposal-board", "/analytics", "/chat", "/verify", "/archive",
        "/quests", "/sector/legal-hub", "/sector/kaisa-hub", "/sector/knowledge-base", "/abandoned-bridge",
        "/state-registry", "/eterniverse-builder", "/binary-mirror", "/nexus-cortex", "/nexus-treasury",
        "/nexus-life-incubator", "/nexus-mint", "/legacy-vault", "/nexus-governance", "/nexus-world-map",
        "/nexus-kids-sanctuary", "/nexus-veritas", "/reality-anchor", "/nexus-entertainment",
        "/legacy-will", "/sector/software-foundry", "/system-manifest", "/nexus-extensions",
        "/nexus-cortex-engine", "/sector/sato-dojo",
    ]
    app_id = watt_map.get("projekty/-wiat-Binarny/src/App.tsx", SHELVES["SWIAT-BINARNY"])
    for path in routes:
        nid = add_node(
            id=hid("ROUTE", path),
            name=path,
            type="ROUTE",
            parent=app_id,
            source="projekty/-wiat-Binarny/src/App.tsx",
            location=path,
            status="OBSERVED",
            confidence="OBSERVED",
            publication="NOT_PUBLISHED",
            ingestion="NOT_INGESTED",
            notes="Trasa w kodzie kopii. Nie oznacza działającej usługi.",
            shelf="SWIAT-BINARNY",
        )
        link(app_id, nid, "DECLARES", "App.tsx", "OBSERVED")

    # Funkcje: tylko nazwy, tylko drzewo Świata
    fn_re = re.compile(r"(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_][A-Za-z0-9_]*)|export\s+const\s+([A-Za-z_][A-Za-z0-9_]*)\s*=")
    with zipfile.ZipFile(WATT) as zf:
        for info in zf.infolist():
            path = info.filename
            if not path.startswith("projekty/-wiat-Binarny/") or not path.endswith((".ts", ".tsx")):
                continue
            if info.file_size > 400_000:
                continue
            text = zf.read(info).decode("utf-8", "replace")
            parent = watt_map[path]
            found = []
            for m in fn_re.finditer(text):
                name = m.group(1) or m.group(2)
                if name and name not in found:
                    found.append(name)
            for name in found:
                nid = add_node(
                    id=hid("FN", path + ":" + name),
                    name=name,
                    type="FUNCTION",
                    parent=parent,
                    source=path,
                    location=path,
                    status="OBSERVED",
                    confidence="OBSERVED",
                    publication="NOT_PUBLISHED",
                    ingestion="NOT_INGESTED",
                    notes="Nazwa z kodu. Ciała nie kopiowano.",
                    shelf="SWIAT-BINARNY",
                )
                link(parent, nid, "DECLARES", path, "OBSERVED")

    # 16 rekordów spisu
    with zipfile.ZipFile(WATT) as zf:
        stories = json.loads(zf.read("wattpad-work/parts_clean.json"))
    spis = watt_map["wattpad-work/parts_clean.json"]
    for story in stories:
        sid = str(story.get("storyId"))
        title = clean_title(str(story.get("storyTitle") or ""))
        story_node = add_node(
            id=hid("STORY", sid),
            name=title,
            type="RECORD",
            parent=spis,
            source="wattpad-work/parts_clean.json",
            location="storyId " + sid,
            status="OBSERVED",
            confidence="OBSERVED",
            publication="NOT_PUBLISHED",
            ingestion="EXCLUDED",
            notes="Pole storyPublished w pliku jest false. Nie zmieniam go. Opisu nie kopiowano.",
            shelf="WYCIAGI",
        )
        link(spis, story_node, "CONTAINS", "parts_clean.json", "OBSERVED")
        fields = {
            "storyId": sid,
            "storyTitle": title,
            "storyDescription": "EXCLUDED",
            "storyPublished": "false",
            "parts": str(len(story.get("parts") or [])),
        }
        for key, shown in fields.items():
            raw = story.get("parts") if key == "parts" else story.get(key)
            fid = add_node(
                id=hid("FIELD", sid + ":" + key),
                name=key,
                type="FIELD",
                parent=story_node,
                source="wattpad-work/parts_clean.json",
                location=sid + "." + key,
                status="OBSERVED",
                confidence="OBSERVED",
                publication="NOT_PUBLISHED",
                ingestion="EXCLUDED" if key in {"storyDescription", "storyTitle"} and shown == "EXCLUDED" or key == "storyDescription" else "NOT_INGESTED",
                integrity=sha(str(raw).encode()),
                notes="Wartość w karcie tylko gdy jest identyfikatorem, licznikiem albo flagą. Reszta wyłączona.",
                shelf="WYCIAGI",
                version=shown,
            )
            link(story_node, fid, "HAS_FIELD", "parts_clean.json", "OBSERVED")
        for part in story.get("parts") or []:
            pid = str(part.get("partId"))
            ptitle = clean_title(str(part.get("title") or ""))
            part_node = add_node(
                id=hid("PART", pid),
                name=ptitle,
                type="RECORD",
                parent=story_node,
                source="wattpad-work/parts_clean.json",
                location="partId " + pid,
                status="OBSERVED",
                confidence="OBSERVED",
                publication="NOT_PUBLISHED",
                ingestion="EXCLUDED",
                notes=f"draft={part.get('draft')}. znaków {part.get('textChars')}. Tekst nie skopiowany. PDF nie jest zgodą na publikację.",
                shelf="WYCIAGI",
            )
            link(story_node, part_node, "HAS_PART", "parts_clean.json", "OBSERVED")
            for key in ("partId", "title", "draft", "wordCountFromEditor", "textChars", "text", "source"):
                shown = "EXCLUDED" if key in {"title", "text"} else str(part.get(key))
                if key == "title":
                    shown = ptitle
                fid = add_node(
                    id=hid("FIELD", pid + ":" + key),
                    name=key,
                    type="FIELD",
                    parent=part_node,
                    source="wattpad-work/parts_clean.json",
                    location=pid + "." + key,
                    status="OBSERVED",
                    confidence="OBSERVED",
                    publication="NOT_PUBLISHED",
                    ingestion="EXCLUDED" if key in {"text", "title"} else "NOT_INGESTED",
                    integrity=sha(str(part.get(key)).encode()),
                    version=shown if key != "text" else "EXCLUDED",
                    notes="Pole text ma sumę, nie treść.",
                    shelf="WYCIAGI",
                )
                link(part_node, fid, "HAS_FIELD", "parts_clean.json", "OBSERVED")

    # Kronika i protokół — metadane, bez ciała
    kronika = add_node(
        id=hid("WORK", "kronika"),
        name="Kronika Splątania",
        type="WORK",
        parent=SHELVES["SPLATANIE"],
        source="splatanie/WYNIKI.md",
        location="wattpadBooks.ts id wp-kronika-splotania",
        created="2026-10-21",
        status="REPORTED",
        confidence="REPORTED",
        publication="NOT_PUBLISHED",
        ingestion="EXCLUDED",
        notes="Wyodrębnienie 21.10. Pełna treść zostaje w paczce.",
        shelf="SPLATANIE",
    )
    protokol = add_node(
        id=hid("WORK", "protokol"),
        name="Protokół Splątania",
        type="WORK",
        parent=SHELVES["SPLATANIE"],
        source="splatanie/WYNIKI.md",
        location="wattpadBooks.ts id wp-protokol-splatania",
        created="2026-10-21",
        status="REPORTED",
        confidence="REPORTED",
        publication="NOT_PUBLISHED",
        ingestion="EXCLUDED",
        notes="Wyodrębnienie 21.10. Pełna treść zostaje w paczce.",
        shelf="SPLATANIE",
    )
    book = watt_map.get("splatanie/nexusbook/src/data/wattpadBooks.ts")
    wyniki = watt_map.get("splatanie/WYNIKI.md")
    link(SHELVES["SPLATANIE"], kronika, "CONTAINS", "WYNIKI.md", "REPORTED")
    link(SHELVES["SPLATANIE"], protokol, "CONTAINS", "WYNIKI.md", "REPORTED")
    if book and wyniki:
        link(book, wyniki, "EXTRACTED_TO", "WYNIKI.md nagłówek 21.10", "REPORTED")
        link(book, kronika, "SOURCE_OF", "WYNIKI.md", "REPORTED")
        link(book, protokol, "SOURCE_OF", "WYNIKI.md", "REPORTED")

    # Tom I, PSYCHE, Breath
    tom = add_node(
        id=hid("WORK", "tom-i-en"),
        name="Eteriony Tom I, szkic EN",
        type="WORK",
        parent=SHELVES["WELIN"],
        source="WELIN/WELIN_ETERIONY_REVIEW.md",
        created="2026-11-12",
        status="PROPOSED",
        confidence="REPORTED",
        publication="NOT_PUBLISHED",
        ingestion="EXCLUDED",
        notes="12.11 na Royal Road tego tomu nie było. Termin 3.11 minął. Harmonogram jest propozycją, nie zatwierdzeniem.",
        shelf="WELIN",
    )
    link(SHELVES["WELIN"], tom, "CONTAINS", "WELIN_ETERIONY_REVIEW.md", "REPORTED")
    schedule = add_node(
        id=hid("DEC", "welin-rr-02"),
        name="Harmonogram Royal Road",
        type="DECISION",
        parent=tom,
        source="WELIN/WELIN_ROYAL_ROAD_SCHEDULE.md",
        created="2026-11-12",
        status="PROPOSED",
        confidence="REPORTED",
        publication="NOT_PUBLISHED",
        ingestion="NOT_INGESTED",
        notes="STATUS w pliku: READY_FOR_REVIEW / AWAITING_ARCHITECT. Nie jest zatwierdzonym harmonogramem.",
        shelf="WELIN",
    )
    link(tom, schedule, "HAS_PROPOSAL", "WELIN-RR-02", "PROPOSED")
    ready = "WELIN/eteriony-ready/"
    for path, nid in watt_map.items():
        if path.startswith(ready) and path.endswith(".md"):
            link(tom, nid, "HAS_DRAFT_FILE", "eteriony-ready", "OBSERVED")

    psyche = add_node(
        id=hid("WORK", "psyche"),
        name="PSYCHE: The First Gate",
        type="WORK",
        parent=SHELVES["WELIN"],
        source="WELIN/WELIN_ROYAL_ROAD_SCHEDULE.md",
        location="fiction/150395",
        status="REPORTED",
        confidence="REPORTED",
        publication="PUBLISHED",
        ingestion="EXCLUDED",
        notes="Raport Welina z 12.11: 6 rozdziałów EN. Tekstów tych rozdziałów w atlasie nie ma.",
        shelf="WELIN",
    )
    link(SHELVES["WELIN"], psyche, "CONTAINS", "harmonogram 12.11", "REPORTED")
    for label in (
        "Gate I, część 1",
        "Gate I, część 2",
        "GATE II CH. 1",
        "Gate III",
        "Gate IV ch1",
        "Gate IV ch2",
    ):
        cid = add_node(
            id=hid("CH", "psyche:" + label),
            name=label,
            type="CHAPTER",
            parent=psyche,
            source="WELIN/WELIN_ROYAL_ROAD_SCHEDULE.md §1",
            status="REPORTED",
            confidence="REPORTED",
            publication="PUBLISHED",
            ingestion="EXCLUDED",
            notes="Etykieta z raportu. Pliku rozdziału w tej paczce nie sprawdzano jako osobnego bytu.",
            shelf="WELIN",
        )
        link(psyche, cid, "HAS_CHAPTER", "harmonogram 12.11", "REPORTED")

    breath = add_node(
        id=hid("WORK", "breath"),
        name="BreathCode",
        type="WORK",
        parent=SHELVES["WELIN"],
        source="WELIN/WELIN_ROYAL_ROAD_SCHEDULE.md",
        location="fiction/181520",
        status="REPORTED",
        confidence="REPORTED",
        publication="PUBLISHED",
        ingestion="EXCLUDED",
        notes="Dwa rozdziały, hiatus. Tekstów lokalnie raport nie widzi. Nie mieszane z PSYCHE.",
        shelf="WELIN",
    )
    link(SHELVES["WELIN"], breath, "CONTAINS", "harmonogram 12.11", "REPORTED")
    for label in ("BreathCode rozdział 1", "BreathCode rozdział 2"):
        cid = add_node(
            id=hid("CH", label),
            name=label,
            type="CHAPTER",
            parent=breath,
            source="WELIN/WELIN_ROYAL_ROAD_SCHEDULE.md §1",
            status="REPORTED",
            confidence="REPORTED",
            publication="PUBLISHED",
            ingestion="NOT_INGESTED",
            notes="Liczba z raportu. Tytułów własnych raport nie podaje.",
            shelf="WELIN",
        )
        link(breath, cid, "HAS_CHAPTER", "harmonogram 12.11", "REPORTED")

    wena = add_node(
        id=hid("DEC", "wena-rola"),
        name="Propozycja roli Weny",
        type="DECISION",
        parent=SHELVES["WENA"],
        source="WENA/WENA_CANON_PROPOSAL.md",
        created="2026-11-12",
        status="PROPOSED",
        confidence="REPORTED",
        publication="NOT_PUBLISHED",
        ingestion="NOT_INGESTED",
        notes="PROPOSAL. Nie AUTHOR APPROVAL. Nie IMPLEMENTED. Sama nie dopisała wpisu.",
        shelf="WENA",
    )
    link(SHELVES["WENA"], wena, "HAS_PROPOSAL", "WENA_CANON_PROPOSAL.md", "PROPOSED")

    wiesc = add_node(
        id=hid("MEASURE", "wiesc-12-11"),
        name="Pomiar Wieści 12.11.2026",
        type="MEASUREMENT",
        parent=SHELVES["WIESC"],
        source="WIESC/WIESC_X_CAMPAIGN_REPORT.md",
        created="2026-11-12",
        status="REPORTED",
        confidence="REPORTED",
        publication="NOT_PUBLISHED",
        ingestion="NOT_INGESTED",
        notes="15 obserwujących. 111 wpisów. P1: NOT EXECUTED, brak TAK. Pomiar nie nadpisuje wcześniejszych.",
        shelf="WIESC",
    )
    link(SHELVES["WIESC"], wiesc, "HAS_MEASUREMENT", "raport 12.11 18:02", "REPORTED")
    p1 = add_node(
        id=hid("DEC", "wiesc-p1"),
        name="P1",
        type="DECISION",
        parent=wiesc,
        source="WIESC/WIESC_P1_P2_P3.md",
        status="NOT_EXECUTED",
        confidence="REPORTED",
        publication="NOT_PUBLISHED",
        ingestion="NOT_INGESTED",
        notes="Brak TAK. Brak zgody nie staje się zgodą.",
        shelf="WIESC",
    )
    link(wiesc, p1, "RECORDS", "WIESC_P1_P2_P3.md", "REPORTED")

    # Medium: każdy URL jako rekord logu, bez treści cudzych artykułów
    commented = med_map.get("medium-routine/juz-skomentowane.txt")
    if commented:
        with zipfile.ZipFile(MED) as zf:
            raw = zf.read("medium-routine/juz-skomentowane.txt").decode("utf-8", "replace")
        n = 0
        for line in raw.splitlines():
            url = line.strip()
            if not url.startswith("http"):
                continue
            n += 1
            nid = add_node(
                id=hid("URL", url),
                name=url.rsplit("/", 1)[-1][:80],
                type="LOG_ENTRY",
                parent=commented,
                source="medium-routine/juz-skomentowane.txt",
                location=url,
                status="OBSERVED",
                confidence="OBSERVED",
                publication="NOT_PUBLISHED",
                ingestion="NOT_INGESTED",
                notes="Wpis na liście już skomentowanych. Artykułu nie kopiowano. Nic nie opublikowano.",
                shelf="MEDIUM-ROUTINE",
            )
            link(commented, nid, "LISTS", "juz-skomentowane.txt", "OBSERVED")

    # Archiwum ksiąg wewnątrz zip: tylko nazwy
    inner_parent = med_map.get("kaisa-wattpad/wattpad-ksiegi.zip")
    if inner_parent:
        with zipfile.ZipFile(MED) as zf:
            inner = zipfile.ZipFile(io.BytesIO(zf.read("kaisa-wattpad/wattpad-ksiegi.zip")))
            for info in inner.infolist():
                if info.is_dir():
                    continue
                raw_name = info.filename
                safe_name = "EXCLUDED" if BANNED.search(raw_name) or EMAIL.search(raw_name) else raw_name
                nid = add_node(
                    id=hid("INNER", info.filename),
                    name=safe_name,
                    type="ARCHIVE_MEMBER",
                    parent=inner_parent,
                    source="kaisa-wattpad/wattpad-ksiegi.zip",
                    location=safe_name,
                    modified=zip_date(info),
                    status="OBSERVED",
                    confidence="OBSERVED",
                    publication="NOT_PUBLISHED",
                    ingestion="EXCLUDED",
                    integrity=sha(inner.read(info)),
                    notes="Członek archiwum. Treść nie rozpakowana do atlasu.",
                    shelf="KAISA-WATTPAD",
                )
                link(inner_parent, nid, "CONTAINS", "wattpad-ksiegi.zip", "OBSERVED")

    # Nexus Media: propozycja integracji, nie podpięcie
    integ = med_map.get("nexus-media/INTEGRACJA-NEXUS-OS.md")
    if integ:
        proposal = add_node(
            id=hid("DEC", "media-integracja"),
            name="Integracja Nexus Media",
            type="DECISION",
            parent=integ,
            source="nexus-media/INTEGRACJA-NEXUS-OS.md",
            created="2026-10-22",
            status="PROPOSED",
            confidence="REPORTED",
            publication="NOT_PUBLISHED",
            ingestion="NOT_INGESTED",
            notes="Dokument mówi: nic nie zostało podpięte. Odczyt NEXUS OS przy commicie 720e1ea. To nie jest Świat Binarny.",
            shelf="NEXUS-MEDIA",
        )
        link(integ, proposal, "PROPOSES", "INTEGRACJA-NEXUS-OS.md", "PROPOSED")
        link(proposal, SHELVES["SWIAT-BINARNY"], "NOT_THE_SAME_TREE", "różne commity, różne daty", "OBSERVED")

    # Zapis
    by_parent: dict[str, list[str]] = defaultdict(list)
    for rel in rels:
        if rel["type"] == "CONTAINS":
            by_parent[rel["from"]].append(rel["to"])

    incoming = defaultdict(list)
    outgoing = defaultdict(list)
    for rel in rels:
        outgoing[rel["from"]].append(rel)
        incoming[rel["to"]].append(rel)

    node_dir = ROOT / "nodes"
    node_dir.mkdir(exist_ok=True)
    by_id = {n["id"]: n for n in nodes}

    def card(n: dict) -> str:
        outs = outgoing.get(n["id"], [])
        ins = incoming.get(n["id"], [])
        lines = ["---"]
        for key in (
            "id", "name", "type", "parent", "source", "location", "created", "modified",
            "version", "status", "confidence", "owner", "admin", "permissions",
            "publication", "ingestion", "integrity", "shelf",
        ):
            lines.append(f"{key}: {yaml(str(n[key]))}")
        lines.append("relations:")
        for rel in outs:
            lines.append(f"  - \"{rel['type']} [[{rel['to']}]]\"")
        lines.append("---")
        lines.append("")
        lines.append(f"# {n['name']}")
        lines.append("")
        lines.append(n["notes"] or "Brak notatki.")
        lines.append("")
        lines.append("## Relacje wychodzące")
        if not outs:
            lines.append("Brak.")
        for rel in outs:
            other = by_id.get(rel["to"], {}).get("name", rel["to"])
            lines.append(f"- {rel['type']} [[{rel['to']}|{other}]] · {rel['status']} · {rel['source']}")
        lines.append("")
        lines.append("## Wskazania zwrotne")
        if not ins:
            lines.append("Brak.")
        for rel in ins:
            other = by_id.get(rel["from"], {}).get("name", rel["from"])
            lines.append(f"- {rel['type']} od [[{rel['from']}|{other}]] · {rel['status']}")
        lines.append("")
        return "\n".join(lines)

    for n in nodes:
        (node_dir / f"{n['id']}.md").write_text(card(n), encoding="utf-8")

    (ROOT / "node-database.jsonl").write_text(
        "\n".join(json.dumps(n, ensure_ascii=False) for n in nodes) + "\n", encoding="utf-8"
    )
    (ROOT / "relations.jsonl").write_text(
        "\n".join(json.dumps(r, ensure_ascii=False) for r in rels) + "\n", encoding="utf-8"
    )

    # Rejestry
    reg = ROOT / "registers"
    reg.mkdir(exist_ok=True)

    def write_register(name: str, title: str, predicate) -> int:
        picked = [n for n in nodes if predicate(n)]
        body = [f"# {title}", "", f"Liczba: {len(picked)}", ""]
        for n in picked:
            body.append(f"- [[{n['id']}|{n['name']}]] · {n['type']} · {n['status']} · {n['shelf']}")
        (reg / name).write_text("\n".join(body) + "\n", encoding="utf-8")
        return len(picked)

    counts = {
        "nodes": len(nodes),
        "relations": len(rels),
        "files": write_register("source-registry.md", "Rejestr źródeł", lambda n: n["type"] == "FILE"),
        "decisions": write_register("decision-atlas.md", "Atlas decyzji", lambda n: n["type"] == "DECISION"),
        "versions": write_register("version-history.md", "Historia wersji", lambda n: n["type"] == "VERSION"),
        "exclusions": write_register("exclusion-register.md", "Rejestr wyłączeń", lambda n: n["type"] == "EXCLUSION" or n["ingestion"] == "EXCLUDED"),
        "security": write_register("security-register.md", "Rejestr bezpieczeństwa", lambda n: n["type"] == "SECURITY"),
        "unknown": write_register("unknown-register.md", "Rejestr braków", lambda n: "UNKNOWN" in (n["owner"], n["admin"], n["status"], n["confidence"]) or n["status"] == "NOT_VERIFIED"),
    }
    orphans = [n for n in nodes if not outgoing.get(n["id"]) and not incoming.get(n["id"])]
    (reg / "orphan-report.md").write_text(
        "# Węzły bez żadnej relacji\n\nLiczba: " + str(len(orphans)) + "\n\n"
        + "\n".join(f"- [[{n['id']}|{n['name']}]]" for n in orphans)
        + "\n",
        encoding="utf-8",
    )

    # Konflikt: dwa drzewa react, media niepodpięte, propozycje
    conflicts = """# Mapa konfliktów

- Świat Binarny (commit 10.08, kopia 21.10) nie jest Nexusa z audytu 24.11 i nie jest modułem Nexus Media (odczyt 22.10 przy 720e1ea). Relacja: NOT_THE_SAME_TREE.
- Harmonogram Royal Road jest PROPOSED. Nie jest zatwierdzonym kalendarzem.
- Propozycja roli Weny nie jest wpisem kanonu.
- Raport importu nie jest weryfikacją bazy. Węzeł weryfikacji: NOT_VERIFIED.
- Pole publikacji 16 rekordów zostaje na nie. Obecność PDF nie jest zgodą.
- Integracja Nexus Media jest projektem. Dokument sam mówi, że nic nie podpięto.
"""
    (reg / "conflicts.md").write_text(conflicts, encoding="utf-8")

    types = defaultdict(int)
    shelves = defaultdict(int)
    for n in nodes:
        types[n["type"]] += 1
        shelves[n["shelf"] or "—"] += 1

    dash = ["# MASTER DASHBOARD", "", "To jest mapa. Nie jest publikacją i nie jest nowym Nexusa.", ""]
    dash.append(f"- Węzły: {len(nodes)}")
    dash.append(f"- Relacje: {len(rels)}")
    dash.append(f"- Osierocone (zero relacji): {len(orphans)}")
    dash.append("")
    dash.append("## Półki")
    for k, v in sorted(shelves.items()):
        dash.append(f"- {k}: {v}")
    dash.append("")
    dash.append("## Typy")
    for k, v in sorted(types.items()):
        dash.append(f"- {k}: {v}")
    dash.append("")
    dash.append("## Czego nie potwierdzono")
    dash.append("- Aktualna zawartość bazy z raportu 21.10: NOT VERIFIED.")
    dash.append("- Gałęzie cursor Świata Binarnego: nie były w kopii.")
    dash.append("- Ciała funkcji, teksty, opisy, pięć adresów, klucze: nie weszły.")
    dash.append("- Kompletność nie jest 100%, bo żywa baza i brakujące gałęzie nie były czytane.")
    (ROOT / "MASTER-DASHBOARD.md").write_text("\n".join(dash) + "\n", encoding="utf-8")

    index = ["# MASTER INDEX", "", "Każdy węzeł jest plikiem w `nodes/`.", ""]
    for n in nodes:
        index.append(f"- [[{n['id']}|{n['type']} · {n['name']}]]")
    (ROOT / "MASTER-INDEX.md").write_text("\n".join(index) + "\n", encoding="utf-8")

    # Test
    watt_files = [n for n in zipfile.ZipFile(WATT).namelist() if not n.endswith("/")]
    med_files = [n for n in zipfile.ZipFile(MED).namelist() if not n.endswith("/")]
    missing = []
    for pack, names, mp in (
        ("wattpad-work.zip", watt_files, watt_map),
        ("medium-routine.zip", med_files, med_map),
    ):
        for name in names:
            if name not in mp:
                missing.append(pack + ":" + name)
    story_nodes = [n for n in nodes if n["type"] == "RECORD" and n["parent"] == spis]
    route_nodes = [n for n in nodes if n["type"] == "ROUTE"]
    leaked = []
    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        if BANNED.search(text) or EMAIL.search(text) or SECRET.search(text):
            leaked.append(str(path.relative_to(ROOT)))
    report = [
        "# Test kompletności",
        "",
        f"- Pliki wattpad bez karty: {sum(1 for n in watt_files if n not in watt_map)}",
        f"- Pliki medium bez karty: {sum(1 for n in med_files if n not in med_map)}",
        f"- Brakujące ścieżki: {len(missing)}",
        f"- Rekordy spisu części (oczekiwane 16): {len(story_nodes)}",
        f"- Trasy Świata (oczekiwane 53): {len(route_nodes)}",
        f"- Decyzja 46 obecna: {d46 in by_id}",
        f"- Wyciek zakazanych wzorców: {len(leaked)}",
        "- Teksty literackie: ingestion EXCLUDED albo NOT_INGESTED, ciała nie kopiowane.",
        "- Publikacji nie było.",
        "- Propozycje mają status PROPOSED, nie CONFIRMED.",
        "- Weryfikacja bazy: NOT_VERIFIED.",
        "- Kompletność nie jest 100%. Żywa baza i niepobrane gałęzie zostały poza pomiarem.",
        "",
    ]
    if missing[:20]:
        report.append("Przykłady braków:")
        report.extend(f"- {m}" for m in missing[:20])
    if leaked[:20]:
        report.append("Przykłady wycieku:")
        report.extend(f"- {m}" for m in leaked[:20])
    (ROOT / "TEST-KOMPLETNOSCI.md").write_text("\n".join(report) + "\n", encoding="utf-8")
    print("\n".join(report))
    print("nodes", len(nodes), "rels", len(rels))


if __name__ == "__main__":
    main()
