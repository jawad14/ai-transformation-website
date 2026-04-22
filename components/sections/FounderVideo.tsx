"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayCircleOutlined, CloseOutlined } from "@ant-design/icons";

export default function FounderVideo() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="bg-[#0d1423] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Video Thumbnail */}
          <div className="relative">
            <div className="absolute inset-0 bg-[#00F5D4]/10 rounded-3xl blur-3xl" />
            <div
              className="relative rounded-3xl overflow-hidden border border-white/10 cursor-pointer group"
              onClick={() => setModalOpen(true)}
            >
              {/* Photo */}
              <div className="relative aspect-video bg-[#0B1221]">
                <Image
                  src="/images/Jawad.jpeg"
                  alt="Jawad Siddique — Co-Founder, KEYOB"
                  fill
                  className="object-cover object-top brightness-75 group-hover:brightness-50 transition-all duration-300"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/80 via-transparent to-transparent" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-[#00F5D4]/20 border-2 border-[#00F5D4] flex items-center justify-center group-hover:bg-[#00F5D4]/40 group-hover:scale-110 transition-all duration-300">
                    <PlayCircleOutlined className="text-4xl text-[#00F5D4]" />
                  </div>
                </div>

                {/* Duration badge */}
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded">
                  ~90 sec
                </div>

                {/* Name tag */}
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-semibold text-sm">Jawad Siddique</p>
                  <p className="text-[#00F5D4] text-xs">Co-Founder, KEYOB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Copy */}
          <div>
            <p className="text-[#00F5D4] text-xs font-medium uppercase tracking-widest mb-4">
              From the Founder
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Why we built KEYOB — and why governance comes first.
            </h2>

            <blockquote className="border-l-2 border-[#00F5D4] pl-6 mb-8">
              <p className="text-slate-300 text-lg leading-relaxed italic">
                "Most AI projects fail not because the technology doesn't work — but because no one thought about governance, ownership, or what happens when the model gets it wrong. We built KEYOB to fix that."
              </p>
            </blockquote>

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                Jawad Siddique has spent over a decade delivering enterprise technology transformations across construction, manufacturing, financial services, and healthcare — and watched too many AI projects get shelved after deployment.
              </p>
              <p>
                KEYOB was founded on one principle: production systems, not prototypes. Every engagement is designed to go live, be owned by your team, and produce measurable outcomes from the first quarter.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <Image
                src="/images/Jawad.jpeg"
                alt="Jawad Siddique"
                width={48}
                height={48}
                className="rounded-full object-cover object-top border border-white/10"
              />
              <div>
                <p className="text-white font-semibold text-sm">Jawad Siddique</p>
                <p className="text-slate-400 text-xs">Co-Founder & Director, KEYOB · Australia</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal — swap placeholder for real video src when ready */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#0B1221] rounded-2xl overflow-hidden border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 z-10 text-white hover:text-[#00F5D4] transition-colors"
            >
              <CloseOutlined className="text-xl" />
            </button>

            {/* Video placeholder — replace src with real video embed when ready */}
            <div className="aspect-video bg-[#060d1a] flex flex-col items-center justify-center gap-4">
              <PlayCircleOutlined className="text-6xl text-[#00F5D4]/40" />
              <p className="text-slate-400 text-sm">Video coming soon</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
