import { Metadata } from "next";
import Link from "next/link";
import { Button } from "antd";
import {
  AuditOutlined,
  CompassOutlined,
  RocketOutlined,
  SafetyOutlined,
  SettingOutlined,
  SyncOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { offers } from "@/data/services";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Production-Grade AI Services — Strategy to Scale | KEYOB",
  description: "Our AI transformation services for enterprise operations. From strategy to deployment — every engagement delivers a production pilot with measurable ROI within your first quarter.",
};

const iconMap: Record<string, React.ReactNode> = {
  AuditOutlined: <AuditOutlined className="text-4xl text-[#00F5D4]" />,
  CompassOutlined: <CompassOutlined className="text-4xl text-[#00F5D4]" />,
  RocketOutlined: <RocketOutlined className="text-4xl text-[#00F5D4]" />,
  SafetyOutlined: <SafetyOutlined className="text-4xl text-[#00F5D4]" />,
  SettingOutlined: <SettingOutlined className="text-4xl text-[#00F5D4]" />,
  SyncOutlined: <SyncOutlined className="text-4xl text-[#00F5D4]" />,
  TeamOutlined: <TeamOutlined className="text-4xl text-[#00F5D4]" />,
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Services", href: "/services" }]} />

      <div className="min-h-screen bg-[#0B1221] pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
            Our Services
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            From Strategy to Production
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Every engagement is scoped, governed, and built to deliver measurable
            ROI with production systems, not slideware.
          </p>
        </div>

        <div className="grid gap-6">
          {offers.map((offer, i) => (
            <div
              key={offer.id}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-[#00F5D4]/30 transition-colors"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex items-center gap-5">
                  <div className="flex-shrink-0 w-16 h-16 bg-[#00F5D4]/10 rounded-xl flex items-center justify-center">
                    {iconMap[offer.icon]}
                  </div>
                  <div>
                    <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-1">
                      {offer.tag}
                    </p>
                    <h2 className="text-white font-bold text-xl mb-3">
                      {offer.title}
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                      {offer.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 text-sm text-slate-300">
                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3">
                    <span className="text-slate-100 block text-[0.72rem] uppercase tracking-[0.2em]">
                      Typical duration
                    </span>
                    <span className="text-white font-semibold">{offer.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/contact">
            <Button
              size="large"
              className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-bold !px-10 !h-14 hover:!bg-[#00d4b8] !rounded-lg uppercase tracking-wider"
            >
              Book Your AI Readiness Workshop
            </Button>
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
