"use client";

import React, { useState } from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { Play, RefreshCw, Cpu, Database, Eye, CheckCircle2, ChevronRight, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function GeneratorView() {
  const {
    records,
    templates,
    isGenerating,
    genStep,
    genStatusText,
    genProgress,
    triggerGeneration,
    setActiveView
  } = useWorkspace();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState("tpl-1");

  const idleRecords = records.filter(r => r.status === "idle");

  const handleSelectRecord = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === idleRecords.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(idleRecords.map(r => r.id));
    }
  };

  const handleStartGeneration = () => {
    if (selectedIds.length === 0) return;
    
    // Assign template to selected records
    records.forEach(r => {
      if (selectedIds.includes(r.id)) {
        r.templateId = selectedTemplateId;
      }
    });

    triggerGeneration(selectedIds);
  };

  // Pipeline steps list for UI checklist
  const pipelineSteps = [
    { key: "preparing", title: "Context Assembly", desc: "Extracting CRM client profiles & variables." },
    { key: "researching", title: "Semantic Research", desc: "Crawling organization endpoints & financials." },
    { key: "generating", title: "Block Synthesis", desc: "Generating markdown template draft layout blocks." },
    { key: "reviewing", title: "Double-Pass L1 Audit", desc: "Reviewing text parameters & compliance drifts." },
    { key: "quality-check", title: "Format Calibration", desc: "Correcting missing variable tokens & spaces." },
    { key: "formatting", title: "File Structuring", desc: "Syncing email contents & PDF vectors." }
  ];

  // Check if a pipeline step is active, pending, or completed
  const getStepStatus = (stepKey: string) => {
    const order = ["preparing", "researching", "generating", "reviewing", "quality-check", "formatting", "complete"];
    const currentIdx = order.indexOf(genStep);
    const stepIdx = order.indexOf(stepKey);

    if (currentIdx > stepIdx) return "complete";
    if (currentIdx === stepIdx) return "active";
    return "pending";
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div>
        <h2 className="text-xl font-light tracking-tight text-brand-navy">AI Document Compiler</h2>
        <p className="text-xs text-brand-slate">Synthesize custom partner briefs and proposal materials with double-pass compliance.</p>
      </div>

      {/* 2. Visual Generator Layout */}
      {!isGenerating ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Ingestion Panel */}
          <div className="lg:col-span-7 p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-premium">
              <div className="flex items-center gap-1.5">
                <Database className="w-4 h-4 text-brand-blue-muted" />
                <span className="text-xs font-bold uppercase text-brand-navy tracking-wider">
                  Select CRM Input Targets
                </span>
              </div>
              {idleRecords.length > 0 && (
                <button
                  onClick={handleSelectAll}
                  className="text-[10px] font-mono text-brand-stone-dark hover:text-brand-navy"
                >
                  {selectedIds.length === idleRecords.length ? "[Deselect All]" : "[Select All]"}
                </button>
              )}
            </div>

            {idleRecords.length === 0 ? (
              <div className="py-12 text-center text-brand-stone-dark text-xs flex flex-col items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-green-muted" />
                <span>All records compiled. Check the Approval Center or Sent History tabs.</span>
                <button
                  onClick={() => setActiveView("records")}
                  className="mt-2 text-[10px] font-mono uppercase text-brand-blue-muted hover:underline"
                >
                  [View Records Database]
                </button>
              </div>
            ) : (
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {idleRecords.map(rec => {
                  const isSelected = selectedIds.includes(rec.id);
                  return (
                    <div
                      key={rec.id}
                      onClick={() => handleSelectRecord(rec.id)}
                      className={`flex items-center justify-between p-3 rounded border transition-all cursor-pointer ${
                        isSelected
                          ? "border-brand-teal-soft bg-brand-cream/35"
                          : "border-premium bg-brand-soft-white hover:bg-brand-soft"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}} // Swallowed, handled by div onClick
                          className="rounded border-premium text-brand-teal-soft focus:ring-0 cursor-pointer"
                        />
                        <div>
                          <span className="text-xs font-semibold text-brand-navy block">{rec.name}</span>
                          <span className="text-[10px] text-brand-slate">{rec.domain} • {rec.industry}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-brand-stone" />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Compilation settings */}
          <div className="lg:col-span-5 p-5 rounded-lg border border-premium bg-brand-warm space-y-6">
            <div className="space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
                Template Framework
              </span>
              <select
                value={selectedTemplateId}
                onChange={e => setSelectedTemplateId(e.target.value)}
                className="w-full bg-brand-soft-white border border-premium rounded p-2 text-xs focus:outline-none focus:border-brand-stone-dark text-brand-navy cursor-pointer"
              >
                {templates.map(tpl => (
                  <option key={tpl.id} value={tpl.id}>
                    {tpl.name}
                  </option>
                ))}
              </select>
              <p className="text-[10px] text-brand-slate leading-relaxed">
                The selected template defines block hierarchies and formatting parameters.
              </p>
            </div>

            <div className="border-t border-premium pt-4">
              <button
                disabled={selectedIds.length === 0}
                onClick={handleStartGeneration}
                className="w-full flex items-center justify-center gap-2 h-11 rounded bg-brand-navy text-brand-warm text-xs font-semibold uppercase tracking-wider transition-all hover:bg-brand-slate-dark active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Compile {selectedIds.length} Document{selectedIds.length !== 1 && "s"}
              </button>
            </div>
          </div>

        </div>
      ) : (
        /* 3. Compilation Running / Pipeline Progress Visualizer */
        <div className="p-6 md:p-10 rounded-lg border border-premium bg-brand-warm max-w-3xl mx-auto space-y-8 shadow-premium-card relative overflow-hidden">
          
          {/* Background loading dots */}
          <div className="absolute inset-0 bg-[radial-gradient(#78716c05_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          {/* Header Progress Counter */}
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-teal-soft font-semibold block animate-pulse">
                Compilation Pipeline Active
              </span>
              <h3 className="text-xs font-bold uppercase text-brand-navy mt-1">Executing Automation Rules</h3>
            </div>
            <span className="text-3xl font-light tracking-tight font-mono text-brand-navy">
              {genProgress}%
            </span>
          </div>

          {/* Loading status bar */}
          <div className="space-y-2">
            <div className="w-full h-[3px] bg-brand-stone/30 rounded-full overflow-hidden relative">
              <motion.div
                className="absolute top-0 bottom-0 left-0 bg-brand-teal-soft"
                style={{ width: `${genProgress}%` }}
                transition={{ ease: "easeInOut" }}
              />
            </div>
            <p className="text-[10px] font-mono uppercase text-brand-stone-dark text-right tracking-wider animate-pulse-subtle">
              {genStatusText}
            </p>
          </div>

          {/* Pipeline checklists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-premium pt-6">
            {pipelineSteps.map((step, idx) => {
              const status = getStepStatus(step.key);
              return (
                <div
                  key={step.key}
                  className={`p-3 rounded border flex items-start gap-3 transition-colors ${
                    status === "complete"
                      ? "border-premium bg-brand-soft-white opacity-60"
                      : status === "active"
                      ? "border-brand-teal-soft bg-brand-cream/25 shadow-premium-subtle"
                      : "border-premium/50 bg-brand-soft-white/30 opacity-40"
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    {status === "complete" && (
                      <CheckCircle2 className="w-4 h-4 text-brand-teal-soft" />
                    )}
                    {status === "active" && (
                      <RefreshCw className="w-4 h-4 text-brand-blue-muted animate-spin" />
                    )}
                    {status === "pending" && (
                      <div className="w-4 h-4 rounded-full border border-premium" />
                    )}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-brand-navy block">
                      {step.title}
                    </span>
                    <span className="text-[10px] text-brand-slate">
                      {step.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* System status details */}
          <div className="p-3.5 bg-brand-soft border border-premium rounded text-[10px] text-brand-slate leading-relaxed flex items-start gap-2">
            <Cpu className="w-4 h-4 text-brand-stone-dark shrink-0 mt-0.5" />
            <span>
              This pipeline runs automated context constructions, web crawled validation audits, model text generation drafts, and self-checks drift checks before dispatching files to the approval hub.
            </span>
          </div>

        </div>
      )}
    </div>
  );
}
