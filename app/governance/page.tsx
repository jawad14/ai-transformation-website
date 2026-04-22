import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "antd";
import {
  CheckCircleOutlined,
  LockOutlined,
  AuditOutlined,
  SafetyOutlined,
  TeamOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Governance — KEYOB",
  description: "Our governance-first approach to enterprise AI deployment.",
};

const principles = [
  {
    icon: <SafetyOutlined className="text-3xl text-[#00F5D4]" />,
    title: "Governance by Design",
    description:
      "Model risk, data privacy, bias mitigation, IP ownership and vendor lock-in are built into every engagement from day one — not retrofitted after deployment.",
  },
  {
    icon: <AuditOutlined className="text-3xl text-[#00F5D4]" />,
    title: "Full Audit Trails",
    description:
      "Every AI action is logged and traceable. You maintain complete visibility into model decisions, data flows, and system behaviour.",
  },
  {
    icon: <CheckCircleOutlined className="text-3xl text-[#00F5D4]" />,
    title: "Human-in-the-Loop Controls",
    description:
      "Configurable approval workflows ensure humans retain decision authority. No autonomous execution without explicit governance.",
  },
  {
    icon: <LockOutlined className="text-3xl text-[#00F5D4]" />,
    title: "Data Sovereignty",
    description:
      "Your sensitive ERP and CRM data never leaves your infrastructure. We deploy agents inside your network with zero external data transfer.",
  },
  {
    icon: <TeamOutlined className="text-3xl text-[#00F5D4]" />,
    title: "Ownership & IP Transfer",
    description:
      "You own the models, code, and playbooks. Full documentation and knowledge transfer ensure your team can operate independently.",
  },
  {
    icon: <FileTextOutlined className="text-3xl text-[#00F5D4]" />,
    title: "Standards-Aligned Frameworks",
    description:
      "Our governance policies align to ISO/IEC 42001 and the Australian AI Ethics Principles, meeting enterprise and regulatory requirements.",
  },
];

const frameworks = [
  {
    title: "Model Risk Management",
    description:
      "Systematic identification and mitigation of model drift, bias, and performance degradation with continuous monitoring.",
  },
  {
    title: "Data Privacy & Protection",
    description:
      "Controls for personally identifiable information, data minimisation, and compliance with GDPR, CCPA, and Australian Privacy Act requirements.",
  },
  {
    title: "Bias & Fairness Assessment",
    description:
      "Quantified fairness metrics across protected demographics, with remediation workflows for identified disparities.",
  },
  {
    title: "Responsible AI Policy",
    description:
      "Transparent documentation of model capabilities, limitations, and appropriate use cases to ensure ethical deployment.",
  },
  {
    title: "Incident Response & Escalation",
    description:
      "Clear protocols for anomaly detection, incident triage, and executive escalation if models exceed acceptable risk thresholds.",
  },
  {
    title: "Vendor Lock-In Prevention",
    description:
      "Portable model formats, open APIs, and data export capabilities ensure you can transition to alternative providers if needed.",
  },
];

export default function LeadershipGovernancePage() {
  return (
    <div className="bg-[#0B1221] min-h-screen">
      <Breadcrumb items={[{ label: "Governance", href: "/governance" }]} />

      {/* Hero */}
      <div className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
                Governance
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                AI governance is not a post-deployment afterthought.
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
                At KEYOB, governance is built into every phase of delivery. We design
                for model risk, data protection, bias mitigation and audit trails from
                your first workshop—especially critical in regulated sectors and for
                organisations handling sensitive operational data.
              </p>

              <div className="mt-10 rounded-3xl border border-[#00F5D4]/20 bg-[#0B1221]/80 p-8 shadow-[0_40px_120px_-80px_rgba(0,245,212,0.5)]">
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#00F5D4] mb-2">
                      Responsible AI
                    </p>
                    <p className="text-white text-2xl font-semibold leading-tight">
                      Human teams work 8 hours a day. AI agents work 24/7, with governance guard rails.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 px-5 py-4 text-slate-300 text-sm">
                    Designed for continuous operational resilience, auditability, and enterprise-grade risk controls.
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-[#00F5D4]/10 rounded-3xl blur-3xl" />
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/images/governance.png"
                  alt="AI Governance Dashboard"
                  width={700}
                  height={500}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Governance Principles */}
      <div className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
              Our Governance Principles
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Built-in controls that satisfy enterprise requirements.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item.title}
                className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:border-[#00F5D4]/30 hover:bg-white/[0.05] transition-colors"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-3">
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

      {/* Governance Frameworks */}
      <div className="bg-[#0d1423] px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
              Governance Frameworks
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Policy and operational controls that protect value.
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Every KEYOB engagement includes a tailored governance framework aligned to your regulatory environment and risk appetite.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {frameworks.map((item) => (
              <div
                key={item.title}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#00F5D4]/30 transition-colors"
              >
                <h3 className="text-white font-semibold text-base mb-2">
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

      {/* Standards Alignment */}
      <div className="px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-12">
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
              Standards & Compliance
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Aligned to enterprise and regulatory standards.
            </h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                Our governance frameworks are designed to align with leading standards and
                regulatory requirements:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#00F5D4] font-bold">•</span>
                  <span>
                    <strong className="text-white">ISO/IEC 42001</strong> — Information technology, Artificial intelligence management systems
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#00F5D4] font-bold">•</span>
                  <span>
                    <strong className="text-white">Australian AI Ethics Principles</strong> — Human-centered values and responsible deployment
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#00F5D4] font-bold">•</span>
                  <span>
                    <strong className="text-white">GDPR & Privacy Regulations</strong> — Data protection, consent, and individual rights
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#00F5D4] font-bold">•</span>
                  <span>
                    <strong className="text-white">Industry-Specific Requirements</strong> — Construction, manufacturing, and distribution compliance frameworks
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* AI Governance Advisory Service */}
      <div className="bg-[#0d1423] px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
              Governance as a Service
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              AI Governance & Risk Advisory
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-2xl mx-auto">
              We offer a dedicated advisory engagement to design, document, and operationalise a comprehensive governance framework for your AI deployments.
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 space-y-4 text-slate-400">
            <div>
              <p className="font-semibold text-white mb-2">What it includes:</p>
              <ul className="space-y-2 text-sm">
                <li>• Policy framework design aligned to your regulatory environment</li>
                <li>• Model risk management and bias assessment protocols</li>
                <li>• Responsible AI policy documentation</li>
                <li>• Executive training and board-ready governance artefacts</li>
                <li>• Audit trail and monitoring system architecture</li>
                <li>• Incident response and escalation procedures</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="font-semibold text-white mb-2">Typical duration:</p>
              <p className="text-sm">4–8 weeks</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#00F5D4]/10 rounded-3xl blur-3xl" />
            <div className="relative bg-white/[0.03] border border-[#00F5D4]/20 rounded-3xl px-8 py-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Ready to design governance that works.
              </h2>
              <p className="text-slate-400 mb-10 max-w-lg mx-auto">
                Let's discuss how to embed risk management, policy, and audit controls
                into your AI transformation roadmap.
              </p>
              <Link href="/contact">
                <Button
                  size="large"
                  className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-bold !px-10 !h-14 !text-sm hover:!bg-[#00d4b8] !rounded-lg uppercase tracking-wider"
                >
                  Book Your Governance Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
