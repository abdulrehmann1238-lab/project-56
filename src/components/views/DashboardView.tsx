"use client";

import React from "react";
import { motion } from "framer-motion";
import { useWorkspace } from "@/context/WorkspaceContext";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { CheckSquare, HardDrive, Mail, Play, TrendingUp, Cpu, Calendar, Clock, AlertCircle } from "lucide-react";

const chartData = [
  { name: "Mon", rate: 94, speed: 8.2 },
  { name: "Tue", rate: 96, speed: 7.9 },
  { name: "Wed", rate: 95, speed: 8.4 },
  { name: "Thu", rate: 98, speed: 6.8 },
  { name: "Fri", rate: 97, speed: 7.1 },
  { name: "Sat", rate: 99, speed: 6.2 },
  { name: "Sun", rate: 98, speed: 5.9 }
];

export default function DashboardView() {
  const {
    records,
    docs,
    sentHistory,
    logs,
    setActiveView,
    triggerGeneration
  } = useWorkspace();

  const awaitingApproval = docs.filter(d => d.status === "pending").length;
  const totalSent = sentHistory.length;
  const successRate = 98.4;

  const cardVariants: any = {
    hidden: { opacity: 0, y: 15 },
    visible: (idx: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: idx * 0.08,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="space-y-8">
      {/* 1. Header and Quick Run Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-light tracking-tight text-brand-navy">Workspace Overview</h2>
          <p className="text-xs text-brand-slate">Monitor AI document compiler output and delivery SLAs in real-time.</p>
        </div>
        <button
          onClick={() => triggerGeneration(records.filter(r => r.status === "idle").map(r => r.id))}
          className="flex items-center gap-2 px-4 h-9 rounded bg-brand-navy text-brand-warm text-xs font-medium uppercase tracking-wider transition-all hover:bg-brand-slate-dark active:scale-[0.98]"
        >
          <Play className="w-3 h-3 fill-current" />
          Compile Idle Records
        </button>
      </div>

      {/* 2. Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <motion.div
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => setActiveView("records")}
          className="p-5 rounded-lg border border-premium bg-brand-warm hover:shadow-premium-glow transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Ingested Records</span>
            <Cpu className="w-4 h-4 text-brand-teal-soft" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light tracking-tight">{records.length}</span>
            <span className="text-[10px] text-brand-green-muted font-medium flex items-center gap-0.5">
              <TrendingUp className="w-2.5 h-2.5" /> +12%
            </span>
          </div>
          <p className="text-[10px] text-brand-slate mt-2">Active targets in workspace sync.</p>
        </motion.div>

        {/* KPI 2 */}
        <motion.div
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => setActiveView("approval")}
          className="p-5 rounded-lg border border-premium bg-brand-warm hover:shadow-premium-glow transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Awaiting Review</span>
            <CheckSquare className="w-4 h-4 text-brand-orange-muted" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light tracking-tight">{awaitingApproval}</span>
            {awaitingApproval > 0 && (
              <span className="text-[9px] font-mono bg-brand-orange-muted/15 text-brand-orange-muted px-1.5 py-0.5 rounded animate-pulse">
                Action Req.
              </span>
            )}
          </div>
          <p className="text-[10px] text-brand-slate mt-2">Documents needing authorization.</p>
        </motion.div>

        {/* KPI 3 */}
        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="p-5 rounded-lg border border-premium bg-brand-warm transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Delivered Emails</span>
            <Mail className="w-4 h-4 text-brand-blue-muted" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light tracking-tight">{totalSent}</span>
            <span className="text-[10px] text-brand-blue-muted font-medium">SMTP Live</span>
          </div>
          <p className="text-[10px] text-brand-slate mt-2">Successfully dispatched summaries.</p>
        </motion.div>

        {/* KPI 4 */}
        <motion.div
          custom={3}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onClick={() => setActiveView("drive")}
          className="p-5 rounded-lg border border-premium bg-brand-warm hover:shadow-premium-glow transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Uptime Success</span>
            <HardDrive className="w-4 h-4 text-brand-green-muted" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light tracking-tight">{successRate}%</span>
            <span className="text-[10px] text-brand-green-muted font-medium">99.95% SLA</span>
          </div>
          <p className="text-[10px] text-brand-slate mt-2">AI quality control verification rate.</p>
        </motion.div>
      </div>

      {/* 3. Dynamic Charts & Active Pipeline Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2 p-5 rounded-lg border border-premium bg-brand-warm flex flex-col justify-between h-[300px]">
          <div className="flex justify-between items-center mb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate block">Speed & Validation Audit</span>
              <h3 className="text-xs font-semibold uppercase text-brand-navy mt-0.5">Average AI Pipeline Compile Duration (Seconds)</h3>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-brand-teal-soft" />
                <span>Seconds</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4c8b86" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#4c8b86" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#78716c" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#78716c" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fdfcfb",
                    borderColor: "rgba(120, 113, 108, 0.08)",
                    fontSize: 11,
                    borderRadius: 6
                  }}
                />
                <Area type="monotone" dataKey="speed" stroke="#4c8b86" strokeWidth={1.5} fillOpacity={1} fill="url(#colorSpeed)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Queue Status Panel */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Clock className="w-3.5 h-3.5 text-brand-blue-muted animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-slate">Active Queue</span>
            </div>
            <h3 className="text-xs font-bold uppercase text-brand-navy mb-4">Automation Monitors</h3>
            
            <div className="space-y-4">
              {/* Row 1 */}
              <div className="flex items-start justify-between border-b border-premium pb-3">
                <div>
                  <span className="text-xs font-medium text-brand-navy block">Google Drive Sync Connection</span>
                  <span className="text-[10px] text-brand-slate">Verifying REST credentials</span>
                </div>
                <span className="text-[9px] font-mono bg-brand-green-muted/10 text-brand-green-muted px-2 py-0.5 rounded">
                  Connected
                </span>
              </div>

              {/* Row 2 */}
              <div className="flex items-start justify-between border-b border-premium pb-3">
                <div>
                  <span className="text-xs font-medium text-brand-navy block">SMTP Relay Gateway</span>
                  <span className="text-[10px] text-brand-slate">Idle, listening on SSL port 465</span>
                </div>
                <span className="text-[9px] font-mono bg-brand-green-muted/10 text-brand-green-muted px-2 py-0.5 rounded">
                  Active
                </span>
              </div>

              {/* Row 3 */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-medium text-brand-navy block">LLM Engine Connection</span>
                  <span className="text-[10px] text-brand-slate">Context windows fully allocated</span>
                </div>
                <span className="text-[9px] font-mono bg-brand-green-muted/10 text-brand-green-muted px-2 py-0.5 rounded">
                  9ms Latency
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded bg-brand-soft border border-premium flex items-start gap-2 mt-4 text-[10px] text-brand-slate">
            <AlertCircle className="w-3.5 h-3.5 text-brand-blue-muted shrink-0 mt-0.5" />
            <span>Workspace is executing normal operations. No critical token limits reached.</span>
          </div>
        </div>
      </div>

      {/* 4. Split Activity and Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Audit Logs */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-bold uppercase text-brand-navy tracking-wider">System Activity Logs</h3>
            <button
              onClick={() => setActiveView("activity")}
              className="text-[10px] font-mono text-brand-stone-dark hover:text-brand-navy"
            >
              [View All Logs]
            </button>
          </div>

          <div className="space-y-4">
            {logs.slice(0, 4).map((log, idx) => (
              <div key={log.id} className="flex items-start gap-3 text-xs leading-relaxed">
                <span className="text-brand-stone-dark font-mono shrink-0 w-20">{log.time}</span>
                <span className="font-medium text-brand-navy shrink-0">{log.user}</span>
                <span className="text-brand-slate">{log.action}</span>
                <span className="font-mono text-brand-navy px-1 py-0.5 bg-brand-soft border border-premium rounded text-[10px]">
                  {log.target}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Calendar Integrations Panel */}
        <div className="p-5 rounded-lg border border-premium bg-brand-warm">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-blue-muted" />
              <h3 className="text-xs font-bold uppercase text-brand-navy tracking-wider">Automation Schedules</h3>
            </div>
            <span className="text-[10px] font-mono text-brand-stone-dark">July 2026</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-2.5 rounded bg-brand-soft border border-premium text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-teal-soft animate-pulse" />
                <span className="font-medium text-brand-navy">Daily CRM Check</span>
              </div>
              <span className="text-[10px] font-mono text-brand-slate">Everyday at 04:00 AM</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded bg-brand-soft border border-premium text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-slate" />
                <span className="font-medium text-brand-navy">Weekly GDrive Archive Export</span>
              </div>
              <span className="text-[10px] font-mono text-brand-slate">Sundays at 11:30 PM</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded bg-brand-soft border border-premium text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-slate" />
                <span className="font-medium text-brand-navy">Monthly Audit Recipient Sync</span>
              </div>
              <span className="text-[10px] font-mono text-brand-slate">1st of every month</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
