import Link from "next/link";
import { Button } from "antd";
import { ArrowRightOutlined, CheckCircleFilled } from "@ant-design/icons";
import { company } from "@/data/company";
import ArchitectureDiagram from "./ArchitectureDiagram";

const trust = [
  "ERP & CRM Integration",
  "Human-in-the-Loop Controls",
  "Enterprise-Grade Security",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0B1221] flex items-center justify-center overflow-hidden">
      {/* Grid Background with multiple layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Fine linear grid pattern - horizontal and vertical lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(0,245,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Radial dot grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(0,245,212,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Ambient glows - pulsing orbs */}
        <div className="absolute top-1/2 right-1/4 w-[900px] h-[600px] bg-[#00F5D4]/6 rounded-full blur-[140px] animate-pulse-orb" />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#0066ff]/8 rounded-full blur-[120px] animate-pulse-orb" style={{ animationDelay: "1s" }} />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-[#00F5D4]/4 rounded-full blur-[100px] animate-pulse-orb" style={{ animationDelay: "2s" }} />

        {/* Scan line animation */}
        <div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00F5D4]/40 to-transparent pointer-events-none"
          style={{
            animation: "scan-line 8s linear infinite",
            top: "68px",
          }}
        />
      </div>


      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text and CTAs */}
          <div className="flex flex-col">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#00F5D4]/10 border border-[#00F5D4]/25 rounded-full px-5 py-2 mb-10 w-fit" style={{ animation: "slide-up 0.8s ease 0.1s both" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-pulse" />
          <span className="text-[#00F5D4] text-xs font-semibold tracking-[0.2em] uppercase">
            Secure AI for Enterprise
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl xl:text-6xl font-extrabold leading-[1.08] tracking-tight text-white mb-6" style={{ animation: "slide-up 0.9s ease 0.2s both" }}>
          AI That Works Inside
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage: "linear-gradient(135deg, #00F5D4 0%, #00c8ff 100%)",
            }}
          >
            Your Systems.
          </span>
          <br />
          Not Around Them.
        </h1>

        {/* Sub-headline */}
        <p className="text-slate-400 text-lg leading-relaxed mb-10" style={{ animation: "slide-up 0.9s ease 0.3s both" }}>
          We deploy governed AI agents into the ERP and CRM systems of operations-heavy enterprises — eliminating manual work and delivering measurable results in your first quarter.
        </p>

        {/* Trust badges */}
        <div className="flex flex-wrap gap-3 mb-10" style={{ animation: "slide-up 0.9s ease 0.4s both" }}>
          {trust.map((t) => (
            <span
              key={t}
              className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-1.5"
            >
              <CheckCircleFilled className="text-[#00F5D4]" style={{ fontSize: 11 }} />
              <span className="text-slate-300 text-xs font-medium">{t}</span>
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4" style={{ animation: "slide-up 0.9s ease 0.45s both" }}>
          <Link href="/contact">
            <Button
              size="large"
              icon={<ArrowRightOutlined />}
              className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-bold !px-8 !h-13 !text-sm hover:!opacity-90 !rounded-xl uppercase tracking-wider"
            >
              {company.ctaPrimary}
            </Button>
          </Link>
          <Link href="/case-studies">
            <Button
              size="large"
              className="!bg-white/[0.05] !text-slate-300 !border-white/[0.1] !font-medium !px-8 !h-13 !text-sm hover:!bg-white/[0.1] hover:!text-white hover:!border-white/20 !rounded-xl"
            >
              See Client Results
            </Button>
          </Link>
        </div>

          </div>

          {/* Right column - Architecture Diagram */}
          <div className="hidden lg:block" style={{ animation: "slide-up 1s ease 0.5s both" }}>
            <ArchitectureDiagram />
          </div>
        </div>


      </div>

      <style>{`
        @keyframes scan-line {
          from { top: 68px; }
          to { top: 100vh; }
        }
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
