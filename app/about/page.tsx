"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Check, CheckCircle2, Code2, Layers3, Menu, Moon, Network, ShieldCheck, Sparkles, Sun, Target, Workflow, X, Zap } from "lucide-react";

const principles = [
  { icon: Code2, title: "Engineering before hype", text: "We start with the workflow and its constraints. The solution may use AI, conventional software, or a thoughtful combination of both." },
  { icon: ShieldCheck, title: "Control by design", text: "Permissions, approval points, clear boundaries, and safe failure paths belong in the design—not as afterthoughts." },
  { icon: CheckCircle2, title: "Evidence over assumptions", text: "We define what a good outcome looks like, test realistic scenarios, and make limitations visible." },
  { icon: Layers3, title: "Built to be maintained", text: "Readable systems, useful documentation, and clear handover matter just as much as the first successful demo." },
];
const approach = [
  ["01", "Understand the work", "Map the current process, people involved, systems, exceptions, and the points where work gets stuck."],
  ["02", "Choose the right approach", "Decide where deterministic automation is enough and where AI can add meaningful capability."],
  ["03", "Build with guardrails", "Develop the workflow, integrations, validation, observability, and human review around the use case."],
  ["04", "Validate and hand over", "Test against agreed scenarios and provide the documentation and context needed to operate the solution."],
];

function Brand() { return <Link href="/" className="brand"><span className="brand-symbol"><i/><i/><i/></span><span>Panini<span>Logic</span><small>ENGINEERING INTELLIGENCE</small></span></Link>; }
function SiteHeader() {
  const [menu, setMenu] = useState(false); const [theme, setTheme] = useState<"dark"|"light">("dark"); const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll=()=>setScrolled(window.scrollY>25); window.addEventListener("scroll",onScroll,{passive:true}); return ()=>window.removeEventListener("scroll",onScroll); }, []);
  useEffect(() => { document.documentElement.dataset.theme=theme; },[theme]);
  const links=[["Home","/"],["Services","/services"],["Flagship","/flagship"],["Case studies","/case-studies"],["Solutions","/#solution"],["How we work","/how-we-work"],["About","/about"]];
  return <header className={`header ${scrolled?"scrolled":""}`}><Brand/><nav className="desktop-nav">{links.map(([label,href])=><a className={label==="About"?"active":""} href={href} key={label}>{label}</a>)}</nav><div className="header-actions"><button className="theme" aria-label="Toggle theme" onClick={()=>setTheme(theme==="dark"?"light":"dark")}>{theme==="dark"?<Sun/>:<Moon/>}</button><Link href="/contact" className="btn btn-primary nav-cta">Let&apos;s talk <ArrowUpRight/></Link><button className="menu-btn" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div><AnimatePresence>{menu&&<motion.nav className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>{[...links,["Contact","/contact"]].map(([label,href])=><a href={href} key={label} onClick={()=>setMenu(false)}>{label}<ArrowUpRight/></a>)}</motion.nav>}</AnimatePresence></header>;
}
function SectionHeading({eyebrow,title,description}:{eyebrow:string;title:React.ReactNode;description:string}) { return <motion.div className="section-heading" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.6}}><div className="eyebrow"><i/>{eyebrow}</div><h2>{title}</h2><p>{description}</p></motion.div>; }

export default function AboutPage() {
  const reduceMotion=useReducedMotion();
  return <main className="about-page"><div className="noise"/><div className="aurora a1"/><div className="aurora a2"/><div className="aurora a3"/><div className="progress"/><SiteHeader/>
    <section className="about-hero wrap">
      <div className="about-hero-copy"><motion.div className="kicker" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}><i/> ABOUT PANINILOGIC <span/></motion.div>
        <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.08}}>We make AI<br/><em>work in the real world.</em></motion.h1>
        <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.18}}>PaniniLogic is an engineering-led AI automation initiative focused on helping IT services and software-development businesses make everyday work more connected, consistent, and effective.</motion.p>
        <motion.div className="about-hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.28}}><Link href="/contact" className="btn btn-primary large">Talk about a workflow <ArrowUpRight/></Link><a href="#our-approach" className="text-link">How we think <span><ArrowDown/></span></a></motion.div>
        <div className="about-hero-note"><span><ShieldCheck/></span><p><b>Practical by principle.</b><br/>Technology should solve the problem—not become the problem.</p></div>
      </div>
      <motion.div className="about-visual" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.15}}>
        <div className="about-visual-glow"/><div className="about-orbit orbit-a"/><div className="about-orbit orbit-b"/><div className="about-orbit orbit-c"/>
        <div className="about-core"><div className="about-core-inner"><BrainCircuit/><small>ENGINEERED INTELLIGENCE</small></div></div>
        <div className="about-node node-a"><Code2/><span>Software</span></div><div className="about-node node-b"><Workflow/><span>Workflows</span></div><div className="about-node node-c"><ShieldCheck/><span>Control</span></div><div className="about-node node-d"><Activity/><span>Operations</span></div>
        <div className="about-visual-caption"><span>PEOPLE + PROCESS + TECHNOLOGY</span><span>PL / 001</span></div>
      </motion.div>
      <div className="about-scroll"><span/> BUILT AROUND REAL WORK</div>
    </section>

    <section className="about-manifesto"><div className="wrap manifesto-grid"><div className="manifesto-label"><div className="eyebrow"><i/> OUR POINT OF VIEW</div><span>01 — THE WHY</span></div><div><h2>AI is only useful<br/>when <em>the work gets better.</em></h2><p>There is no value in adding another tool just because it uses a new model. The value is in removing friction, making information easier to use, and helping people move work forward with confidence.</p><p>That belief shapes how PaniniLogic approaches every problem: understand the process first, engineer the right solution, and keep people informed and in control.</p></div></div></section>

    <section className="wrap section about-focus"><SectionHeading eyebrow="WHO WE FOCUS ON" title={<>Built around the realities<br/><span>of technology businesses.</span></>} description="Our initial focus is IT services and software-development companies—teams balancing client communication, delivery commitments, internal knowledge, and growing operational complexity."/><div className="focus-grid"><article className="focus-card focus-main"><div className="focus-icon"><Network/></div><small>OUR STARTING POINT</small><h3>IT services &<br/>software teams</h3><p>We look for the repetitive, information-heavy work that slows down business and delivery teams—and explore where automation can make it simpler.</p><div className="focus-tags"><span>Enquiry handling</span><span>Delivery operations</span><span>Internal knowledge</span><span>Document workflows</span></div></article><article className="focus-card"><div className="focus-icon"><Target/></div><small>THE PROBLEMS</small><h3>Friction hiding<br/>in everyday work.</h3><p>Manual handoffs, scattered information, repeated data entry, slow document processing, and workflows that depend on memory.</p><div className="focus-line"><span/> FIND THE BOTTLENECK</div></article><article className="focus-card"><div className="focus-icon"><Zap/></div><small>THE OUTCOME</small><h3>More consistent<br/>ways of working.</h3><p>Clearer processes, structured information, useful automation, and human checkpoints where judgment matters.</p><div className="focus-line"><span/> IMPROVE THE WORKFLOW</div></article></div></section>

    <section className="wrap section about-principles"><SectionHeading eyebrow="WHAT GUIDES US" title={<>Good engineering is<br/><span>how we earn trust.</span></>} description="These are the principles we use to shape the work, make trade-offs, and decide what belongs in a dependable solution."/><div className="about-principle-grid">{principles.map(({icon:Icon,title,text},i)=><motion.article key={title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}><div className="principle-number">0{i+1}</div><div className="about-principle-icon"><Icon/></div><h3>{title}</h3><p>{text}</p><div className="principle-rule"/></motion.article>)}</div></section>

    <section className="about-approach" id="our-approach"><div className="wrap approach-layout"><div className="approach-intro"><SectionHeading eyebrow="OUR APPROACH" title={<>From a real problem<br/><span>to a reliable workflow.</span></>} description="We keep the path understandable and collaborative. Scope, risks, and success criteria should be clear before a solution grows in complexity."/><Link href="/how-we-work" className="text-link">See our delivery process <span><ArrowRight/></span></Link></div><div className="approach-steps">{approach.map(([number,title,text],i)=><motion.article key={number} initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="approach-step-no">{number}</div><div><h3>{title}</h3><p>{text}</p></div><Check/></motion.article>)}</div></div></section>

    <section className="wrap about-statement"><div className="statement-mark"><Sparkles/></div><div><div className="eyebrow"><i/> THE PANINILOGIC STANDARD</div><h2>Less theatre.<br/><em>More thoughtful engineering.</em></h2><p>We believe the strongest AI solutions are not the loudest. They are the ones people can understand, trust, use, and improve.</p></div><Link href="/contact" className="btn btn-primary large">Build something useful <ArrowUpRight/></Link></section>

    <section className="wrap contact about-cta"><div className="contact-glow"/><div className="about-cta-content"><div className="eyebrow"><i/> LET&apos;S START WITH THE WORK</div><h2>What would you like<br/><em>to work better?</em></h2><p>Tell us about the process, the friction, and the outcome you want. We can start by understanding the problem together.</p><Link href="/contact" className="btn btn-primary large">Start a conversation <ArrowUpRight/></Link></div><div className="cta-orbit"><div><BrainCircuit/></div><span/><span/><span/></div></section>

    <footer className="wrap footer"><div className="footer-top"><Brand/><p>Practical AI automation.<br/>Engineered for real workflows.</p><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"})}}>BACK TO TOP <ArrowUpRight/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} PaniniLogic. All rights reserved.</span><span>ENGINEERING-LED AI AUTOMATION</span><Link href="/contact">Start a conversation <ArrowUpRight/></Link></div><div className="footer-legal"><Link href="/flagship">CA Intelligence OS</Link><Link href="/case-studies">Case studies</Link><Link href="/book">Book a call</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></footer>
  </main>;
}
