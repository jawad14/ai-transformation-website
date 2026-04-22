import Link from "next/link";
import {
  AuditOutlined,
  CompassOutlined,
  RocketOutlined,
  SafetyOutlined,
  SettingOutlined,
  SyncOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { offers, type Offer } from "@/data/services";

const iconMap: Record<string, React.ReactNode> = {
  AuditOutlined: <AuditOutlined className="text-3xl text-[#00F5D4]" />,
  CompassOutlined: <CompassOutlined className="text-3xl text-[#00F5D4]" />,
  RocketOutlined: <RocketOutlined className="text-3xl text-[#00F5D4]" />,
  SafetyOutlined: <SafetyOutlined className="text-3xl text-[#00F5D4]" />,
  SettingOutlined: <SettingOutlined className="text-3xl text-[#00F5D4]" />,
  SyncOutlined: <SyncOutlined className="text-3xl text-[#00F5D4]" />,
  TeamOutlined: <TeamOutlined className="text-3xl text-[#00F5D4]" />,
};

export default function Offers() {
  return (
    <section className="bg-[#0d1423] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Services Built for Your Business
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            From strategy to deployment — every engagement is scoped, secure,
            and structured to deliver a production pilot with measurable ROI within your first quarter.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {offers.map((offer: Offer) => (
            <div
              key={offer.id}
              className={`group bg-white/[0.03] border border-[#E2E8F0]/15 rounded-2xl p-8 hover:border-[#00F5D4]/40 hover:bg-white/[0.05] transition-all duration-300 cursor-pointer ${
                offer.image ? 'sm:col-span-2' : ''
              }`}
            >
              <div className={`flex items-start gap-5 ${offer.image ? 'lg:flex-row' : ''}`}>
                {/* Image for assessment service */}
                {offer.image && (
                  <div className="flex-shrink-0 w-full lg:w-48 h-32 lg:h-32 mb-4 lg:mb-0">
                    <img
                      src={offer.image}
                      alt={`${offer.title} illustration`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                )}

                {/* Icon */}
                <div className="flex-shrink-0 w-14 h-14 bg-[#00F5D4]/10 rounded-xl flex items-center justify-center group-hover:bg-[#00F5D4]/20 transition-colors">
                  {iconMap[offer.icon]}
                </div>

                <div className={offer.image ? 'flex-1' : ''}>
                  <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-1">
                    {offer.tag}
                  </p>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {offer.description}
                  </p>
                  <Link href="/services" className="text-[#00F5D4] text-sm font-medium hover:text-[#00d4b8] transition-colors">
                    Learn more →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
