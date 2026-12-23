import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BadgeCheck, CheckCircle2, Database, FileCheck2, FileLock2, LockKeyhole, Network, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "CA Intelligence OS | Flagship Project | PaniniLogic",
  description: "Explore CA Intelligence OS, an active-development financial intelligence and audit workflow platform for CA firms, built around traceability, tenant isolation, and human review.",
};

const capabilities = [
  { icon: LockKeyhole, title: "Firm and client isolation", text: "A tenant-aware foundation for firms, memberships, roles, clients, engagements, and tasks, with authorization enforced on the server." },
  { icon: FileLock2, title: "Controlled document workflows", text: "Document metadata, scoped access, file validation, SHA-256 fingerprints, duplicate detection, and authenticated upload/list/metadata/download routes." },
  { icon: Database, title: "PostgreSQL-backed records", text: "A relational data model with migrations, PostgreSQL row-level security, and a restricted runtime database role." },
  { icon: FileCheck2, title: "Evidence-first operations", text: "Preserve original evidence, connect outputs to source material, and keep review and approval in the workflow." },
];
const stages = [
  ["01", "Secure workspace", "Firm, user, membership, role, client, and engagement context."],
  ["02", "Evidence intake", "Validate and register source documents with fingerprints and ownership scope."],
  ["03", "Structured processing", "Extract and normalize information while preserving links to the original evidence."],
  ["04", "Financial intelligence", "Support reconciliation, exception detection, and review-ready working papers."],
  ["05", "Professional review", "Present traceable findings for qualified human assessment and approval."],
];
const principles = [
  "Original documents remain the source evidence; derived data must retain provenance.",
  "Financial calculations should be deterministic and testable—not delegated to an LLM.",
  "AI-generated observations are decision support, not statutory conclusions or proof of fraud.",
  "Tenant isolation and server-side authorization are enforced at the data-access boundary.",
  "Professional review remains mandatory for consequential accounting and audit decisions.",
  "Development and demonstrations use synthetic or appropriately authorized data.",
];
const screenshots = [
  ["01", "Workspace / dashboard", "01-dashboard.png"],
  ["02", "Client and engagement view", "02-engagements.png"],
  ["03", "Document evidence workflow", "03-documents.png"],
  ["04", "Review / intelligence view", "04-review.png"],
];

function Brand() { return <Link className="brand" href="/"><span className="brand-symbol"><i/><i/><i/></span><span>Panini<span>Logic</span><small>ENGINEERING INTELLIGENCE</small></span></Link>; }
function Footer() { return <footer className="wrap inner-footer"><Link href="/">PaniniLogic</Link><span>© {new Date().getFullYear()} PaniniLogic</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link></div></footer>; }

export default function FlagshipPage() {
  return <main className="inner-page ca-page"><div className="noise"/>
    <header className="inner-header wrap"><Brand/><nav><Link href="/services">Services</Link><Link href="/case-studies">Case studies</Link><Link href="/how-we-work">How we work</Link><Link href="/about">About</Link></nav><Link className="btn btn-primary nav-cta" href="/contact">Discuss a project <ArrowUpRight/></Link></header>
    <section className="inner-hero wrap ca-hero"><div className="eyebrow"><i/> PANINILOGIC / FLAGSHIP PROJECT <span className="ca-status">ACTIVE DEVELOPMENT</span></div>
      <h1>Financial clarity,<br/><em>built on evidence.</em></h1>
      <p className="inner-lead">CA Intelligence OS is a financial intelligence and audit workflow platform being developed for Chartered Accountant firms. It is designed to bring secure client workspaces, document evidence, structured processing, and review-ready insights into one controlled operating environment.</p>
      <div className="inner-actions"><Link className="btn btn-primary large" href="/contact">Discuss the platform <ArrowUpRight/></Link><a className="text-link" href="#architecture">Explore the architecture <ArrowRight/></a></div>
      <div className="concept-banner"><ShieldCheck/><span><b>Development status: active, not production-certified.</b> The platform is under incremental development and validation. The capabilities below distinguish implemented foundations from planned product direction; this page does not claim live customer deployments, security certification, or completed end-to-end workflows.</span></div>
      <div className="ca-metrics"><div><small>PRODUCT FOCUS</small><b>CA firms</b><span>Financial workflows and audit support</span></div><div><small>ENGINEERING MODEL</small><b>Evidence-first</b><span>Traceability and professional review</span></div><div><small>DELIVERY STATUS</small><b>In development</b><span>Incremental implementation and testing</span></div></div>
    </section>
    <section className="wrap inner-section" id="overview"><div className="eyebrow"><i/> THE PRODUCT DIRECTION</div><h2>One workspace for structured financial work.</h2><p className="ca-section-lead">CA Intelligence OS is intended to reduce fragmented document handling and repetitive financial operations without hiding the evidence or removing professional judgement.</p>
      <div className="ca-capabilities">{capabilities.map(({icon:Icon,title,text})=><article className="ca-capability" key={title}><span><Icon/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className="wrap inner-section" id="architecture"><div className="eyebrow"><i/> SYSTEM ARCHITECTURE</div><h2>A secure foundation before intelligent automation.</h2><p className="ca-section-lead">The current engineering foundation uses a modular backend and PostgreSQL security boundaries. The product roadmap builds from reliable identity, tenancy, and document handling toward higher-level financial workflows.</p>
      <div className="ca-stack"><div className="ca-stack-label">PRODUCT EXPERIENCE <span>Planned interface layers</span></div><div className="ca-stack-row"><span>Firm workspace</span><span>Client & engagement views</span><span>Document review</span><span>Insights & exceptions</span></div><div className="ca-stack-label">APPLICATION SERVICES <span>Backend foundation</span></div><div className="ca-stack-row"><span>FastAPI</span><span>Pydantic validation</span><span>SQLAlchemy</span><span>JWT authentication</span></div><div className="ca-stack-label">DATA & SECURITY <span>Implemented foundations</span></div><div className="ca-stack-row"><span>Neon PostgreSQL</span><span>Alembic migrations</span><span>PostgreSQL RLS</span><span>Restricted runtime role</span></div><div className="ca-stack-foot"><Network/> Server-side authorization · transaction-scoped tenant context · forced row-level security on tenant-owned tables</div></div>
    </section>
    <section className="wrap inner-section"><div className="eyebrow"><i/> WORKFLOW VISION</div><h2>From source document to reviewed outcome.</h2><div className="ca-stages">{stages.map(([n,t,d])=><article key={n}><small>{n}</small><h3>{t}</h3><p>{d}</p></article>)}</div><p className="ca-roadmap-note"><BadgeCheck/> This is the intended product workflow. Not every stage is implemented or available as a complete end-to-end feature yet.</p></section>
    <section className="wrap inner-section"><div className="eyebrow"><i/> PRODUCT PRINCIPLES</div><h2>Automation with professional boundaries.</h2><div className="ca-principles">{principles.map((p)=><div key={p}><CheckCircle2/><span>{p}</span></div>)}</div></section>
    <section className="wrap inner-section" id="screenshots"><div className="eyebrow"><i/> PRODUCT SCREENSHOTS</div><h2>A visual tour of the current build.</h2><p className="ca-section-lead">Replace the four placeholder PNG files with screenshots from the CA Intelligence OS application, keeping the same filenames. The page will automatically display your images without any code changes.</p><div className="ca-screenshots">{screenshots.map(([n,title,path])=><article key={n}><Image className="ca-shot-image" src={`/images/ca-intelligence-os/${path}`} width={1200} height={675} alt={`${title} — CA Intelligence OS`} /><h3>{title}</h3><code>public/images/ca-intelligence-os/{path}</code></article>)}</div></section>
    <section className="wrap inner-section ca-status-section"><div><div className="eyebrow"><i/> ENGINEERING STATUS</div><h2>Built incrementally. Validated at each layer.</h2><p className="ca-section-lead">The backend foundation, tenant-aware data model, document metadata workflow, and core storage controls have been implemented and exercised in development. Remaining work includes broader cross-tenant PostgreSQL integration coverage and end-to-end document API validation, followed by the next product modules.</p></div><div className="ca-status-list"><div><span className="status-dot done"/>Backend and database foundation</div><div><span className="status-dot done"/>Tenant isolation and RLS foundation</div><div><span className="status-dot done"/>Document metadata and validation foundation</div><div><span className="status-dot pending"/>Cross-tenant integration test suite</div><div><span className="status-dot pending"/>End-to-end authenticated document workflow</div><div><span className="status-dot planned"/>Extraction, reconciliation, and AI-assisted review</div></div></section>
    <section className="wrap inner-cta"><h2>Interested in the engineering behind CA Intelligence OS?</h2><p>Talk with PaniniLogic about secure workflow systems, document intelligence, and evidence-led automation for professional services.</p><Link className="btn btn-primary large" href="/contact">Start a conversation <ArrowUpRight/></Link></section>
    <Footer/>
  </main>;
}
