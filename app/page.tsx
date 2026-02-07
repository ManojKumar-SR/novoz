import Hero from "@/components/Hero";
import WhatWeDo from "@/components/whatwedo";
import ServicesSlider from "@/components/ServiceSlider";
import WhyNovoz from "@/components/WhyNovoz";
import FinalCTA from "@/components/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeDo/>
      <ServicesSlider/>
      <WhyNovoz/>
      <FinalCTA/>
    </>
  );
}