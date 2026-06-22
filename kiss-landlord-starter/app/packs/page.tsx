import { PageHeader } from "@/components/PageHeader";
import { PackCard } from "@/components/PackCard";
import { packs } from "@/lib/sampleData";
export default function PacksPage() { return <div><PageHeader title="Start with the essentials. Add only the packs you need." subtitle="Start free with your core dashboard and property records. Add compliance, documents, reminders and AI only when you need them." /><div className="grid gap-4 xl:grid-cols-3">{packs.map((pack) => <PackCard key={pack.id} pack={pack} />)}</div></div>; }
