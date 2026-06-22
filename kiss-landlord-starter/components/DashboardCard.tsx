export function DashboardCard({ label, value, helper }: { label: string; value: string | number; helper?: string }) {
  return <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-sm"><div className="text-sm text-slate-400">{label}</div><div className="mt-2 text-3xl font-bold text-white">{value}</div>{helper ? <div className="mt-2 text-xs text-slate-500">{helper}</div> : null}</div>;
}
