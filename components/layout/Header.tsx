"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Drawer } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { nav, company } from "@/data/company";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1221]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-white font-bold text-xl tracking-wider">
          {company.name}
          <span className="text-[#00F5D4]">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-slate-300 hover:text-[#00F5D4] text-sm font-medium transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Mobile Menu */}
        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden md:block">
            <Button
              className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-semibold hover:!bg-[#00d4b8] !text-xs"
              size="middle"
            >
              Book Workshop
            </Button>
          </Link>
          <Button
            className="md:hidden !bg-transparent !border-white/20 !text-white"
            icon={<MenuOutlined />}
            onClick={() => setOpen(true)}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        styles={{ body: { background: "#0B1221", padding: "24px" }, header: { background: "#0B1221", borderBottom: "1px solid rgba(255,255,255,0.1)" } }}
        title={<span className="text-white font-bold">{company.name}</span>}
        closeIcon={<span className="text-white">✕</span>}
      >
        <div className="flex flex-col gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-slate-300 hover:text-[#00F5D4] text-base font-medium transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            <Button className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-semibold w-full">
              Book Workshop
            </Button>
          </Link>
        </div>
      </Drawer>
    </header>
  );
}
