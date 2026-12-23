import type { Metadata } from "next";
export const metadata: Metadata = {
 title: "AI Automation & Development Services | PaniniLogic",
 description: "Explore custom AI agents, agentic workflow automation, voice and WhatsApp AI, enterprise RAG, AI SaaS, business intelligence, document processing, and system integration by PaniniLogic.",
 keywords: ["custom AI agents","agentic workflow automation","AI voice agents","WhatsApp AI automation","enterprise RAG","AI SaaS development","AI automation services"],
 openGraph: { title: "AI Automation & Development Services | PaniniLogic", description: "Practical AI systems engineered around real business workflows.", type: "website" }
};
export default function ServicesLayout({children}:{children:React.ReactNode}) { return children; }
