import { Metadata } from "next";
import Link from "next/link";
import { Button } from "antd";
import { ArrowLeftOutlined, ArrowRightOutlined, CheckCircleOutlined } from "@ant-design/icons";
import { caseStudies } from "@/data/case-studies";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Case Study — KEYOB",
  description: "Enterprise AI transformation case study.",
};

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = caseStudies.find((s) => s.slug === params.slug);

  if (!study) {
    notFound();
  }

  const currentIndex = caseStudies.findIndex((s) => s.slug === params.slug);
  const prevStudy = currentIndex > 0 ? caseStudies[currentIndex - 1] : null;
  const nextStudy = currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#0B1221]">
      {/* Breadcrumb */}
      <div className="pt-32 pb-12 px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <Link href="/case-studies" className="text-[#00F5D4] hover:text-[#00d4b8] text-sm font-medium flex items-center gap-2">
            <ArrowLeftOutlined /> Back to case studies
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
                {study.industry}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {study.client}
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                {study.tagline}
              </p>
              <p className="text-slate-300 text-base leading-relaxed">
                {study.location}
              </p>
            </div>

            {/* Services */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
              <p className="text-slate-300 text-xs font-semibold uppercase tracking-widest mb-4">
                Services Deployed
              </p>
              <ul className="space-y-2">
                {study.services.map((service) => (
                  <li key={service} className="flex items-start gap-2 text-sm text-slate-400">
                    <CheckCircleOutlined className="text-[#00F5D4] mt-0.5 flex-shrink-0" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Image Placeholder */}
      <div className="px-6 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl text-white/20 font-bold mb-2">{study.client[0]}</div>
              <p className="text-slate-500">Case study image</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-24">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Challenge */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">The Challenge</h2>
            <p className="text-slate-400 leading-relaxed text-lg">{study.challenge}</p>
          </div>

          {/* Solution */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">The Solution</h2>
            <p className="text-slate-400 leading-relaxed text-lg mb-6">{study.solution}</p>
          </div>

          {/* Results */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Results & Impact</h2>
            <ul className="space-y-3">
              {study.results.map((result, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#00F5D4] mt-2.5 flex-shrink-0" />
                  <p className="text-slate-400 leading-relaxed">{result}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Metrics */}
          {study.metrics && (
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-white mb-8">{study.metrics.title}</h3>
              <div className="grid gap-6 sm:grid-cols-3">
                {study.metrics.items.map((item, i) => (
                  <div key={i} className="text-center">
                    <p className="text-[#00F5D4] text-3xl md:text-4xl font-bold mb-2">
                      {item.value}
                    </p>
                    <p className="text-slate-400 text-sm">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="border-t border-white/10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-6 sm:grid-cols-2">
            {prevStudy ? (
              <Link href={`/case-studies/${prevStudy.slug}`}>
                <div className="group bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#00F5D4]/40 hover:bg-white/[0.05] transition-all h-full cursor-pointer">
                  <p className="text-slate-400 text-xs uppercase tracking-widest mb-2">Previous</p>
                  <p className="text-white font-semibold group-hover:text-[#00F5D4] transition-colors">
                    {prevStudy.client}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextStudy ? (
              <Link href={`/case-studies/${nextStudy.slug}`}>
                <div className="group bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#00F5D4]/40 hover:bg-white/[0.05] transition-all h-full cursor-pointer text-right">
                  <p className="text-slate-400 text-xs uppercase tracking-widest mb-2">Next</p>
                  <p className="text-white font-semibold group-hover:text-[#00F5D4] transition-colors">
                    {nextStudy.client}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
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
                Ready to build your case study.
              </h2>
              <p className="text-slate-400 mb-10 max-w-lg mx-auto">
                Let's discuss your AI readiness and identify the use cases that will move your business forward.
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
