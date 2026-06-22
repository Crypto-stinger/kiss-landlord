import { PageHeader } from "@/components/PageHeader";
import { ReminderCard } from "@/components/ReminderCard";
import { reminders } from "@/lib/sampleData";
export default function Page() { return <div><PageHeader title="Reminders" subtitle="Upcoming, overdue and custom landlord reminders." /><div className="grid gap-4 xl:grid-cols-2">{reminders.map((reminder) => <ReminderCard key={reminder.id} reminder={reminder} />)}</div></div>; }
