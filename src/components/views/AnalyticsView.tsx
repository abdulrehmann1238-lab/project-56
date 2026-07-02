"use client";

import React from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { BarChart2, ShieldCheck, Zap, Coins, TrendingUp } from "lucide-react";

const tokenData = [
  { day: "Jun 27", input: 42000, output: 12000 },
  { day: "Jun 28", input: 58000, output: 18000 },
  { day: "Jun 29", input: 39000, output: 14000 },
  { day: "Jun 30", input: 62000, output: 22000 },
  { day: "Jul 01", input: 89000, output: 31000 },
  { day: "Jul 02", input: 110000, output: 42000 },
  { day: "Jul 03", input: 135000, output: 51000 }
];

const SLAData = [
  { category: "Ingest", ms: 145 },
  { category: "Crawlers", ms: 890 },
  { category: "LLM Draft", ms: 2300 },
  { category: "Compliance", ms: 420 },
  { category: "GDrive REST", ms: 380 },
  { category: "SMTP Email", ms: 290 }
];

export default function AnalyticsView() {
  return (
    <div className="space-y-8">
      {/* 1. Header */}
      <div>
        <h2 className="text-xl font-light tracking-tight text-brand-navy">Analytics & Performance Reports</h2>
        <p className="text-xs text-brand-slate">Monitor API token consumption, compile latency profiles, and cost metrics.</p>
      </div>

      {/* 2. Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-2">
          <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-brand-slate">
            <span>Aggregated Tokens</span>
            <Zap className="w-4 h-4 text-brand-teal-soft" />
          </div>
          <span className="text-2xl font-light tracking-tight">1.24M</span>
          <p className="text-[10px] text-brand-slate">Syncing 100% of CRM records.</p>
        </div>

        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-2">
          <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-brand-slate">
            <span>SLA Delivery Time</span>
            <ShieldCheck className="w-4 h-4 text-brand-blue-muted" />
          </div>
          <span className="text-2xl font-light tracking-tight">4.4s avg</span>
          <p className="text-[10px] text-brand-slate">Latency remains inside bounds.</p>
        </div>

        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-2">
          <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-brand-slate">
            <span>Aggregated Cost</span>
            <Coins className="w-4 h-4 text-brand-orange-muted" />
          </div>
          <span className="text-2xl font-light tracking-tight">$82.40</span>
          <p className="text-[10px] text-brand-slate">Calculated from LLM parameters.</p>
        </div>

        <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-2">
          <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-brand-slate">
            <span>Optimization Rate</span>
            <BarChart2 className="w-4 h-4 text-brand-green-muted" />
          </div>
          <span className="text-2xl font-light tracking-tight">+35.8%</span>
          <p className="text-[10px] text-brand-slate">Token compression compared to Jun.</p>
        </div>
      </div>

      {/* 3. Graphs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Token consumption chart */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm flex flex-col justify-between h-[300px]">
          <div className="flex justify-between items-center mb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate block">API Token Load</span>
              <h3 className="text-xs font-semibold uppercase text-brand-navy mt-0.5">Input & Output Tokens Consumption</h3>
            </div>
            <div className="flex items-center gap-3 text-[9px] font-mono uppercase">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-brand-teal-soft" />
                <span>Prompt Input</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-brand-blue-muted" />
                <span>Synthesized Output</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tokenData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4c8b86" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#4c8b86" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5b7c99" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#5b7c99" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#78716c" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#78716c" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fdfcfb",
                    borderColor: "rgba(120, 113, 108, 0.08)",
                    fontSize: 11,
                    borderRadius: 6
                  }}
                />
                <Area type="monotone" dataKey="input" stroke="#4c8b86" strokeWidth={1.5} fillOpacity={1} fill="url(#colorInput)" />
                <Area type="monotone" dataKey="output" stroke="#5b7c99" strokeWidth={1.5} fillOpacity={1} fill="url(#colorOutput)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Latency profiles chart */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm flex flex-col justify-between h-[300px]">
          <div className="flex justify-between items-center mb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate block">Module Latency</span>
              <h3 className="text-xs font-semibold uppercase text-brand-navy mt-0.5">Average Execution Time (Milliseconds)</h3>
            </div>
          </div>

          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SLAData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="category" stroke="#78716c" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#78716c" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fdfcfb",
                    borderColor: "rgba(120, 113, 108, 0.08)",
                    fontSize: 11,
                    borderRadius: 6
                  }}
                />
                <Bar dataKey="ms" fill="#5b7c99" radius={[4, 4, 0, 0]} barSize={25} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
