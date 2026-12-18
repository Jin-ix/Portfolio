import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { EchoChat } from "@/components/assistant/EchoChat";

export const metadata: Metadata = {
  title: "Echo AI",
  description:
    "ECHO — an AI portfolio assistant grounded in Jinix Chacko's actual projects, research and experience.",
  alternates: { canonical: "/echo" },
};

export default function EchoPage() {
  return (
    <div className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <SectionHeader
        index="07"
        kicker="Portfolio Assistant"
        title="ECHO"
        description="A conversational assistant grounded in this portfolio — ask about projects, research, skills or availability and get answers drawn from verified work."
      />

      <div className="mx-auto max-w-3xl">
        <Reveal>
          <EchoChat />
        </Reveal>
      </div>
    </div>
  );
}
