export const properties = [
  {id:"p1",name:"Riverside Heights Apt 402",address:"Riverside Heights, Flat 402",type:"Flat",tenancyType:"AST",localAuthority:"Plymouth City Council",status:"Amber",nextDeadline:"EPC review due soon",nextAction:"Check EPC rating and upload latest certificate",mainContact:"Tenant"},
  {id:"p2",name:"Oakwood Family Home",address:"12 Oakwood Avenue",type:"House",tenancyType:"Periodic",localAuthority:"Plymouth City Council",status:"Green",nextDeadline:"Gas certificate due Jan 2027",nextAction:"No urgent action",mainContact:"Owner"},
  {id:"p3",name:"Student Hub",address:"44 Union Street",type:"HMO",tenancyType:"Licence",localAuthority:"Plymouth City Council",status:"Red",nextDeadline:"HMO licence missing",nextAction:"Upload or renew HMO licence",mainContact:"Manager"}
];
export const complianceItems = [
  {id:"c1",title:"Gas Safety Certificate",property:"Oakwood Family Home",type:"Gas Safety Certificate",status:"Valid",expiryDate:"2027-01-10",responsible:"Owner",linkedDocument:"Gas Safety Certificate - 12 High St"},
  {id:"c2",title:"Energy Performance Certificate",property:"Riverside Heights Apt 402",type:"EPC",status:"Due Soon",expiryDate:"2026-09-15",responsible:"Owner",linkedDocument:"Energy Performance Certificate"},
  {id:"c3",title:"HMO Licence",property:"Student Hub",type:"HMO Licence",status:"Missing",expiryDate:"",responsible:"Owner",linkedDocument:""}
];
export const documents = [
  {id:"d1",name:"Gas Safety Certificate - 12 High St",property:"Oakwood Family Home",category:"Compliance",linkedComplianceItem:"Gas Safety Certificate",issueDate:"2026-01-10",expiryDate:"2027-01-10",status:"Valid",aiSummary:"Annual gas safety certificate. Valid until January 2027.",uploadedDate:"2026-06-20",responsiblePerson:"Nigel Ponting",notes:"Annual gas safety check completed."},
  {id:"d2",name:"Energy Performance Certificate",property:"Riverside Heights Apt 402",category:"Compliance",linkedComplianceItem:"EPC",issueDate:"2016-09-15",expiryDate:"2026-09-15",status:"Due Soon",aiSummary:"EPC approaching renewal window.",uploadedDate:"2026-06-20",responsiblePerson:"Nigel Ponting",notes:"Review before advertising or renewing tenancy."},
  {id:"d3",name:"HMO Licence",property:"Student Hub",category:"Council",linkedComplianceItem:"HMO Licence",issueDate:"",expiryDate:"",status:"Missing",aiSummary:"No current HMO licence record found.",uploadedDate:"2026-06-20",responsiblePerson:"Nigel Ponting",notes:"Critical missing document."}
];
export const reminders = [
  {id:"r1",name:"EPC Rating Update",property:"Riverside Heights Apt 402",type:"Certificate Expiry",date:"2026-08-15",priority:"High",status:"Pending",notes:"EPC expires soon. Arrange review."},
  {id:"r2",name:"HMO Licence Check",property:"Student Hub",type:"Missing Document",date:"2026-06-25",priority:"Urgent",status:"Overdue",notes:"HMO licence missing."}
];
export const packs = [
  {id:"pk1",name:"Core Dashboard",status:"Active",price:"Included",description:"Main dashboard, account basics, simple navigation and status overview.",features:["Dashboard cards","Status overview","Simple navigation"]},
  {id:"pk2",name:"Property Records Pack",status:"Active",price:"Included",description:"Add and manage property details, tenancy type, local authority and notes.",features:["Property records","Local authority","Main contact","Notes"]},
  {id:"pk3",name:"Compliance Tracker Pack",status:"Active",price:"£5/month",description:"Track key landlord compliance items, dates and missing documents.",features:["Gas safety","EICR","EPC","Deposit","HMO licence"]},
  {id:"pk4",name:"Document Vault Pack",status:"Active",price:"£5/month",description:"Upload, organise and link landlord documents by property.",features:["Document metadata","Expiry dates","Linked compliance items"]},
  {id:"pk5",name:"Reminder Engine Pack",status:"Active",price:"£5/month",description:"Track upcoming, overdue and missing tasks.",features:["Due soon","Overdue","Custom reminders"]},
  {id:"pk6",name:"Ask KISS Pack",status:"Active",price:"£5/month",description:"Plain-English assistant for missing documents, deadlines and next actions.",features:["Suggested questions","Next actions","MVP placeholder"]},
  {id:"pk7",name:"Tenant Pack",status:"Coming Soon",price:"£5/month",description:"Tenant records, move-in and move-out checklists.",features:["Tenant records","Move-in checklist","Move-out checklist"]},
  {id:"pk8",name:"Maintenance Pack",status:"Coming Soon",price:"£5/month",description:"Repairs, contractors, quotes and maintenance history.",features:["Repair records","Contractors","Invoices"]},
  {id:"pk9",name:"Finance Pack",status:"Coming Soon",price:"£7/month",description:"Rent tracking, expenses, tax categories and CSV export.",features:["Rent","Expenses","CSV export"]},
  {id:"pk10",name:"HMO Pack",status:"Coming Soon",price:"£10/month",description:"HMO licence tracking, room records and safety checks.",features:["Room records","Fire checks","Licence tracking"]},
  {id:"pk11",name:"Contractor Pack",status:"Coming Soon",price:"£5/month",description:"Contractor directory, trade type, certificates and job history.",features:["Directory","Certificates","Job history"]},
  {id:"pk12",name:"AI Letter Pack",status:"Coming Soon",price:"£7/month",description:"Draft simple landlord letters and notices. Not legal advice.",features:["Letters","Notices","Legal caution wording"]}
];
