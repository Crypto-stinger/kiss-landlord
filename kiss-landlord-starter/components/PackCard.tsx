import { StatusBadge } from "@/components/StatusBadge";
export function PackCard({ pack }: { pack: any }) {
  const disabled = pack.status === "Coming Soon";
  return <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5"><div className="flex items-start justify-between gap-4"><div><h3 className="font-semibold text-white">{pack.name}</h3><p className="mt-1 text-sm text-slate-400">{pack.description}</p></div><StatusBadge status={pack.status} /></div><div className="mt-4 text-lg font-bold text-white">{pack.price}</div><ul className="mt-4 space-y-1 text-sm text-slate-300">{pack.features.map((feature: string)=><li key={feature}>• {feature}</li>)}</ul><button disabled={disabled} className="mt-5 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400">{pack.status === "Active" ? "Active" : pack.status === "Coming Soon" ? "Coming Soon" : "Activate"}</button></div>;
}
