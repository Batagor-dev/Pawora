import Hero from "../../components/sections/hero";
import Service from "../../components/sections/service";
import TrustBuilder from "../../components/sections/trustBuilder";
import Gallery from "../../components/sections/galery";
import Testimoni from "../../components/sections/testimoni";
import FAQ from "../../components/sections/faq";
import CTA from "../../components/sections/cta";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Hero />
      <Service />
      <TrustBuilder />
      <Gallery />
      <Testimoni />
      <FAQ />
      <CTA />
    </div>
  );
}
