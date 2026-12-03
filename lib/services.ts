import type { PhotoName } from "@/components/Photo";

export type GroupId = "build" | "ai" | "automate" | "advise" | "hiring";

export const groups: { id: GroupId; name: string; blurb: string }[] = [
  { id: "build", name: "Build", blurb: "Products your customers and team use every day." },
  { id: "ai", name: "AI & data", blurb: "Agents, language models and the data underneath them." },
  { id: "automate", name: "Automate & integrate", blurb: "Connect your tools so the routine work runs itself." },
  { id: "advise", name: "Design, advise & support", blurb: "The thinking before the build and the care after it." },
  { id: "hiring", name: "Talent assessment", blurb: "Online assessments and hiring drives we run for employers." },
];

export type Service = {
  slug: string;
  name: string;
  group: GroupId;
  short: string;
  intro: string;
  deliverables: string[];
  stack: string[];
  timeline: string;
  engagement: string;
  faqs: { q: string; a: string }[];
  related: string[];
  /** Photo for the page head (components/Photo.tsx); defaults to the group photo. */
  image?: PhotoName;
  /** How the engagement runs, if it differs from the usual understand / design / build / launch. */
  steps?: [string, string][];
};

export const services: Service[] = [
  // ---------------------------------------------------------------- Build
  {
    slug: "web-apps-saas",
    name: "Web apps & SaaS",
    group: "build",
    short: "Customer portals, dashboards and multi-tenant SaaS products.",
    intro:
      "Booking systems, customer portals, internal dashboards and full SaaS products with billing and team accounts. We build them to load fast, stay secure and be easy for your team to run.",
    deliverables: [
      "Clickable prototype signed off before development starts",
      "Production web app with login, roles and permissions",
      "Admin panel for your team to manage content, users and data",
      "Multi-tenant setup with per-customer data isolation, when you need it",
      "Automated tests, error monitoring and a deployment pipeline",
      "Handover docs and a recorded walkthrough",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Supabase"],
    timeline: "6–12 weeks for a first release",
    engagement: "Fixed scope and quote per phase",
    faqs: [
      { q: "Can you take over an app someone else started?", a: "Yes. We start with a one-week code and infrastructure review, tell you plainly what to keep and what to fix, then quote the work." },
      { q: "Who owns the code?", a: "You do. The repository, cloud accounts and domains are in your name from day one." },
    ],
    related: ["apis-backend", "ui-ux-design", "cloud-devops"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    group: "build",
    short: "iOS and Android apps from one codebase.",
    intro:
      "Apps your customers keep on their home screen: bookings, loyalty, ordering, member areas and field-team tools. One codebase ships to both stores, which saves time and budget without feeling second-rate.",
    deliverables: [
      "iOS and Android apps built cross-platform",
      "Push notifications, deep links and offline support where it matters",
      "Payments, maps, camera and other device features",
      "App Store and Play Store listings and submission",
      "Crash reporting and analytics from the first release",
    ],
    stack: ["React Native", "Expo", "Flutter", "Firebase", "Supabase"],
    timeline: "8–14 weeks to store launch",
    engagement: "Fixed scope and quote per phase",
    faqs: [
      { q: "Do I need a web app as well?", a: "Often the same backend serves both. We plan them together so you pay for it once." },
      { q: "What if the store rejects the app?", a: "We handle submission and any rework the review asks for. It's part of the quote." },
    ],
    related: ["web-apps-saas", "apis-backend", "whatsapp-payments"],
  },
  {
    slug: "websites-ecommerce",
    name: "Websites & e-commerce",
    group: "build",
    short: "Fast marketing sites and online stores your team can edit.",
    intro:
      "Company sites, project microsites, landing pages and online stores. They're quick to load and built to rank, and your team can update them without calling a developer.",
    deliverables: [
      "Design and build of every page, mobile-first",
      "Content management your team can use",
      "Store setup with catalogue, checkout and Indian payment methods",
      "SEO basics: metadata, sitemaps, structured data and speed",
      "Lead forms connected to your CRM, email or WhatsApp",
    ],
    stack: ["Next.js", "Sanity", "Shopify", "WordPress (headless)", "Vercel"],
    timeline: "3–6 weeks",
    engagement: "Fixed quote",
    faqs: [
      { q: "Can I edit the site myself?", a: "Yes. Every text, image and page you'd normally change is editable from a simple dashboard." },
      { q: "Do you write the content?", a: "We can draft it with you, or work from yours. Either way it's written for your buyers, not for search engines." },
    ],
    related: ["ui-ux-design", "whatsapp-payments", "qa-security-performance"],
  },
  {
    slug: "apis-backend",
    name: "APIs & backend",
    group: "build",
    short: "Clean APIs, solid databases and real integrations.",
    intro:
      "The part nobody sees and everybody depends on. We design the API, model the data, wire up third-party services and make sure it holds up when traffic grows.",
    deliverables: [
      "API design with documentation your other teams can follow",
      "Database schema, migrations and access rules",
      "Authentication, roles and audit logs",
      "Integrations with payment, messaging, CRM and ERP systems",
      "Background jobs, queues and scheduled tasks",
      "Load testing and monitoring",
    ],
    stack: ["Node.js", "Python", "PostgreSQL", "Redis", "REST", "GraphQL"],
    timeline: "4–10 weeks",
    engagement: "Fixed scope, or monthly for ongoing work",
    faqs: [
      { q: "Can you work alongside my in-house frontend team?", a: "Yes. We agree the API contract first, so both sides can build in parallel." },
      { q: "Do you write tests?", a: "Every endpoint ships with automated tests that run before each deploy." },
    ],
    related: ["web-apps-saas", "cloud-devops", "legacy-modernisation"],
  },
  {
    slug: "custom-erp-crm",
    name: "Custom ERP & CRM",
    group: "build",
    short: "Business systems shaped around how you actually work.",
    intro:
      "When off-the-shelf software forces your team into spreadsheets on the side, we build the system around your process instead: projects, inventory, billing, approvals, sales pipelines and the reports you actually read.",
    deliverables: [
      "Process mapping workshop with the people who'll use it",
      "Modules for your workflows: sales, projects, inventory, billing, HR",
      "Role-based permissions and approval chains",
      "Dashboards and exports for owners and finance",
      "Data migration from spreadsheets or your old system",
      "Training for your team",
    ],
    stack: ["React", "Next.js", "PostgreSQL", "Supabase", "Row-level security"],
    timeline: "10–20 weeks, released module by module",
    engagement: "Fixed quote per module",
    faqs: [
      { q: "Why not just use Zoho or Salesforce?", a: "Often you should, and we'll say so. Custom pays off when your process is your advantage, or when licence costs per seat get heavy." },
      { q: "Can it serve several companies or branches?", a: "Yes. We build multi-tenant systems where each branch or client company only ever sees its own data." },
    ],
    related: ["data-dashboards", "legacy-modernisation", "workflow-automation"],
  },
  {
    slug: "mvp-for-startups",
    name: "MVPs for startups",
    group: "build",
    short: "From idea to a launched product in fixed weeks.",
    intro:
      "You have an idea and a deadline. We cut it to the smallest version real users will pay for, build it in a fixed number of weeks, and launch it with analytics so you learn from day one.",
    deliverables: [
      "Scoping sprint: users, core flow and what to leave out",
      "Clickable prototype to test with real users",
      "Launched web or mobile MVP with payments if needed",
      "Analytics and feedback loop set up from launch",
      "Investor-ready demo and technical write-up",
    ],
    stack: ["Next.js", "React Native", "Supabase", "Stripe / Razorpay", "PostHog"],
    timeline: "6–10 weeks",
    engagement: "Fixed price, fixed timeline",
    faqs: [
      { q: "Do you take equity?", a: "No. We work for a fixed fee so you keep your cap table clean." },
      { q: "What happens after launch?", a: "You can keep us on a monthly plan to iterate, or hand over to your own hires with full docs." },
    ],
    related: ["ui-ux-design", "web-apps-saas", "fractional-cto"],
  },

  // ---------------------------------------------------------------- AI & data
  {
    slug: "ai-agents-chatbots",
    name: "AI agents & chatbots",
    group: "ai",
    short: "Agents that answer, qualify, book and follow up.",
    intro:
      "Agents that work on WhatsApp, web chat, email or voice. They answer from your own documents, qualify enquiries, book appointments and hand the warm ones to a human, so nothing waits until Monday.",
    deliverables: [
      "Agent design: what it may say, do and never do",
      "Knowledge base built from your approved documents",
      "Channels: WhatsApp, website chat, email, Instagram",
      "Actions: booking, CRM updates, payment links, reminders",
      "Human hand-off with alerts and escalation",
      "Weekly report on conversations and outcomes",
    ],
    stack: ["Claude", "OpenAI", "LangGraph", "WhatsApp Cloud API", "Supabase pgvector"],
    timeline: "3–6 weeks to go live",
    engagement: "Setup fee plus monthly running",
    faqs: [
      { q: "Will it make things up?", a: "It answers only from approved information. When it isn't sure, it says so and hands over to your team." },
      { q: "Does it speak Hindi or other Indian languages?", a: "Yes. Agents reply in the language the customer writes in, and we test each language on real conversations before launch." },
    ],
    related: ["llm-rag-integration", "whatsapp-payments", "workflow-automation"],
  },
  {
    slug: "llm-rag-integration",
    name: "LLM & RAG integration",
    group: "ai",
    short: "Add GPT or Claude to the products you already have.",
    intro:
      "Search that understands questions, copilots inside your app, document summaries and drafting tools. We connect language models to your data safely and measure whether the answers are any good.",
    deliverables: [
      "Use-case review: where AI saves real time, and where it doesn't",
      "Retrieval pipeline over your documents, database or tickets",
      "In-app AI features: search, summaries, drafting, classification",
      "Evaluation set to measure answer quality before launch",
      "Cost controls, caching and usage dashboards",
    ],
    stack: ["Claude", "OpenAI", "pgvector", "Pinecone", "LlamaIndex", "Python"],
    timeline: "3–8 weeks",
    engagement: "Fixed scope per feature",
    faqs: [
      { q: "Is our data used to train the model?", a: "No. We use enterprise API terms where your data isn't used for training, and keep sensitive data in your own cloud." },
      { q: "Which model do you use?", a: "Whichever does your task best for the cost. We test a few on your own examples before choosing." },
    ],
    related: ["ai-agents-chatbots", "data-dashboards", "ml-computer-vision"],
  },
  {
    slug: "data-dashboards",
    name: "Data & dashboards",
    group: "ai",
    short: "One place to see the numbers that run your business.",
    intro:
      "Sales, marketing spend, operations and finance live in different tools. We pull them into one place and build dashboards that answer the questions you ask every Monday.",
    deliverables: [
      "Metric definitions agreed with you, written down",
      "Data pipelines from your CRM, ads, sheets and databases",
      "A clean warehouse your team can query",
      "Dashboards for owners, sales and operations",
      "Scheduled reports by email or WhatsApp",
    ],
    stack: ["PostgreSQL", "BigQuery", "dbt", "Metabase", "Looker Studio", "Python"],
    timeline: "3–6 weeks",
    engagement: "Fixed quote, optional monthly upkeep",
    faqs: [
      { q: "We only use Excel. Is that enough to start?", a: "Yes. Most projects start with spreadsheets. We automate what you already track first." },
      { q: "Can we see ad spend against sales?", a: "Yes. Connecting Meta and Google ads to your CRM to show cost per booked visit or sale is a common first dashboard." },
    ],
    related: ["custom-erp-crm", "workflow-automation", "llm-rag-integration"],
  },
  {
    slug: "ml-computer-vision",
    name: "ML & computer vision",
    group: "ai",
    short: "Custom models for documents, images and video.",
    intro:
      "Reading invoices and IDs, checking product photos, counting stock from a camera, predicting demand. When a general model isn't enough, we train or tune one on your data.",
    deliverables: [
      "Feasibility check on a sample of your real data",
      "Data labelling plan and training set",
      "Trained model with accuracy measured on held-out data",
      "API or on-device deployment",
      "Monitoring for drift once it's live",
    ],
    stack: ["Python", "PyTorch", "OpenCV", "YOLO", "Cloud OCR"],
    timeline: "4–12 weeks",
    engagement: "Paid feasibility sprint, then fixed quote",
    faqs: [
      { q: "How much data do we need?", a: "It depends on the task. The feasibility sprint tells you, with your own data, before you commit to the full build." },
      { q: "Can it run without internet?", a: "Yes. Models can run on a phone or an edge device when connectivity is poor." },
    ],
    related: ["llm-rag-integration", "data-dashboards", "apis-backend"],
  },

  // ---------------------------------------------------------------- Automate & integrate
  {
    slug: "workflow-automation",
    name: "Workflow automation",
    group: "automate",
    short: "Connect your CRM, sheets, forms and inboxes.",
    intro:
      "Leads copied from portals by hand, follow-ups that depend on someone remembering, reports built every Friday. We connect your tools so the repetitive work happens on its own, and nothing falls through.",
    deliverables: [
      "Audit of the manual steps costing your team the most hours",
      "Automations across CRM, email, sheets, forms and WhatsApp",
      "Error alerts so a failed step never goes unnoticed",
      "A simple map of every automation and what it does",
      "Before-and-after report on hours saved",
    ],
    stack: ["n8n", "Make", "Zapier", "Google Apps Script", "Node.js"],
    timeline: "1–4 weeks",
    engagement: "Fixed quote, optional monthly care",
    faqs: [
      { q: "Do we need to change our tools?", a: "Usually not. We connect what you already use." },
      { q: "What if an automation breaks?", a: "Every flow alerts us and you when a step fails, and our care plan covers fixes." },
    ],
    related: ["whatsapp-payments", "ai-agents-chatbots", "custom-erp-crm"],
  },
  {
    slug: "whatsapp-payments",
    name: "WhatsApp API & payments",
    group: "automate",
    short: "WhatsApp Business API, Razorpay, Stripe, SMS and maps.",
    intro:
      "Your customers live on WhatsApp and pay by UPI. We set up the official WhatsApp Business API, payment gateways and messaging so confirmations, reminders and receipts go out on their own.",
    deliverables: [
      "WhatsApp Business API setup and template approval",
      "Automated confirmations, reminders and broadcasts",
      "Razorpay, Stripe or Cashfree checkout and payment links",
      "Webhooks that update your CRM or database on payment",
      "Refunds, invoices and reconciliation reports",
    ],
    stack: ["WhatsApp Cloud API", "Razorpay", "Stripe", "Cashfree", "MSG91", "Google Maps"],
    timeline: "1–3 weeks",
    engagement: "Fixed quote",
    faqs: [
      { q: "Will our number get banned?", a: "We use the official API with approved templates and opt-ins, which is how you avoid bans." },
      { q: "Can customers pay inside WhatsApp?", a: "Yes. We send payment links or use WhatsApp Pay where it's available for your business." },
    ],
    related: ["ai-agents-chatbots", "workflow-automation", "mobile-apps"],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    group: "automate",
    short: "Cloud setup, CI/CD, monitoring and cost control.",
    intro:
      "Deploys that need one person and a prayer, surprise cloud bills, no backups. We set up your infrastructure so releases are routine, outages are rare and costs are predictable.",
    deliverables: [
      "Cloud accounts set up properly, in your name",
      "Automated build, test and deploy pipelines",
      "Backups, monitoring, uptime alerts and logs",
      "Staging and production environments",
      "Cost review and right-sizing",
    ],
    stack: ["AWS", "Google Cloud", "Vercel", "Docker", "GitHub Actions", "Terraform"],
    timeline: "1–4 weeks",
    engagement: "Fixed setup, optional monthly management",
    faqs: [
      { q: "Can you cut our AWS bill?", a: "Usually, yes. A cost review often finds idle resources and oversized servers in the first week." },
      { q: "Will there be downtime during the move?", a: "We plan migrations to avoid it, and rehearse on staging first." },
    ],
    related: ["apis-backend", "legacy-modernisation", "maintenance-amc"],
  },
  {
    slug: "legacy-modernisation",
    name: "Legacy modernisation",
    group: "automate",
    short: "Move old systems forward without stopping the business.",
    intro:
      "The old PHP app, the Access database, the single-tenant system you now need to sell to many clients. We modernise in stages, so the business keeps running while the system underneath changes.",
    deliverables: [
      "Assessment of the current system and a staged plan",
      "Data migration with checks at every step",
      "Single-tenant to multi-tenant conversion",
      "Rewrites module by module, behind the same interface",
      "Regression tests so nothing your team relies on breaks",
    ],
    stack: ["PostgreSQL", "Node.js", "Next.js", "Docker", "Row-level security"],
    timeline: "Planned in stages of 4–8 weeks",
    engagement: "Paid assessment, then fixed quote per stage",
    faqs: [
      { q: "Do we have to rewrite everything?", a: "Rarely. Most systems improve faster by replacing the worst parts first." },
      { q: "Can the old and new run together?", a: "Yes. Running both side by side during the move is how we keep risk low." },
    ],
    related: ["apis-backend", "cloud-devops", "custom-erp-crm"],
  },

  // ---------------------------------------------------------------- Design, advise & support
  {
    slug: "ui-ux-design",
    name: "UI/UX & product design",
    group: "advise",
    short: "Research, flows, prototypes and design systems.",
    intro:
      "Design is part of how we deliver, not an afterthought. We talk to your users, map the flows, and hand over screens and a design system developers can build from exactly.",
    deliverables: [
      "User interviews and a short findings report",
      "User flows and wireframes",
      "High-fidelity screens for mobile and desktop",
      "Clickable Figma prototype",
      "Design system: colours, type, components and states",
    ],
    stack: ["Figma", "FigJam", "Maze", "Design tokens"],
    timeline: "2–6 weeks",
    engagement: "Fixed quote",
    faqs: [
      { q: "Can you redesign without rebuilding?", a: "Yes. We can refresh the interface of an existing product and work with your developers to ship it." },
      { q: "Do we get the Figma files?", a: "Yes, everything, organised so your team can keep using it." },
    ],
    related: ["websites-ecommerce", "mvp-for-startups", "web-apps-saas"],
  },
  {
    slug: "fractional-cto",
    name: "Fractional CTO & consulting",
    group: "advise",
    short: "Senior technical judgement, a few days a month.",
    intro:
      "You need someone senior to choose the stack, review vendors, hire developers and own the roadmap, but not a full-time CTO yet. We do that work part-time, on your side of the table.",
    deliverables: [
      "Architecture and stack decisions, written down",
      "Vendor and agency proposal reviews",
      "Hiring help: job specs, technical interviews, onboarding",
      "Quarterly technical roadmap",
      "Monthly review of delivery, risk and spend",
    ],
    stack: ["Architecture reviews", "Decision records", "Roadmaps"],
    timeline: "Ongoing, minimum three months",
    engagement: "Monthly retainer",
    faqs: [
      { q: "Will you push us to hire Logic & Loop for the build?", a: "No. Advice comes first. If another team is the better fit, we'll say so." },
      { q: "How much time do we get?", a: "Typically two to six days a month, agreed up front." },
    ],
    related: ["mvp-for-startups", "qa-security-performance", "legacy-modernisation"],
  },
  {
    slug: "qa-security-performance",
    name: "QA, security & performance audits",
    group: "advise",
    short: "Find the bugs, holes and slow pages before customers do.",
    intro:
      "A fixed-length audit of your app or site: what breaks, what leaks, what's slow. You get a prioritised report with fixes, and we can make those fixes too.",
    deliverables: [
      "Functional testing of key user journeys",
      "Security review against OWASP Top 10, plus access-control checks",
      "Speed and Core Web Vitals report",
      "Automated end-to-end tests for critical flows",
      "Prioritised fix list with effort estimates",
    ],
    stack: ["Playwright", "OWASP ZAP", "Lighthouse", "k6"],
    timeline: "1–2 weeks",
    engagement: "Fixed price",
    faqs: [
      { q: "Is this a full penetration test?", a: "It's a practical security review. For formal compliance we can bring in a certified tester." },
      { q: "Will you fix what you find?", a: "If you want. The report stands on its own either way." },
    ],
    related: ["maintenance-amc", "cloud-devops", "fractional-cto"],
  },
  {
    slug: "ai-training-workshops",
    name: "AI training & workshops",
    group: "advise",
    short: "Teach your team to use AI well, on their own work.",
    intro:
      "Hands-on sessions where your team uses AI tools on their real tasks: sales follow-ups, reports, content, research. They leave with prompts, workflows and guardrails that fit how you work.",
    deliverables: [
      "Pre-workshop survey of roles and daily tasks",
      "Half-day or full-day hands-on sessions",
      "A prompt and workflow library for your team",
      "AI usage guidelines covering data and privacy",
      "Follow-up session after 30 days",
    ],
    stack: ["Claude", "ChatGPT", "Gemini", "Your own tools"],
    timeline: "1–2 weeks to prepare and deliver",
    engagement: "Fixed price per workshop",
    faqs: [
      { q: "Is this for technical teams?", a: "It's for everyone. Sessions are tailored to the roles in the room." },
      { q: "Online or in person?", a: "Either. In-person works best for groups over ten." },
    ],
    related: ["ai-agents-chatbots", "workflow-automation", "llm-rag-integration"],
  },
  {
    slug: "maintenance-amc",
    name: "Maintenance & AMC",
    group: "advise",
    short: "Monthly care: fixes, updates, uptime and small changes.",
    intro:
      "Software needs looking after. Our care plans cover security updates, bug fixes, monitoring and a pool of hours for small improvements, with a clear response time.",
    deliverables: [
      "Uptime and error monitoring",
      "Security patches and dependency updates",
      "Bug fixes with an agreed response time",
      "Monthly hours for small changes",
      "Monthly report of what was done",
    ],
    stack: ["Sentry", "Uptime monitoring", "Automated backups"],
    timeline: "Ongoing",
    engagement: "Monthly or annual plan",
    faqs: [
      { q: "Can you maintain software another team built?", a: "Yes. We start with a short review, then take it on." },
      { q: "What if we need more hours one month?", a: "Extra work is quoted up front, at the same rate." },
    ],
    related: ["cloud-devops", "qa-security-performance", "dedicated-developers"],
  },
  {
    slug: "dedicated-developers",
    name: "Dedicated developers",
    group: "advise",
    short: "A developer or small squad working inside your team.",
    intro:
      "When you have a roadmap and need more hands, we place a developer or a small squad in your team. They join your standups and your tools, backed by our senior review.",
    deliverables: [
      "Developers matched to your stack",
      "Onboarding within a week",
      "Daily updates and weekly demos",
      "Code review by a senior engineer",
      "Easy scale up or down each month",
    ],
    stack: ["React", "Next.js", "React Native", "Node.js", "Python"],
    timeline: "Start within 1–2 weeks",
    engagement: "Monthly, per developer",
    faqs: [
      { q: "Is there a minimum term?", a: "One month. Most teams stay longer, but you're never locked in." },
      { q: "What if it's not a good fit?", a: "We replace the developer at no cost." },
    ],
    related: ["maintenance-amc", "fractional-cto", "web-apps-saas"],
  },

  // ---------------------------------------------------------------- Hiring & assessments
  {
    slug: "online-assessments",
    name: "Online assessments (OA)",
    group: "hiring",
    short: "Campus and off-campus tests we design, proctor and evaluate for you.",
    intro:
      "You choose the roles and the dates. We write a fresh test for every drive, run it under proctoring on the platform you prefer, check every submission for copying and AI help, and hand back a ranked shortlist with the evidence behind it.",
    deliverables: [
      "Role-specific test design: aptitude, coding, technical and communication sections",
      "Fresh questions written for every drive, so leaked question banks don't help",
      "Candidate invites, reminders and a help desk on test day",
      "Webcam and screen proctoring with tab-switch and face checks",
      "Checks for copied code and AI-written answers after the test",
      "A ranked shortlist with section scores and integrity flags, ready for interviews",
    ],
    stack: ["Your platform or one we set up", "Coding tests", "Webcam & screen proctoring", "Plagiarism checks", "AI-answer detection"],
    timeline: "2–3 weeks from brief to test day",
    engagement: "Per drive, or a yearly contract for repeat hiring",
    faqs: [
      { q: "Can you run it on the platform we already use?", a: "Yes. We can run the drive on the assessment platform you already license, or set one up for you. Either way we write the questions, run the drive and own the evaluation." },
      { q: "How do you stop cheating?", a: "Fresh questions for every drive, proctoring during the test, and checks afterwards for copied code and AI-written answers. Flagged candidates come with the evidence, so your team makes the final call." },
      { q: "How many candidates can you handle?", a: "We size each drive before we quote: test windows, slots and support staff are planned around your candidate count and the colleges involved." },
      { q: "What happens to candidate data?", a: "Candidates give consent before the test, data is kept only as long as the contract allows, and we sign a data-processing agreement in line with India's Digital Personal Data Protection Act." },
    ],
    related: ["hiring-drives", "data-dashboards", "ai-agents-chatbots"],
    steps: [
      ["Brief", "Roles, skills, candidate count and dates. You get a test plan and a fixed quote per drive."],
      ["Build the test", "Fresh questions written and reviewed with your hiring team, then a trial run before candidates see it."],
      ["Run the drive", "Invites, proctored test windows and a help desk while candidates take the test."],
      ["Shortlist", "Scores, integrity checks and a ranked shortlist with evidence, usually within days of the test."],
    ],
  },
  {
    slug: "hiring-drives",
    name: "Managed hiring drives",
    group: "hiring",
    short: "The whole drive, from registration to offer letters, run for you.",
    intro:
      "For teams that would rather not run a drive at all. We take your brief and run everything in between: registration, the online assessment, interview scheduling for your panels, candidate communication and the offer tracker, with one report at the end.",
    deliverables: [
      "A drive plan agreed upfront: colleges or channels, dates, rounds and cut-offs",
      "Registration page and candidate updates by email and WhatsApp",
      "The online assessment, designed, proctored and evaluated",
      "Interview scheduling for your panels, with reminders and no-show follow-ups",
      "A live dashboard of every candidate's stage for your hiring team",
      "Offer and joining tracker, and a report once the drive closes",
    ],
    stack: ["Your platform or one we set up", "Registration & communication", "WhatsApp & email", "Interview scheduling", "Live drive dashboard"],
    timeline: "3–6 weeks per drive, depending on rounds",
    engagement: "Per drive, or a yearly contract for repeat hiring",
    faqs: [
      { q: "Can we hand over only some rounds?", a: "Yes. Choose the rounds you want us to run, from the assessment alone to the whole drive. We fit around your process and your interview panels." },
      { q: "Who do candidates hear from?", a: "Your company. Every message goes out in your name and branding; we work behind the scenes." },
      { q: "What does a yearly contract include?", a: "A set number of drives a year at a fixed price per drive, one team that learns your roles and your hiring bar, and reporting across drives so you can compare colleges and channels." },
    ],
    related: ["online-assessments", "whatsapp-payments", "data-dashboards"],
    image: "exam-hall",
    steps: [
      ["Plan", "Colleges or channels, rounds, cut-offs and dates agreed with you. A fixed quote per drive or for the year."],
      ["Register", "Registration opens and candidates get every update by email and WhatsApp, in your name."],
      ["Assess & interview", "The online assessment, then interviews scheduled straight into your panels' calendars."],
      ["Offer & report", "Offers and joining tracked to the end, then a report comparing colleges, rounds and drop-offs."],
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicesIn = (g: GroupId) => services.filter((s) => s.group === g);
export const groupName = (g: GroupId) => groups.find((x) => x.id === g)!.name;

const groupPhoto: Record<GroupId, PhotoName> = {
  build: "code-screen",
  ai: "analytics-dashboard",
  automate: "workflow-automation",
  advise: "whiteboard-sketch",
  hiring: "computer-lab",
};
export const servicePhoto = (s: Service): PhotoName => s.image ?? groupPhoto[s.group];
