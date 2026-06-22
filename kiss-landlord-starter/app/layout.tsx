import "./globals.css";
import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";
export const metadata: Metadata = { title: "KISS Landlord", description: "Landlord paperwork without the headache." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en-GB"><body><div className="flex min-h-screen bg-slate-950"><Sidebar /><main className="flex-1 p-4 md:p-8">{children}</main></div></body></html>; }
