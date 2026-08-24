import { Hero } from "@/sections/Hero";
import { Problem } from "@/sections/Problem";
import { WhyAria } from "@/sections/WhyAria";
import { Architecture } from "@/sections/Architecture";
import { Workflow } from "@/sections/Workflow";
import { Intelligence } from "@/sections/Intelligence";
import { Retrieval } from "@/sections/Retrieval";
import { Memory } from "@/sections/Memory";
import { Reasoning } from "@/sections/Reasoning";
import { EngineeringExcellence } from "@/sections/EngineeringExcellence";
import { ProductionEngineering } from "@/sections/ProductionEngineering";
import { ImplementationDetails } from "@/sections/ImplementationDetails";
import { Demo } from "@/sections/Demo";
import { Developer } from "@/sections/Developer";

/**
 * Final confirmed flow:
 * Research Problem -> Why ARIA -> Architecture Preview + System Architecture
 * -> Workflow -> Intelligence -> Retrieval -> Memory -> Reasoning
 * -> Engineering Excellence -> Production Engineering -> Implementation Details
 * -> Demo -> Developer/GitHub.
 *
 * Highlights and Performance Dashboard were deliberately removed — they
 * don't appear in the finalized flow (flagged in chat, not silently cut).
 * Hero (identity/title) still opens the page — a compact title card,
 * not a full narrative section — ahead of Problem, to satisfy the
 * 5-second-identity requirement without contradicting problem-first
 * ordering for the rest of the story.
 */
export function Home() {
  return (
    <>
      <div id="overview" className="scroll-mt-20">
        <Hero />
        <Problem />
        <WhyAria />
      </div>
      <Architecture />
      <Workflow />
      <Intelligence />
      <Retrieval />
      <Memory />
      <Reasoning />
      <EngineeringExcellence />
      <ProductionEngineering />
      <ImplementationDetails />
      <Demo />
      <Developer />
    </>
  );
}
