import { STATUS_KOD, STATUS_KOLOR, type StatusKanonu } from "@/lib/atlas/kanon";

export function StatusKanonuBadge({ status }: { status: StatusKanonu }) {
  const kolor = STATUS_KOLOR[status];
  return (
    <span
      className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase"
      style={{ color: kolor, borderColor: kolor }}
      title={STATUS_KOD[status]}
    >
      {status}
    </span>
  );
}
