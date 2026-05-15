import HeroSection from "../../components/sections/hero";
import BenefitsSection from "../../components/sections/benefits";
import DestinationsSection from "../../components/sections/destinations";
import PricesSection from "../../components/sections/prices";
import CtaSection from "../../components/sections/cta";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HeroSection />
      <DestinationsSection />
      <BenefitsSection />
      <PricesSection />
      <CtaSection />
    </div>
  );
}
