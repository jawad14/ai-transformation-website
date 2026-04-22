import Link from "next/link";
import { Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

interface Stage {
  title: string;
  duration: string;
  description: string;
  image?: string;
}

const stages: Stage[] = [
  {
    title: "AI Readiness & Opportunity Assessment",
    duration: "3 weeks",
    description:
      "Baseline your data, talent and tooling, then prioritise the 8–15 use cases that move your P&L.",
    image: "/images/process-phase-1.png",
  },
  {
    title: "Lighthouse Pilot Delivery",
    duration: "10–12 weeks",
    description:
      "Deploy one high-value use case into production with measurable ROI, end-to-end integration, and operational monitoring.",
    image: "/images/process-phase-2.png",
  },
  {
    title: "Scale & Enablement",
    duration: "3–6 months",
    description:
      "Industrialise delivery with reusable patterns, upskill your team, and embed governance across new use cases.",
    image: "/images/process-phase-3.png",
  },
];

export default function Process() {
  return (
    <section className="bg-[#0d1423] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
            How We Deliver
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            A production-first delivery model.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We start with value, not models — then derisk every step with short,
            deployable deliveries and a clear path to scale.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {stages.map((stage, index) => (
            <div
              key={stage.title}
              className="group bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden transition-all duration-300 hover:border-[#00F5D4]/30 hover:bg-white/[0.05]"
            >
              {/* Image */}
              {stage.image && (
                <div className="w-full h-48 overflow-hidden">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[#00F5D4] text-xs font-semibold uppercase tracking-[0.2em] mb-2">
                      Phase {index + 1}
                    </p>
                    <h3 className="text-xl font-semibold text-white">
                      {stage.title}
                    </h3>
                  </div>
                  <span className="text-sm font-semibold text-slate-200">
                    {stage.duration}
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed">{stage.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/governance">
            <Button
              className="!bg-white/[0.05] !text-slate-300 !border-white/[0.1] !font-medium !px-8 !h-13 !text-sm hover:!bg-white/[0.1] hover:!text-white hover:!border-white/20 !rounded-xl"
            >
              Explore our governance approach →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
