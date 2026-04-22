"use client";

import { LockOutlined, CheckCircleOutlined } from "@ant-design/icons";

export default function ArchitectureDiagram() {
  return (
    <div className="relative w-full h-full min-h-[600px] flex items-center justify-center">
      {/* Main diagram container */}
      <div className="relative z-10 w-full max-w-md">
        <div className="relative bg-[#0f1a2e]/90 border border-white/[0.13] rounded-lg px-9 py-10 backdrop-blur-sm overflow-hidden">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#00F5D4] to-[#00F5D4]/40" />

          {/* Grid texture overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-100"
            style={{
              backgroundImage: "linear-gradient(rgba(0,245,212,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.025) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Top label */}
          <div className="text-center mb-7 relative z-10">
            <p className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.2em]">
              // Live System Architecture
            </p>
          </div>

          {/* ERP/CRM Box */}
          <div className="mb-6 animate-fade-in relative z-10" style={{ animationDelay: "0s" }}>
            <div className="bg-slate-900/40 border border-slate-700/60 rounded-lg px-5 py-4.5 flex items-center gap-3.5 hover:border-[#00F5D4]/25 hover:shadow-[0_0_20px_rgba(0,245,212,0.06)] transition-all duration-300">
              <div className="w-10 h-10 bg-blue-500/12 rounded-lg flex items-center justify-center text-[20px] flex-shrink-0">
                🗄
              </div>
              <div>
                <h3 className="text-white font-bold text-[13px] leading-tight tracking-[0.02em]">YOUR ERP / CRM</h3>
                <p className="text-slate-500 text-[10px] font-mono tracking-[0.06em] mt-0.5">SAP · Salesforce · Dynamics · Custom</p>
              </div>
            </div>
          </div>

          {/* Connector */}
          <div className="relative py-1 flex flex-col items-center relative z-10">
            <div className="w-2 h-2 bg-[#00F5D4] rounded-full shadow-[0_0_10px_#00F5D4,0_0_20px_rgba(0,245,212,0.4)] animate-dot-pulse flex-shrink-0" />
            <div className="w-0.5 h-9 bg-gradient-to-b from-[#00F5D4] to-[#00F5D4]/25 relative overflow-visible">
              <div className="absolute -left-1.5 w-1 h-1 bg-[#00F5D4] shadow-[0_0_6px_#00F5D4] rounded-full animate-flow opacity-0" />
              <div className="absolute -left-1.5 w-1 h-1 bg-[#00F5D4] shadow-[0_0_6px_#00F5D4] rounded-full animate-flow opacity-0" style={{ animationDelay: "1.2s" }} />
            </div>
            <p className="text-[#00F5D4]/55 text-[9px] font-mono tracking-[0.18em] uppercase text-center py-0.5">Encrypted Channel</p>
            <div className="w-0.5 h-9 bg-gradient-to-b from-[#00F5D4]/25 to-[#00F5D4] relative overflow-visible">
              <div className="absolute -left-1.5 w-1 h-1 bg-[#00F5D4] shadow-[0_0_6px_#00F5D4] rounded-full animate-flow opacity-0" style={{ animationDelay: "0.6s" }} />
            </div>
            <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[7px] border-l-transparent border-r-transparent border-t-[#00F5D4]/60 -mt-0.5" />
          </div>

          {/* KEYOB AI Agent Box */}
          <div className="mb-2 animate-fade-in relative z-10" style={{ animationDelay: "0.2s" }}>
            <div className="bg-[#00F5D4]/04 border border-[#00F5D4]/30 rounded-lg px-5 py-4.5 flex items-center gap-3.5 hover:border-[#00F5D4]/40 hover:shadow-[0_0_28px_rgba(0,245,212,0.1)] transition-all duration-300">
              <div className="w-10 h-10 bg-[#00F5D4]/12 rounded-lg flex items-center justify-center text-[20px] flex-shrink-0">
                🤖
              </div>
              <div>
                <h3 className="text-[#00F5D4] font-bold text-[13px] leading-tight tracking-[0.02em]">KEYOB AI AGENT</h3>
                <p className="text-slate-500 text-[10px] font-mono tracking-[0.06em] mt-0.5">Governed · Auditable · Controlled</p>
              </div>
            </div>
          </div>

          {/* Security badges row */}
          <div className="flex gap-2 mb-2 animate-fade-in relative z-10" style={{ animationDelay: "0.3s" }}>
            {/* Zero Data Leakage */}
            <div className="flex-1 bg-slate-900/85 border border-slate-700/60 rounded px-3 py-2.5 flex items-center gap-2 hover:border-[#00F5D4]/25 transition-colors cursor-default">
              <span className="text-[#00F5D4] text-base flex-shrink-0">🔒</span>
              <div>
                <p className="text-white text-[11px] font-semibold leading-tight">Zero Data Leakage</p>
                <p className="text-slate-500 text-[9px] font-mono tracking-[0.06em] mt-0.5">IAM Controlled</p>
              </div>
            </div>

            {/* Human Approval */}
            <div className="flex-1 bg-slate-900/85 border border-slate-700/60 rounded px-3 py-2.5 flex items-center gap-2 hover:border-[#00F5D4]/25 transition-colors cursor-default">
              <span className="text-orange-400 text-base flex-shrink-0">✋</span>
              <div>
                <p className="text-white text-[11px] font-semibold leading-tight">Human Approval</p>
                <p className="text-slate-500 text-[9px] font-mono tracking-[0.06em] mt-0.5">Checkpoint Gate</p>
              </div>
            </div>
          </div>

          {/* Audit trail */}
          <div className="bg-orange-500/05 border border-orange-500/18 rounded px-3.5 py-2.5 flex items-center gap-2.5 animate-fade-in relative z-10 hover:border-orange-500/32 transition-colors" style={{ animationDelay: "0.4s" }}>
            <span className="text-orange-400 text-sm">📋</span>
            <span className="text-orange-300 text-[10px] font-mono uppercase tracking-[0.14em] font-semibold flex-1">
              Full Audit Trail Active
            </span>
            <div className="w-1.75 h-1.75 bg-orange-400 rounded-full shadow-[0_0_8px_#f59e0b] animate-blink" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        @keyframes flow {
          0% {
            top: 0;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
        .animate-flow {
          animation: flow 2.4s linear infinite;
        }

        @keyframes dot-pulse {
          0%, 100% {
            box-shadow: 0 0 8px #00F5D4;
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 20px #00F5D4, 0 0 40px rgba(0,245,212,0.3);
            transform: scale(1.25);
          }
        }
        .animate-dot-pulse {
          animation: dot-pulse 2.2s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1.1s step-end infinite;
        }
      `}</style>
    </div>
  );
}
