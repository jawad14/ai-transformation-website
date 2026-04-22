import {
  CheckCircleOutlined,
  LockOutlined,
  ThunderboltOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { differentiators } from "@/data/services";

const iconMap: Record<string, React.ReactNode> = {
  CheckCircleOutlined: (
    <CheckCircleOutlined className="text-2xl text-[#00F5D4]" />
  ),
  LockOutlined: <LockOutlined className="text-2xl text-[#00F5D4]" />,
  ThunderboltOutlined: (
    <ThunderboltOutlined className="text-2xl text-[#00F5D4]" />
  ),
  TeamOutlined: <TeamOutlined className="text-2xl text-[#00F5D4]" />,
};

export default function Differentiator() {
  return (
    <section className="bg-[#0B1221] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Copy */}
          <div>
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
              Why KEYOB?
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              AI that your security team
              <br />
              <span className="text-[#00F5D4]">actually approves.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Most AI vendors optimise for demos. We optimise for enterprise
              value and governance. Every engagement includes a full governance
              layer, clear IP transfer, and deployable production systems — from
              day one.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["C", "M", "D"].map((letter) => (
                  <div
                    key={letter}
                    className="w-9 h-9 rounded-full bg-[#00F5D4]/20 border-2 border-[#0B1221] flex items-center justify-center text-[#00F5D4] text-xs font-bold"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-sm">
                Trusted by construction, manufacturing & distribution firms
              </p>
            </div>
          </div>

          {/* Right — Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-[#00F5D4]/30 transition-colors"
              >
                <div className="mb-4">{iconMap[item.icon]}</div>
                <h3 className="text-white font-semibold text-sm mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
