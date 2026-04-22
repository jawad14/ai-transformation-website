"use client";

import { useState } from "react";
import { CheckCircleFilled, LockOutlined, DownloadOutlined, MailOutlined } from "@ant-design/icons";

const previewItems = [
  {
    category: "Data Readiness",
    items: [
      { text: "Clean, structured data exists in your ERP or CRM", visible: true },
      { text: "Data is accessible via API or exportable in standard formats", visible: true },
      { text: "Sensitive data is classified and access-controlled", visible: false },
      { text: "A data retention and archiving policy is in place", visible: false },
    ],
  },
  {
    category: "Process Readiness",
    items: [
      { text: "Top 3 manual workflows consuming the most team hours are identified", visible: true },
      { text: "Those workflows have documented standard operating procedures", visible: true },
      { text: "Measurable KPIs exist for each target process", visible: false },
      { text: "Stakeholder buy-in for process change is secured", visible: false },
    ],
  },
  {
    category: "Team & Governance Readiness",
    items: [
      { text: "An internal AI champion is identified", visible: false },
      { text: "Executive sponsorship is confirmed", visible: false },
      { text: "A data privacy policy is documented and current", visible: false },
      { text: "Human oversight requirements for automated decisions are defined", visible: false },
    ],
  },
  {
    category: "Vendor & IP Readiness",
    items: [
      { text: "Data sovereignty requirements are defined", visible: false },
      { text: "IP ownership terms are included in vendor assessment criteria", visible: false },
      { text: "A vendor security assessment process exists", visible: false },
      { text: "Exit and data portability requirements are documented", visible: false },
    ],
  },
];

export default function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid work email.");
      return;
    }
    setError("");
    setLoading(true);
    // TODO: wire up email service (Mailchimp / ConvertKit / API route)
    // and trigger PDF delivery to the submitted email
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section className="bg-[#0B1221] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — Checklist Preview */}
          <div>
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
              Free Resource
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              AI Readiness Checklist for Enterprise Operations
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              20 questions across data, process, team, governance, and vendor readiness. Know exactly where you stand before your first AI engagement.
            </p>

            <div className="space-y-6">
              {previewItems.map((section) => (
                <div key={section.category}>
                  <p className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">
                    {section.category}
                  </p>
                  <div className="space-y-2">
                    {section.items.map((item, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-3 rounded-xl px-4 py-3 border ${
                          item.visible
                            ? "bg-white/[0.03] border-white/10"
                            : "bg-white/[0.015] border-white/5"
                        }`}
                      >
                        {item.visible ? (
                          <CheckCircleFilled className="text-[#00F5D4] mt-0.5 flex-shrink-0" style={{ fontSize: 14 }} />
                        ) : (
                          <LockOutlined className="text-slate-600 mt-0.5 flex-shrink-0" style={{ fontSize: 14 }} />
                        )}
                        <span
                          className={`text-sm leading-relaxed ${
                            item.visible ? "text-slate-300" : "text-slate-600 select-none blur-[3px]"
                          }`}
                        >
                          {item.visible ? item.text : "Unlock by entering your email →"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-slate-500 text-xs mt-6">
              + 3 bonus sections on team capability, regulatory alignment, and pilot scoping criteria
            </p>
          </div>

          {/* Right — Capture Form */}
          <div className="lg:sticky lg:top-28">
            <div className="relative">
              <div className="absolute inset-0 bg-[#00F5D4]/8 rounded-3xl blur-3xl" />
              <div className="relative bg-white/[0.03] border border-[#00F5D4]/20 rounded-3xl p-8">

                {!submitted ? (
                  <>
                    <div className="w-14 h-14 bg-[#00F5D4]/10 rounded-2xl flex items-center justify-center mb-6">
                      <DownloadOutlined className="text-2xl text-[#00F5D4]" />
                    </div>

                    <h3 className="text-white text-2xl font-bold mb-2">
                      Get the full checklist
                    </h3>
                    <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                      Enter your work email and we'll send you the complete 20-point checklist as a PDF — free, no strings attached.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="text-slate-300 text-sm block mb-2">
                          Work Email
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full bg-white/5 border border-white/20 text-white rounded-xl px-4 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00F5D4]/50 transition-colors"
                        />
                        {error && (
                          <p className="text-red-400 text-xs mt-2">{error}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#00F5D4] text-[#0B1221] font-bold py-3 rounded-xl text-sm uppercase tracking-wider hover:bg-[#00d4b8] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? "Sending…" : "Send Me the Checklist"}
                      </button>
                    </form>

                    <p className="text-slate-500 text-xs mt-4 text-center">
                      No spam. Unsubscribe any time.
                    </p>

                    <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                      {[
                        "20 questions across 4 readiness dimensions",
                        "Scoring guide to prioritise your gaps",
                        "Used in KEYOB's AI Assessment engagements",
                      ].map((point) => (
                        <div key={point} className="flex items-start gap-3">
                          <CheckCircleFilled className="text-[#00F5D4] flex-shrink-0 mt-0.5" style={{ fontSize: 12 }} />
                          <span className="text-slate-400 text-sm">{point}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-[#00F5D4]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MailOutlined className="text-3xl text-[#00F5D4]" />
                    </div>
                    <h3 className="text-white text-2xl font-bold mb-3">
                      Check your inbox
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      We've sent the AI Readiness Checklist to <span className="text-[#00F5D4]">{email}</span>. It should arrive within a few minutes.
                    </p>
                    <p className="text-slate-500 text-xs">
                      While you wait — explore how we've applied this checklist in practice.
                    </p>
                    <a
                      href="/case-studies"
                      className="inline-block mt-4 text-[#00F5D4] text-sm font-medium hover:underline"
                    >
                      View client results →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
