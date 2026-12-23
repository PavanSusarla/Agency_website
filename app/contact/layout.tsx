import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact PaniniLogic | Discuss Your AI Automation Project",
  description: "Talk to PaniniLogic about practical AI automation, workflow engineering, custom AI agents, integrations, and software development.",
  openGraph: { title: "Contact PaniniLogic", description: "Start with the workflow you want to improve.", type: "website" }
};
export default function ContactLayout({children}:{children:React.ReactNode}) { return children; }
