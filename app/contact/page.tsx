"use client";

import { useState } from "react";
import { Form, Input, Select, Button, message } from "antd";
import { company } from "@/data/company";

const { TextArea } = Input;

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const onFinish = (values: Record<string, string>) => {
    setLoading(true);
    // Replace with your form submission logic (e.g., API route or email service)
    console.log("Form values:", values);
    setTimeout(() => {
      setLoading(false);
      message.success("Thanks! We'll be in touch within 1 business day.");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0B1221] pt-32 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-3">
          Get In Touch
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Talk to an Integration Specialist
        </h1>
        <p className="text-slate-400 mb-10">
          Tell us about your workflows and we&apos;ll map your fastest path to
          secure AI. No sales pitch — just a real conversation.
        </p>

        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
          <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
              <Form.Item
                label={<span className="text-slate-300 text-sm">First Name</span>}
                name="firstName"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input
                  className="!bg-white/5 !border-white/20 !text-white !rounded-lg placeholder:text-slate-500"
                  placeholder="Jane"
                  size="large"
                />
              </Form.Item>
              <Form.Item
                label={<span className="text-slate-300 text-sm">Last Name</span>}
                name="lastName"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input
                  className="!bg-white/5 !border-white/20 !text-white !rounded-lg placeholder:text-slate-500"
                  placeholder="Smith"
                  size="large"
                />
              </Form.Item>
            </div>

            <Form.Item
              label={<span className="text-slate-300 text-sm">Work Email</span>}
              name="email"
              rules={[{ required: true, type: "email", message: "Enter a valid email" }]}
            >
              <Input
                className="!bg-white/5 !border-white/20 !text-white !rounded-lg placeholder:text-slate-500"
                placeholder="jane@company.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label={<span className="text-slate-300 text-sm">Industry</span>}
              name="industry"
              rules={[{ required: true, message: "Required" }]}
            >
              <Select
                className="!rounded-lg"
                size="large"
                placeholder="Select your industry"
                options={[
                  { value: "construction", label: "Construction" },
                  { value: "manufacturing", label: "Manufacturing" },
                  { value: "distribution", label: "Distribution" },
                  { value: "other", label: "Other" },
                ]}
              />
            </Form.Item>

            <Form.Item
              label={<span className="text-slate-300 text-sm">What are you looking to automate?</span>}
              name="message"
            >
              <TextArea
                className="!bg-white/5 !border-white/20 !text-white !rounded-lg placeholder:text-slate-500"
                placeholder="e.g. We process 200+ purchase orders a week manually..."
                rows={4}
                size="large"
              />
            </Form.Item>

            <Form.Item className="mb-0">
              <Button
                htmlType="submit"
                size="large"
                loading={loading}
                className="!bg-[#00F5D4] !text-[#0B1221] !border-0 !font-bold w-full !h-12 hover:!bg-[#00d4b8] !rounded-lg uppercase tracking-wider"
              >
                Send Message
              </Button>
            </Form.Item>
          </Form>
        </div>

        <p className="text-slate-500 text-sm text-center mt-6">
          Or contact us directly at{" "}
          <a href={`mailto:${company.email}`} className="text-[#00F5D4] hover:underline">
            {company.email}
          </a>{" "}
          or{" "}
          <a href={`tel:${company.phone}`} className="text-[#00F5D4] hover:underline">
            {company.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
