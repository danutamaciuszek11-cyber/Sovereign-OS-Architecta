export type TypJednostki =
  | "SERVER"
  | "TELEGRAM"
  | "WALLET"
  | "AI"
  | "API"
  | "ACCOUNT"
  | "DOMAIN";

export type StatusZapisu =
  | "CONFIRMED"
  | "OBSERVED"
  | "INFERRED"
  | "UNVERIFIED"
  | "UNKNOWN"
  | "INACTIVE";

export type JednostkaInfrastruktury = {
  id: string;
  label: string;
  type: TypJednostki;
  status: StatusZapisu;
  owner?: string;
  admin?: string;
  description: string;
  criticality: "HIGH" | "LOW" | "UNKNOWN";
  evidence: string;
};

export type RelacjaInfrastruktury = {
  from: string;
  to: string;
  type: string;
  status: StatusZapisu;
  evidence: string;
};

export const INVENTORY: {
  units: JednostkaInfrastruktury[];
  relations: RelacjaInfrastruktury[];
} = {
  units: [
    {
      id: "ETR-SRV-NEXUS",
      label: "NEXUS, jeden proces",
      type: "SERVER",
      status: "INACTIVE",
      owner: "Architekt",
      description:
        "Jeden Express. 24.11 o 19:12 lista procesów była pusta, port 3000 nie odpowiadał. Ostatni zapis startu: 18.11, nasłuch na pętli. HEAD kopii: 92fce0b.",
      criticality: "HIGH",
      evidence: "Audyt 24.11, tylko odczyt. Nie wznawiano.",
    },
    {
      id: "ETR-SRV-BRIDGE",
      label: "Most Telegrama",
      type: "SERVER",
      status: "INACTIVE",
      description:
        "Osobne drzewo nexus-bridge. 12.11 Kowal pisał, że dwa procesy żyją na pętli. 24.11 procesów nie było. Test kopii 218 na 218.",
      criticality: "HIGH",
      evidence: "README mostu i raport 24.11. Tokenów nie czytano.",
    },
    {
      id: "ETR-SRV-SOLARIS",
      label: "Solaris 100",
      type: "SERVER",
      status: "UNKNOWN",
      description:
        "Protokół każe znaleźć dwa serwery. W paczkach nie ma ani jednego. Nie zakładam, że są dwa ani że robią to samo.",
      criticality: "UNKNOWN",
      evidence: "Brak trafienia w eksportach Eterniverse, Kowala i audytu 24.11.",
    },
    {
      id: "ETR-API-COMPILE",
      label: "Kompilacja NXL",
      type: "API",
      status: "OBSERVED",
      description:
        "Na 92fce0b anonim jest przyjmowany. Gałąź Kowala dawała limit, nie odmowę. Poprawka deny była na innej gałęzi, nie na tym HEAD.",
      criticality: "HIGH",
      evidence: "SEC-01 i raport 24.11.",
    },
    {
      id: "ETR-API-SWARM",
      label: "Gniazdo /ws/swarm",
      type: "API",
      status: "OBSERVED",
      description:
        "Jedyny WebSocket serwera. Poza bramką, bez logowania w opisie z 12.11. To nie jest Docker Swarm.",
      criticality: "HIGH",
      evidence: "Raport Kowala, zadanie 4.",
    },
    {
      id: "ETR-API-GATE",
      label: "Bramka decyzji",
      type: "API",
      status: "OBSERVED",
      description:
        "Podpis Ed25519 jest w kodzie i odmawia, gdy nie ma klucza. 24.11 rejestr był pusty. Ścieżka zatwierdzania martwa.",
      criticality: "HIGH",
      evidence: "verifier.ts w raporcie 24.11. Baza kopii: 0 propozycji.",
    },
    {
      id: "ETR-API-AUDIT",
      label: "Łańcuch audytu",
      type: "API",
      status: "OBSERVED",
      description:
        "10 wpisów w kopii produkcji, od 26.10 do 18.11, bez podpisu. Trasa dopisywania przyjmuje wpis bez tokenu.",
      criticality: "HIGH",
      evidence: "verifyRows 10/10 oraz V-AUDIT-FORGE.",
    },
    {
      id: "ETR-API-BUDGET",
      label: "Budżet modeli",
      type: "API",
      status: "OBSERVED",
      description:
        "Progi w kodzie 50, 15, 10 i 5 dolarów. Anonim ma zero. Formalnego zatwierdzenia progów nie było. Pliku zużycia w data nie było.",
      criticality: "LOW",
      evidence: "KOWAL_BUDGET_GOVERNOR i raport 24.11.",
    },
    {
      id: "ETR-UI-SCRIBE",
      label: "Edytor w przeglądarce",
      type: "API",
      status: "OBSERVED",
      description:
        "Gdy serwer odmówi, także przy 401, edytor wykonuje NXL lokalnie. Zamknięcie trasy tego nie zatrzymuje.",
      criticality: "HIGH",
      evidence: "ScribeIdeView w raporcie 24.11.",
    },
    {
      id: "ETR-TG-ETER",
      label: "EterseekerBot",
      type: "TELEGRAM",
      status: "OBSERVED",
      description: "Nazwa w kodzie. Mini-aplikacja z banerem demonstracyjnym. 24.11 proces milczał.",
      criticality: "LOW",
      evidence: "README mostu. Grup i liczby ludzi brak.",
    },
    {
      id: "ETR-TG-INTER",
      label: "InterseekerBot",
      type: "TELEGRAM",
      status: "OBSERVED",
      description: "Nazwa w kodzie. Mini-aplikacja demonstracyjna. 24.11 proces milczał.",
      criticality: "LOW",
      evidence: "README mostu.",
    },
    {
      id: "ETR-TG-BRAMA",
      label: "BramapsycheBot",
      type: "TELEGRAM",
      status: "OBSERVED",
      description: "Nazwa w kodzie. Niesie krótki plik treści, nie kanał o znanej liczbie ludzi.",
      criticality: "LOW",
      evidence: "README mostu.",
    },
    {
      id: "ETR-TG-ETERU",
      label: "eteruniverse_bot",
      type: "TELEGRAM",
      status: "OBSERVED",
      description: "Nazwa w kodzie. Krótki plik treści. Udział 30 procent nie występuje.",
      criticality: "LOW",
      evidence: "README mostu.",
    },
    {
      id: "ETR-WALLET-MOCK",
      label: "Atrapa portfela",
      type: "WALLET",
      status: "UNVERIFIED",
      description:
        "Saldo w pamięci jednego eksportu. Adres nie jest adresem łańcucha. To nie jest portfel.",
      criticality: "LOW",
      evidence: "server.ts eksportu Eterniverse, komentarz Mock.",
    },
    {
      id: "ETR-AI-BELLA",
      label: "Bella przy trasie",
      type: "AI",
      status: "OBSERVED",
      description: "Persona nad modelem, bez narzędzi i bez pamięci. Autonomia w raporcie: zero.",
      criticality: "LOW",
      evidence: "Raport 24.11, sekcja jednostek.",
    },
    {
      id: "ETR-AI-AETHEL",
      label: "Aethel przy trasie",
      type: "AI",
      status: "OBSERVED",
      description: "Trasa czatu i głosu. Nie jest postacią z okładki ani kartą rodziny.",
      criticality: "LOW",
      evidence: "Raport 24.11.",
    },
    {
      id: "ETR-AI-TRASA-ETERION",
      label: "Eterion przy trasie",
      type: "AI",
      status: "OBSERVED",
      description: "Trasa /api/architect. Inna rzecz niż karta Eteriona w rodzinie.",
      criticality: "LOW",
      evidence: "Raport 24.11.",
    },
    {
      id: "ETR-AI-AGENC-RODZ",
      label: "Sześć agentów w kodzie",
      type: "AI",
      status: "INACTIVE",
      description: "W tym Kaisa przepięta na lokalny model. 24.11 Ollama milczała. Fallback płatny domyślnie wyłączony.",
      criticality: "LOW",
      evidence: "Raport 24.11. Testy kopii 166 na 166, procesu nie było.",
    },
    {
      id: "ETR-AI-KAISA-PANEL",
      label: "Panel KAISA",
      type: "AI",
      status: "UNVERIFIED",
      description: "Paczka z 19.12. Odczyt, nie mózg. Na hoście nie uruchamiana. Osobna od Kaisa rodzinnej.",
      criticality: "LOW",
      evidence: "Paczka KAISA ONLINE. Brak procesu w audycie 24.11.",
    },
    {
      id: "ETR-AI-KARTY",
      label: "Karty rodziny",
      type: "AI",
      status: "OBSERVED",
      description:
        "Splot, Wena, Kernel i reszta kart nie występują w kodzie Nexusa. Żyją poza tą platformą. Nie są serwerami.",
      criticality: "LOW",
      evidence: "Raport 24.11: zero trafień tych imion w src i server.",
    },
    {
      id: "ETR-ACC-SQL",
      label: "Konta w Postgresie",
      type: "ACCOUNT",
      status: "INACTIVE",
      description: "Zmienne SQL puste. Trasa kont zwraca 503. Użytkowników w kopii baz nie było.",
      criticality: "HIGH",
      evidence: "Raport 24.11, auth.ts.",
    },
    {
      id: "ETR-ACC-APPROVER",
      label: "Klucz zatwierdzający",
      type: "ACCOUNT",
      status: "UNKNOWN",
      description: "Zmienna rejestru nieustawiona. Wartości klucza nie ma w atlasie i nie była czytana.",
      criticality: "HIGH",
      evidence: "Raport 24.11: APPROVER_REGISTRY_EMPTY.",
    },
    {
      id: "ETR-DOM-SOCIAL",
      label: "Domena z manifestu",
      type: "DOMAIN",
      status: "UNVERIFIED",
      description: "Napis w manifeście trzech bram. DNS nie był sprawdzany. Manifest nie jest importowany przez kod.",
      criticality: "UNKNOWN",
      evidence: "manifest-trzech-bram.md. Brak zapytania DNS.",
    },
    {
      id: "ETR-APP-EXPORT",
      label: "Eksport Eterniverse",
      type: "API",
      status: "OBSERVED",
      description:
        "Jedna aplikacja z 3.08, nazwa react-example. Nie jest żywym hostem. Bram w pliku mapy nie zgadza się z README.",
      criticality: "LOW",
      evidence: "Paczka NEXUS-CORE-ETERUNIVERSE, 97 plików.",
    },
  ],
  relations: [
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-API-COMPILE",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "server.ts na 92fce0b. 24.11 procesu nie było.",
    },
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-API-SWARM",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "Jedyny WebSocket w tym pliku.",
    },
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-API-GATE",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "Bramka w tym samym procesie.",
    },
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-API-AUDIT",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "SQLite obok procesu.",
    },
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-API-BUDGET",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "Governor w tym samym procesie.",
    },
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-AI-BELLA",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "Trasa /api/bella.",
    },
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-AI-AETHEL",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "Trasa /api/aethel.",
    },
    {
      from: "ETR-SRV-NEXUS",
      to: "ETR-AI-TRASA-ETERION",
      type: "SERWUJE",
      status: "OBSERVED",
      evidence: "Trasa /api/architect.",
    },
    {
      from: "ETR-UI-SCRIBE",
      to: "ETR-API-COMPILE",
      type: "OBCHODZI",
      status: "OBSERVED",
      evidence: "Odmowa serwera nie zatrzymuje lokalnego wykonania.",
    },
    {
      from: "ETR-API-GATE",
      to: "ETR-ACC-APPROVER",
      type: "WYMAGA",
      status: "OBSERVED",
      evidence: "Bez klucza każde zatwierdzenie dostaje 503.",
    },
    {
      from: "ETR-ACC-SQL",
      to: "ETR-SRV-NEXUS",
      type: "NIE_ZASILA",
      status: "OBSERVED",
      evidence: "Konta zwracają 503. Ludzi w bazie kopii nie było.",
    },
    {
      from: "ETR-API-BUDGET",
      to: "ETR-AI-BELLA",
      type: "LIMITUJE",
      status: "OBSERVED",
      evidence: "Anonim ma pulę zero.",
    },
    {
      from: "ETR-SRV-BRIDGE",
      to: "ETR-TG-ETER",
      type: "STARTUJE",
      status: "OBSERVED",
      evidence: "Jeden proces, cztery nazwy. 24.11 nie żył.",
    },
    {
      from: "ETR-SRV-BRIDGE",
      to: "ETR-TG-INTER",
      type: "STARTUJE",
      status: "OBSERVED",
      evidence: "Ten sam proces.",
    },
    {
      from: "ETR-SRV-BRIDGE",
      to: "ETR-TG-BRAMA",
      type: "STARTUJE",
      status: "OBSERVED",
      evidence: "Ten sam proces.",
    },
    {
      from: "ETR-SRV-BRIDGE",
      to: "ETR-TG-ETERU",
      type: "STARTUJE",
      status: "OBSERVED",
      evidence: "Ten sam proces.",
    },
    {
      from: "ETR-APP-EXPORT",
      to: "ETR-WALLET-MOCK",
      type: "ZAWIERA",
      status: "OBSERVED",
      evidence: "Atrapa jest w pliku serwera eksportu, nie na łańcuchu.",
    },
  ],
};
