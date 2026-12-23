import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About PaniniLogic | Engineering-led AI Automation",
  description: "Learn about PaniniLogic's engineering-first approach to practical AI automation for IT services and software-development businesses.",
  openGraph: {
    title: "About PaniniLogic | Engineering-led AI Automation",
    description: "Practical AI automation, grounded in thoughtful engineering, human oversight, and real workflows.",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
