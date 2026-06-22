import { PageHeader } from "@/components/PageHeader";
import { DocumentCard } from "@/components/DocumentCard";
import { documents } from "@/lib/sampleData";
export default function Page() { return <div><PageHeader title="Documents" subtitle="Document metadata, linked compliance items and expiry visibility." /><div className="grid gap-4 xl:grid-cols-2">{documents.map((document) => <DocumentCard key={document.id} document={document} />)}</div></div>; }
