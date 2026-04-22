import Hero from "@/components/sections/Hero";
import Offers from "@/components/sections/Offers";
import Process from "@/components/sections/Process";
import Expectations from "@/components/sections/Expectations";
import Differentiator from "@/components/sections/Differentiator";
import FounderVideo from "@/components/sections/FounderVideo";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import LeadMagnet from "@/components/sections/LeadMagnet";
import FooterCTA from "@/components/sections/FooterCTA";

export default function Home() {
  return (
    <>
      {/* Full-page grid background */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#0B1221]" style={{
        backgroundImage: "linear-gradient(rgba(0,245,212,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.08) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        backgroundPosition: "0 0",
      }} />
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        backgroundImage: "radial-gradient(circle, rgba(0,245,212,0.06) 0.5px, transparent 0.5px)",
        backgroundSize: "48px 48px",
      }} />

      {/* Content */}
      <div className="relative z-10">
        <Hero />
        <Offers />
        <Process />
        <Expectations />
        <Differentiator />
        <FounderVideo />
        <Testimonials />
        <FAQ />
        <LeadMagnet />
        <FooterCTA />
      </div>
    </>
  );
}
