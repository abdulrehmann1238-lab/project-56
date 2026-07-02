"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertTriangle, ShieldCheck, Compass, Info, HelpCircle } from "lucide-react";

export default function QualityReviewView() {
  const [activeModel, setActiveModel] = useState("L1-Auditor-V2.4");

  const auditRules = [
    { rule: "Pricing matches CRM settings ($4,500/mo license checks)", status: "passed", type: "compliance" },
    { rule: "SLA limits strictly specified (99.95% uptime checks)", status: "passed", type: "compliance" },
    { rule: "Domain constraints verified (https target resolutions)", status: "passed", type: "technical" },
    { rule: "Competitor trademark filters cleared (zero competitors matches)", status: "passed", type: "safety" },
    { rule: "Document tone constraint validation (Drift offset < 0.05)", status: "passed", type: "semantic" },
    { rule: "Draft completeness checks (no raw curly bracket tokens left)", status: "passed", type: "formatting" }
  ];

  const auditLogs = [
    { time: "01:34:02 AM", model: "L1-Auditor-V2.4", message: "Parsed Acme Corp template layout structure.", type: "info" },
    { time: "01:34:04 AM", model: "Web-Crawler-Agent", message: "Retrieved public API endpoint guidelines from Attio.", type: "crawler" },
    { time: "01:34:06 AM", model: "Compliance-Agent", message: "Draft 1 flagged: missing exact Tier 2 pricing SLA parameters.", type: "warn" },
    { time: "01:34:07 AM", model: "Autofix-Model-L1", message: "Corrected pricing block parameters in Acme Corp draft.", type: "fix" },
    { time: "01:34:08 AM", model: "L2-Auditor-Final", message: "Pass 2 check: all merge tags resolved. Scores finalized.", type: "info" }
  ];

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div>
        <h2 className="text-xl font-light tracking-tight text-brand-navy">AI Quality Review Board</h2>
        <p className="text-xs text-brand-slate">Inspect automated compliance scores and double-pass audit logs before manual client delivery.</p>
      </div>

      {/* 2. Gauges & Parameters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Tone Compliance</span>
            <ShieldCheck className="w-4 h-4 text-brand-teal-soft" />
          </div>
          <div>
            <span className="text-2xl font-light tracking-tight text-brand-navy">99.8%</span>
            <span className="block text-[9px] text-brand-green-muted font-medium mt-1">Variance inside SLA</span>
          </div>
          <div className="w-full h-1 bg-brand-stone/30 rounded-full overflow-hidden">
            <div className="w-[99.8%] h-full bg-brand-teal-soft" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Drift Offset</span>
            <Compass className="w-4 h-4 text-brand-blue-muted" />
          </div>
          <div>
            <span className="text-2xl font-light tracking-tight text-brand-navy">0.02%</span>
            <span className="block text-[9px] text-brand-green-muted font-medium mt-1">Hallucinations safety zone</span>
          </div>
          <div className="w-full h-1 bg-brand-stone/30 rounded-full overflow-hidden">
            <div className="w-[2%] h-full bg-brand-blue-muted" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Merge Integrations</span>
            <CheckCircle2 className="w-4 h-4 text-brand-green-muted" />
          </div>
          <div>
            <span className="text-2xl font-light tracking-tight text-brand-navy">100%</span>
            <span className="block text-[9px] text-brand-green-muted font-medium mt-1">Zero empty brackets</span>
          </div>
          <div className="w-full h-1 bg-brand-stone/30 rounded-full overflow-hidden">
            <div className="w-full h-full bg-brand-green-muted" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Formatting Index</span>
            <Info className="w-4 h-4 text-brand-orange-muted" />
          </div>
          <div>
            <span className="text-2xl font-light tracking-tight text-brand-navy">98.5%</span>
            <span className="block text-[9px] text-brand-green-muted font-medium mt-1">Grid alignment passed</span>
          </div>
          <div className="w-full h-1 bg-brand-stone/30 rounded-full overflow-hidden">
            <div className="w-[98.5%] h-full bg-brand-orange-muted" />
          </div>
        </div>

      </div>

      {/* 3. Rules Panel & Audit Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Verification Checklist */}
        <div className="lg:col-span-6 p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
          <div className="flex items-center gap-1.5 border-b border-premium pb-3">
            <ShieldCheck className="w-4 h-4 text-brand-teal-soft" />
            <h3 className="text-xs font-bold uppercase text-brand-navy tracking-wider">Automated Audit Rules</h3>
          </div>

          <div className="space-y-3">
            {auditRules.map((rule, idx) => (
              <div key={idx} className="flex items-start justify-between p-2.5 rounded bg-brand-soft border border-premium text-xs">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal-soft shrink-0" />
                  <span className="font-medium text-brand-navy">{rule.rule}</span>
                </div>
                <span className="text-[8px] font-mono uppercase bg-brand-teal-soft/10 text-brand-teal-soft px-1.5 py-0.5 rounded shrink-0">
                  {rule.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Auditor Terminal logs */}
        <div className="lg:col-span-6 p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
          <div className="flex justify-between items-center border-b border-premium pb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-brand-orange-muted animate-pulse" />
              <h3 className="text-xs font-bold uppercase text-brand-navy tracking-wider">Double-Pass Compiler Logs</h3>
            </div>
            <span className="text-[9px] font-mono text-brand-stone-dark">
              Model: {activeModel}
            </span>
          </div>

          {/* Terminal Box */}
          <div className="rounded bg-brand-navy p-4 text-brand-warm font-mono text-[10px] space-y-2.5 max-h-[220px] overflow-y-auto leading-relaxed shadow-premium-card border border-brand-slate-dark">
            {auditLogs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-brand-stone-dark shrink-0">{log.time}</span>
                <span className="text-brand-sky shrink-0">[{log.model}]</span>
                <span className={
                  log.type === "warn"
                    ? "text-brand-orange-muted"
                    : log.type === "fix"
                    ? "text-brand-teal-soft font-semibold"
                    : "text-brand-warm"
                }>
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
