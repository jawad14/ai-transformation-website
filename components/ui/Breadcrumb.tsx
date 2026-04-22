import Link from "next/link";
import { HomeOutlined } from "@ant-design/icons";

interface BreadcrumbProps {
  items: Array<{
    label: string;
    href: string;
  }>;
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="pt-32 pb-12 px-6 border-b border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-sm">
          <Link href="/" className="text-[#00F5D4] hover:text-[#00d4b8] flex items-center gap-2">
            <HomeOutlined />
            Home
          </Link>
          {items.map((item, index) => (
            <div key={item.href} className="flex items-center gap-2">
              <span className="text-slate-500">/</span>
              {index === items.length - 1 ? (
                <span className="text-slate-300">{item.label}</span>
              ) : (
                <Link href={item.href} className="text-[#00F5D4] hover:text-[#00d4b8]">
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
