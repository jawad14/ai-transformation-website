import { Metadata } from "next";
import Link from "next/link";
import { Button } from "antd";

export const metadata: Metadata = {
  title: "About — KEYOB",
  description: "Who we are and why we built KEYOB.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B1221] pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
          About Us
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
          We built KEYOB because enterprise AI deployments keep failing.
        </h1>
        <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
          <p>
            Too many companies are told to &quot;just plug in ChatGPT&quot; and
            watch their operations transform. The reality is messier — and far
            riskier — especially when sensitive ERP and CRM data is involved.
          </p>
          <p>
            KEYOB exists to bridge that gap. We combine deep operational
            knowledge of construction, manufacturing, and distribution with a
            security-first AI integration methodology that satisfies both your
            IT team and your operations lead.
          </p>
          <p>
            Every agent we deploy is governed. Every action is auditable. And
            every deployment is scoped to deliver a production pilot with measurable ROI within your first quarter.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/contact">
            <Button
              size="large"
              className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-bold !px-8 !h-12 hover:!bg-[#00d4b8] !rounded-lg"
            >
              Talk to Us
            </Button>
          </Link>
          <Link href="/leadership">
            <Button
              size="large"
              className="!bg-white/[0.05] !text-slate-300 !border-white/[0.1] !font-medium !px-8 !h-12 hover:!bg-white/[0.1] hover:!text-white !rounded-lg"
            >
              Meet the Team →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
