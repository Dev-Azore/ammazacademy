import { Hero } from "@/components/sections/Hero";
import { WhyAmmaz } from "@/components/sections/WhyAmmaz";
import { ProgramsSplit } from "@/components/sections/ProgramsSplit";
import { CurriculumPreview } from "@/components/sections/CurriculumPreview";
import { FAQ } from "@/components/sections/FAQ";
import { HowItWorks } from "@/components/sections/HowItWorks";
import Showcase from "@/components/sections/Showcase";
import FeesCTA from "@/components/sections/FeesCTA";

export default function Home() {
  return (
    <div className="flex flex-col overflow-hidden">
      <Hero />
      <WhyAmmaz />
      <ProgramsSplit />
      <HowItWorks />
      <CurriculumPreview />
      <Showcase />
      <FAQ />
      <FeesCTA />
    </div>
  );
}