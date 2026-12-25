export type DepNode = { id: string; label: string; shelf: string; type: string; status: string }
export type DepEdge = { from: string; to: string; type: string; status: string; source: string }
export const DEP_NODES: DepNode[] = [
  {
    "id": "NX-FILE-8ed7bf908460",
    "label": "01-birth-of-the-eterion.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-WORK-b4d459ab062e",
    "label": "Eteriony Tom I, szkic EN",
    "shelf": "WELIN",
    "type": "WORK",
    "status": "PROPOSED"
  },
  {
    "id": "NX-STORY-5382ce36f1bf",
    "label": "CYFROWY NEKROMANTA: JAK SYSTEM OŻYWIA TW…",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-e542b5192383",
    "label": "SPIS TREŚCI TOMU II -",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SEC-106a5842fc5f",
    "label": "Publiczny odczyt próśb o pomoc",
    "shelf": "SWIAT-BINARNY",
    "type": "SECURITY",
    "status": "REPORTED"
  },
  {
    "id": "NX-PART-9855946c4a88",
    "label": "całość ETHERSEEKER ARCHITEKTUR DER",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-c599f53cebbc",
    "label": "CYFROWY NEKROMANTA: JAK SYSTEM OŻYWIA TW…",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-CH-5eafa8dfc28e",
    "label": "Gate I, część 2",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-PART-c187667b5467",
    "label": "🎬SCENA 1",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-MEASURE-8f2ca7f9cd75",
    "label": "Pomiar Wieści 12.11.2026",
    "shelf": "WIESC",
    "type": "MEASUREMENT",
    "status": "REPORTED"
  },
  {
    "id": "NX-IMPORT-9fd84edded79",
    "label": "Raport importu 104 plików",
    "shelf": "SWIAT-BINARNY",
    "type": "REPORT",
    "status": "REPORTED"
  },
  {
    "id": "NX-CH-8c11de22790f",
    "label": "BreathCode rozdział 1",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-DEC-5e1e029a40a8",
    "label": "Harmonogram Royal Road",
    "shelf": "WELIN",
    "type": "DECISION",
    "status": "PROPOSED"
  },
  {
    "id": "NX-FILE-573bde447f9a",
    "label": "00-prologue-the-moment-the-field-answere…",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-0c0a69a7af29",
    "label": "moje splątanie",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-0379a3aa950a",
    "label": "esker tom 3",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-5a18ce31baf7",
    "label": "WYCIAGI",
    "shelf": "WYCIAGI",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-b64254d5af3b",
    "label": "spis treści",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-EXCL-551e5c646efb",
    "label": "Pięć adresów poza atlasem",
    "shelf": "SWIAT-BINARNY",
    "type": "EXCLUSION",
    "status": "EXCLUDED"
  },
  {
    "id": "NX-STORY-da206f812788",
    "label": "Tom IV: Esker jako medium",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-243bd8fbf1ae",
    "label": "SPLATANIE",
    "shelf": "SPLATANIE",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-e5c9d0bedd5c",
    "label": "NEXUS-MEDIA",
    "shelf": "NEXUS-MEDIA",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-b0ca84c69d9e",
    "label": "Nienazwana część 1",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-3326613dbe03",
    "label": "04-cracks-in-the-ethos.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-465dc7368056",
    "label": "Nienazwana część 1",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-475bb04421ac",
    "label": "GLOSSARY.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-2eb6a159ea23",
    "label": "02-anatomy-of-a-being.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-7ac5636f8460",
    "label": "MATERIALY",
    "shelf": "MATERIALY",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-e7db0b6f1d02",
    "label": "INTEGRACJA-NEXUS-OS.md",
    "shelf": "NEXUS-MEDIA",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-d388e0d82897",
    "label": "INTERSEEKER: L'EFFET D'OMBRE",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-397884f3951c",
    "label": "Nienazwana Część Dzieła",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-f7df0b2432b9",
    "label": "13-the-great-decision.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-f923f03159ec",
    "label": "Nienazwana część 1",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-45bd7a0e3285",
    "label": "WIESC",
    "shelf": "WIESC",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-1f908bfc011e",
    "label": "🌿ROZDZIAŁ - KIEDY SMYCZ OPADŁA",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-302e9707caf4",
    "label": "CHAPITRE 4 - LES MARAIS, LE FEU, ET LE M…",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-aea0a7b1dc10",
    "label": "05-meeting-maciej.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-cdb3ea5c4253",
    "label": "14-new-rituals.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-1636b4af5171",
    "label": "SYSTEM SEEKER - ZAPISY",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-WORK-0d4b22ba5f79",
    "label": "Protokół Splątania",
    "shelf": "SPLATANIE",
    "type": "WORK",
    "status": "REPORTED"
  },
  {
    "id": "NX-PART-61e71a7c5fd5",
    "label": "WSTĘP - „Nie pamiętasz momentu&quot;",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-VER-c41cd016309b",
    "label": "Commit main 10.08.2026",
    "shelf": "SWIAT-BINARNY",
    "type": "VERSION",
    "status": "REPORTED"
  },
  {
    "id": "NX-PART-f1b94ec57e3f",
    "label": "Nienazwana Część Dzieła",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-f28448c7727d",
    "label": "CHANGELOG.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-4dae226cfc43",
    "label": "WENA",
    "shelf": "WENA",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-8f9beebe8851",
    "label": "11-the-conflict-over-boundaries.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-d28a43b6b736",
    "label": "SLAVESEEKER EWOLUCJA NIEWOLNICTWA I SYST…",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-874aaa561ba5",
    "label": "KAISA-PLAN",
    "shelf": "KAISA-PLAN",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-e295ec4b4285",
    "label": "📘TOM III ESKER: PO SPOJRZENIU",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-c2f4a45b912a",
    "label": "Nienazwana Część Dzieła",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-09c5ffae1b1e",
    "label": "WYNIKI.md",
    "shelf": "SPLATANIE",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-CH-5e26885ab294",
    "label": "Gate IV ch1",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-SHELF-0c98c14c52a5",
    "label": "SWIAT-BINARNY",
    "shelf": "SWIAT-BINARNY",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SEC-4ba69735ca53",
    "label": "Publiczny odczyt stanu",
    "shelf": "SWIAT-BINARNY",
    "type": "SECURITY",
    "status": "REPORTED"
  },
  {
    "id": "NX-SHELF-08f95e372453",
    "label": "KAISA-WATTPAD",
    "shelf": "KAISA-WATTPAD",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-bda64646bb75",
    "label": "07-the-invasion-of-half-tones.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-78f097b8a6d9",
    "label": "06-alethes-circle.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-CH-f7dda7015b67",
    "label": "GATE II CH. 1",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-STORY-722f6ed2bf7e",
    "label": "Tytuł Domyślny - Napisz Swój",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-7e2e908c22ba",
    "label": "ROZDZIAŁ II - JĘZYK JAKO KAJDANY",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-579e29599d31",
    "label": "ROZDZIAŁ III - STRACH JAKO WALUTA",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-WORK-f4a49ebcc4b5",
    "label": "Kronika Splątania",
    "shelf": "SPLATANIE",
    "type": "WORK",
    "status": "REPORTED"
  },
  {
    "id": "NX-PART-66888d8f4e50",
    "label": "🌿ROZDZIAŁ 1.4 - Kiedy serce wyrównało krok",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-WORK-367a1c592458",
    "label": "BreathCode",
    "shelf": "WELIN",
    "type": "WORK",
    "status": "REPORTED"
  },
  {
    "id": "NX-FILE-e7c141c7feb9",
    "label": "12-the-bridge-that-connects.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-WORK-10d3dfece2a5",
    "label": "PSYCHE: The First Gate",
    "shelf": "WELIN",
    "type": "WORK",
    "status": "REPORTED"
  },
  {
    "id": "NX-EXCL-cb56eb137c83",
    "label": "Wyłączenie imienia dziecka",
    "shelf": "ATLAS",
    "type": "EXCLUSION",
    "status": "EXCLUDED"
  },
  {
    "id": "NX-IMPORT-fba3fc3cfa68",
    "label": "Weryfikacja aktualnego stanu bazy",
    "shelf": "SWIAT-BINARNY",
    "type": "VERIFICATION",
    "status": "NOT_VERIFIED"
  },
  {
    "id": "NX-FILE-9e1d7c98cc37",
    "label": "03-eterions-in-the-city.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-DEC-48670994f33d",
    "label": "Propozycja roli Weny",
    "shelf": "WENA",
    "type": "DECISION",
    "status": "PROPOSED"
  },
  {
    "id": "NX-FILE-bea96aef7dd0",
    "label": "10-betrayal-in-the-circle.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-a1a7d14df033",
    "label": "„ETERSEEKER: KSIĘGA ZAKAZANA\"",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-DEC-8f694c737552",
    "label": "Decyzja 46",
    "shelf": "ATLAS",
    "type": "DECISION",
    "status": "CONFIRMED"
  },
  {
    "id": "NX-PART-669306b1b5f4",
    "label": "🎬SCENA 2",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-ae2455079c74",
    "label": "KSIĘGA II: ETERIONY - DZIECI NOWEGO POLA",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-6682bf9e11d7",
    "label": "ETHERSEEKER en",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-b0ca21422e07",
    "label": "EXCLUDED",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-CH-10ec80c28195",
    "label": "Gate I, część 1",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-PART-d730cf8a20a3",
    "label": "ROZDZIAŁ I MASKI",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-CH-d679a3b66da4",
    "label": "Gate III",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-STORY-00878d6e1148",
    "label": "Archetypy Eteru - Tom I: Złudzenia",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SEC-1e6ed65d77d6",
    "label": "Klucz modelu w bundlu",
    "shelf": "SWIAT-BINARNY",
    "type": "SECURITY",
    "status": "REPORTED"
  },
  {
    "id": "NX-DEC-c0814c70b5da",
    "label": "P1",
    "shelf": "WIESC",
    "type": "DECISION",
    "status": "NOT_EXECUTED"
  },
  {
    "id": "NX-CH-c140d86112a2",
    "label": "Gate IV ch2",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-FILE-809c98bc7e91",
    "label": "wattpadBooks.ts",
    "shelf": "SPLATANIE",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SEC-f08dd851c430",
    "label": "Nasłuch na wszystkich interfejsach",
    "shelf": "SWIAT-BINARNY",
    "type": "SECURITY",
    "status": "REPORTED"
  },
  {
    "id": "NX-FILE-f3586174564f",
    "label": "08-copy-children.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-PART-983fa1e82c5a",
    "label": "ODCINEK 3 - DOMKNIĘCIE ROZDZIAŁU I",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-VER-4bdf6627ed23",
    "label": "Kopia odczytu 21.10.2026",
    "shelf": "SWIAT-BINARNY",
    "type": "VERSION",
    "status": "REPORTED"
  },
  {
    "id": "NX-FILE-5b1d9b02f7ba",
    "label": "OPEN-QUESTIONS.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-IMPORT-075d2a01b7ca",
    "label": "Raport maskowania klucza",
    "shelf": "SWIAT-BINARNY",
    "type": "REPORT",
    "status": "REPORTED"
  },
  {
    "id": "NX-FILE-a73aa85f10b7",
    "label": "15-the-children-after-maciej.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-85060ed5e86b",
    "label": "MEDIUM-ROUTINE",
    "shelf": "MEDIUM-ROUTINE",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-FILE-9521688baad5",
    "label": "09-eterions-revolutionize-work.md",
    "shelf": "WELIN",
    "type": "FILE",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-f7d8527fcaec",
    "label": "INTERSEEKER Pęknięcie fal i uzależnienie…",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-STORY-b837772aad2a",
    "label": "esker ptom 2",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  },
  {
    "id": "NX-SHELF-9fa7c7809cc0",
    "label": "WELIN",
    "shelf": "WELIN",
    "type": "SHELF",
    "status": "OBSERVED"
  },
  {
    "id": "NX-CH-379793a15068",
    "label": "BreathCode rozdział 2",
    "shelf": "WELIN",
    "type": "CHAPTER",
    "status": "REPORTED"
  },
  {
    "id": "NX-DEC-419857cc003c",
    "label": "Integracja Nexus Media",
    "shelf": "NEXUS-MEDIA",
    "type": "DECISION",
    "status": "PROPOSED"
  },
  {
    "id": "NX-STORY-527155bba9e7",
    "label": "Tytuł Domyślny - Napisz Swój",
    "shelf": "WYCIAGI",
    "type": "RECORD",
    "status": "OBSERVED"
  }
]
export const DEP_EDGES: DepEdge[] = [
  {
    "from": "NX-DEC-8f694c737552",
    "to": "NX-SHELF-5a18ce31baf7",
    "type": "BOUNDS",
    "status": "CONFIRMED",
    "source": "decyzja 46"
  },
  {
    "from": "NX-DEC-8f694c737552",
    "to": "NX-EXCL-cb56eb137c83",
    "type": "EXCLUDES",
    "status": "CONFIRMED",
    "source": "decyzja 46"
  },
  {
    "from": "NX-SHELF-0c98c14c52a5",
    "to": "NX-EXCL-551e5c646efb",
    "type": "EXCLUDES",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-SHELF-0c98c14c52a5",
    "to": "NX-SEC-f08dd851c430",
    "type": "HAS_RISK",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-SHELF-0c98c14c52a5",
    "to": "NX-SEC-1e6ed65d77d6",
    "type": "HAS_RISK",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-SHELF-0c98c14c52a5",
    "to": "NX-SEC-4ba69735ca53",
    "type": "HAS_RISK",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-SHELF-0c98c14c52a5",
    "to": "NX-SEC-106a5842fc5f",
    "type": "HAS_RISK",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-SHELF-0c98c14c52a5",
    "to": "NX-IMPORT-9fd84edded79",
    "type": "REPORTED_IN",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-IMPORT-9fd84edded79",
    "to": "NX-IMPORT-075d2a01b7ca",
    "type": "DESCRIBES",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-IMPORT-9fd84edded79",
    "to": "NX-IMPORT-fba3fc3cfa68",
    "type": "AWAITING",
    "status": "UNVERIFIED",
    "source": "brak odczytu"
  },
  {
    "from": "NX-SHELF-0c98c14c52a5",
    "to": "NX-VER-c41cd016309b",
    "type": "HAS_VERSION",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-VER-c41cd016309b",
    "to": "NX-VER-4bdf6627ed23",
    "type": "COPIED_AS",
    "status": "REPORTED",
    "source": "raport 21.10"
  },
  {
    "from": "NX-STORY-b837772aad2a",
    "to": "NX-PART-e542b5192383",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-d28a43b6b736",
    "to": "NX-PART-b0ca84c69d9e",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-5382ce36f1bf",
    "to": "NX-PART-465dc7368056",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-c599f53cebbc",
    "to": "NX-PART-f923f03159ec",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-722f6ed2bf7e",
    "to": "NX-PART-9855946c4a88",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-527155bba9e7",
    "to": "NX-PART-b0ca21422e07",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-527155bba9e7",
    "to": "NX-PART-1f908bfc011e",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-f7d8527fcaec",
    "to": "NX-PART-983fa1e82c5a",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-1636b4af5171",
    "to": "NX-PART-c187667b5467",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-1636b4af5171",
    "to": "NX-PART-669306b1b5f4",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-00878d6e1148",
    "to": "NX-PART-61e71a7c5fd5",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-00878d6e1148",
    "to": "NX-PART-d730cf8a20a3",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-00878d6e1148",
    "to": "NX-PART-7e2e908c22ba",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-00878d6e1148",
    "to": "NX-PART-579e29599d31",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-da206f812788",
    "to": "NX-PART-f1b94ec57e3f",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-0379a3aa950a",
    "to": "NX-PART-e295ec4b4285",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-a1a7d14df033",
    "to": "NX-PART-b64254d5af3b",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-6682bf9e11d7",
    "to": "NX-PART-397884f3951c",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-ae2455079c74",
    "to": "NX-PART-c2f4a45b912a",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-d388e0d82897",
    "to": "NX-PART-302e9707caf4",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-STORY-0c0a69a7af29",
    "to": "NX-PART-66888d8f4e50",
    "type": "HAS_PART",
    "status": "OBSERVED",
    "source": "parts_clean.json"
  },
  {
    "from": "NX-FILE-809c98bc7e91",
    "to": "NX-FILE-09c5ffae1b1e",
    "type": "EXTRACTED_TO",
    "status": "REPORTED",
    "source": "WYNIKI.md nagłówek 21.10"
  },
  {
    "from": "NX-FILE-809c98bc7e91",
    "to": "NX-WORK-f4a49ebcc4b5",
    "type": "SOURCE_OF",
    "status": "REPORTED",
    "source": "WYNIKI.md"
  },
  {
    "from": "NX-FILE-809c98bc7e91",
    "to": "NX-WORK-0d4b22ba5f79",
    "type": "SOURCE_OF",
    "status": "REPORTED",
    "source": "WYNIKI.md"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-DEC-5e1e029a40a8",
    "type": "HAS_PROPOSAL",
    "status": "PROPOSED",
    "source": "WELIN-RR-02"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-573bde447f9a",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-8ed7bf908460",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-2eb6a159ea23",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-9e1d7c98cc37",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-3326613dbe03",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-aea0a7b1dc10",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-78f097b8a6d9",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-bda64646bb75",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-f3586174564f",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-9521688baad5",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-bea96aef7dd0",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-8f9beebe8851",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-e7c141c7feb9",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-f7df0b2432b9",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-cdb3ea5c4253",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-a73aa85f10b7",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-f28448c7727d",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-475bb04421ac",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-b4d459ab062e",
    "to": "NX-FILE-5b1d9b02f7ba",
    "type": "HAS_DRAFT_FILE",
    "status": "OBSERVED",
    "source": "eteriony-ready"
  },
  {
    "from": "NX-WORK-10d3dfece2a5",
    "to": "NX-CH-10ec80c28195",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-WORK-10d3dfece2a5",
    "to": "NX-CH-5eafa8dfc28e",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-WORK-10d3dfece2a5",
    "to": "NX-CH-f7dda7015b67",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-WORK-10d3dfece2a5",
    "to": "NX-CH-d679a3b66da4",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-WORK-10d3dfece2a5",
    "to": "NX-CH-5e26885ab294",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-WORK-10d3dfece2a5",
    "to": "NX-CH-c140d86112a2",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-WORK-367a1c592458",
    "to": "NX-CH-8c11de22790f",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-WORK-367a1c592458",
    "to": "NX-CH-379793a15068",
    "type": "HAS_CHAPTER",
    "status": "REPORTED",
    "source": "harmonogram 12.11"
  },
  {
    "from": "NX-SHELF-4dae226cfc43",
    "to": "NX-DEC-48670994f33d",
    "type": "HAS_PROPOSAL",
    "status": "PROPOSED",
    "source": "WENA_CANON_PROPOSAL.md"
  },
  {
    "from": "NX-SHELF-45bd7a0e3285",
    "to": "NX-MEASURE-8f2ca7f9cd75",
    "type": "HAS_MEASUREMENT",
    "status": "REPORTED",
    "source": "raport 12.11 18:02"
  },
  {
    "from": "NX-MEASURE-8f2ca7f9cd75",
    "to": "NX-DEC-c0814c70b5da",
    "type": "RECORDS",
    "status": "REPORTED",
    "source": "WIESC_P1_P2_P3.md"
  },
  {
    "from": "NX-FILE-e7db0b6f1d02",
    "to": "NX-DEC-419857cc003c",
    "type": "PROPOSES",
    "status": "PROPOSED",
    "source": "INTEGRACJA-NEXUS-OS.md"
  },
  {
    "from": "NX-DEC-419857cc003c",
    "to": "NX-SHELF-0c98c14c52a5",
    "type": "NOT_THE_SAME_TREE",
    "status": "OBSERVED",
    "source": "różne commity, różne daty"
  }
]
export const DEP_NOTE = "Warstwa zależności. Ukryte: zawieranie, pola, nazwy funkcji i lista 70 adresów. Te relacje są w relations.jsonl. Żadna krawędź nie została dorysowana z podobieństwa nazw."
