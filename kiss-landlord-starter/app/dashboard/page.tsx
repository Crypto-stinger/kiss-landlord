import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { properties, complianceItems, documents, reminders, packs } from "@/lib/sampleData";
export default function DashboardPage() {
  const urgent = complianceItems.filter((i) => ["Expired", "Missing"].includes(i.status)).length;
  const expiring = complianceItems.filter((i) => i.status === "Due Soon").length;
  const missingDocs = documents.filter((d) => d.status === "Missing").length;
  return <div><PageHeader title="Dashboard" subtitle="What needs your attention today?" /><div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6"><DashboardCard label="Properties" value={properties.length} /><DashboardCard label="Urgent items" value={urgent} /><DashboardCard label="Expiring soon" value={expiring} /><DashboardCard label="Missing documents" value={missingDocs} /><DashboardCard label="Tasks due" value={reminders.length} /><DashboardCard label="Active packs" value={packs.filter((p) => p.status === "Active").length} /></div><section className="mt-8"><h2 className="mb-4 text-xl font-semibold text-white">Property status</h2><div className="grid gap-4 xl:grid-cols-2">{properties.map((property) => <PropertyCard key={property.id} property={property} />)}</div></section></div>;
}
