import { Metadata } from "next";
import Link from "next/link";
import { Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { caseStudies } from "@/data/case-studies";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Case Studies — KEYOB",
  description: "See how KEYOB has helped enterprises deploy secure, governed AI at scale.",
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#0B1221]">
      <Breadcrumb items={[{ label: "Case Studies", href: "/case-studies" }]} />

      {/* Hero */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
            Case Studies
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Production systems in action.
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            See how enterprises across healthcare, financial services, automotive, and operations have deployed secure, governed AI to drive measurable commercial outcomes.
          </p>
        </div>
      </div>

      {/* Case Studies Grid */}
      <div className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-6 sm:grid-cols-2">
            {caseStudies.map((study) => (
              <Link key={study.id} href={`/case-studies/${study.slug}`}>
                <div className="group bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:border-[#00F5D4]/40 hover:bg-white/[0.05] transition-all duration-300 h-full cursor-pointer">
                  <div className="flex flex-col h-full">
                    <div className="mb-6">
                      <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-2">
                        {study.industry}
                      </p>
                      <h2 className="text-2xl font-bold text-white mb-2">
                        {study.client}
                      </h2>
                      <p className="text-slate-400 text-sm">{study.location}</p>
                    </div>

                    <p className="text-slate-300 leading-relaxed mb-6 flex-1">
                      {study.tagline}
                    </p>

                    <div className="flex items-center gap-2 text-[#00F5D4] font-semibold text-sm group-hover:gap-3 transition-all">
                      Read case study
                      <ArrowRightOutlined />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#0d1423] px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#00F5D4]/10 rounded-3xl blur-3xl" />
            <div className="relative bg-white/[0.03] border border-[#00F5D4]/20 rounded-3xl px-8 py-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Ready to turn AI into measurable outcomes.
              </h2>
              <p className="text-slate-400 mb-10 max-w-lg mx-auto">
                Let's discuss your AI readiness, governance requirements, and path to production deployment.
              </p>
              <Link href="/contact">
                <Button
                  size="large"
                  icon={<ArrowRightOutlined />}
                  className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-bold !px-10 !h-14 !text-sm hover:!bg-[#00d4b8] !rounded-lg uppercase tracking-wider"
                >
                  Book Your AI Readiness Workshop
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
