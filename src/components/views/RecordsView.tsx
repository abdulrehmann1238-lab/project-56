"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspace, RecordItem } from "@/context/WorkspaceContext";
import { Search, Filter, ArrowUpDown, MoreHorizontal, Settings, RefreshCw, X, Play, Sliders, FileText, Check, AlertCircle } from "lucide-react";

export default function RecordsView() {
  const {
    records,
    setRecords,
    selectedRecordIds,
    setSelectedRecordIds,
    activeRecordId,
    setActiveRecordId,
    templates,
    triggerGeneration,
    isGenerating
  } = useWorkspace();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState<keyof RecordItem>("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Multi-column search and filter logic
  const filteredRecords = records
    .filter(rec => {
      const matchSearch =
        rec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.industry.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchStatus = statusFilter === "all" || rec.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = (bVal as string).toLowerCase();
      } else if (typeof aVal === "object") {
        return 0; // Don't sort object fields
      }
      
      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  // Sort toggle handler
  const handleSort = (field: keyof RecordItem) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Checkbox handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRecordIds(filteredRecords.map(r => r.id));
    } else {
      setSelectedRecordIds([]);
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedRecordIds.includes(id)) {
      setSelectedRecordIds(selectedRecordIds.filter(item => item !== id));
    } else {
      setSelectedRecordIds([...selectedRecordIds, id]);
    }
  };

  // Get template name helper
  const getTemplateName = (tid: string) => {
    return templates.find(t => t.id === tid)?.name || "Default Template";
  };

  // Drawer Form fields updates
  const activeRecord = records.find(r => r.id === activeRecordId);
  const handleUpdateRecord = (field: keyof RecordItem | string, val: any, isCustomSetting = false) => {
    if (!activeRecordId) return;
    setRecords(prev =>
      prev.map(r => {
        if (r.id === activeRecordId) {
          if (isCustomSetting) {
            return {
              ...r,
              customSettings: {
                ...r.customSettings,
                [field]: val
              }
            };
          }
          return { ...r, [field]: val };
        }
        return r;
      })
    );
  };

  return (
    <div className="relative min-h-[500px]">
      {/* 1. Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-light tracking-tight text-brand-navy">CRM Records Database</h2>
          <p className="text-xs text-brand-slate">Review, configure settings and triggers for your customer lists.</p>
        </div>
      </div>

      {/* 2. Filter / Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 mb-4">
        {/* Search & Dropdown Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-brand-stone-dark" />
            <input
              type="text"
              placeholder="Search records, domain, industry..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-brand-warm border border-premium rounded-md pl-9 pr-3 h-9 text-xs focus:outline-none focus:border-brand-stone-dark placeholder:text-brand-stone-dark"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-brand-warm border border-premium rounded-md px-3 h-9 text-xs focus:outline-none focus:border-brand-stone-dark text-brand-slate select-none cursor-pointer"
            >
              <option value="all">Status: All</option>
              <option value="idle">Idle</option>
              <option value="generating">Generating</option>
              <option value="review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="sent">Dispatched</option>
            </select>
          </div>
        </div>

        {/* Selection Actions */}
        {selectedRecordIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 p-1.5 rounded-md border border-brand-teal-soft/20 bg-brand-cream/80"
          >
            <span className="text-[10px] font-mono font-medium text-brand-teal-soft px-2">
              {selectedRecordIds.length} Selected
            </span>
            <button
              onClick={() => triggerGeneration(selectedRecordIds)}
              disabled={isGenerating}
              className="flex items-center gap-1.5 px-3 h-6 rounded bg-brand-teal-soft text-brand-warm text-[10px] font-medium uppercase tracking-wider transition-colors hover:bg-brand-teal-soft/90 disabled:opacity-50"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              Compile Selected
            </button>
          </motion.div>
        )}
      </div>

      {/* 3. Records Table */}
      <div className="overflow-x-auto rounded-lg border border-premium bg-brand-warm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-premium bg-brand-soft-white text-brand-stone-dark select-none h-10 font-medium">
              <th className="px-4 w-10 text-center">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={
                    filteredRecords.length > 0 &&
                    selectedRecordIds.length === filteredRecords.length
                  }
                  className="rounded border-premium focus:ring-0 cursor-pointer"
                />
              </th>
              <th className="px-4 cursor-pointer hover:text-brand-navy" onClick={() => handleSort("name")}>
                <div className="flex items-center gap-1">
                  <span>Company / Domain</span>
                  <ArrowUpDown className="w-3 h-3 text-brand-stone" />
                </div>
              </th>
              <th className="px-4 cursor-pointer hover:text-brand-navy" onClick={() => handleSort("contactName")}>
                <div className="flex items-center gap-1">
                  <span>Primary Recipient</span>
                  <ArrowUpDown className="w-3 h-3 text-brand-stone" />
                </div>
              </th>
              <th className="px-4 cursor-pointer hover:text-brand-navy" onClick={() => handleSort("industry")}>
                <div className="flex items-center gap-1">
                  <span>Industry Group</span>
                  <ArrowUpDown className="w-3 h-3 text-brand-stone" />
                </div>
              </th>
              <th className="px-4">Assigned Template</th>
              <th className="px-4">Generation State</th>
              <th className="px-4 w-12 text-center">Config</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-premium">
            {filteredRecords.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-brand-stone-dark">
                  No records match your query parameters.
                </td>
              </tr>
            ) : (
              filteredRecords.map(rec => {
                const isSelected = selectedRecordIds.includes(rec.id);
                return (
                  <tr
                    key={rec.id}
                    className={`hover:bg-brand-soft-white/60 h-12 transition-colors ${
                      isSelected ? "bg-brand-cream/20" : ""
                    }`}
                  >
                    <td className="px-4 w-10 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelectRow(rec.id)}
                        className="rounded border-premium focus:ring-0 cursor-pointer"
                      />
                    </td>
                    <td className="px-4">
                      <div>
                        <span className="font-semibold text-brand-navy">{rec.name}</span>
                        <span className="block text-[10px] text-brand-stone-dark">{rec.domain}</span>
                      </div>
                    </td>
                    <td className="px-4">
                      <div>
                        <span className="text-brand-navy">{rec.contactName}</span>
                        <span className="block text-[10px] text-brand-stone-dark">{rec.contactEmail}</span>
                      </div>
                    </td>
                    <td className="px-4 text-brand-slate">{rec.industry}</td>
                    <td className="px-4 text-brand-slate font-medium text-[11px]">
                      {getTemplateName(rec.templateId)}
                    </td>
                    <td className="px-4">
                      {rec.status === "idle" && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase border border-premium bg-brand-soft text-brand-stone-dark">
                          Idle
                        </span>
                      )}
                      {rec.status === "generating" && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase bg-brand-sky/20 text-brand-blue-muted border border-brand-sky flex items-center gap-1 w-max">
                          <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                          Building
                        </span>
                      )}
                      {rec.status === "review" && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase bg-brand-cream border border-brand-orange-muted/20 text-brand-orange-muted">
                          In Review
                        </span>
                      )}
                      {rec.status === "approved" && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase bg-brand-stone-light border border-brand-green-muted/20 text-brand-green-muted">
                          Approved
                        </span>
                      )}
                      {rec.status === "sent" && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase bg-brand-navy text-brand-warm">
                          Sent
                        </span>
                      )}
                    </td>
                    <td className="px-4 w-12 text-center">
                      <button
                        onClick={() => setActiveRecordId(rec.id)}
                        className="p-1 rounded text-brand-stone-dark hover:text-brand-navy hover:bg-brand-soft transition-colors"
                      >
                        <Settings className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 4. Sliding Record Details Panel / Right Drawer */}
      <AnimatePresence>
        {activeRecordId && activeRecord && (
          <>
            {/* Dark Backdrop for mobile layout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveRecordId(null)}
              className="fixed inset-0 bg-brand-navy z-40 lg:hidden"
            />

            {/* Sidebar Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 35 }}
              className="fixed lg:absolute top-0 right-0 h-full w-full max-w-md bg-brand-warm border-l border-premium shadow-premium-modal p-6 z-40 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex justify-between items-center border-b border-premium pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-brand-blue-muted" />
                    <h3 className="text-xs font-bold uppercase text-brand-navy tracking-wider">Record Parameters</h3>
                  </div>
                  <button
                    onClick={() => setActiveRecordId(null)}
                    className="p-1.5 rounded-full hover:bg-brand-soft text-brand-stone-dark hover:text-brand-navy transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Form fields */}
                <div className="space-y-4 text-xs">
                  {/* Company Info */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={activeRecord.name}
                      onChange={e => handleUpdateRecord("name", e.target.value)}
                      className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1.5">
                      Target Domain
                    </label>
                    <input
                      type="text"
                      value={activeRecord.domain}
                      onChange={e => handleUpdateRecord("domain", e.target.value)}
                      className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark"
                    />
                  </div>

                  {/* Recipient details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1.5">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        value={activeRecord.contactName}
                        onChange={e => handleUpdateRecord("contactName", e.target.value)}
                        className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={activeRecord.contactEmail}
                        onChange={e => handleUpdateRecord("contactEmail", e.target.value)}
                        className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark"
                      />
                    </div>
                  </div>

                  {/* Assigned Template */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1.5">
                      Layout Template
                    </label>
                    <select
                      value={activeRecord.templateId}
                      onChange={e => handleUpdateRecord("templateId", e.target.value)}
                      className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark text-brand-navy cursor-pointer"
                    >
                      {templates.map(tpl => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Prompt modifiers */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1.5">
                      Special Generation Context (LLM Prompt)
                    </label>
                    <textarea
                      rows={3}
                      value={activeRecord.prompt}
                      onChange={e => handleUpdateRecord("prompt", e.target.value)}
                      placeholder="Add specific instructions for this client's PDF synthesis..."
                      className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark resize-none leading-relaxed"
                    />
                  </div>

                  {/* Custom Settings (Tone, Price) */}
                  <div className="p-3.5 rounded border border-premium bg-brand-soft space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-brand-stone-dark">
                        SLA Tone
                      </span>
                      <select
                        value={activeRecord.customSettings.tone}
                        onChange={e => handleUpdateRecord("tone", e.target.value, true)}
                        className="bg-brand-warm border border-premium rounded px-2 py-0.5 text-[10px] font-medium"
                      >
                        <option>Formal & Professional</option>
                        <option>Concise & Analytical</option>
                        <option>Technical & Authoritative</option>
                        <option>Inspiring & Modern</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-brand-stone-dark">
                        Length Limit
                      </span>
                      <div className="flex items-center gap-1 font-mono text-[10px]">
                        <input
                          type="number"
                          value={activeRecord.customSettings.maxLength}
                          onChange={e => handleUpdateRecord("maxLength", parseInt(e.target.value) || 500, true)}
                          className="w-14 bg-brand-warm border border-premium rounded px-1.5 py-0.5 text-center"
                        />
                        <span>words</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-brand-stone-dark">
                        Include Pricing
                      </span>
                      <input
                        type="checkbox"
                        checked={activeRecord.customSettings.includePricing}
                        onChange={e => handleUpdateRecord("includePricing", e.target.checked, true)}
                        className="rounded border-premium text-brand-teal-soft focus:ring-0 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="border-t border-premium pt-4 mt-6 flex gap-3">
                <button
                  onClick={() => {
                    triggerGeneration([activeRecord.id]);
                    setActiveRecordId(null);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 h-10 rounded bg-brand-navy text-brand-warm text-xs font-semibold uppercase tracking-wider transition-all hover:bg-brand-slate-dark active:scale-[0.98]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Synthesize PDF
                </button>
                <button
                  onClick={() => setActiveRecordId(null)}
                  className="px-4 h-10 rounded border border-premium bg-brand-soft-white text-brand-navy text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-stone-light"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
