"use client";

import { useState } from "react";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";

const faqs = [
  {
    question: "What does an engagement typically cost?",
    answer: "Our AI Readiness Assessment is a fixed-fee 3-week engagement — you know the investment before we start. Lighthouse Pilot pricing is scoped to your specific use case after discovery, with optional outcome-based structures that tie our fees to the results we deliver. There are no open-ended retainers and no surprise costs.",
  },
  {
    question: "How long does AI implementation typically take?",
    answer: "Our engagements range from 3 weeks for readiness assessments to 3-6 months for full-scale industrialisation. We deliver production-grade pilots within 10-12 weeks, ensuring you see measurable ROI before committing to larger investments.",
  },
  {
    question: "Will you integrate with our existing ERP and CRM systems?",
    answer: "Yes, we specialise in secure integration with enterprise systems. We deploy AI agents inside your infrastructure with zero external data transfer, maintaining full data sovereignty while connecting to your existing workflows.",
  },
  {
    question: "Do we own the AI models and code you develop?",
    answer: "Absolutely. You receive full IP ownership of all models, code, and playbooks. We provide complete documentation and knowledge transfer, ensuring your team can operate and extend the solutions independently.",
  },
  {
    question: "How do you ensure data security and compliance?",
    answer: "Governance is built into every engagement from day one. We implement human-in-the-loop controls, audit trails, and compliance frameworks aligned to ISO/IEC 42001 and Australian AI Ethics Principles. Your data never leaves your environment.",
  },
  {
    question: "What industries do you specialise in?",
    answer: "We focus on construction, manufacturing, and distribution sectors, where we understand the operational workflows and regulatory requirements. Our solutions are tailored to these industries' specific challenges and compliance needs.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0B1221] py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Common questions about our AI transformation approach.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Get answers to the most common questions about our governance-first methodology and enterprise AI deployment.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-white/[0.05] transition-colors"
              >
                <h3 className="text-white font-semibold text-lg pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 text-[#00F5D4]">
                  {openIndex === index ? (
                    <MinusOutlined className="text-xl" />
                  ) : (
                    <PlusOutlined className="text-xl" />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
