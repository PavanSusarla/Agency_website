import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title:"PaniniLogic | Engineering-led AI Automation",
 description:"Reliable AI workflow systems for IT services and software companies. Automate repetitive business workflows without losing control.",
 keywords:["AI automation agency","AI agents","workflow automation","LLM applications","RAG","IT services automation"],
 metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
 robots:{index:true,follow:true},
 openGraph:{title:"PaniniLogic | Engineering-led AI Automation",description:"Practical AI automation engineered for reliability, human control, and measurable outcomes.",type:"website"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
