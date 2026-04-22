import Link from "next/link";
import { company, nav } from "@/data/company";
import { LinkedinOutlined, TwitterOutlined } from "@ant-design/icons";

export default function Footer() {
  return (
    <footer className="bg-[#060d1a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="text-white font-bold text-xl tracking-wider mb-3">
              {company.name}
              <span className="text-[#00F5D4]">.</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Secure AI integration for construction, manufacturing, and
              distribution workflows.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-[#00F5D4] text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Contact
            </h4>
            <p className="text-slate-400 text-sm mb-2">{company.location}</p>
            <a
              href={`mailto:${company.email}`}
              className="text-[#00F5D4] text-sm hover:underline block mb-2"
            >
              {company.email}
            </a>
            <a
              href={`tel:${company.phone}`}
              className="text-[#00F5D4] text-sm hover:underline"
            >
              {company.phone}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">{company.copyright}</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
              <span className="text-slate-400 text-xs">{company.badge}</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={company.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-[#00F5D4] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinOutlined className="text-lg" />
              </a>
              <a
                href={company.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-[#00F5D4] transition-colors"
                aria-label="Twitter"
              >
                <TwitterOutlined className="text-lg" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
