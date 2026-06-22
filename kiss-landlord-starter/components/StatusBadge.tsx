import { statusTone } from "@/lib/statusRules";
export function StatusBadge({ status }: { status: string }) {
  const tone = statusTone(status);
  const classes = { green:"bg-green-500/15 text-green-300 border-green-500/30", amber:"bg-amber-500/15 text-amber-300 border-amber-500/30", red:"bg-red-500/15 text-red-300 border-red-500/30", grey:"bg-slate-500/15 text-slate-300 border-slate-500/30" }[tone];
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${classes}`}>{status}</span>;
}
