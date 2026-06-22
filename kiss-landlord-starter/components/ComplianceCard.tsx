import { StatusBadge } from "@/components/StatusBadge";
export function ComplianceCard({ item }: { item: any }) {
  return <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5"><div className="flex items-start justify-between gap-4"><div><h3 className="font-semibold text-white">{item.title}</h3><p className="text-sm text-slate-400">{item.property}</p></div><StatusBadge status={item.status} /></div><div className="mt-4 space-y-1 text-sm text-slate-300"><div>Type: {item.type}</div><div>Expiry: {item.expiryDate || "Not recorded"}</div><div>Responsible: {item.responsible}</div><div>Linked document: {item.linkedDocument || "Missing"}</div></div></div>;
}
