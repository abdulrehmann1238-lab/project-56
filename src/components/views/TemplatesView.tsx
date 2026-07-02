"use client";

import React, { useState } from "react";
import { useWorkspace, Template, TemplateBlock } from "@/context/WorkspaceContext";
import { Plus, Trash, FileText, ChevronRight, Check, Sparkles, Layout, Eye, Edit3 } from "lucide-react";

export default function TemplatesView() {
  const {
    templates,
    setTemplates,
    activeTemplateId,
    setActiveTemplateId
  } = useWorkspace();

  const [previewMode, setPreviewMode] = useState<"rendered" | "raw">("rendered");
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);

  const activeTemplate = templates.find(t => t.id === activeTemplateId) || templates[0];

  // Block updates
  const handleUpdateBlock = (blockId: string, field: keyof TemplateBlock, value: string) => {
    setTemplates(prev =>
      prev.map(t => {
        if (t.id === activeTemplate.id) {
          return {
            ...t,
            blocks: t.blocks.map(b => (b.id === blockId ? { ...b, [field]: value } : b))
          };
        }
        return t;
      })
    );
  };

  // Add block
  const handleAddBlock = (type: TemplateBlock["type"]) => {
    const newBlock: TemplateBlock = {
      id: `b-${Date.now()}`,
      type,
      title: `New ${type.toUpperCase()} Section`,
      content: type === "table" ? "Col 1 | Col 2\nRow A | Row B" : "Enter block text here..."
    };

    setTemplates(prev =>
      prev.map(t => {
        if (t.id === activeTemplate.id) {
          return {
            ...t,
            blocks: [...t.blocks, newBlock]
          };
        }
        return t;
      })
    );
    setActiveBlockId(newBlock.id);
  };

  // Delete block
  const handleDeleteBlock = (blockId: string) => {
    setTemplates(prev =>
      prev.map(t => {
        if (t.id === activeTemplate.id) {
          return {
            ...t,
            blocks: t.blocks.filter(b => b.id !== blockId)
          };
        }
        return t;
      })
    );
    if (activeBlockId === blockId) setActiveBlockId(null);
  };

  // Render mock PDF variable values
  const renderPDFText = (text: string) => {
    if (previewMode === "raw") return text;

    return text
      .replace(/\{\{company_name\}\}/g, "Acme Corporation")
      .replace(/\{\{contact_name\}\}/g, "Sarah Jenkins")
      .replace(/\{\{domain\}\}/g, "acme.com")
      .replace(/\{\{industry\}\}/g, "Manufacturing & Logistics")
      .replace(/\{\{date\}\}/g, "July 3, 2026");
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div>
        <h2 className="text-xl font-light tracking-tight text-brand-navy">Document Layout Builder</h2>
        <p className="text-xs text-brand-slate">Define layout block hierarchies, dynamic variables, and custom typography frameworks.</p>
      </div>

      {/* 2. Main Builder Workplace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Templates List & Block Editor */}
        <div className="lg:col-span-5 space-y-6">
          {/* Template Selector Card */}
          <div className="p-4 rounded-lg border border-premium bg-brand-warm space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
              Active Template
            </span>
            <div className="space-y-2">
              {templates.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTemplateId(t.id);
                    setActiveBlockId(null);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded border text-left transition-all ${
                    t.id === activeTemplate.id
                      ? "border-brand-teal-soft bg-brand-cream/40"
                      : "border-premium bg-brand-soft-white hover:bg-brand-soft"
                  }`}
                >
                  <div>
                    <span className="text-xs font-semibold text-brand-navy block">{t.name}</span>
                    <span className="text-[10px] text-brand-slate line-clamp-1">{t.description}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-brand-stone-dark" />
                </button>
              ))}
            </div>
          </div>

          {/* Blocks Manager */}
          <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark">
                Layout Blocks
              </span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => handleAddBlock("text")}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-brand-soft border border-premium hover:bg-brand-stone-light text-[9px] font-semibold uppercase tracking-wider text-brand-navy"
                >
                  <Plus className="w-2.5 h-2.5" /> +Text
                </button>
                <button
                  onClick={() => handleAddBlock("table")}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-brand-soft border border-premium hover:bg-brand-stone-light text-[9px] font-semibold uppercase tracking-wider text-brand-navy"
                >
                  <Plus className="w-2.5 h-2.5" /> +Table
                </button>
              </div>
            </div>

            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {activeTemplate.blocks.map((block, index) => {
                const isActive = activeBlockId === block.id;
                return (
                  <div
                    key={block.id}
                    onClick={() => setActiveBlockId(block.id)}
                    className={`p-3 rounded border transition-all cursor-pointer ${
                      isActive
                        ? "border-brand-teal-soft bg-brand-cream/35"
                        : "border-premium bg-brand-soft-white hover:bg-brand-soft"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-mono text-brand-stone-dark">
                        Block {index + 1}: {block.type.toUpperCase()}
                      </span>
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          handleDeleteBlock(block.id);
                        }}
                        className="p-1 text-brand-stone hover:text-brand-orange-muted rounded transition-colors"
                      >
                        <Trash className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-xs font-semibold text-brand-navy">{block.title || "(Untitled)"}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Variables Reference List */}
          <div className="p-4 rounded-lg border border-premium bg-brand-soft space-y-2">
            <span className="text-[9px] font-mono uppercase tracking-widest text-brand-stone-dark block">
              Supported Merge Tokens
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeTemplate.variables.map(v => (
                <span
                  key={v}
                  className="px-2 py-0.5 rounded bg-brand-warm border border-premium text-[10px] font-mono text-brand-blue-muted"
                >
                  {"{{"}
                  {v}
                  {"}}"}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Block Content Editor & Live PDF Previewer */}
        <div className="lg:col-span-7 space-y-6">
          {/* Block Content Editor Drawer */}
          {activeBlockId && (
            <div className="p-5 rounded-lg border border-premium bg-brand-warm space-y-4 animate-fadeIn">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-teal-soft block">
                Editing Active Block Content
              </span>
              <div className="space-y-3.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                    Section Header
                  </label>
                  <input
                    type="text"
                    value={activeTemplate.blocks.find(b => b.id === activeBlockId)?.title || ""}
                    onChange={e => handleUpdateBlock(activeBlockId, "title", e.target.value)}
                    className="w-full bg-brand-soft-white border border-premium rounded p-2 text-xs focus:outline-none focus:border-brand-stone-dark text-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                    Markup Body Text
                  </label>
                  <textarea
                    rows={4}
                    value={activeTemplate.blocks.find(b => b.id === activeBlockId)?.content || ""}
                    onChange={e => handleUpdateBlock(activeBlockId, "content", e.target.value)}
                    className="w-full bg-brand-soft-white border border-premium rounded p-2 text-xs focus:outline-none focus:border-brand-stone-dark text-brand-navy font-mono leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Mock PDF Document Sandbox */}
          <div className="p-6 rounded-lg border border-premium bg-brand-soft space-y-4 flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-1.5">
                <Layout className="w-4 h-4 text-brand-blue-muted" />
                <span className="text-xs font-bold uppercase text-brand-navy tracking-wider">
                  Live Vector PDF Renderer
                </span>
              </div>
              <div className="flex rounded border border-premium bg-brand-warm overflow-hidden p-0.5">
                <button
                  onClick={() => setPreviewMode("rendered")}
                  className={`flex items-center gap-1 px-2.5 h-6 rounded text-[9px] font-semibold uppercase tracking-wider transition-colors ${
                    previewMode === "rendered"
                      ? "bg-brand-navy text-brand-warm"
                      : "text-brand-slate hover:bg-brand-soft"
                  }`}
                >
                  <Sparkles className="w-2.5 h-2.5" /> Rendered
                </button>
                <button
                  onClick={() => setPreviewMode("raw")}
                  className={`flex items-center gap-1 px-2.5 h-6 rounded text-[9px] font-semibold uppercase tracking-wider transition-colors ${
                    previewMode === "raw"
                      ? "bg-brand-navy text-brand-warm"
                      : "text-brand-slate hover:bg-brand-soft"
                  }`}
                >
                  <Eye className="w-2.5 h-2.5" /> Raw Tokens
                </button>
              </div>
            </div>

            {/* Virtual A4 PDF Sheet */}
            <div className="w-full aspect-[1/1.3] bg-brand-warm border border-premium shadow-premium-card p-10 font-serif leading-relaxed text-xs text-brand-navy overflow-y-auto max-h-[500px]">
              {/* PDF Header logo placeholder */}
              <div className="flex justify-between items-start border-b border-premium pb-6 mb-8 font-sans not-italic text-[10px] tracking-wider text-brand-stone-dark uppercase">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded border border-brand-navy flex items-center justify-center font-bold bg-brand-navy text-brand-warm font-mono text-[7px]">
                    A
                  </div>
                  <span>Aperture Docs</span>
                </div>
                <span>Confidential Proposal</span>
              </div>

              {/* Rendered Template Blocks */}
              <div className="space-y-6">
                {activeTemplate.blocks.map(block => {
                  const isEditing = activeBlockId === block.id;
                  return (
                    <div
                      key={block.id}
                      onClick={() => setActiveBlockId(block.id)}
                      className={`relative cursor-pointer transition-colors p-2 -mx-2 rounded hover:bg-brand-cream/15 ${
                        isEditing ? "bg-brand-cream/10 border-l border-brand-teal-soft pl-2" : ""
                      }`}
                    >
                      {block.type === "header" && (
                        <div className="border-b border-brand-stone pb-3 mb-4 font-sans text-brand-navy">
                          <h1 className="text-base font-bold tracking-tight mb-1 uppercase font-mono">
                            {renderPDFText(block.title)}
                          </h1>
                          <p className="text-[10px] text-brand-slate whitespace-pre-line font-mono uppercase tracking-wider">
                            {renderPDFText(block.content)}
                          </p>
                        </div>
                      )}

                      {block.type === "text" && (
                        <div className="space-y-2">
                          <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-brand-navy font-mono">
                            {renderPDFText(block.title)}
                          </h3>
                          <p className="text-brand-slate font-serif italic leading-relaxed whitespace-pre-line">
                            {renderPDFText(block.content)}
                          </p>
                        </div>
                      )}

                      {block.type === "table" && (
                        <div className="space-y-3">
                          <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-brand-navy font-mono">
                            {renderPDFText(block.title)}
                          </h3>
                          <div className="border border-brand-stone rounded overflow-hidden font-sans">
                            <table className="w-full text-left border-collapse text-[10px]">
                              <thead>
                                <tr className="bg-brand-soft text-brand-stone-dark border-b border-brand-stone">
                                  <th className="p-2 border-r border-brand-stone">Phase</th>
                                  <th className="p-2 border-r border-brand-stone">Objective</th>
                                  <th className="p-2">Timeline</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-brand-stone">
                                <tr className="bg-brand-warm">
                                  <td className="p-2 border-r border-brand-stone font-medium">Phase 1</td>
                                  <td className="p-2 border-r border-brand-stone text-brand-slate">Scope & Context Mapping</td>
                                  <td className="p-2 text-brand-slate">2 Weeks</td>
                                </tr>
                                <tr className="bg-brand-soft-white">
                                  <td className="p-2 border-r border-brand-stone font-medium">Phase 2</td>
                                  <td className="p-2 border-r border-brand-stone text-brand-slate">Custom Model Alignment</td>
                                  <td className="p-2 text-brand-slate">4 Weeks</td>
                                </tr>
                                <tr className="bg-brand-warm">
                                  <td className="p-2 border-r border-brand-stone font-medium">Phase 3</td>
                                  <td className="p-2 border-r border-brand-stone text-brand-slate">Production Deployment & Audit</td>
                                  <td className="p-2 text-brand-slate">3 Weeks</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {block.type === "footer" && (
                        <div className="border-t border-brand-stone pt-4 mt-8 font-sans text-brand-stone-dark uppercase font-mono text-[9px] tracking-wider">
                          <h4 className="font-bold mb-2">{renderPDFText(block.title)}</h4>
                          <p className="whitespace-pre-line leading-relaxed">
                            {renderPDFText(block.content)}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
