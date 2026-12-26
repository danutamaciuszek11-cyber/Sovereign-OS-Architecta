export type DepNode = { id: string; label: string; shelf: string; type: string; status: string };
export type DepEdge = { from: string; to: string; type: string; status: string; source: string };

/** Publiczna mapa kierunku. Operacyjny graf zależności nie należy do wizytówki. */
export const DEP_NODES: DepNode[] = [
  { id: "PUB-KANON", label: "Kanon", shelf: "ATLAS", type: "WARSTWA", status: "CONFIRMED" },
  { id: "PUB-SWIATY", label: "Światy", shelf: "ATLAS", type: "WARSTWA", status: "CONFIRMED" },
  { id: "PUB-OTWARTE", label: "Sprawy otwarte", shelf: "ATLAS", type: "WARSTWA", status: "OPEN" },
  { id: "PUB-SEPOLIA", label: "Plan Sepolia", shelf: "ATLAS", type: "WARSTWA", status: "PROPOSED" },
];

export const DEP_EDGES: DepEdge[] = [
  { from: "PUB-KANON", to: "PUB-SWIATY", type: "OPISUJE", status: "CONFIRMED", source: "publiczny atlas" },
  { from: "PUB-KANON", to: "PUB-OTWARTE", type: "ZOSTAWIA", status: "OPEN", source: "publiczny atlas" },
  { from: "PUB-SWIATY", to: "PUB-SEPOLIA", type: "PLAN", status: "PROPOSED", source: "docs/SEPOLIA_DEPLOYMENT_PLAN.md" },
];

export const DEP_NOTE =
  "Publiczny graf kierunku NEXUS. Nie zawiera inwentarza hosta, plików prywatnych ani raportów operacyjnych.";
