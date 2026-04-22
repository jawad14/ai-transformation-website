import Link from "next/link";
import { Button } from "antd";
import {
  FundOutlined,
  RocketOutlined,
  FileProtectOutlined,
  AuditOutlined,
  TeamOutlined,
  SafetyOutlined,
} from "@ant-design/icons";

const commitments = [
  {
    icon: <FundOutlined className="text-2xl text-[#00F5D4]" />,
    title: "Quantified business case first",
    description:
      "No build work starts until the value is tied to your P&L or a measurable KPI.",
  },
  {
    icon: <RocketOutlined className="text-2xl text-[#00F5D4]" />,
    title: "Pilot in the first quarter",
    description:
      "A production-grade pilot, not a 12-month slide deck, so you see real results before committing to scale.",
  },
  {
    icon: <FileProtectOutlined className="text-2xl text-[#00F5D4]" />,
    title: "You own the IP",
    description:
      "Every model, codebase, and playbook is handed over with full documentation and ownership. No black-box dependencies.",
  },
  {
    icon: <AuditOutlined className="text-2xl text-[#00F5D4]" />,
    title: "Transparent pricing",
    description:
      "Fixed-fee discovery and optional outcome-based delivery structures keep your investment aligned to results.",
  },
  {
    icon: <TeamOutlined className="text-2xl text-[#00F5D4]" />,
    title: "Build with, not for",
    description:
      "Your team is embedded in delivery from day one. Full knowledge transfer ensures you can operate, extend, and improve the system independently.",
  },
  {
    icon: <SafetyOutlined className="text-2xl text-[#00F5D4]" />,
    title: "Governance from day zero",
    description:
      "Security, privacy, bias controls, and audit trails are designed in from the start — not retrofitted after deployment.",
  },
];

export default function Expectations() {
  return (
    <section className="bg-[#0B1221] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
            What You Can Expect
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Six commitments we make on every engagement.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Every engagement is structured to deliver measurable commercial outcomes with the governance, ownership, and transparency enterprise operations require.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item) => (
            <div
              key={item.title}
              className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:border-[#00F5D4]/30 hover:bg-white/[0.05] transition-colors"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/case-studies">
            <Button
              className="!bg-white/[0.05] !text-slate-300 !border-white/[0.1] !font-medium !px-8 !h-13 !text-sm hover:!bg-white/[0.1] hover:!text-white hover:!border-white/20 !rounded-xl"
            >
              See these commitments in action →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
