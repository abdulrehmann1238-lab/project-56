"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, CheckCircle, Database, Cpu, FileCheck, ShieldCheck, Mail, HardDrive, ArrowUpRight, BarChart2 } from "lucide-react";

interface LandingPageProps {
  onEnterWorkspace: () => void;
}

export default function LandingPage({ onEnterWorkspace }: LandingPageProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [showDemoVideo, setShowDemoVideo] = useState(false);

  // Marketing timeline steps
  const steps = [
    {
      title: "1. CRM & Contact Ingestion",
      desc: "Integrate database records, prompt parameters, and customization targets. Sync automatically from Salesforce, HubSpot, or custom webhook points.",
      icon: Database,
      color: "text-brand-blue-muted",
      bg: "bg-brand-sky/25"
    },
    {
      title: "2. Variable Template Binding",
      desc: "Structure layout templates with dynamic variables. Inject personalized tokens, customer-specific contexts, and pricing specifications in millisecond intervals.",
      icon: Cpu,
      color: "text-brand-teal-soft",
      bg: "bg-brand-cream"
    },
    {
      title: "3. Double-Pass AI Quality Audit",
      desc: "Simulate grammar checking, corporate guidelines compliance, and semantic validation. Self-correct model drift automatically before human review.",
      icon: FileCheck,
      color: "text-brand-orange-muted",
      bg: "bg-brand-sand"
    },
    {
      title: "4. Multi-Channel Dispatch",
      desc: "Push completed documents to client email gateways, compile dynamic dashboard links, and sync PDF archives instantly to designated Google Drive paths.",
      icon: HardDrive,
      color: "text-brand-green-muted",
      bg: "bg-brand-stone-light"
    }
  ];

  return (
    <div className="min-h-screen bg-brand-warm text-brand-navy selection:bg-brand-stone selection:text-brand-navy">
      {/* 1. Header bar */}
      <header className="sticky top-0 z-40 w-full border-b border-premium bg-brand-warm/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded border border-brand-navy flex items-center justify-center font-mono text-xs font-bold bg-brand-navy text-brand-warm">
              A
            </div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy">
              Aperture // Automation
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wider uppercase text-brand-slate">
            <a href="#features" className="hover:text-brand-navy transition-colors">Features</a>
            <a href="#workflow" className="hover:text-brand-navy transition-colors">Workflow</a>
            <a href="#architecture" className="hover:text-brand-navy transition-colors">Architecture</a>
            <a href="#pricing" className="hover:text-brand-navy transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={onEnterWorkspace}
              className="group flex items-center gap-1.5 px-4 h-9 rounded-md border border-brand-navy bg-brand-navy text-brand-warm text-xs font-medium uppercase tracking-wider transition-all hover:bg-brand-slate-dark active:scale-[0.98]"
            >
              Open Workspace
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        {/* Subtle Background Gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-[45%] h-[55%] rounded-full bg-radial from-brand-sand/10 to-transparent blur-[100px]" />
          <div className="absolute top-[25%] right-[5%] w-[45%] h-[55%] rounded-full bg-radial from-brand-sky/15 to-transparent blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
          {/* Subheader Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 px-3 py-1 rounded-full border border-premium bg-brand-soft text-[10px] font-mono tracking-widest uppercase text-brand-slate"
          >
            SaaS Document Intelligence Platform
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.08] mb-8"
          >
            The internal automation engine <br />
            <span className="font-serif italic font-medium text-brand-blue-muted">trusted by premium enterprise teams</span>.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl text-base sm:text-lg text-brand-slate font-light leading-relaxed mb-12"
          >
            Ingest CRM customer data. Map custom layout blocks. Execute triple-pass semantic checks. Deliver approved email proposals and backup PDF archives to your cloud directory instantly.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-20"
          >
            <button
              onClick={onEnterWorkspace}
              className="w-full sm:w-auto px-7 h-12 rounded-lg bg-brand-navy text-brand-warm text-xs font-semibold uppercase tracking-widest transition-all hover:bg-brand-slate-dark active:scale-[0.98] shadow-premium-subtle"
            >
              Launch Automation Workspace
            </button>
            <button
              onClick={() => setShowDemoVideo(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 h-12 rounded-lg border border-premium bg-brand-soft-white text-brand-navy text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-brand-stone-light active:scale-[0.98]"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Watch Workflow Video
            </button>
          </motion.div>

          {/* 3. Interactive Workflow Visualizer Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-full max-w-5xl rounded-xl border border-premium bg-brand-cream/40 p-6 md:p-10 shadow-premium-card relative"
          >
            {/* Fine border styling */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-stone" />
              <span className="w-2 h-2 rounded-full bg-brand-stone" />
              <span className="w-2 h-2 rounded-full bg-brand-stone" />
            </div>

            <div className="absolute top-3 right-4 font-mono text-[9px] uppercase tracking-wider text-brand-stone-dark">
              Simulation Module: Active
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4 items-center justify-between mt-4">
              {/* Box 1: Ingestion */}
              <div className="p-5 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle text-left">
                <div className="w-8 h-8 rounded bg-brand-sky/20 flex items-center justify-center mb-4 text-brand-blue-muted">
                  <Database className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-semibold tracking-wider uppercase mb-1">CRM Database</h4>
                <p className="text-[10px] text-brand-slate leading-relaxed">
                  Ingesting acme.com data, contact information, and pipeline settings.
                </p>
              </div>

              {/* Connector line 1 */}
              <div className="hidden md:flex flex-col items-center justify-center relative">
                <div className="w-full h-[0.75px] bg-brand-stone border-dashed" />
                <motion.div
                  animate={{ left: ["0%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute w-2 h-2 rounded-full bg-brand-teal-soft"
                />
                <span className="text-[8px] font-mono uppercase tracking-widest text-brand-stone-dark mt-2">
                  Construct Context
                </span>
              </div>

              {/* Box 2: Compilation */}
              <div className="p-5 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle text-left border-brand-teal-soft/40 relative overflow-hidden">
                <div className="w-8 h-8 rounded bg-brand-cream flex items-center justify-center mb-4 text-brand-teal-soft">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-semibold tracking-wider uppercase mb-1">AI Template Engine</h4>
                <p className="text-[10px] text-brand-slate leading-relaxed">
                  Synthesizing partnership guidelines, inserting dynamic variables.
                </p>
              </div>

              {/* Connector line 2 */}
              <div className="hidden md:flex flex-col items-center justify-center relative">
                <div className="w-full h-[0.75px] bg-brand-stone border-dashed" />
                <motion.div
                  animate={{ left: ["0%", "100%"] }}
                  transition={{ duration: 3, delay: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute w-2 h-2 rounded-full bg-brand-orange-muted"
                />
                <span className="text-[8px] font-mono uppercase tracking-widest text-brand-stone-dark mt-2">
                  Double-Pass QC
                </span>
              </div>

              {/* Box 3: Verification */}
              <div className="p-5 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle text-left">
                <div className="w-8 h-8 rounded bg-brand-sand flex items-center justify-center mb-4 text-brand-orange-muted">
                  <FileCheck className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-semibold tracking-wider uppercase mb-1">Approval Center</h4>
                <p className="text-[10px] text-brand-slate leading-relaxed">
                  Human verification, inline editing, validation & email formatting check.
                </p>
              </div>

              {/* Connector line 3 */}
              <div className="hidden md:flex flex-col items-center justify-center relative">
                <div className="w-full h-[0.75px] bg-brand-stone border-dashed" />
                <motion.div
                  animate={{ left: ["0%", "100%"] }}
                  transition={{ duration: 3, delay: 2.2, repeat: Infinity, ease: "linear" }}
                  className="absolute w-2 h-2 rounded-full bg-brand-green-muted"
                />
                <span className="text-[8px] font-mono uppercase tracking-widest text-brand-stone-dark mt-2">
                  Drive & Email
                </span>
              </div>

              {/* Box 4: Save & Email */}
              <div className="p-5 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle text-left">
                <div className="w-8 h-8 rounded bg-brand-stone-light flex items-center justify-center mb-4 text-brand-green-muted">
                  <HardDrive className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-semibold tracking-wider uppercase mb-1">Cloud Sync</h4>
                <p className="text-[10px] text-brand-slate leading-relaxed">
                  Saving backup PDF to Google Drive, triggering SMTP email to target contact.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Features Grid Section */}
      <section id="features" className="py-24 border-t border-premium bg-brand-soft">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-blue-muted mb-4 block">
              Built for Scale
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight">
              Enterprise features engineered for maximum visual clarity and zero dead-ends.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle">
              <div className="w-10 h-10 rounded-lg bg-brand-sky/20 flex items-center justify-center text-brand-blue-muted mb-6">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-2">Relational Record Sync</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                Connect contacts and organizations instantly. Customize individual generation settings, prompt contexts, tone definitions, and assigned templates for each unique client record.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle">
              <div className="w-10 h-10 rounded-lg bg-brand-cream flex items-center justify-center text-brand-teal-soft mb-6">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-2">Layout Block Builder</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                Build elegant outline sections using variables, headers, text blocks, and structured pricing spreadsheets. Switch instantly between edit modes and side-by-side dynamic previews.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle">
              <div className="w-10 h-10 rounded-lg bg-brand-sand flex items-center justify-center text-brand-orange-muted mb-6">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-2">Double-Pass Validation</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                Our quality loop flags structural anomalies or empty template tokens. Correct model drift automatically, review inline side-by-side and accept changes before sending.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle">
              <div className="w-10 h-10 rounded-lg bg-brand-stone-light flex items-center justify-center text-brand-green-muted mb-6">
                <HardDrive className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-2">REST Google Drive Sync</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                Manage cloud backups inside the workspace. A functional folder directory hierarchy lets you view files, track history, monitor save points, and trigger real-time PDF exports.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle">
              <div className="w-10 h-10 rounded-lg bg-brand-sky/20 flex items-center justify-center text-brand-blue-muted mb-6">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-2">Integrated Email Hub</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                Review generated emails inline. Edit subject lines, adjust text structures, verify client tags, check attachments, and click to dispatch directly to SMTP gateways.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-lg border border-premium bg-brand-warm shadow-premium-subtle">
              <div className="w-10 h-10 rounded-lg bg-brand-cream flex items-center justify-center text-brand-teal-soft mb-6">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-2">Security & Audit Logs</h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                Maintain a crystal clear audit trail. Log CRM synchronizations, template revisions, AI generation outputs, quality audits, user comments, and dispatch timestamps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Timeline Flow Section */}
      <section id="workflow" className="py-24 border-t border-premium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 sticky top-28">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-teal-soft mb-4 block">
                Workflow Timeline
              </span>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight leading-tight mb-6">
                How it works: From CRM ingestion to cloud delivery in 4 steps.
              </h2>
              <p className="text-sm text-brand-slate leading-relaxed mb-8">
                Click on the timeline steps to examine how data flows dynamically through the integration pipelines in real-time.
              </p>

              <button
                onClick={onEnterWorkspace}
                className="group flex items-center gap-1.5 px-5 h-11 rounded-md bg-brand-navy text-brand-warm text-xs font-medium uppercase tracking-wider transition-all hover:bg-brand-slate-dark"
              >
                Enter App Workspace
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                const isActive = activeStep === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`p-6 rounded-xl border border-premium transition-all duration-350 cursor-pointer ${
                      isActive
                        ? "bg-brand-warm border-brand-teal-soft shadow-premium-card scale-[1.01]"
                        : "bg-brand-soft-white hover:bg-brand-soft"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${step.bg} ${step.color}`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xs font-bold tracking-wider uppercase mb-2 flex items-center justify-between">
                          {step.title}
                          {isActive && (
                            <span className="text-[9px] font-mono uppercase bg-brand-teal-soft/10 text-brand-teal-soft px-1.5 py-0.5 rounded">
                              active
                            </span>
                          )}
                        </h4>
                        <p className="text-xs text-brand-slate leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. System Architecture Section */}
      <section id="architecture" className="py-24 border-t border-premium bg-brand-soft">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-orange-muted mb-4 block">
              Platform Architecture
            </span>
            <h2 className="text-3xl font-light tracking-tight leading-tight">
              Modular structure designed for direct database & LLM hot-swaps.
            </h2>
          </div>

          <div className="rounded-xl border border-premium bg-brand-warm p-8 shadow-premium-subtle max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-premium text-center">
              <div className="pb-8 md:pb-0 md:px-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-brand-stone-dark block mb-4">
                  1. Context Layer
                </span>
                <div className="space-y-3">
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium">CRM Contact Database</div>
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium">Layout Parameters Config</div>
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium">Dynamic Variables Map</div>
                </div>
              </div>

              <div className="py-8 md:py-0 md:px-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-brand-stone-dark block mb-4">
                  2. Processing Engine
                </span>
                <div className="space-y-3">
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium border-brand-teal-soft/40">AI Text Synthesizer</div>
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium border-brand-orange-muted/40">Automated L1 Compliance</div>
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium">Draft Assembly Pipeline</div>
                </div>
              </div>

              <div className="pt-8 md:pt-0 md:px-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-brand-stone-dark block mb-4">
                  3. Outbound Services
                </span>
                <div className="space-y-3">
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium">Approval Verification Board</div>
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium">Google Drive Sync Client</div>
                  <div className="p-3 bg-brand-soft rounded border border-premium text-xs font-medium">SMTP Dispatch & Recipient CRM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pricing Section */}
      <section id="pricing" className="py-24 border-t border-premium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-blue-muted mb-4 block">
              Flexible Licensing
            </span>
            <h2 className="text-3xl font-light tracking-tight leading-tight">
              Honest tiers matching your compilation volume.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Tier 1 */}
            <div className="p-8 rounded-xl border border-premium bg-brand-soft-white flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark">Growth</span>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-light tracking-tight">$950</span>
                  <span className="text-xs text-brand-slate"> / mo</span>
                </div>
                <ul className="space-y-3 text-xs text-brand-slate mb-8">
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Up to 500 AI compilations</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> 5 Custom Layout Templates</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Standard Google Drive Sync</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> 2 Team Members</li>
                </ul>
              </div>
              <button onClick={onEnterWorkspace} className="w-full h-10 rounded bg-brand-soft border border-premium text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-stone-light">
                Launch Growth Workspace
              </button>
            </div>

            {/* Tier 2 (Featured) */}
            <div className="p-8 rounded-xl border border-brand-teal-soft bg-brand-warm shadow-premium-card flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-teal-soft text-brand-warm text-[8px] font-mono uppercase tracking-widest px-3 py-1 rounded-bl">
                Recommended
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-teal-soft font-semibold">Scale</span>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-light tracking-tight">$4,500</span>
                  <span className="text-xs text-brand-slate"> / mo</span>
                </div>
                <ul className="space-y-3 text-xs text-brand-slate mb-8">
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Unlimited document generation</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Double-pass AI QC verification</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Advanced API webhooks & logs</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> 15 Team Members</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Custom SMTP server support</li>
                </ul>
              </div>
              <button onClick={onEnterWorkspace} className="w-full h-10 rounded bg-brand-navy text-brand-warm text-xs font-semibold uppercase tracking-wider transition-all hover:bg-brand-slate-dark">
                Get Scale Access
              </button>
            </div>

            {/* Tier 3 */}
            <div className="p-8 rounded-xl border border-premium bg-brand-soft-white flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark">Enterprise</span>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-light tracking-tight">Custom</span>
                </div>
                <ul className="space-y-3 text-xs text-brand-slate mb-8">
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Dedicated model fine-tuning</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> SOC2 Compliance guarantees</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Custom security gateway audit</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-3.5 h-3.5 text-brand-teal-soft" /> Dedicated slack support channel</li>
                </ul>
              </div>
              <button onClick={onEnterWorkspace} className="w-full h-10 rounded bg-brand-soft border border-premium text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-stone-light">
                Contact Enterprise Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="border-t border-premium bg-brand-soft-white py-12 text-center text-brand-stone-dark">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded border border-brand-stone flex items-center justify-center font-mono text-[10px] font-bold text-brand-stone-dark">
              A
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Aperture Automations Inc.
            </span>
          </div>

          <p className="text-[11px]">
            &copy; 2026 Aperture Automations Inc. All rights reserved. Designed for enterprise client validation.
          </p>

          <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-wider">
            <a href="#" className="hover:text-brand-navy transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-navy transition-colors">Terms</a>
            <a href="#" className="hover:text-brand-navy transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* Video Modal Demo Overlay */}
      <AnimatePresence>
        {showDemoVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDemoVideo(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/60 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-3xl rounded-xl border border-premium bg-brand-warm p-8 shadow-premium-modal relative overflow-hidden"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-teal-soft">
                  Interactive Platform Walkthrough
                </span>
                <button
                  onClick={() => setShowDemoVideo(false)}
                  className="text-xs font-mono uppercase text-brand-stone-dark hover:text-brand-navy"
                >
                  [Close]
                </button>
              </div>

              {/* Mock Video Container */}
              <div className="aspect-video rounded-lg bg-brand-slate-dark flex flex-col items-center justify-center text-center p-8 relative">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                <div className="w-16 h-16 rounded-full bg-brand-warm flex items-center justify-center text-brand-navy shadow-premium-modal animate-pulse mb-6">
                  <Play className="w-6 h-6 fill-current translate-x-0.5" />
                </div>
                <h4 className="text-sm font-semibold tracking-wider uppercase text-brand-warm mb-2">Simulating Workflow Run...</h4>
                <p className="text-xs text-brand-stone max-w-md leading-relaxed">
                  Generating custom agreements for Acme Corp and syncing folder layouts in background pipelines.
                </p>
                
                {/* Simulated Loading Lines */}
                <div className="mt-8 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-brand-teal-soft" />
                  <span className="w-20 h-1 bg-brand-stone/20 rounded-full relative overflow-hidden">
                    <span className="absolute left-0 top-0 bottom-0 w-1/2 bg-brand-teal-soft animate-[pulse-subtle_1.5s_infinite]" />
                  </span>
                  <span className="w-2 h-2 rounded-full bg-brand-sky" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
