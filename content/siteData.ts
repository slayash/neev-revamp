import {
  Activity,
  Archive,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Building2,
  Cloud,
  DatabaseZap,
  FileKey2,
  FileSearch,
  Files,
  FolderCog,
  Handshake,
  Headset,
  LayoutTemplate,
  LucideIcon,
  Mail,
  MonitorCog,
  Newspaper,
  Phone,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Users,
  Waves
} from "lucide-react";

export type PageGroup = "Home" | "Platform" | "Solutions" | "Services" | "Resources" | "Company";

export type PageKey =
  | "home"
  | "content-suite"
  | "cloud"
  | "sap-suite"
  | "archive-platform"
  | "archive-automation"
  | "monitoring"
  | "archive-retrieval"
  | "governance"
  | "data-masking"
  | "purging"
  | "carve-out"
  | "document-automation"
  | "decommissioning"
  | "daaas"
  | "consulting"
  | "support"
  | "about"
  | "contact"
  | "blogs"
  | "news"
  | "webinars"
  | "customer-stories";

export type NarrativeSection = {
  label: string;
  title: string;
  copy: string;
  points: string[];
};

export type ModuleCard = {
  title: string;
  copy: string;
  bullets: string[];
};

export type Metric = {
  value: string;
  label: string;
};

export type StoryCard = {
  eyebrow: string;
  title: string;
  meta: string;
  copy: string;
};

export type TeamMember = {
  name: string;
  role: string;
  copy: string;
};

export type ContactPoint = {
  label: string;
  value: string;
  note: string;
  href?: string;
};

export type SitePageData = {
  key: PageKey;
  group: PageGroup;
  title: string;
  navTitle: string;
  slug: string;
  eyebrow: string;
  headline: string;
  intro: string;
  heroStat: string;
  heroStatLabel: string;
  heroNote: string;
  heroImage: string;
  pageAccent: string;
  icon: LucideIcon;
  proof: string[];
  metrics: Metric[];
  sections: NarrativeSection[];
  modules: ModuleCard[];
  outcomes: string[];
  related: PageKey[];
  stories?: StoryCard[];
  team?: TeamMember[];
  contactPoints?: ContactPoint[];
};

const visuals = {
  platform:
    "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1400&q=80",
  console:
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
  cloud:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
  records:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
  collaboration:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
  archive:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  compliance:
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
  support:
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80"
};

const pageMap: Record<PageKey, SitePageData> = {
  home: {
    key: "home",
    group: "Home",
    title: "Neev Data Redesign",
    navTitle: "Home",
    slug: "",
    eyebrow: "Application-aware archiving for SAP and enterprise systems",
    headline: "A lighter, calmer Neev for complex data lifecycle work.",
    intro:
      "This redesign repositions Neev as a modern enterprise product company: premium typography, cleaner information architecture, quieter interaction design, and richer storytelling across products, solutions, services, and resources.",
    heroStat: "100+",
    heroStatLabel: "companies already using Neev solutions globally",
    heroNote: "Original product story preserved, visual language rebuilt from the ground up.",
    heroImage: visuals.platform,
    pageAccent: "Overview",
    icon: Sparkles,
    proof: ["Content Suite", "Governance", "Archive Access", "Managed Services"],
    metrics: [
      { value: "97%", label: "possible live-system shrink for the right archiving strategy" },
      { value: "2", label: "core stacks: SAP embedded and cloud native" },
      { value: "30+", label: "years of enterprise data and archiving experience reflected in the story" },
      { value: "4", label: "top-level journeys rebuilt: platform, solutions, services, resources" }
    ],
    sections: [
      {
        label: "Why it feels new",
        title: "The old site carried a lot of valuable SAP knowledge, but the interface buried the signal.",
        copy:
          "Neev's current product story is strong: content management, archive automation, retention, carve-outs, data masking, retrieval, and decommissioning. The redesign surfaces that value with disciplined spacing, sharper content hierarchy, and a more executive-ready browsing rhythm.",
        points: ["Sharper messaging", "Cleaner pathing", "Higher visual trust", "Faster scanning"]
      },
      {
        label: "What changes",
        title: "Each page becomes part of one connected system instead of a stack of isolated marketing pages.",
        copy:
          "The experience uses shared structure across the entire site while still giving every page its own posture. Product pages emphasize architecture, solution pages focus on outcomes and workflows, service pages lean into partnership, and resource pages become easier to browse.",
        points: ["Unified header and mega menu", "Consistent motion language", "Reusable content modules", "Premium yet restrained visuals"]
      }
    ],
    modules: [
      {
        title: "Platform narrative",
        copy: "Neev Content Suite becomes the main anchor, with clear routes into SAP and cloud variants.",
        bullets: ["Unified suite story", "Architecture-led modules", "Cleaner stack comparison"]
      },
      {
        title: "Solution clarity",
        copy: "Data lifecycle work is framed around archive, compliance, retrieval, and transformation moments.",
        bullets: ["Data volume management", "Retention and privacy", "Carve-outs and retirements"]
      },
      {
        title: "Service confidence",
        copy: "DAaaS, consulting, and support read like operational partnerships rather than generic services.",
        bullets: ["Managed delivery", "SLA-driven support", "Expert-led roadmaps"]
      }
    ],
    outcomes: ["Better product perception", "More elegant conversion paths", "Less content fatigue", "A stronger enterprise brand"],
    related: ["content-suite", "archive-platform", "governance", "customer-stories"],
    stories: [
      {
        eyebrow: "Products",
        title: "Neev Content Suite",
        meta: "API-led and AI-enabled data and document management",
        copy: "The suite story is reorganized around one foundation with SAP-embedded and cloud-native tracks."
      },
      {
        eyebrow: "Solutions",
        title: "Archive, retain, retrieve",
        meta: "Operational clarity across the lifecycle",
        copy: "Archiving, governance, masking, purge, and access pages are reshaped into a coherent sequence."
      },
      {
        eyebrow: "Services",
        title: "DAaaS and consulting",
        meta: "From platform adoption to sustained execution",
        copy: "Service pages are rewritten around accountability, cadence, and measurable enterprise value."
      }
    ]
  },
  "content-suite": {
    key: "content-suite",
    group: "Platform",
    title: "Neev Content Suite",
    navTitle: "Content Suite",
    slug: "neev-content-suite",
    eyebrow: "Flagship product suite",
    headline: "One suite for enterprise content, archive operations, compliance, and retrieval.",
    intro:
      "Neev Content Suite is reframed as the central product ecosystem for SAP and non-SAP environments. The page highlights the suite architecture first, then guides visitors into SAP embedded and cloud-native paths with less clutter and more confidence.",
    heroStat: "2",
    heroStatLabel: "delivery tracks: SAP embedded and cloud-native SaaS/private cloud",
    heroNote: "Built from Neev's live positioning around API-led, AI-enabled content management.",
    heroImage: visuals.console,
    pageAccent: "Platform",
    icon: LayoutTemplate,
    proof: ["Search", "Archive", "Compliance", "Migration"],
    metrics: [
      { value: "1", label: "unified suite story instead of fragmented feature lists" },
      { value: "7", label: "core module narratives visible at first scan" },
      { value: "0", label: "tolerance for legacy ECM complexity in the new visual language" },
      { value: "24/7", label: "enterprise-readiness signal carried through the UI" }
    ],
    sections: [
      {
        label: "Suite architecture",
        title: "The page now explains what the suite is before asking users to choose where it lives.",
        copy:
          "Neev's original site already describes Content Suite as a next-generation, API-led, AI-enabled foundation. This redesign gives that statement room to breathe and translates it into modular architecture, clearer value pillars, and stronger visual hierarchy.",
        points: ["Shared capabilities", "Cross-stack consistency", "Lower infrastructure burden", "Composable modules"]
      },
      {
        label: "Decision support",
        title: "Visitors can quickly understand when to choose cloud, SAP embedded, or a mixed operating model.",
        copy:
          "Instead of dense lists alone, the page frames the suite around operational questions: where content lives, how it is governed, who needs access, and how fast migrations or archive retrieval should happen.",
        points: ["Stack comparison", "Use-case routing", "Module grouping", "Conversion clarity"]
      }
    ],
    modules: [
      {
        title: "Content Search",
        copy: "Search live and archived business content with business-context-friendly retrieval.",
        bullets: ["Advanced filters", "Mass export", "Business process context"]
      },
      {
        title: "Content Archive",
        copy: "Lean, low-friction archiving for structured and unstructured enterprise records.",
        bullets: ["Serverless posture", "Cloud object store support", "Modern APIs"]
      },
      {
        title: "Content Compliance",
        copy: "Retention, privacy, and governance workflows live alongside the archive foundation.",
        bullets: ["Retention logic", "Legal holds", "Privacy controls"]
      }
    ],
    outcomes: ["Faster buying comprehension", "Stronger product hierarchy", "Cleaner path to demo conversion", "More premium platform perception"],
    related: ["cloud", "sap-suite", "archive-platform", "contact"]
  },
  cloud: {
    key: "cloud",
    group: "Platform",
    title: "Content Suite in Cloud",
    navTitle: "Cloud Suite",
    slug: "content-suite-in-cloud",
    eyebrow: "Cloud-native SaaS and private cloud",
    headline: "A lighter content operating model for distributed teams, modern storage, and API-first workflows.",
    intro:
      "The cloud page is rebuilt around scale, speed, and operational elasticity. It emphasizes modern architecture, open integration, searchable content, document services, and tenant-level controls without sounding heavy.",
    heroStat: "API",
    heroStatLabel: "first architecture with secure search, archive, and document services",
    heroNote: "Draws from Neev's current cloud messaging around scalability, SSO, personalization, and mass import/export.",
    heroImage: visuals.cloud,
    pageAccent: "Cloud",
    icon: Cloud,
    proof: ["Scalable", "Secure", "Observable", "Searchable"],
    metrics: [
      { value: "SSO", label: "ready posture for Azure AD, Okta, Ping, and OIDC flows" },
      { value: "JSON", label: "document database layer for fast onboarding of diverse sources" },
      { value: "3", label: "signature service blocks: search, archive, document workflows" },
      { value: "∞", label: "mass load and export story carried throughout the UI" }
    ],
    sections: [
      {
        label: "Cloud posture",
        title: "The page feels less like a product catalog and more like a modern operating environment.",
        copy:
          "Neev's cloud stack already promises microservices, event-driven design, scalable performance, and flexible storage. The redesign turns those ideas into spatial structure: service panels, data flows, and crisp architecture messaging.",
        points: ["Microservice framing", "Event-driven cues", "Tenant-aware governance", "Performance-led narrative"]
      },
      {
        label: "Practical modules",
        title: "Search, archive, document services, and content loading are given cleaner jobs to do.",
        copy:
          "Each module reads like a capability with an operational purpose, not just a feature name. That makes the cloud offering easier to compare, easier to trust, and easier to remember.",
        points: ["Content Search", "Content Loader", "Document Service", "Content Archive"]
      }
    ],
    modules: [
      {
        title: "Content Loader",
        copy: "Bring large data and document sets into Neev without turning onboarding into a project.",
        bullets: ["Background scheduling", "API invocation", "High-volume indexing"]
      },
      {
        title: "Document Service",
        copy: "Bundle conversion, OCR layering, mass output, and packaging into a reusable service surface.",
        bullets: ["Watermarking", "Format conversion", "Bundling and output"]
      },
      {
        title: "Tenant controls",
        copy: "Keep access, storage, and experience aligned to enterprise governance expectations.",
        bullets: ["Role-based access", "Segregated storage", "Personalized views"]
      }
    ],
    outcomes: ["Lower infrastructure drag", "Cleaner multi-tenant story", "More confident cloud positioning", "Better module discoverability"],
    related: ["content-suite", "sap-suite", "archive-platform", "news"]
  },
  "sap-suite": {
    key: "sap-suite",
    group: "Platform",
    title: "Content Suite in SAP",
    navTitle: "SAP Suite",
    slug: "content-suite-in-sap",
    eyebrow: "SAP-embedded experience",
    headline: "Certified, familiar, and deeply aligned with the way SAP teams actually work.",
    intro:
      "This page leans into what makes Neev strong in SAP environments: ArchiveLink certification, SAP GUI and Fiori compatibility, security inheritance, and broad support for archiving and document scenarios.",
    heroStat: "SAP",
    heroStatLabel: "embedded operations with certified archive, access, compliance, and migration flows",
    heroNote: "Based on the live page's emphasis on certification, Fiori support, and broad scenario coverage.",
    heroImage: visuals.records,
    pageAccent: "SAP",
    icon: Files,
    proof: ["ArchiveLink", "Fiori", "ADK", "Audit support"],
    metrics: [
      { value: "100%", label: "support signal for core SAP archiving and content scenarios" },
      { value: "7", label: "modules already visible on the live page and reorganized here" },
      { value: "RBAC", label: "security and personalization story kept close to the SAP layer" },
      { value: "BTP", label: "extension readiness highlighted without clutter" }
    ],
    sections: [
      {
        label: "Embedded trust",
        title: "The redesign treats SAP familiarity as a premium advantage, not a technical footnote.",
        copy:
          "Users can understand immediately that Neev fits inside existing SAP ways of working. Access to archived data, audit support, content migration, and compliance all feel native to the system rather than bolted on from outside.",
        points: ["ArchiveLink certified", "SAP GUI and Fiori ready", "Application-layer leverage", "Transportable deployment"]
      },
      {
        label: "Scenario coverage",
        title: "The page simplifies a very broad scope without flattening the technical depth.",
        copy:
          "Inbound and outbound documents, KPro scenarios, print lists, ADK files, DART files, migration, and archive access are grouped into clearer operational lanes so the offering feels broad but still understandable.",
        points: ["Documents", "Data archive files", "Archive access", "Migration and compliance"]
      }
    ],
    modules: [
      {
        title: "Archive Access",
        copy: "Give business users transparent access to archived information directly from familiar SAP surfaces.",
        bullets: ["SAP GUI access", "Fiori access", "Higher archiving ROI through usability"]
      },
      {
        title: "Content Migration",
        copy: "Move archive content to lower-cost modern repositories without disrupting access patterns.",
        bullets: ["ArchiveLink migration", "KPro and SAPOffice movement", "Infrastructure simplification"]
      },
      {
        title: "Audit Support",
        copy: "Pull table-based data from databases and archives in a more controlled, user-friendly way.",
        bullets: ["Flexible extraction", "Cockpit-based workflow", "Audit-readiness"]
      }
    ],
    outcomes: ["Higher SAP credibility", "Cleaner embedded story", "Better module comprehension", "Less friction for technical buyers"],
    related: ["content-suite", "archive-retrieval", "archive-automation", "contact"]
  },
  "archive-platform": {
    key: "archive-platform",
    group: "Platform",
    title: "Data Archiving Solutions",
    navTitle: "Archive Platform",
    slug: "data-archiving-solutions",
    eyebrow: "Scalable serverless archive foundation",
    headline: "Serverless archiving for enterprise applications, with less middleware and more control.",
    intro:
      "Neev's archive platform page is redesigned around a crisp value proposition: retain business-complete information in low-friction storage, improve performance, reduce cost, and keep historical data accessible for audits and operations.",
    heroStat: "0",
    heroStatLabel: "dedicated archive database required in the core platform story",
    heroNote: "Grounded in the live page's serverless, least-hop, multi-cloud archive narrative.",
    heroImage: visuals.archive,
    pageAccent: "Archive",
    icon: Archive,
    proof: ["Serverless", "Encrypted", "Compressed", "Compliant"],
    metrics: [
      { value: "4", label: "major cloud object storage families named on the source site" },
      { value: "1", label: "least-hop connection model brought forward as a headline differentiator" },
      { value: "TCO", label: "story centers on lower total cost, not just cheaper storage" },
      { value: "REST", label: "modern access framing for live and historical records" }
    ],
    sections: [
      {
        label: "Foundation",
        title: "The archive platform becomes a product with posture, not just a storage explanation.",
        copy:
          "The page shows how Neev removes redundant middleware, connects directly to modern object stores, and maintains the governance and retrieval qualities enterprise teams need. It feels more architectural and less generic.",
        points: ["Least-hop connectivity", "Object store flexibility", "Searchable historical records", "Lean operations"]
      },
      {
        label: "Use cases",
        title: "Archiving is framed as a strategic move for modernization, compliance, and decommissioning.",
        copy:
          "Rather than treating archiving as back-office housekeeping, the redesign ties it to S/4HANA programs, retention obligations, legacy retirement, and cost optimization in clear enterprise language.",
        points: ["Modernization", "Compliance", "Decommissioning", "Cost reduction"]
      }
    ],
    modules: [
      {
        title: "Storage flexibility",
        copy: "Archive to the object-store environment that already fits your enterprise operating model.",
        bullets: ["Amazon S3", "Azure Blob", "Google Cloud Storage"]
      },
      {
        title: "Retention-aware archive",
        copy: "Keep the archive closely linked to policy and audit expectations instead of treating it as cold storage.",
        bullets: ["Retention management", "Legal hold support", "Evidence-ready lifecycle"]
      },
      {
        title: "Access without lock-in",
        copy: "Historical information remains reachable for business users, auditors, and downstream systems.",
        bullets: ["Search", "Retrieval", "Access controls"]
      }
    ],
    outcomes: ["Sharper differentiation from legacy ECM", "Cleaner multi-cloud story", "More credible modernization angle", "Stronger archive-to-access narrative"],
    related: ["content-suite", "archive-automation", "archive-retrieval", "decommissioning"]
  },
  "archive-automation": {
    key: "archive-automation",
    group: "Solutions",
    title: "Archive Automation",
    navTitle: "Archive Automation",
    slug: "archive-automation",
    eyebrow: "Data volume management",
    headline: "Put SAP archiving on a calmer, more repeatable autopilot.",
    intro:
      "The original page focuses on the manual burden of SAP archiving. The redesign sharpens that into a workflow story about scheduling, sequencing, monitoring, and sustaining the benefits of archiving without constant firefighting.",
    heroStat: "Auto",
    heroStatLabel: "sequenced archiving and reporting across recurring operational runs",
    heroNote: "Built from the live page's promise of variant creation, scheduling, and progress reporting.",
    heroImage: visuals.archive,
    pageAccent: "Automation",
    icon: FolderCog,
    proof: ["Variants", "Scheduling", "Reporting", "Sustained value"],
    metrics: [
      { value: "3", label: "core live-site capability claims reorganized into an operating flow" },
      { value: "12", label: "monthly archive windows a managed program could stabilize" },
      { value: "1", label: "clear archive control surface in place of fragmented copy blocks" },
      { value: "SAP", label: "manual process pain reframed around business continuity" }
    ],
    sections: [
      {
        label: "Operational rhythm",
        title: "Archiving is presented like a managed control loop instead of a one-off task list.",
        copy:
          "The page visually tracks how variants are prepared, jobs are scheduled in sequence, execution is monitored, and outcomes are reported. This makes a technical solution feel more reliable and easier to buy into.",
        points: ["Plan the run", "Sequence jobs", "Watch progress", "Report results"]
      },
      {
        label: "Why it matters",
        title: "Automation is tied to performance, staffing pressure, and migration readiness.",
        copy:
          "For large SAP estates, the problem is not just data growth. It is operational fatigue. The redesign ties automation directly to lower manual attention, better cadence, and stronger long-term archive discipline.",
        points: ["Less manual effort", "Lower error risk", "Better system hygiene", "Sustained DVM gains"]
      }
    ],
    modules: [
      {
        title: "Variant creation",
        copy: "Build reusable archiving patterns for the objects and data families that need recurring attention.",
        bullets: ["Object templates", "Reusable settings", "Faster preparation"]
      },
      {
        title: "Sequenced execution",
        copy: "Run jobs in the correct order with clearer visibility into dependencies and progress.",
        bullets: ["Write and delete order", "Background jobs", "Progress awareness"]
      },
      {
        title: "Archive reporting",
        copy: "See what moved, what lagged, and where the next optimization opportunity lives.",
        bullets: ["Run summaries", "Trend visibility", "Operational proof"]
      }
    ],
    outcomes: ["Better recurring execution", "Lower IT strain", "Improved archive consistency", "Stronger DVM discipline"],
    related: ["monitoring", "archive-retrieval", "daaas", "contact"]
  },
  monitoring: {
    key: "monitoring",
    group: "Solutions",
    title: "Archive Monitoring",
    navTitle: "Monitoring",
    slug: "monitoring",
    eyebrow: "Data volume management insight",
    headline: "See data growth, archive health, and emerging pressure before it becomes an escalation.",
    intro:
      "Neev's menu points to monitoring as part of the DVM story. This redesigned page interprets that role as a visibility layer for archive progress, backlog, growth patterns, and optimization opportunities across SAP estates.",
    heroStat: "Live",
    heroStatLabel: "signals for data growth, backlog risk, and archive opportunity mapping",
    heroNote: "This page is an informed redesign concept derived from Neev's DVM navigation and related archive automation messaging.",
    heroImage: visuals.console,
    pageAccent: "Monitoring",
    icon: MonitorCog,
    proof: ["Growth", "Health", "Backlog", "Insight"],
    metrics: [
      { value: "24/7", label: "operational visibility posture the page is designed to signal" },
      { value: "DVM", label: "monitoring framed as the analytical partner to automation" },
      { value: "1", label: "single command-center narrative for archive operations" },
      { value: "ROI", label: "business case for more aggressive residency decisions" }
    ],
    sections: [
      {
        label: "Visibility",
        title: "Monitoring helps enterprise teams decide what to archive next and where to intervene first.",
        copy:
          "The page is built around practical questions: which objects are growing fastest, which jobs are stalled, where archive windows are slipping, and what decisions will unlock the biggest performance improvement.",
        points: ["Growth analysis", "Job health", "Backlog spotting", "Opportunity ranking"]
      },
      {
        label: "Executive usefulness",
        title: "Data volume metrics are translated into language that supports action, not just observation.",
        copy:
          "The redesign uses KPI surfaces, stage indicators, and editorial summaries so monitoring feels like a business tool as much as a technical one.",
        points: ["Readable dashboards", "Risk awareness", "Trend cues", "Actionable summaries"]
      }
    ],
    modules: [
      {
        title: "Backlog radar",
        copy: "Spot archive objects falling behind before the system footprint turns into performance drag.",
        bullets: ["Thresholds", "Exception flags", "Trend comparison"]
      },
      {
        title: "Growth intelligence",
        copy: "Track which processes and data families create the most storage pressure over time.",
        bullets: ["Object-level growth", "Period comparisons", "Priority mapping"]
      },
      {
        title: "Optimization cues",
        copy: "Turn visibility into the next automation, policy, or archive program decision.",
        bullets: ["Action recommendations", "Readiness signals", "Stakeholder reporting"]
      }
    ],
    outcomes: ["Earlier interventions", "Better archive planning", "More defensible DVM strategy", "Cleaner reporting to leadership"],
    related: ["archive-automation", "archive-retrieval", "daaas", "consulting"]
  },
  "archive-retrieval": {
    key: "archive-retrieval",
    group: "Solutions",
    title: "Retrieve SAP Archived Data",
    navTitle: "Archive Retrieval",
    slug: "sap-retrieve-archive-data",
    eyebrow: "Archive access",
    headline: "Find archived SAP data without dragging users back into brittle, old workflows.",
    intro:
      "Neev's live page emphasizes search, SAP UI integration, compliance, and lower retrieval effort. The redesign sharpens that into a premium access story: locate, preview, export, and prove what happened with historical records.",
    heroStat: "<3s",
    heroStatLabel: "conceptual retrieval feel for high-confidence historical search",
    heroNote: "Grounded in the live archive access page's focus on search filters, SAP integration, and compliance-ready retrieval.",
    heroImage: visuals.records,
    pageAccent: "Retrieval",
    icon: FileSearch,
    proof: ["Search", "Preview", "Export", "Audit"],
    metrics: [
      { value: "ADK", label: "structured archive data retrieval carried into the narrative" },
      { value: "SAP UI", label: "familiar user context preserved across search and access" },
      { value: "0", label: "patience left for slow, manual archive discovery workflows" },
      { value: "RBAC", label: "governed access posture maintained throughout the experience" }
    ],
    sections: [
      {
        label: "Search experience",
        title: "Archived data retrieval is explained like a user experience problem, not just a storage problem.",
        copy:
          "The page clarifies how people locate structured and unstructured archived information through business-aware filters, date ranges, transaction context, and document text rather than relying on obscure technical pathways.",
        points: ["Guided filters", "Document context", "Cross-format retrieval", "Faster investigations"]
      },
      {
        label: "Governed access",
        title: "The redesign balances convenience with compliance and evidence.",
        copy:
          "Retrieval should feel easy for the right user and fully accountable for the organization. The page turns that balance into a visible, trust-building theme.",
        points: ["Controlled access", "Audit support", "Mass extraction", "Regulatory readiness"]
      }
    ],
    modules: [
      {
        title: "Contextual search",
        copy: "Search by transaction, metadata, date windows, or document content instead of memory alone.",
        bullets: ["Structured and unstructured search", "Custom reports", "Business-centric discovery"]
      },
      {
        title: "Embedded SAP access",
        copy: "Keep users in standard SAP GUI, Fiori, or dedicated archive search surfaces when possible.",
        bullets: ["Familiar workflows", "Lower training overhead", "Better adoption"]
      },
      {
        title: "Compliance support",
        copy: "Respond to audits and legal requests with less scrambling and more confidence.",
        bullets: ["Traceable export", "Role-aware access", "Reliable evidence"]
      }
    ],
    outcomes: ["Faster audit response", "Stronger business buy-in for archiving", "Lower search frustration", "Higher archive usability"],
    related: ["archive-platform", "archive-automation", "sap-suite", "customer-stories"]
  },
  governance: {
    key: "governance",
    group: "Solutions",
    title: "Data Governance and Compliance",
    navTitle: "Governance",
    slug: "data-governance-compliance",
    eyebrow: "Retention, privacy, and control",
    headline: "Apply governance without making the information lifecycle harder to run.",
    intro:
      "This page distills Neev's governance story into a more elegant structure: privacy, retention, carve-out readiness, and storage flexibility organized around trust, risk reduction, and operational efficiency.",
    heroStat: "Trust",
    heroStatLabel: "built through retention logic, masking, purge controls, and auditable transitions",
    heroNote: "Built from the live page's framing around data masking, retention management, corporate transformation, and flexible storage.",
    heroImage: visuals.compliance,
    pageAccent: "Governance",
    icon: ShieldCheck,
    proof: ["Mask", "Retain", "Review", "Dispose"],
    metrics: [
      { value: "GDPR", label: "privacy and retention regulations kept visible in the story" },
      { value: "ILM", label: "works with SAP ILM or as a standalone approach" },
      { value: "3", label: "primary governance lanes: privacy, retention, transformation" },
      { value: "40%", label: "audit preparation reduction cited on the live site's industry proof" }
    ],
    sections: [
      {
        label: "Governance posture",
        title: "The redesign makes governance feel precise and measured instead of broad and abstract.",
        copy:
          "Business, legal, and IT all need to see themselves in the page. The structure answers how data is protected, how retention is executed, how transformations remain compliant, and how storage strategies stay flexible.",
        points: ["Retention policy control", "Privacy protection", "Audit-friendly reviews", "Transformation support"]
      },
      {
        label: "Operational fit",
        title: "Governance works best when it is close to the systems and archives people already use.",
        copy:
          "The page shows how Neev can govern online and archived data within SAP-centered environments without presenting compliance as a separate world.",
        points: ["SAP-aware implementation", "Archive-linked governance", "Adaptable rules", "Lower administrative drag"]
      }
    ],
    modules: [
      {
        title: "Retention management",
        copy: "Apply legal and business retention logic without losing operational clarity.",
        bullets: ["Complex rule support", "Legal holds", "Review reporting"]
      },
      {
        title: "Transformation support",
        copy: "Keep governance intact during carve-outs, decommissioning, and migration programs.",
        bullets: ["Controlled separation", "Compliant transitions", "Evidence trails"]
      },
      {
        title: "Flexible storage",
        copy: "Work across cloud, hybrid, and on-premise storage strategies without losing central control.",
        bullets: ["Hybrid posture", "Object storage alignment", "Accessible governance"]
      }
    ],
    outcomes: ["Lower compliance risk", "Stronger cross-team alignment", "Less governance sprawl", "Better audit readiness"],
    related: ["data-masking", "purging", "carve-out", "contact"]
  },
  "data-masking": {
    key: "data-masking",
    group: "Solutions",
    title: "Data Masking in SAP ECC and S/4HANA",
    navTitle: "Data Masking",
    slug: "data-masking-sap-ecc-sap-hana",
    eyebrow: "Privacy controls for SAP landscapes",
    headline: "Protect sensitive SAP data in real time without making the system less usable.",
    intro:
      "Neev's masking page is redesigned around a simple promise: anonymize what must be protected, preserve what teams still need, and keep privacy controls aligned with SAP operations and archived data.",
    heroStat: "PII",
    heroStatLabel: "protected across live and archived workflows with dynamic masking and encryption",
    heroNote: "Based on Neev's live data masking page for SAP ECC and S/4HANA.",
    heroImage: visuals.compliance,
    pageAccent: "Privacy",
    icon: FileKey2,
    proof: ["Dynamic", "Encrypted", "Role-aware", "Compliant"],
    metrics: [
      { value: "4+", label: "global regulatory families called out in the live page" },
      { value: "SAP", label: "privacy model tailored to ECC, HANA, and S/4HANA estates" },
      { value: "Field", label: "level protection carried into the copy structure" },
      { value: "0", label: "interest in exposing sensitive data in test or support environments" }
    ],
    sections: [
      {
        label: "Protection model",
        title: "Masking is framed as active control, not just data hiding.",
        copy:
          "The page walks through dynamic masking, encryption, support for archived information, and user-aware controls with a more premium tone and stronger visual segmentation.",
        points: ["Real-time masking", "Field-level protection", "Archive coverage", "Clear policy surfaces"]
      },
      {
        label: "Business impact",
        title: "Privacy safeguards are linked to secure testing, reporting, and operational continuity.",
        copy:
          "Neev's story becomes easier to buy: people can keep working, analytics can keep running, and enterprise privacy obligations can still be respected.",
        points: ["Safer non-production use", "Operational continuity", "Lower breach exposure", "Regulatory assurance"]
      }
    ],
    modules: [
      {
        title: "Dynamic masking",
        copy: "Anonymize sensitive customer, employee, and financial fields at the moment of access.",
        bullets: ["Real-time protection", "Role-aware views", "Minimal workflow disruption"]
      },
      {
        title: "Archive protection",
        copy: "Carry privacy expectations into long-lived historical data, not just live transactional systems.",
        bullets: ["Archived data controls", "Consistent policy posture", "Search-safe access"]
      },
      {
        title: "Compliance alignment",
        copy: "Stay closer to GDPR, CCPA, HIPAA, and similar privacy obligations across changing SAP estates.",
        bullets: ["Privacy-by-design", "Scalable controls", "Cloud-ready posture"]
      }
    ],
    outcomes: ["Safer testing and support", "Better privacy posture", "Lower regulatory exposure", "More trusted data access"],
    related: ["governance", "purging", "carve-out", "about"]
  },
  purging: {
    key: "purging",
    group: "Solutions",
    title: "Data Purging and Disposition",
    navTitle: "Purging",
    slug: "data-purging-disposition",
    eyebrow: "Retention execution",
    headline: "Dispose of aging data with discipline, evidence, and less operational drama.",
    intro:
      "The redesign keeps Neev's original message about secure purge workflows and legal hold support, but restructures it around defensible decisions, review flow, and enterprise-scale storage relief.",
    heroStat: "End",
    heroStatLabel: "of lifecycle decisions managed with retention policy, review, and proof",
    heroNote: "Based on the live page's focus on retention modules, legal holds, and controlled data lifecycle completion.",
    heroImage: visuals.archive,
    pageAccent: "Disposition",
    icon: DatabaseZap,
    proof: ["Eligibility", "Review", "Approval", "Deletion"],
    metrics: [
      { value: "Hold", label: "legal hold support called out directly in the live copy" },
      { value: "Review", label: "purging reframed as a governed approval workflow" },
      { value: "Audit", label: "reporting posture kept visible across the page" },
      { value: "Cost", label: "storage reduction story made more tangible" }
    ],
    sections: [
      {
        label: "Defensible deletion",
        title: "The page centers on confidence before action, not deletion for its own sake.",
        copy:
          "Users can see how expired data is identified, how exceptions are handled, how holds prevent mistakes, and how the organization retains evidence of every major purge decision.",
        points: ["Eligibility checks", "Legal holds", "Audit trails", "Measured deletion"]
      },
      {
        label: "Storage relief",
        title: "Purging is connected to lower cost and lower risk at the same time.",
        copy:
          "That dual value matters. The redesign balances the compliance story with tangible operational benefits so the page reads as both disciplined and practical.",
        points: ["Reduced storage load", "Lower compliance burden", "Clear review flow", "Traceable outcomes"]
      }
    ],
    modules: [
      {
        title: "Retention review",
        copy: "Review expired data against policy before anything is removed from the environment.",
        bullets: ["Rule-based eligibility", "Stakeholder approvals", "Exception handling"]
      },
      {
        title: "Controlled disposition",
        copy: "Execute deletion in a way that is measured, auditable, and aligned with enterprise governance.",
        bullets: ["Deletion logs", "Evidence records", "Operational safeguards"]
      },
      {
        title: "Ongoing reporting",
        copy: "Keep compliance teams and IT leaders aligned on what was retained, held, or purged.",
        bullets: ["Dashboards", "Review reports", "Audit support"]
      }
    ],
    outcomes: ["Reduced data bloat", "More defensible deletion", "Better legal alignment", "Cleaner end-of-life operations"],
    related: ["governance", "data-masking", "daaas", "contact"]
  },
  "carve-out": {
    key: "carve-out",
    group: "Solutions",
    title: "Data Carve Out",
    navTitle: "Data Carve-Out",
    slug: "data-carve-out",
    eyebrow: "Corporate transformation",
    headline: "Separate the right data, preserve continuity, and keep the carve-out compliant.",
    intro:
      "The live page covers mergers, acquisitions, divestitures, extraction, masking, purge, and migration compatibility. The redesign reorganizes that complexity into a precise transformation journey that enterprise stakeholders can understand faster.",
    heroStat: "M&A",
    heroStatLabel: "ready workflows for selective extraction, secure transition, and post-move access",
    heroNote: "Grounded in Neev's current carve-out page and its SAP-specific guidance.",
    heroImage: visuals.collaboration,
    pageAccent: "Transformation",
    icon: Boxes,
    proof: ["Scope", "Extract", "Validate", "Continue"],
    metrics: [
      { value: "30%", label: "project timeline reduction cited in live carve-out proof" },
      { value: "SAP", label: "specialized carve-out story for ECC and S/4HANA" },
      { value: "Mask", label: "privacy protection included alongside extraction and purge" },
      { value: "JSON", label: "modern target-readiness subtext carried through the design" }
    ],
    sections: [
      {
        label: "Precision",
        title: "Carve-outs are presented as selective operations, not blunt migrations.",
        copy:
          "The redesign shows how teams isolate the right data, protect what should stay private, preserve dependent records, and move into new environments with less ambiguity.",
        points: ["Selective extraction", "Dependency awareness", "Mask or purge where needed", "Target alignment"]
      },
      {
        label: "Continuity",
        title: "Business continuity stays visible before, during, and after the separation.",
        copy:
          "A carve-out should not create a data blackout. The page emphasizes continued access, validation, and compliant evidence after the transformation is complete.",
        points: ["Operational continuity", "Audit trails", "Archived data access", "Reduced disruption"]
      }
    ],
    modules: [
      {
        title: "Segmentation logic",
        copy: "Identify in-scope entities, periods, and business objects without flattening critical relationships.",
        bullets: ["Entity scoping", "Rule-based extraction", "Integrity checks"]
      },
      {
        title: "Compliance-driven migration",
        copy: "Carry governance and retention expectations through the transition instead of repairing them later.",
        bullets: ["GDPR-aware flow", "Deletion evidence", "Transfer controls"]
      },
      {
        title: "SAP-specific expertise",
        copy: "Use SAP-aware extraction paths that preserve business context and reduce manual reconstruction.",
        bullets: ["ADK-aware workflows", "Dependent table handling", "ECC and S/4HANA fit"]
      }
    ],
    outcomes: ["Cleaner divestitures", "Lower migration risk", "Better post-move access", "More controlled transformations"],
    related: ["governance", "decommissioning", "consulting", "customer-stories"]
  },
  "document-automation": {
    key: "document-automation",
    group: "Solutions",
    title: "Document Automation",
    navTitle: "Document Automation",
    slug: "document-automation-solution",
    eyebrow: "Document-centric operations",
    headline: "Ingest, classify, route, and retrieve documents without turning the workflow into manual drag.",
    intro:
      "Neev's live page covers ingestion, indexing, routing, and search across SAP and SaaS interfaces. The redesign turns that into a more contemporary document operations story with clear entry points and calmer interface language.",
    heroStat: "OCR",
    heroStatLabel: "enabled document capture, indexing, workflow routing, and search at scale",
    heroNote: "Built from Neev's live document automation solution page.",
    heroImage: visuals.records,
    pageAccent: "Documents",
    icon: ScanSearch,
    proof: ["Ingest", "Index", "Route", "Search"],
    metrics: [
      { value: "1", label: "document operations flow spanning capture to retrieval" },
      { value: "SAP", label: "embedded workflow routing story preserved from the source page" },
      { value: "Mass", label: "batch-friendly posture brought forward in the visual design" },
      { value: "UI", label: "SaaS and SAP access framed as equally intuitive entry points" }
    ],
    sections: [
      {
        label: "Capture and control",
        title: "The page treats document automation as an operational system, not a utility add-on.",
        copy:
          "Large document intake, indexing, and routing problems are translated into a more legible flow: capture, classify, hand off, and retrieve. That makes the value clearer to both operations leaders and technical buyers.",
        points: ["Automated ingestion", "Structured indexing", "Routing workflows", "Storage discipline"]
      },
      {
        label: "Search and service",
        title: "Users can see what happens after capture, which is where many document pages lose clarity.",
        copy:
          "Search, mass download, conversion, and archive-linked lifecycle controls are shown as part of the same experience, so the product feels complete rather than modular to a fault.",
        points: ["Robust search", "Mass output", "Conversion services", "Retention-aware lifecycle"]
      }
    ],
    modules: [
      {
        title: "Automated ingestion",
        copy: "Handle single files or bulk intake with less manual touch and more consistency.",
        bullets: ["Folder intake", "High-volume batches", "Reduced manual burden"]
      },
      {
        title: "Smart indexing",
        copy: "Organize captured content so downstream search and workflow behavior remain fast and predictable.",
        bullets: ["Metadata capture", "Lean archive storage", "Retrieval readiness"]
      },
      {
        title: "Workflow routing",
        copy: "Move the right document to the right person or process without creating more coordination debt.",
        bullets: ["Manual or automatic routing", "SAP process context", "Higher throughput"]
      }
    ],
    outcomes: ["Lower document handling friction", "Better process speed", "Cleaner retrieval", "More digitized operations"],
    related: ["content-suite", "cloud", "governance", "contact"]
  },
  decommissioning: {
    key: "decommissioning",
    group: "Solutions",
    title: "Legacy System Decommissioning",
    navTitle: "Decommissioning",
    slug: "decommissioning-legacy-systems",
    eyebrow: "Retire systems without losing history",
    headline: "Decommission legacy applications while keeping critical records secure, searchable, and compliant.",
    intro:
      "Neev's live decommissioning page is already strong on cost, risk, compliance, and modernization. The redesign makes that story more decisive by showing how archive, access, and governance work together after the old system is gone.",
    heroStat: "60%",
    heroStatLabel: "cost reduction cited in live-site proof for decommissioning programs",
    heroNote: "Built directly from Neev's current decommissioning page and supporting blog themes.",
    heroImage: visuals.platform,
    pageAccent: "Retirement",
    icon: Activity,
    proof: ["Retain", "Retire", "Access", "Modernize"],
    metrics: [
      { value: "40%", label: "operational cost reduction cited in a related live blog case study" },
      { value: "1", label: "unified archive destination instead of old-system sprawl" },
      { value: "AI", label: "future-readiness angle preserved from current messaging" },
      { value: "Secure", label: "decommissioning tied to risk reduction, not just savings" }
    ],
    sections: [
      {
        label: "Why old systems stay",
        title: "The page acknowledges the real reason legacy applications survive: the data still matters.",
        copy:
          "That tension becomes the heart of the redesign. Enterprises want to retire obsolete infrastructure, but they still need historical data for audits, reporting, and business continuity. Neev becomes the controlled bridge between those realities.",
        points: ["Historical access", "Compliance continuity", "Lower maintenance cost", "Modernization enablement"]
      },
      {
        label: "How it works",
        title: "Archive, access, retention, and controlled disposition are shown as one practical framework.",
        copy:
          "The page avoids speaking only in generalities. It makes the post-decommissioned state visible: searchable data, unified repositories, role-aware access, and a measured lifecycle after the source system is turned off.",
        points: ["Structured extraction", "Archive landing zone", "Searchable history", "Controlled cleanup"]
      }
    ],
    modules: [
      {
        title: "Unified archive",
        copy: "Move historical records into a secure destination that outlives the old application footprint.",
        bullets: ["Structured and unstructured support", "Accessible history", "Reduced platform sprawl"]
      },
      {
        title: "Searchable continuity",
        copy: "Let authorized users keep finding what they need without depending on an aging system.",
        bullets: ["Role-aware access", "Audit support", "Business continuity"]
      },
      {
        title: "Modernization release",
        copy: "Free budgets, teams, and infrastructure from systems that only remain alive for data access.",
        bullets: ["Lower run cost", "Lower security exposure", "Cleaner transformation programs"]
      }
    ],
    outcomes: ["Lower legacy cost", "Less security risk", "Preserved historical access", "Cleaner modernization runway"],
    related: ["archive-platform", "carve-out", "daaas", "blogs"]
  },
  daaas: {
    key: "daaas",
    group: "Services",
    title: "Data Archiving as a Service",
    navTitle: "DAaaS",
    slug: "data-archiving-as-a-service-daaas",
    eyebrow: "Managed archiving",
    headline: "Turn SAP archiving into a recurring managed service with expert oversight and clearer accountability.",
    intro:
      "Neev's live DAaaS page already tells a useful service story: faster implementation, SLA-backed accountability, monthly execution, and ongoing improvement. The redesign makes it feel more premium and more operationally trustworthy.",
    heroStat: "SLA",
    heroStatLabel: "backed archiving delivery model for sustained SAP performance and governance",
    heroNote: "Built from Neev's DAaaS page and its step-by-step service description.",
    heroImage: visuals.support,
    pageAccent: "Service",
    icon: Waves,
    proof: ["Assess", "Configure", "Execute", "Review"],
    metrics: [
      { value: "12", label: "monthly archive cycles become easier to imagine through the service model" },
      { value: "5", label: "recurring tasks spelled out on the current live page" },
      { value: "Fixed", label: "budget predictability made more prominent in the new layout" },
      { value: "Expert", label: "SAP-specialist oversight kept at the center of the message" }
    ],
    sections: [
      {
        label: "Managed model",
        title: "DAaaS is positioned as an operating partnership, not just outsourced execution.",
        copy:
          "The page shows a cadence: assess the system, configure the program, run archiving on schedule, report outcomes, and keep tuning the approach. That rhythm gives the service far more shape than a traditional service brochure.",
        points: ["Initial assessment", "Optimized setup", "Recurring execution", "Annual guidance"]
      },
      {
        label: "Why it sells",
        title: "The service gives overloaded teams a believable path to sustained archiving discipline.",
        copy:
          "Many organizations know they should archive consistently but cannot spare the attention. The redesign makes DAaaS feel like the answer to that exact problem, with transparency and accountability built in.",
        points: ["Lower internal workload", "Predictable reporting", "Specialist runbooks", "Performance continuity"]
      }
    ],
    modules: [
      {
        title: "Recurring execution",
        copy: "Run monthly write, delete, and indexing jobs without depending on fragile internal bandwidth.",
        bullets: ["Scheduled cycles", "Minimal disruption", "Reliable cadence"]
      },
      {
        title: "Accountability layer",
        copy: "Keep service delivery visible through SLA framing, fixed-fee logic, and regular reporting.",
        bullets: ["Monthly reports", "Defined scope", "Operational proof"]
      },
      {
        title: "Expert guidance",
        copy: "Use each cycle to surface the next archive opportunity, not just complete the current one.",
        bullets: ["Annual assessments", "Optimization advice", "SAP archiving expertise"]
      }
    ],
    outcomes: ["Sustained archive execution", "Lower internal pressure", "Clearer budgeting", "More consistent SAP performance"],
    related: ["archive-automation", "monitoring", "consulting", "contact"]
  },
  consulting: {
    key: "consulting",
    group: "Services",
    title: "Consulting",
    navTitle: "Consulting",
    slug: "consulting",
    eyebrow: "Advisory and implementation support",
    headline: "Bring strategy, SAP archiving expertise, and implementation judgment into the same conversation.",
    intro:
      "The live menu points to consulting as a core service. This redesign interprets that page as the bridge between platform capability and enterprise execution: assessments, roadmaps, migrations, governance design, and adoption support.",
    heroStat: "Plan",
    heroStatLabel: "to production support for data lifecycle programs and transformations",
    heroNote: "This page is an informed redesign concept built from Neev's service menu and the implementation-oriented emphasis across the site.",
    heroImage: visuals.collaboration,
    pageAccent: "Advisory",
    icon: Handshake,
    proof: ["Assess", "Design", "Implement", "Evolve"],
    metrics: [
      { value: "SAP", label: "consulting posture anchored in deep SAP and archive domain expertise" },
      { value: "Roadmap", label: "strategy work made more tangible through phased visual structure" },
      { value: "1", label: "joined-up story for advisory, delivery, and optimization" },
      { value: "Cross", label: "team fit across legal, IT, compliance, and operations" }
    ],
    sections: [
      {
        label: "Upstream clarity",
        title: "The consulting page helps customers understand what good planning actually changes.",
        copy:
          "Before anyone buys software or launches a migration, they need a view of system pressure, archive opportunity, retention obligations, and transformation risk. The redesign makes that advisory role visible and concrete.",
        points: ["Landscape assessment", "DVM strategy", "Retention design", "Transformation planning"]
      },
      {
        label: "Downstream delivery",
        title: "Consulting also reads as implementation support, not just slides and recommendations.",
        copy:
          "The page balances strategic work with practical execution: deployment planning, migration support, governance setup, training, and steady-state handoff.",
        points: ["Implementation guidance", "Migration support", "Adoption enablement", "Operational handoff"]
      }
    ],
    modules: [
      {
        title: "Assessment and roadmap",
        copy: "Identify where data growth, access pain, and compliance risk are slowing enterprise progress.",
        bullets: ["Current-state review", "Priority mapping", "Phased roadmap"]
      },
      {
        title: "Program delivery",
        copy: "Support teams through archive implementation, carve-out readiness, or decommissioning programs.",
        bullets: ["Solution design", "Execution support", "Cross-team alignment"]
      },
      {
        title: "Optimization and adoption",
        copy: "Stay engaged long enough to make the system feel useful and the program feel sustainable.",
        bullets: ["Training", "Service transition", "Continuous tuning"]
      }
    ],
    outcomes: ["Stronger planning", "Lower program risk", "Faster delivery confidence", "Better adoption"],
    related: ["daaas", "support", "carve-out", "contact"]
  },
  support: {
    key: "support",
    group: "Services",
    title: "Support",
    navTitle: "Support",
    slug: "support",
    eyebrow: "Customer care and product knowledge",
    headline: "Support that feels close to the product, the implementation, and the pressure customers are under.",
    intro:
      "Neev's current support copy emphasizes consistency, product-team involvement, and firsthand solution knowledge. The redesign turns that into a stronger trust page with support channels, escalation posture, and service expectations.",
    heroStat: "First-hand",
    heroStatLabel: "product knowledge carried by support, consulting, and implementation teams together",
    heroNote: "Built from the live Support page and contact/support references across the site.",
    heroImage: visuals.support,
    pageAccent: "Support",
    icon: Headset,
    proof: ["Responsive", "Knowledgeable", "Joined-up", "Reliable"],
    metrics: [
      { value: "1", label: "support story connected to product and consulting expertise" },
      { value: "Global", label: "company footprint supports cross-region customer needs" },
      { value: "Issue", label: "resolution framed around context, not ticket shuffling" },
      { value: "Care", label: "service tone made more human and more premium" }
    ],
    sections: [
      {
        label: "Service posture",
        title: "Support is shown as a continuation of implementation knowledge, not a disconnected help desk.",
        copy:
          "The page emphasizes that support engineers, consultants, and product teams share context around the same solutions. That matters for enterprise customers because archive and compliance issues are rarely trivial.",
        points: ["Context-rich assistance", "Implementation familiarity", "Product-team access", "Consistent follow-through"]
      },
      {
        label: "Customer confidence",
        title: "The design keeps the tone steady and capable, especially for high-stakes operational issues.",
        copy:
          "Instead of generic reassurance, the page uses contact surfaces, expectation cues, and response framing that feel professional and dependable.",
        points: ["Support channels", "Escalation readiness", "Clear ownership", "Operational empathy"]
      }
    ],
    modules: [
      {
        title: "Product-aware support",
        copy: "Work with people who understand the actual archive, compliance, or migration context behind the question.",
        bullets: ["Solution familiarity", "Faster diagnosis", "Less back-and-forth"]
      },
      {
        title: "Joined-up escalation",
        copy: "Bring product, engineering, and delivery teams closer when the issue touches more than one layer.",
        bullets: ["Cross-team handoff", "Shared context", "Better accountability"]
      },
      {
        title: "Ongoing care",
        copy: "Support is part of the long-term relationship, not something bolted on after delivery.",
        bullets: ["Operational continuity", "Update awareness", "Steady guidance"]
      }
    ],
    outcomes: ["More trusted support posture", "Clearer service expectations", "Less enterprise anxiety", "Stronger long-term brand confidence"],
    related: ["consulting", "daaas", "contact", "about"],
    contactPoints: [
      { label: "Support email", value: "support@neevdata.com", note: "Primary product support contact", href: "mailto:support@neevdata.com" },
      { label: "Support line", value: "+1 610 708 5805", note: "Direct help for product and service questions", href: "tel:+16107085805" },
      { label: "Support portal", value: "support.neevdata.com", note: "Dedicated support destination", href: "https://support.neevdata.com" }
    ]
  },
  about: {
    key: "about",
    group: "Company",
    title: "About Neev",
    navTitle: "About",
    slug: "about-us",
    eyebrow: "Neev means foundation",
    headline: "A focused team building the information-management base that enterprise systems quietly rely on.",
    intro:
      "Neev's about page is rebuilt around its origin story, enterprise focus, leadership, and global team footprint. The writing stays grounded in the live site: a spin-off from Serrala with a sharper and more contemporary platform point of view.",
    heroStat: "US / Europe / India",
    heroStatLabel: "operating footprint reflected in product, services, and support",
    heroNote: "Built from the live About page and its leadership and company background details.",
    heroImage: visuals.collaboration,
    pageAccent: "Company",
    icon: Building2,
    proof: ["Foundation", "Experience", "Global team", "Enterprise focus"],
    metrics: [
      { value: "Spin-off", label: "heritage from Serrala and the Dolphin/Corestone portfolio" },
      { value: "100+", label: "companies using Neev solutions globally according to the home page" },
      { value: "Fortune 100", label: "customer credibility signal carried from the live about page" },
      { value: "Daily", label: "document-processing scale implied by the source site metrics" }
    ],
    sections: [
      {
        label: "Point of view",
        title: "Neev is introduced as a practical enterprise specialist rather than a generic software vendor.",
        copy:
          "The redesign keeps the company's strongest idea: aligning the cost of data with its business value. That becomes the throughline for the brand, giving the entire site a clearer center of gravity.",
        points: ["SAP fluency", "Document and data lifecycle focus", "Operational pragmatism", "Long-term stewardship"]
      },
      {
        label: "Company shape",
        title: "Leadership, geography, and customer context are easier to take in at a glance.",
        copy:
          "The page uses more deliberate rhythm to present the company history, expertise, and office footprint without burying visitors in continuous paragraphs.",
        points: ["Leadership visibility", "Global team story", "Enterprise customer signal", "Foundation-oriented brand language"]
      }
    ],
    modules: [
      {
        title: "Enterprise roots",
        copy: "Carry forward a long heritage in SAP and enterprise content management into a cleaner product era.",
        bullets: ["Serrala lineage", "Dolphin and Corestone legacy", "Modern Neev focus"]
      },
      {
        title: "Cross-functional team",
        copy: "Product managers, engineers, consultants, and support specialists all show up in the story.",
        bullets: ["Product", "Engineering", "Services"]
      },
      {
        title: "Global readiness",
        copy: "The organization is presented as equipped to support customers across regions and operating models.",
        bullets: ["US", "Europe", "India"]
      }
    ],
    outcomes: ["Stronger company credibility", "Warmer brand presence", "Better leadership visibility", "Clearer enterprise fit"],
    related: ["content-suite", "support", "contact", "news"],
    team: [
      { name: "Vishal Awasthi", role: "CEO", copy: "Leads Neev's strategy, product, and engineering direction." },
      { name: "Jason Boyer", role: "CCSO", copy: "Leads implementation and support with a customer-success lens." },
      { name: "Thomas Langner", role: "Director Engineering", copy: "Leads engineering for SAP embedded products." },
      { name: "Anagha Joshi", role: "Head of India Operations", copy: "Coordinates India engineering, services, and support operations." }
    ],
    contactPoints: [
      { label: "Office", value: "851 Duportail Road, 2nd Floor, Chesterbrook, PA 19087", note: "Neev headquarters" },
      { label: "General email", value: "info@neevdata.com", note: "For product and partnership inquiries", href: "mailto:info@neevdata.com" }
    ]
  },
  contact: {
    key: "contact",
    group: "Company",
    title: "Contact Neev",
    navTitle: "Contact",
    slug: "contact-us",
    eyebrow: "Start the conversation",
    headline: "A more useful first touchpoint for archive, governance, retrieval, and transformation work.",
    intro:
      "The contact page becomes more than a basic form. It is redesigned as a qualification surface for complex enterprise needs, with clearer entry points for demos, services, support, and transformation planning.",
    heroStat: "4",
    heroStatLabel: "main entry routes: platform demo, services, support, transformation planning",
    heroNote: "Built from Neev's live contact page plus support details on the main site.",
    heroImage: visuals.support,
    pageAccent: "Contact",
    icon: Mail,
    proof: ["Discover", "Qualify", "Connect", "Follow through"],
    metrics: [
      { value: "Phone", label: "direct contact preserved from the live site" },
      { value: "Email", label: "product and support paths kept visible" },
      { value: "Demo", label: "clearer route into product conversations" },
      { value: "Support", label: "faster handoff for existing customers" }
    ],
    sections: [
      {
        label: "Useful intake",
        title: "The redesigned form asks for context that actually helps the first conversation go well.",
        copy:
          "Instead of a flat generic form, the experience nudges buyers and customers to name system landscape, urgency, business driver, and program type. That reduces back-and-forth and makes the interaction feel more considered.",
        points: ["System landscape", "Primary need", "Timeline", "Stakeholder context"]
      },
      {
        label: "Channel clarity",
        title: "Visitors can quickly see whether they need sales, support, or strategic guidance.",
        copy:
          "The page becomes a routing surface: product discovery, archive modernization, DAaaS, support, or transformation planning. That clarity is especially useful for enterprise visitors who may not know where to begin.",
        points: ["Product demo", "Support request", "Service inquiry", "Transformation planning"]
      }
    ],
    modules: [
      {
        title: "Product conversations",
        copy: "Route platform, suite, archive, and governance inquiries into a clearer demo flow.",
        bullets: ["Suite demo", "Solution fit", "Architecture questions"]
      },
      {
        title: "Service inquiries",
        copy: "Make room for DAaaS, consulting, carve-out, or decommissioning discussions from the first message.",
        bullets: ["Managed services", "Roadmap support", "Transformation planning"]
      },
      {
        title: "Support handoff",
        copy: "Keep existing customer support visible so the page serves both prospects and active accounts.",
        bullets: ["Support email", "Support portal", "Phone contact"]
      }
    ],
    outcomes: ["Better lead quality", "Less vague first contact", "Clearer routing", "More reassuring support visibility"],
    related: ["content-suite", "daaas", "support", "about"],
    contactPoints: [
      { label: "Phone", value: "+1 610 708 5805", note: "General and support contact", href: "tel:+16107085805" },
      { label: "General email", value: "info@neevdata.com", note: "Product and company inquiries", href: "mailto:info@neevdata.com" },
      { label: "Support email", value: "support@neevdata.com", note: "Existing customer assistance", href: "mailto:support@neevdata.com" },
      { label: "Office", value: "851 Duportail Road, 2nd Floor, Chesterbrook, PA 19087", note: "Chesterbrook, Pennsylvania" }
    ]
  },
  blogs: {
    key: "blogs",
    group: "Resources",
    title: "Blogs",
    navTitle: "Blogs",
    slug: "blogs",
    eyebrow: "Insights and field notes",
    headline: "A resource hub for SAP archiving, migration, compliance, and information lifecycle strategy.",
    intro:
      "The blog hub is redesigned as a cleaner editorial surface. Instead of feeling like a list of posts inside a generic theme, it becomes a quiet publication for Neev's thinking on archive modernization, compliance, and enterprise data operations.",
    heroStat: "Read",
    heroStatLabel: "clearer long-form content for IT, compliance, and transformation teams",
    heroNote: "Story cards below are based on published Neev blog topics surfaced from search results.",
    heroImage: visuals.platform,
    pageAccent: "Editorial",
    icon: BookOpen,
    proof: ["Migration", "Compliance", "Automation", "Strategy"],
    metrics: [
      { value: "2025", label: "recent SAP modernization and archive strategy posts are highlighted" },
      { value: "Long-form", label: "articles get a more readable, publication-like treatment" },
      { value: "4", label: "editorial themes emphasized in the redesign" },
      { value: "Searchable", label: "resource browsing is treated as a real experience, not an afterthought" }
    ],
    sections: [
      {
        label: "Editorial design",
        title: "The blog page borrows more from a modern journal than a default CMS archive.",
        copy:
          "Typography is bigger, cards breathe, categories are easier to scan, and the page gives Neev more authority as a specialist voice in SAP data lifecycle work.",
        points: ["Cleaner hierarchy", "Better excerpt rhythm", "Topic cues", "Less visual noise"]
      },
      {
        label: "Business relevance",
        title: "Content is organized around the problems customers are already solving with Neev.",
        copy:
          "That makes the page feel tied to the product and services rather than floating beside them. Migration, compliance, automation, and decommissioning all connect back to the suite and solutions pages.",
        points: ["S/4HANA migration", "Archive automation", "Compliance", "Legacy retirement"]
      }
    ],
    modules: [
      {
        title: "Archive strategy",
        copy: "Show thought leadership around data growth, system performance, and long-term access.",
        bullets: ["DVM", "ADK", "Archive readiness"]
      },
      {
        title: "Compliance and governance",
        copy: "Cover privacy, retention, and regional obligations in a tone that stays practical.",
        bullets: ["Regulations", "Retention design", "Policy execution"]
      },
      {
        title: "Transformation guidance",
        copy: "Support migration, carve-out, and decommissioning programs with clearer how-and-why content.",
        bullets: ["Migration lessons", "Modernization patterns", "Field experience"]
      }
    ],
    outcomes: ["Higher authority", "Stronger SEO posture", "Better cross-linking to solutions", "More inviting resource browsing"],
    related: ["news", "webinars", "customer-stories", "contact"],
    stories: [
      {
        eyebrow: "Blog",
        title: "Legacy System Decommissioning: Retiring Systems Without Losing Critical Data",
        meta: "Jason Boyer | January 14, 2025",
        copy: "A long-form guide to preserving access and compliance while removing the burden of obsolete systems."
      },
      {
        eyebrow: "Blog",
        title: "From Tech Connect to TechEd: What these SAP Shows Tell Us About the Next Era of Data and AI",
        meta: "Vishal Awasthi | November 19, 2025",
        copy: "A leadership perspective on SAP's direction around governed data, agentic workflows, and reuse."
      },
      {
        eyebrow: "Blog",
        title: "What is Data Compliance",
        meta: "Thomas Langner | November 8, 2023",
        copy: "A practical explainer on why retention, destruction policies, and access controls matter."
      }
    ]
  },
  news: {
    key: "news",
    group: "Resources",
    title: "News",
    navTitle: "News",
    slug: "news",
    eyebrow: "Company and product updates",
    headline: "A more refined news experience for partnerships, certifications, launches, and milestones.",
    intro:
      "Neev's announcements deserve a stronger editorial shell. The redesign gives the news hub a more premium cadence, with fewer distractions and more confidence around headlines, dates, and strategic context.",
    heroStat: "Now",
    heroStatLabel: "updates organized around product momentum and ecosystem credibility",
    heroNote: "Story cards reflect real Neev announcements surfaced from recent search results.",
    heroImage: visuals.cloud,
    pageAccent: "News",
    icon: Newspaper,
    proof: ["Partnerships", "Certifications", "Launches", "Momentum"],
    metrics: [
      { value: "2025", label: "recent company news highlighted in a clearer publication format" },
      { value: "SAP", label: "certification and ecosystem credibility brought forward" },
      { value: "Partners", label: "announcement pages read more strategic and less template-driven" },
      { value: "Brand", label: "news becomes part of the premium perception, not just a utility page" }
    ],
    sections: [
      {
        label: "Signal over noise",
        title: "Announcements get cleaner framing so the business meaning of each update is easier to absorb.",
        copy:
          "Partnerships, certifications, and product availability updates often matter because of what they unlock. The redesign helps that strategic meaning land faster.",
        points: ["Headline clarity", "Context-first excerpts", "Date and source cues", "Enterprise credibility"]
      },
      {
        label: "Connected storytelling",
        title: "News pages route naturally back into product, governance, and modernization themes.",
        copy:
          "Rather than isolating announcements from the rest of the site, the resource hub makes them part of a larger product and market story.",
        points: ["Product momentum", "Ecosystem fit", "Governance angle", "Cross-linking potential"]
      }
    ],
    modules: [
      {
        title: "Product milestones",
        copy: "Highlight certification, release, and availability news in a way that supports product trust.",
        bullets: ["Certification news", "Release visibility", "Platform momentum"]
      },
      {
        title: "Partnership signals",
        copy: "Frame ecosystem announcements around the business outcome they create for customers.",
        bullets: ["Unified governance", "Archive reach", "Platform extension"]
      },
      {
        title: "Brand credibility",
        copy: "Let company updates quietly reinforce that Neev is growing and investing in the right directions.",
        bullets: ["Clear dates", "Leadership quotes", "Strategic context"]
      }
    ],
    outcomes: ["More polished announcements", "Better company credibility", "Stronger product proof", "Cleaner resource experience"],
    related: ["blogs", "webinars", "about", "contact"],
    stories: [
      {
        eyebrow: "News",
        title: "Neev Data and Archive360 Partnership Delivers Breakthrough in Governing Operational and Legacy ERP System Historic Data",
        meta: "August 19, 2025",
        copy: "A partnership story centered on unified governance across SAP data, legacy ERP history, and communication records."
      },
      {
        eyebrow: "News",
        title: "Neev Content Suite in Cloud Earns SAP Certification for Clean Core with SAP S/4HANA Cloud",
        meta: "December 3, 2024",
        copy: "A certification milestone that strengthens the cloud suite's fit with modern SAP operating models."
      },
      {
        eyebrow: "News",
        title: "Content Suite in Cloud Now Available on SAP Store",
        meta: "Recent platform availability",
        copy: "An example of the kind of product distribution and ecosystem milestone the redesigned hub is meant to carry."
      }
    ]
  },
  webinars: {
    key: "webinars",
    group: "Resources",
    title: "Webinars",
    navTitle: "Webinars",
    slug: "webinars",
    eyebrow: "Live and on-demand sessions",
    headline: "A calmer library for walkthroughs, product explainers, and transformation conversations.",
    intro:
      "The live site exposes webinars through the main resource navigation. This redesign gives that destination a more polished educational feel, with stronger categorization around migration, archiving, governance, and document operations.",
    heroStat: "Watch",
    heroStatLabel: "guided sessions organized by enterprise problem, not just by date",
    heroNote: "This page is a redesign concept based on Neev's live navigation and the site's core solution themes.",
    heroImage: visuals.collaboration,
    pageAccent: "Learning",
    icon: Users,
    proof: ["Watch", "Learn", "Apply", "Share"],
    metrics: [
      { value: "4", label: "core webinar lanes: migration, archive, governance, document operations" },
      { value: "On-demand", label: "content framed as reusable learning, not one-time events" },
      { value: "Team", label: "good fit for mixed audiences across IT, compliance, and operations" },
      { value: "Demo", label: "strong bridge from thought leadership into product conversations" }
    ],
    sections: [
      {
        label: "Educational structure",
        title: "Webinars become easier to browse when they are grouped by the problem they help solve.",
        copy:
          "That matters for a site like Neev's, where visitors may care more about carve-outs, archive retrieval, or S/4HANA readiness than about a specific event title.",
        points: ["Problem-led grouping", "Clear session summaries", "Watch-time cues", "Next-step routing"]
      },
      {
        label: "Commercial usefulness",
        title: "The page balances learning with product discovery without feeling sales-heavy.",
        copy:
          "A strong webinar hub builds trust when it helps visitors become smarter first. The redesign keeps that tone while still making it easy to move into a demo or consultation.",
        points: ["Trust-building education", "Product relevance", "Cross-page linking", "Conversion without pressure"]
      }
    ],
    modules: [
      {
        title: "Migration sessions",
        copy: "Focus on S/4HANA preparation, data reduction, and transparent access to archived history.",
        bullets: ["Pre-migration archiving", "User continuity", "Program risk reduction"]
      },
      {
        title: "Governance sessions",
        copy: "Clarify retention, privacy, masking, and audit support in more practical language.",
        bullets: ["Retention logic", "Privacy controls", "Audit readiness"]
      },
      {
        title: "Operations sessions",
        copy: "Show how archive automation, retrieval, and DAaaS work inside real enterprise operating rhythms.",
        bullets: ["Automation cadence", "Monitoring", "Managed services"]
      }
    ],
    outcomes: ["More usable learning hub", "Better resource depth", "Stronger demand generation support", "Cleaner journey into demos"],
    related: ["blogs", "news", "customer-stories", "contact"],
    stories: [
      {
        eyebrow: "Webinar",
        title: "Preparing SAP for S/4HANA with Smarter Data Archiving",
        meta: "Migration-focused session",
        copy: "A concept session explaining how aggressive but usable archive strategy reduces migration drag."
      },
      {
        eyebrow: "Webinar",
        title: "Archive Automation and Monitoring for Sustained SAP Performance",
        meta: "Operations-focused session",
        copy: "A walkthrough of how recurring archive execution and visibility can work together."
      },
      {
        eyebrow: "Webinar",
        title: "Privacy, Retention, and Data Masking in SAP Landscapes",
        meta: "Compliance-focused session",
        copy: "A session concept designed around governance teams that need clarity across live and archived data."
      }
    ]
  },
  "customer-stories": {
    key: "customer-stories",
    group: "Resources",
    title: "Customer Stories",
    navTitle: "Customer Stories",
    slug: "customer-stories",
    eyebrow: "Proof in practice",
    headline: "Case studies that show what archive modernization and information lifecycle work look like in the real world.",
    intro:
      "The customer stories hub is redesigned as a proof surface: fewer distractions, more confidence, and better structure around challenge, approach, and measurable change.",
    heroStat: "Proof",
    heroStatLabel: "from migration, cloud archiving, content modernization, and DVM programs",
    heroNote: "Story titles below are based on Neev case studies surfaced from current search results.",
    heroImage: visuals.platform,
    pageAccent: "Stories",
    icon: ArrowUpRight,
    proof: ["Challenge", "Approach", "Impact", "Confidence"],
    metrics: [
      { value: "24TB", label: "ECC migration footprint cited in a Neev customer story" },
      { value: "250h", label: "batch-cycle improvement cited in a cloud archiving story" },
      { value: "40%", label: "cost reduction signal echoed across live migration and decommissioning proof" },
      { value: "Case", label: "studies become easier to scan for outcome and industry fit" }
    ],
    sections: [
      {
        label: "Proof format",
        title: "The redesign presents each story like an executive summary with enough operational texture.",
        copy:
          "Buyers should be able to identify the client context, the pressure point, the Neev response, and the measurable result without digging through a visually noisy archive page.",
        points: ["Clear challenge framing", "Named outcomes", "Industry context", "Program relevance"]
      },
      {
        label: "Portfolio effect",
        title: "Stories reinforce the broader platform and services narrative across the site.",
        copy:
          "Migration, cloud archiving, content modernization, and DVM stories all act as proof for the surrounding product and solution pages, making the whole experience more persuasive.",
        points: ["Migration proof", "Cloud proof", "Content proof", "Performance proof"]
      }
    ],
    modules: [
      {
        title: "Migration outcomes",
        copy: "Show how pre-migration archiving and transparent access reduce risk during S/4HANA transitions.",
        bullets: ["Faster cutovers", "Smaller footprints", "User continuity"]
      },
      {
        title: "Cloud modernization",
        copy: "Demonstrate the value of shifting from on-premise archive patterns to lighter cloud architectures.",
        bullets: ["Cost reduction", "Maintenance relief", "Performance gains"]
      },
      {
        title: "Operational transformation",
        copy: "Use stories to connect Neev's software with real customer change, not just capability lists.",
        bullets: ["DVM programs", "Document operations", "Long-term managed services"]
      }
    ],
    outcomes: ["More persuasive proof", "Better resource credibility", "Clearer industry fit", "Stronger conversion support"],
    related: ["blogs", "news", "contact", "daaas"],
    stories: [
      {
        eyebrow: "Case study",
        title: "Streamlining S/4HANA Migration for a Large Beverage and Bottling Company",
        meta: "Plano, Texas | Published April 8, 2025",
        copy: "A large ECC environment used aggressive pre-migration archiving and transparent archive access to fit a tighter migration window."
      },
      {
        eyebrow: "Case study",
        title: "Enhancing SAP Data Archiving with Neev's Cloud-Based Solutions",
        meta: "Published September 17, 2024",
        copy: "A global organization moved toward a cloud-based archiving approach to improve performance, reduce costs, and simplify compliance."
      },
      {
        eyebrow: "Case study",
        title: "How Terrapure Transformed Its Content Management",
        meta: "Customer transformation story",
        copy: "A content management modernization example that supports the broader suite and archive platform narrative."
      }
    ]
  }
};

export const pages = Object.values(pageMap);
export const pageSlugs = pages.map((page) => page.slug);

export const navGroups: Array<{ label: Exclude<PageGroup, "Home">; pages: SitePageData[] }> = [
  {
    label: "Platform",
    pages: [pageMap["content-suite"], pageMap.cloud, pageMap["sap-suite"], pageMap["archive-platform"]]
  },
  {
    label: "Solutions",
    pages: [
      pageMap["archive-automation"],
      pageMap.monitoring,
      pageMap["archive-retrieval"],
      pageMap.governance,
      pageMap["data-masking"],
      pageMap.purging,
      pageMap["carve-out"],
      pageMap["document-automation"],
      pageMap.decommissioning
    ]
  },
  {
    label: "Services",
    pages: [pageMap.daaas, pageMap.consulting, pageMap.support]
  },
  {
    label: "Resources",
    pages: [pageMap.blogs, pageMap.news, pageMap.webinars, pageMap["customer-stories"]]
  },
  {
    label: "Company",
    pages: [pageMap.about, pageMap.contact]
  }
];

export function hrefFor(slug: string) {
  return slug ? `/${slug}` : "/";
}

export function getPageBySlug(slug: string) {
  return pages.find((page) => page.slug === slug);
}

export function getPageByKey(key: PageKey) {
  return pageMap[key];
}

export const homeHighlights = [
  "Premium enterprise visual system",
  "Next.js CSR architecture",
  "GSAP word and letter reveal motion",
  "Smooth scrolling with Lenis",
  "Soft parallax and section choreography",
  "Original Neev logo retained"
];

export const logoSource = "https://neevdata.com/wp-content/uploads/2023/05/cropped-Untitled-bule.png";

export const contactIcons = {
  Mail,
  Phone
};
