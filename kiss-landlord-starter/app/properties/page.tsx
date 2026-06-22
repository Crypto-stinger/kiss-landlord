import { PageHeader } from "@/components/PageHeader";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/lib/sampleData";
export default function Page() { return <div><PageHeader title="Properties" subtitle="Add and manage landlord property records." /><div className="grid gap-4 xl:grid-cols-2">{properties.map((property) => <PropertyCard key={property.id} property={property} />)}</div></div>; }
