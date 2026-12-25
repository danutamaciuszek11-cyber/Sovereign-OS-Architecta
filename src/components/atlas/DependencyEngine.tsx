import { useEffect, useMemo, useRef, useState } from "react";
import { DataSet } from "vis-data";
import { Network } from "vis-network";
import "vis-network/styles/vis-network.css";
import { INVENTORY, type JednostkaInfrastruktury, type TypJednostki } from "@/lib/atlas/dependency";

const COLORS: Record<TypJednostki, string> = {
  SERVER: "#00ed38",
  TELEGRAM: "#2699ff",
  WALLET: "#b47cff",
  AI: "#ff9d42",
  API: "#f0d34c",
  ACCOUNT: "#e5e9ef",
  DOMAIN: "#ff668a",
};

const EDGE: Record<string, string> = {
  CONFIRMED: "#00ed38",
  OBSERVED: "#2699ff",
  INFERRED: "#ffc857",
  UNVERIFIED: "#8792a2",
  UNKNOWN: "#8792a2",
  INACTIVE: "#ff6262",
};

function validate() {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const unit of INVENTORY.units) {
    if (!unit.id || !unit.label || !unit.type) {
      errors.push("Brak wymaganych pól jednostki.");
      continue;
    }
    if (ids.has(unit.id)) errors.push("Powtórzony ID: " + unit.id);
    ids.add(unit.id);
  }
  for (const relation of INVENTORY.relations) {
    if (!ids.has(relation.from)) errors.push("Nieznany początek relacji: " + relation.from);
    if (!ids.has(relation.to)) errors.push("Nieznany koniec relacji: " + relation.to);
    if (relation.from === relation.to) errors.push("Relacja jednostki z samą sobą: " + relation.from);
  }
  return errors;
}

export function DependencyEngine() {
  const host = useRef<HTMLDivElement>(null);
  const network = useRef<Network | null>(null);
  const nodes = useRef(new DataSet<{ id: string; label: string; title: string; color: { background: string; border: string }; size: number }>([]));
  const edges = useRef(new DataSet<{ id: string; from: string; to: string; label: string; title: string; color: { color: string }; dashes: boolean }>([]));
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"ALL" | TypJednostki>("ALL");
  const [selected, setSelected] = useState<JednostkaInfrastruktury | null>(null);
  const [auditOn, setAuditOn] = useState(true);

  const errors = useMemo(() => validate(), []);

  const view = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = INVENTORY.units.filter((unit) => {
      const hit = !q || unit.label.toLowerCase().includes(q) || unit.id.toLowerCase().includes(q);
      return hit && (category === "ALL" || unit.type === category);
    });
    const ids = new Set(filtered.map((unit) => unit.id));
    const relations = INVENTORY.relations.filter((rel) => ids.has(rel.from) && ids.has(rel.to));
    const connected = new Set<string>();
    for (const rel of INVENTORY.relations) {
      connected.add(rel.from);
      connected.add(rel.to);
    }
    const orphaned = INVENTORY.units.filter((unit) => !connected.has(unit.id));
    return { filtered, relations, orphaned };
  }, [search, category]);

  useEffect(() => {
    if (!host.current || network.current) return;
    network.current = new Network(host.current, { nodes: nodes.current, edges: edges.current }, {
      autoResize: true,
      nodes: { shape: "dot", borderWidth: 2, font: { color: "#ffffff", size: 13 } },
      edges: {
        arrows: { to: { enabled: true, scaleFactor: 0.6 } },
        smooth: { enabled: true, type: "dynamic", roundness: 0.5 },
        font: { color: "#aeb9c8", size: 10, align: "middle" },
      },
      physics: {
        enabled: true,
        stabilization: { iterations: 200 },
        barnesHut: { gravitationalConstant: -5000, springLength: 180, springConstant: 0.035 },
      },
      interaction: { hover: true, multiselect: true, navigationButtons: true, keyboard: true },
    });
    network.current.on("click", (params) => {
      const id = params.nodes[0];
      if (typeof id !== "string") return;
      setSelected(INVENTORY.units.find((unit) => unit.id === id) ?? null);
    });
    return () => {
      network.current?.destroy();
      network.current = null;
    };
  }, []);

  useEffect(() => {
    if (errors.length) return;
    nodes.current.clear();
    edges.current.clear();
    nodes.current.add(
      view.filtered.map((unit) => ({
        id: unit.id,
        label: unit.label,
        title: unit.id + " | " + unit.status,
        color: { background: COLORS[unit.type], border: "#ffffff" },
        size: unit.criticality === "HIGH" ? 27 : 20,
      })),
    );
    edges.current.add(
      view.relations.map((rel, index) => ({
        id: "REL-" + index,
        from: rel.from,
        to: rel.to,
        label: rel.type,
        title: rel.status + " | " + rel.evidence,
        color: { color: EDGE[rel.status] ?? "#8792a2" },
        dashes: rel.status !== "CONFIRMED",
      })),
    );
  }, [view, errors.length]);

  const findings = useMemo(() => {
    const rows = [
      ...errors.map((item) => "BŁĄD: " + item),
      ...view.orphaned.map((unit) => "OSIEROCONE: " + unit.label + " — brak połączenia"),
      ...INVENTORY.units.filter((unit) => !unit.owner).map((unit) => "WŁAŚCICIEL NIEZNANY: " + unit.label),
      ...INVENTORY.units.filter((unit) => !unit.admin).map((unit) => "ADMINISTRATOR NIEZNANY: " + unit.label),
      ...INVENTORY.relations
        .filter((rel) => rel.status !== "CONFIRMED")
        .map((rel) => "RELACJA NIEPOTWIERDZONA: " + rel.from + " → " + rel.to),
    ];
    return rows;
  }, [errors, view.orphaned]);

  const related = selected
    ? INVENTORY.relations
        .filter((rel) => rel.from === selected.id || rel.to === selected.id)
        .map((rel) => {
          const otherId = rel.from === selected.id ? rel.to : rel.from;
          const other = INVENTORY.units.find((unit) => unit.id === otherId);
          return (other?.label ?? otherId) + " [" + rel.type + "]";
        })
    : [];

  return (
    <div className="text-[#e8edf5]">
      <p className="mb-3 text-xs text-[#8593a5]">
        Spis z paczek do 24.11.2026. Żadna kropka nie jest pomiarem z tej chwili. Zielona krawędź znaczyłaby potwierdzenie. Tu jej nie ma.
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Szukaj jednostki..."
          className="h-11 rounded-md border border-[#344354] bg-[#151e2a] px-3 text-sm"
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value as "ALL" | TypJednostki)}
          className="h-11 rounded-md border border-[#344354] bg-[#151e2a] px-3 text-sm"
        >
          <option value="ALL">Wszystkie jednostki</option>
          <option value="SERVER">Serwery</option>
          <option value="TELEGRAM">Telegram</option>
          <option value="WALLET">Portfele</option>
          <option value="AI">Agenci AI</option>
          <option value="API">API</option>
          <option value="ACCOUNT">Konta</option>
          <option value="DOMAIN">Domeny</option>
        </select>
        <button
          type="button"
          className="h-11 rounded-md border border-[#344354] bg-[#151e2a] px-3 text-sm"
          onClick={() => {
            setSearch("");
            setCategory("ALL");
          }}
        >
          Pokaż wszystko
        </button>
        <button
          type="button"
          className="h-11 rounded-md border border-[#344354] bg-[#151e2a] px-3 text-sm"
          onClick={() => setAuditOn(true)}
        >
          Sprawdź spis
        </button>
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <Stat label="JEDNOSTKI" value={String(view.filtered.length)} />
        <Stat label="POŁĄCZENIA" value={String(view.relations.length)} />
        <Stat label="OSIEROCONE" value={String(view.orphaned.length)} />
        <Stat label="BŁĘDY SPISU" value={String(errors.length)} />
      </div>
      <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
        <div ref={host} className="h-[70vh] min-h-[480px] rounded-[10px] border border-[#273442] bg-[#0c1119]" />
        <aside className="rounded-[10px] border border-[#273442] bg-[#101721] p-4">
          <h3 className="text-sm tracking-wide">JEDNOSTKA</h3>
          {selected ? (
            <div className="mt-2 text-sm leading-relaxed">
              <Row k="ID" v={selected.id} />
              <Row k="Nazwa" v={selected.label} />
              <Row k="Typ" v={selected.type} />
              <Row k="Status" v={selected.status} />
              <Row k="Właściciel" v={selected.owner ?? "UNKNOWN"} />
              <Row k="Administrator" v={selected.admin ?? "UNKNOWN"} />
              <Row k="Krytyczność" v={selected.criticality} />
              <Row k="Opis" v={selected.description} />
              <Row k="Źródło" v={selected.evidence} />
              <h4 className="mt-3 text-xs tracking-wide text-[#8593a5]">POWIĄZANIA</h4>
              {related.length ? related.map((item) => <p key={item} className="border-b border-[#273442] py-2">{item}</p>) : <p className="py-2 text-[#8593a5]">Brak udokumentowanych relacji.</p>}
            </div>
          ) : (
            <p className="mt-2 text-sm text-[#8593a5]">Wybierz jednostkę na grafie.</p>
          )}
          <h3 className="mt-4 text-sm tracking-wide">SPIS</h3>
          <div className="mt-2 max-h-64 overflow-auto text-sm">
            {auditOn && findings.length ? (
              findings.map((item) => (
                <p key={item} className="border-b border-[#273442] py-2 text-[#ffc857]">
                  {item}
                </p>
              ))
            ) : (
              <p className="text-[#00ed38]">Brak wykrytych problemów strukturalnych.</p>
            )}
          </div>
          <p className="mt-3 text-xs text-[#8593a5]">
            Indeks ma 14 stron. To dokumenty, nie serwery. Nie stoją na grafie jako maszyny.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-block rounded-md bg-[#151e2a] px-3 py-2 text-xs">
      {label}
      <strong className="mt-1 block text-2xl text-[#00ed38]">{value}</strong>
    </span>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <p className="border-b border-[#273442] py-2">
      <b>{k}: </b>
      {v}
    </p>
  );
}
