import Link from "next/link";
import { Button } from "antd";
import { company } from "@/data/company";

export default function FooterCTA() {
  return (
    <section className="bg-[#0d1423] py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Glow */}
        <div className="relative">
          <div className="absolute inset-0 bg-[#00F5D4]/10 rounded-3xl blur-3xl" />
          <div className="relative bg-white/[0.03] border border-[#00F5D4]/20 rounded-3xl px-8 py-16">
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
              Get Started
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Ready to integrate secure AI into your construction, manufacturing,
              or distribution workflows?
            </h2>
            <p className="text-slate-400 mb-10 max-w-lg mx-auto">
              Book a no-obligation call with one of our integration specialists.
              We&apos;ll map your top use cases and identify your fastest path to
              ROI.
            </p>
            <Link href="/contact">
              <Button
                size="large"
                className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-bold !px-10 !h-14 !text-sm hover:!bg-[#00d4b8] !rounded-lg uppercase tracking-wider"
              >
                Book Your AI Assessment
              </Button>
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-slate-500 text-xs uppercase tracking-widest mb-6">
            Built for Enterprise Operations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-slate-400 text-sm font-medium">
              Data Sovereignty by Design
            </div>
            <div className="text-slate-400 text-sm font-medium">
              Zero External Data Transfer
            </div>
            <div className="text-slate-400 text-sm font-medium">
              Human-in-the-Loop Controls
            </div>
            <div className="text-slate-400 text-sm font-medium">
              Full Audit Trails
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
