// Portfolio content is maintained in this file; there is no content editor.
export const SEED_PROJECTS = [
  { id: "realm-keeper", slug: "realm-keeper", order: 0, title: "Realm Keeper",
    desc: "A free, unofficial Crystal Realms companion by KLEI Labs. Plan farming profits with a learning harvest engine, estimate Seed Maker returns, and manage timers and market prices on Android or in the browser.",
    role: "Personal project · KLEI Labs", stack: ["React", "Vite", "Android"],
    live: "https://titoayban.itch.io/realm-keeper", liveLabel: "Open Realm Keeper",
    images: ["/projects/realm-1.png"] },
  { id: "lad", slug: "lad-enterprises", order: 1, title: "LAD Enterprises",
    desc: "My first professional client project: a redesign of an existing business website for LAD Enterprises, delivered as a cleaner, fully responsive site.",
    role: "Project Manager & Frontend Developer",
    did: [
      "Managed the project end to end while a teammate took the lead on programming, as he wanted to try leading",
      "Worked as Frontend Developer and Web Design Contributor, collaborating with an internship partner to redesign and improve the existing website",
      "Refined website content, interface details, visual layout, navigation, and overall user experience",
      "Assisted with final deployment adjustments to prepare the website for release",
    ],
    stack: ["PHP Blade", "Laravel"], live: "https://lad-enterprises.com", liveLabel: "lad-enterprises.com",
    images: ["/projects/lad-1.png", "/projects/lad-2.png", "/projects/lad-3.png"] },
  { id: "kttm", slug: "kttm-records-system", order: 2, title: "KTTM Records System",
    desc: "A completed internal intellectual property records management system for the Knowledge & Technology Transfer Management Office at Batangas State University. Built to centralize records previously organized through manual paperwork, Google Sheets, and Google Drive.",
    role: "Lead Developer (OJT)",
    status: "Completed · Local system",
    accessNote: "This is an internal office system. The source code and live system are private; this portfolio case study showcases the interface and my development contributions.",
    features: [
      { title: "IP records management", desc: "Create, view, update, search, and filter intellectual property records across filing types, campuses, and statuses." },
      { title: "Analytics dashboard", desc: "Visualize filing trends, registration statuses, and campus-level summaries to support office reporting." },
      { title: "Data import and export", desc: "Batch-import records, check for duplicate registration numbers, and export filtered records for reporting." },
      { title: "Workflow tracking", desc: "Track deadlines and submissions with a calendar, record change history, and activity logs." },
      { title: "Staff and developer interfaces", desc: "Separate account and profile workflows, office tools, and system maintenance interfaces." },
    ],
    did: [
      "Led the development of the completed Laravel and PostgreSQL-based office database system, including CRUD workflows, data management, and analytics.",
      "Organized and validated nearly 3,000 intellectual property records, including copyright documentation, to improve data consistency.",
      "Contributed to interface design, record search and reporting workflows, and database integration for day-to-day office use.",
      "Assisted staff with basic computer, software, and system troubleshooting during my internship.",
    ],
    stack: ["Laravel 12", "PHP", "Blade", "PostgreSQL", "JavaScript", "Tailwind CSS", "Vite"], live: "", liveLabel: "",
    images: ["/projects/kttm-1.png", "/projects/kttm-2.png"],
    imageCaptions: ["System landing page — overview of IP filing categories and record totals.", "Office dashboard — filing trends, record statuses, and campus-level summaries."] },
  { id: "castillo", slug: "castillo-children-clinic", order: 3, title: "Castillo Children Clinic",
    desc: "A web-based pediatric clinic system (Pediatric Analysis System) built as another team's capstone project, covering appointment scheduling, patient records, and data exchange with a smart wellness kiosk.",
    role: "Frontend Developer (contributor)",
    did: [
      "Improved the user interface to enhance layout, navigation, and overall user experience",
      "Supported backend and database improvements for clinic-related records",
      "Integrated API communication between the clinic system and the kiosk system to enable online data transfer between both platforms",
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js"], live: "", liveLabel: "",
    images: ["/projects/castillo-1.png", "/projects/castillo-2.png", "/projects/castillo-3.png"] },
];
// Latest Realm Keeper development update (owner-supplied release notes).
export const REALM_KEEPER_DEVLOG = [
  {
    "title": "Harvest memory",
    "before": "Learning data was tied to individual Profit Projects and lost when a project was deleted.",
    "after": "Harvest evidence now lives in a separate on-device store. Deleting a project preserves evidence unless explicitly selected; saves are atomic, and older data is imported automatically on first launch."
  },
  {
    "title": "Engine Knowledge",
    "before": "There was no way to inspect or correct learned harvest data.",
    "after": "Settings → Engine Knowledge compares observed and configured rates, supports correcting or removing harvests, resetting knowledge, and tuning estimates. Backups include knowledge and restores merge it without duplicates."
  },
  {
    "title": "Reference-only estimates",
    "before": "Settings chances were treated as measured facts even without logs.",
    "after": "Without logs, estimates are labeled Reference only. Plans are stress-tested at 0×, 0.25×, 0.5×, 1× and 1.5× the configured chance, with verdicts labeled Profitable/Loss within tested assumptions and a break-even chance when calculable (otherwise unavailable)."
  },
  {
    "title": "Learning over time",
    "before": "Learning depended on existing projects and did not account for game changes.",
    "after": "The engine blends logs with configured chances and shows a plausible range. Game-update periods keep older evidence separate, and a hint flags three recent harvests that all differ from earlier ones."
  },
  {
    "title": "Planting and mutations",
    "before": "Planting was a dropdown selection.",
    "after": "Planting cards compare planting alone or paired, show mutation results and chances, and explain how mutation-result crops are produced."
  },
  {
    "title": "Token price accuracy",
    "before": "Decimal prices could be misread, clearing one field erased the other, and Token-only crops could be treated as free.",
    "after": "Decimal prices work correctly; Shard and Token fields remain independent. Token-only crops use Tokens, and mixed-currency plans report each amount separately."
  },
  {
    "title": "Profit results",
    "before": "Dense tables made the source of uncertainty hard to find.",
    "after": "A plain-language summary puts Needs attention first, with scenario cards on phones and a two-column layout on tablets."
  },
  {
    "title": "Seed Maker",
    "before": "Not available.",
    "after": "Log Seed Maker outcomes to learn seed chance and Shards per crop with a plausible range, or enter known values to estimate any quantity."
  },
  {
    "title": "Daz-l assistant",
    "before": "17 help topics.",
    "after": "28 help topics in English, Filipino and Spanish, with improved ordinary-question matching and answers based on the active project's numbers."
  },
  {
    "title": "Browser distribution",
    "before": "Android only.",
    "after": "A browser build for itch.io complements Android, with a one-command rebuild workflow."
  }
];

export const SEED_EXPERIENCE = [{
  id: "ojt", order: 1, role: "OJT Intern", org: "KTTM Office — Batangas State University",
  duration: "500 Hours · On-the-Job Training", period: "Feb 2026 – May 2026",
  summary: "500 hours immersed in real office operations — handling IP records, building the systems the office actually needed, providing tech support, and picking up my first freelance client along the way.",
  highlights: [
    { title: "IP Records & Database System", desc: "Assisted in processing and organizing copyright and intellectual property documents, then helped build the office a proper database system to replace their reliance on Google Sheets and Google Drive — later developed further into the KTTM Records System." },
    { title: "IT & Technical Support", desc: "Handled day-to-day technical issues around the office — PC formatting, file backups, and troubleshooting software problems — plus produced graphic design work, infographics, and PPT presentations using Canva." },
    { title: "First Freelance Client", desc: "Gained my first client during the internship — my supervisor's own business. I rebuilt his existing website using the same tech stack from the KTTM system, improved on the original design, and hosted it live as LAD Enterprises." },
  ],
}];
export const SEED_CERTS = [
  {
    id: "software-testing-fundamentals", order: 1,
    title: "Software Testing Fundamentals and Methodologies",
    issuer: "Microsoft via Coursera", status: "Completed", date: "December 23, 2026",
    url: "https://coursera.org/verify/SPMK9DX6W5PT",
  },
  { id: "nc2", order: 2, title: "NC II – Computer Systems Servicing", issuer: "TESDA National Certificate II · Computer Servicing", status: "Passed", date: "September 2026", url: "" },
];
