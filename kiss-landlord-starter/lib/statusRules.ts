export type ComplianceStatus = "Valid" | "Due Soon" | "Expired" | "Missing" | "Check Needed" | "Not Required";
export function calculateComplianceStatus(args:{requiredStatus:"Yes"|"No"|"Unsure"; expiryDate?:string|null; hasLinkedDocument?:boolean; today?:Date;}): ComplianceStatus {
  const today = args.today ?? new Date();
  if (args.requiredStatus === "No") return "Not Required";
  if (args.requiredStatus === "Unsure") return "Check Needed";
  if (!args.hasLinkedDocument && !args.expiryDate) return "Missing";
  if (!args.expiryDate) return "Check Needed";
  const expiry = new Date(args.expiryDate);
  if (Number.isNaN(expiry.getTime())) return "Check Needed";
  const days = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (days < 0) return "Expired";
  if (days <= 90) return "Due Soon";
  return "Valid";
}
export function statusTone(status:string): "green"|"amber"|"red"|"grey" {
  if (["Green","Valid","Active","Completed"].includes(status)) return "green";
  if (["Amber","Due Soon","Check Needed","Pending"].includes(status)) return "amber";
  if (["Red","Expired","Missing","Urgent","Overdue"].includes(status)) return "red";
  return "grey";
}
