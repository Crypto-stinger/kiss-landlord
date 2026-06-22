import Link from "next/link";
import { NAV_ITEMS, APP_NAME } from "@/lib/constants";
export function Sidebar() {
  return <aside className="hidden min-h-screen w-64 border-r border-slate-700 bg-slate-950 p-5 md:block"><div className="mb-8"><div className="text-xl font-bold text-white">{APP_NAME}</div><div className="text-sm text-slate-400">Keep It Stupid Simple</div></div><nav className="space-y-2">{NAV_ITEMS.map((item)=><Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white">{item.label}</Link>)}</nav></aside>;
}
