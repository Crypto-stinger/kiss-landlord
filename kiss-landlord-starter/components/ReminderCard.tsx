import { StatusBadge } from "@/components/StatusBadge";
export function ReminderCard({ reminder }: { reminder: any }) {
  return <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5"><div className="flex items-start justify-between gap-4"><div><h3 className="font-semibold text-white">{reminder.name}</h3><p className="text-sm text-slate-400">{reminder.property}</p></div><StatusBadge status={reminder.status} /></div><div className="mt-4 space-y-1 text-sm text-slate-300"><div>Type: {reminder.type}</div><div>Date: {reminder.date}</div><div>Priority: {reminder.priority}</div><div>Notes: {reminder.notes}</div></div></div>;
}
