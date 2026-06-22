import { PageHeader } from "@/components/PageHeader";
import { ComplianceCard } from "@/components/ComplianceCard";
import { complianceItems } from "@/lib/sampleData";
export default function Page() { return <div><PageHeader title="Compliance" subtitle="Track missing, due soon, expired and valid compliance items." /><div className="grid gap-4 xl:grid-cols-2">{complianceItems.map((item) => <ComplianceCard key={item.id} item={item} />)}</div></div>; }
