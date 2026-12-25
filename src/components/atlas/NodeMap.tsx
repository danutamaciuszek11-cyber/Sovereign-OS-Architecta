import { useEffect, useMemo, useRef, useState } from "react";
import { DataSet } from "vis-data";
import { Network } from "vis-network";
import "vis-network/styles/vis-network.css";
import { DEP_EDGES, DEP_NODES, DEP_NOTE, type DepNode } from "@/lib/atlas/node-deps";

const SHELF_COLOR: Record<string, string> = {
  ATLAS: "#e5e9ef",
  WYCIAGI: "#ff668a",
  SPLATANIE: "#b47cff",
  "SWIAT-BINARNY": "#00ed38",
  WELIN: "#2699ff",
  WENA: "#ff9d42",
  WIESC: "#f0d34c",
  "NEXUS-MEDIA": "#7ee0c6",
  "MEDIUM-ROUTINE": "#8792a2",
  "KAISA-PLAN": "#c8d0da",
  "KAISA-WATTPAD": "#ff668a",
  MATERIALY: "#c8d0da",
};

const EDGE: Record<string, string> = {
  CONFIRMED: "#00ed38",
  OBSERVED: "#2699ff",
  REPORTED: "#ffc857",
  PROPOSED: "#ff9d42",
  UNVERIFIED: "#8792a2",
};

export function NodeMap() {
  const host = useRef<HTMLDivElement>(null);
  const network = useRef<Network | null>(null);
  const nodes = useRef(new DataSet<{ id: string; label: string; title: string; color: { background: string; border: string }; size: number }>([]));
  const edges = useRef(new DataSet<{ id: string; from: string; to: string; label: string; title: string; color: { color: string }; dashes: boolean }>([]));
  const [shelf, setShelf] = useState("ALL");
  const [selected, setSelected] = useState<DepNode | null>(null);

  const shelves = useMemo(() => ["ALL", ...Array.from(new Set(DEP_NODES.map((node) => node.shelf))).sort()], []);

  const view = useMemo(() => {
    const visible = DEP_NODES.filter((node) => shelf === "ALL" || node.shelf === shelf);
    const ids = new Set(visible.map((node) => node.id));
    const rels = DEP_EDGES.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
    const linked = new Set<string>();
    for (const edge of DEP_EDGES) {
      linked.add(edge.from);
      linked.add(edge.to);
    }
    const orphans = DEP_NODES.filter((node) => !linked.has(node.id));
    return { visible, rels, orphans };
  }, [shelf]);

  useEffect(() => {
    if (!host.current || network.current) return;
    network.current = new Network(
      host.current,
      { nodes: nodes.current, edges: edges.current },
      {
        autoResize: true,
        nodes: { shape: "dot", borderWidth: 2, font: { color: "#ffffff", size: 12 } },
        edges: {
          arrows: { to: { enabled: true, scaleFactor: 0.5 } },
          smooth: { enabled: true, type: "dynamic", roundness: 0.4 },
          font: { color: "#aeb9c8", size: 10, align: "middle" },
        },
        physics: {
          stabilization: { iterations: 180 },
          barnesHut: { gravitationalConstant: -7000, springLength: 160, springConstant: 0.04 },
        },
        interaction: { hover: true, navigationButtons: true, keyboard: true },
      },
    );
    network.current.on("click", (params) => {
      const id = params.nodes[0];
      if (typeof id !== "string") return;
      setSelected(DEP_NODES.find((node) => node.id === id) ?? null);
    });
    return () => {
      network.current?.destroy();
      network.current = null;
    };
  }, []);

  useEffect(() => {
    nodes.current.clear();
    edges.current.clear();
    nodes.current.add(
      view.visible.map((node) => ({
        id: node.id,
        label: node.label,
        title: node.shelf + " · " + node.type + " · " + node.status,
        color: {
          background: SHELF_COLOR[node.shelf] ?? "#8995a5",
          border: node.type === "SHELF" ? "#ffffff" : "#1b2430",
        },
        size: node.type === "SHELF" ? 28 : node.type === "SECURITY" ? 18 : 14,
      })),
    );
    edges.current.add(
      view.rels.map((edge, index) => ({
        id: "E" + index,
        from: edge.from,
        to: edge.to,
        label: edge.type,
        title: edge.status + " · " + edge.source,
        color: { color: EDGE[edge.status] ?? "#8792a2" },
        dashes: edge.status !== "CONFIRMED",
      })),
    );
  }, [view]);

  const related = selected
    ? DEP_EDGES.filter((edge) => edge.from === selected.id || edge.to === selected.id)
    : [];

  return (
    <div className="text-[#e8edf5]">
      <p className="mb-3 text-xs leading-relaxed text-[#8593a5]">{DEP_NOTE}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        <select
          value={shelf}
          onChange={(event) => setShelf(event.target.value)}
          className="h-11 rounded-md border border-[#344354] bg-[#151e2a] px-3 text-sm"
        >
          {shelves.map((item) => (
            <option key={item} value={item}>
              {item === "ALL" ? "Wszystkie półki" : item}
            </option>
          ))}
        </select>
        <span className="inline-block rounded-md bg-[#151e2a] px-3 py-2 text-xs">
          WĘZŁY
          <strong className="mt-1 block text-2xl text-[#00ed38]">{view.visible.length}</strong>
        </span>
        <span className="inline-block rounded-md bg-[#151e2a] px-3 py-2 text-xs">
          ZALEŻNOŚCI
          <strong className="mt-1 block text-2xl text-[#00ed38]">{view.rels.length}</strong>
        </span>
        <span className="inline-block rounded-md bg-[#151e2a] px-3 py-2 text-xs">
          BEZ ZALEŻNOŚCI
          <strong className="mt-1 block text-2xl text-[#ffc857]">{view.orphans.length}</strong>
        </span>
      </div>
      <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
        <div ref={host} className="h-[70vh] min-h-[480px] rounded-[10px] border border-[#273442] bg-[#0c1119]" />
        <aside className="rounded-[10px] border border-[#273442] bg-[#101721] p-4 text-sm">
          <h3 className="text-sm tracking-wide">WĘZEŁ</h3>
          {selected ? (
            <div className="mt-2">
              <p className="border-b border-[#273442] py-2">{selected.label}</p>
              <p className="border-b border-[#273442] py-2">Półka: {selected.shelf}</p>
              <p className="border-b border-[#273442] py-2">Typ: {selected.type}</p>
              <p className="border-b border-[#273442] py-2">Status: {selected.status}</p>
              <h4 className="mt-3 text-xs tracking-wide text-[#8593a5]">ZALEŻNOŚCI</h4>
              {related.length ? (
                related.map((edge) => (
                  <p key={edge.from + edge.to + edge.type} className="border-b border-[#273442] py-2">
                    {edge.type} · {edge.status}
                    <span className="mt-1 block text-xs text-[#8593a5]">{edge.source}</span>
                  </p>
                ))
              ) : (
                <p className="py-2 text-[#8593a5]">Brak zależności w tej warstwie. Skład jest w pliku relacji.</p>
              )}
            </div>
          ) : (
            <p className="mt-2 text-[#8593a5]">Wybierz węzeł. Kolor to półka. Przerywana krawędź nie jest potwierdzona.</p>
          )}
          <h4 className="mt-4 text-xs tracking-wide text-[#8593a5]">PÓŁKI BEZ ZALEŻNOŚCI</h4>
          <p className="mt-2 text-xs leading-relaxed text-[#8593a5]">
            {view.orphans.filter((node) => node.type === "SHELF").map((node) => node.label).join(", ") || "Żadna."}
          </p>
        </aside>
      </div>
    </div>
  );
}
