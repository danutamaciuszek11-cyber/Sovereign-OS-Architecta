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

/** Publiczny, minimalny widok. Nie jest inwentarzem hosta. */
export const INVENTORY: {
  units: JednostkaInfrastruktury[];
  relations: RelacjaInfrastruktury[];
} = {
  units: [
    {
      id: "PUB-ATLAS",
      label: "Atlas Eterniverse",
      type: "API",
      status: "CONFIRMED",
      description: "Publiczna wizytówka. Nie opisuje portów, kont ani stanu hosta.",
      criticality: "LOW",
      evidence: "Warstwa A — PUBLIC ATLAS.",
    },
    {
      id: "PUB-SEPOLIA",
      label: "Plan Sepolia",
      type: "API",
      status: "UNVERIFIED",
      description: "Plan kotwicy skrótu. Wdrożenie nie nastąpiło.",
      criticality: "LOW",
      evidence: "docs/SEPOLIA_DEPLOYMENT_PLAN.md",
    },
  ],
  relations: [
    {
      from: "PUB-ATLAS",
      to: "PUB-SEPOLIA",
      type: "PLAN",
      status: "UNVERIFIED",
      evidence: "Plan, nie test i nie produkcja.",
    },
  ],
};
