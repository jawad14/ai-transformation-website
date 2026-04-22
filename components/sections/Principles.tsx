import {
  AimOutlined,
  PartitionOutlined,
  TeamOutlined,
  SafetyOutlined,
} from "@ant-design/icons";

const principles = [
  {
    title: "Value before velocity",
    description:
      "We only build AI that will actually improve your bottom line or make your operations run smoother. No fancy demos that don't deliver real results.",
    icon: <AimOutlined className="text-3xl text-[#00F5D4]" />,
  },
  {
    title: "Thin slices, not big bangs",
    description:
      "We work in manageable chunks – about 2-3 months each – so you can see real progress and start getting value quickly, not years later.",
    icon: <PartitionOutlined className="text-3xl text-[#00F5D4]" />,
  },
  {
    title: "Build with, not for",
    description:
      "We don't just hand you a finished product and disappear. Your team learns how it works so they can run it, improve it, and build on it themselves.",
    icon: <TeamOutlined className="text-3xl text-[#00F5D4]" />,
  },
  {
    title: "Governance from day zero",
    description:
      "We think about security, privacy, fairness, and keeping you in control right from the start. No surprises or regrets later.",
    icon: <SafetyOutlined className="text-3xl text-[#00F5D4]" />,
  },
];

export default function Principles() {
  return (
    <section className="bg-[#0d1423] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
            Our Approach
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            The transformation principles that keep AI delivery grounded.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            AI isn't just about the fancy algorithms – it's about making sure it fits into your company without causing chaos. We focus on the practical stuff that keeps things running smoothly and keeps your data safe.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <div
              key={item.title}
              className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:border-[#00F5D4]/30 hover:bg-white/[0.05] transition-colors"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
