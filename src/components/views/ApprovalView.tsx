"use client";

import React, { useState, useEffect } from "react";
import { useWorkspace, GeneratedDoc } from "@/context/WorkspaceContext";
import { Check, X, FileText, Send, Mail, HardDrive, Edit3, MessageSquare, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function ApprovalView() {
  const {
    docs,
    activeDocId,
    setActiveDocId,
    approveDoc,
    rejectDoc,
    updateDocContent,
    addDocComment,
    sendEmail
  } = useWorkspace();

  const [activeTab, setActiveTab] = useState<"document" | "email">("document");
  const [isEditing, setIsEditing] = useState(false);
  const [commentText, setCommentText] = useState("");

  const pendingDocs = docs.filter(d => d.status === "pending");
  const activeDoc = docs.find(d => d.id === activeDocId) || docs[0];

  // Trigger particle explosion upon approval
  const handleApprove = (docId: string) => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#4c8b86", "#5b7c99", "#faf7f2", "#0f172a"]
    });
    approveDoc(docId);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !activeDoc) return;
    addDocComment(activeDoc.id, commentText);
    setCommentText("");
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div>
        <h2 className="text-xl font-light tracking-tight text-brand-navy">Document Approval Hub</h2>
        <p className="text-xs text-brand-slate">Review AI compiled layouts, verify guidelines compliance, write review notes, and dispatch email drafts.</p>
      </div>

      {/* 2. Main split view layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Pending list */}
        <div className="lg:col-span-4 p-4 rounded-lg border border-premium bg-brand-warm space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
            Awaiting Review ({pendingDocs.length})
          </span>
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
            {docs.length === 0 ? (
              <div className="py-12 text-center text-brand-stone-dark text-xs">
                No draft documents compiled yet.
              </div>
            ) : (
              docs.map(doc => (
                <button
                  key={doc.id}
                  onClick={() => {
                    setActiveDocId(doc.id);
                    setIsEditing(false);
                  }}
                  className={`w-full flex flex-col p-3.5 rounded border text-left transition-all ${
                    doc.id === activeDocId
                      ? "border-brand-teal-soft bg-brand-cream/40 shadow-premium-subtle"
                      : "border-premium bg-brand-soft-white hover:bg-brand-soft"
                  }`}
                >
                  <div className="flex justify-between items-start w-full mb-1">
                    <span className="text-xs font-semibold text-brand-navy line-clamp-1 flex-1 pr-2">
                      {doc.title}
                    </span>
                    {doc.status === "pending" && (
                      <span className="text-[8px] font-mono uppercase bg-brand-orange-muted/15 text-brand-orange-muted px-1.5 py-0.5 rounded">
                        pending
                      </span>
                    )}
                    {doc.status === "approved" && (
                      <span className="text-[8px] font-mono uppercase bg-brand-green-muted/10 text-brand-green-muted px-1.5 py-0.5 rounded">
                        approved
                      </span>
                    )}
                    {doc.status === "rejected" && (
                      <span className="text-[8px] font-mono uppercase bg-brand-stone/30 text-brand-stone-dark px-1.5 py-0.5 rounded">
                        rejected
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-brand-slate block">{doc.templateName}</span>
                  <span className="text-[9px] text-brand-stone-dark block mt-2">{doc.createdAt}</span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Active Review sandbox */}
        <div className="lg:col-span-8 space-y-6">
          {activeDoc ? (
            <div className="p-6 rounded-lg border border-premium bg-brand-warm space-y-6 shadow-premium-card">
              
              {/* Draft Header Tabs */}
              <div className="flex justify-between items-center border-b border-premium pb-4">
                <div className="flex rounded border border-premium bg-brand-soft-white overflow-hidden p-0.5">
                  <button
                    onClick={() => setActiveTab("document")}
                    className={`flex items-center gap-1.5 px-3 h-7 rounded text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                      activeTab === "document"
                        ? "bg-brand-navy text-brand-warm"
                        : "text-brand-slate hover:bg-brand-soft"
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" /> SLA Proposal Draft
                  </button>
                  <button
                    onClick={() => setActiveTab("email")}
                    className={`flex items-center gap-1.5 px-3 h-7 rounded text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                      activeTab === "email"
                        ? "bg-brand-navy text-brand-warm"
                        : "text-brand-slate hover:bg-brand-soft"
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" /> Email Gateway
                  </button>
                </div>

                {/* Approve/Reject primary controls */}
                {activeDoc.status === "pending" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(activeDoc.id)}
                      className="flex items-center gap-1 px-3 h-7 rounded bg-brand-teal-soft text-brand-warm text-[10px] font-semibold uppercase tracking-wider transition-all hover:bg-brand-teal-soft/90 active:scale-[0.98]"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve SLA
                    </button>
                    <button
                      onClick={() => rejectDoc(activeDoc.id)}
                      className="flex items-center gap-1 px-3 h-7 rounded border border-premium bg-brand-soft-white text-brand-orange-muted text-[10px] font-semibold uppercase tracking-wider transition-all hover:bg-brand-soft active:scale-[0.98]"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                )}
              </div>

              {/* Dynamic View Panels */}
              <div className="min-h-[250px]">
                {activeTab === "document" ? (
                  /* Document Tab view */
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-mono text-brand-stone-dark">
                      <span>Live Markdown Output</span>
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="flex items-center gap-1 uppercase hover:text-brand-navy transition-colors"
                      >
                        <Edit3 className="w-3 h-3" />
                        {isEditing ? "[View Output]" : "[Edit Content]"}
                      </button>
                    </div>

                    {isEditing ? (
                      <textarea
                        rows={12}
                        value={activeDoc.content}
                        onChange={e => updateDocContent(activeDoc.id, e.target.value)}
                        className="w-full bg-brand-soft border border-premium rounded p-4 text-xs font-mono leading-relaxed focus:outline-none focus:border-brand-stone-dark text-brand-navy"
                      />
                    ) : (
                      <div className="w-full bg-brand-soft-white border border-premium rounded p-6 text-xs text-brand-navy font-serif leading-relaxed whitespace-pre-line max-h-[350px] overflow-y-auto shadow-premium-subtle">
                        {activeDoc.content}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Email Tab view */
                  <div className="space-y-4 animate-fadeIn">
                    <div className="space-y-3.5 text-xs text-brand-navy">
                      <div className="grid grid-cols-12 items-center gap-3">
                        <span className="col-span-2 font-mono uppercase tracking-widest text-brand-stone-dark text-[9px]">
                          Recipient
                        </span>
                        <input
                          type="text"
                          readOnly
                          value={activeDoc.recordName}
                          className="col-span-10 bg-brand-soft border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark"
                        />
                      </div>

                      <div className="grid grid-cols-12 items-center gap-3">
                        <span className="col-span-2 font-mono uppercase tracking-widest text-brand-stone-dark text-[9px]">
                          Subject
                        </span>
                        <input
                          type="text"
                          value={activeDoc.emailSubject}
                          onChange={e => {
                            activeDoc.emailSubject = e.target.value;
                          }}
                          className="col-span-10 bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <span className="font-mono uppercase tracking-widest text-brand-stone-dark text-[9px]">
                          Email Body Text
                        </span>
                        <textarea
                          rows={6}
                          value={activeDoc.emailBody}
                          onChange={e => {
                            activeDoc.emailBody = e.target.value;
                          }}
                          className="w-full bg-brand-soft-white border border-premium rounded p-3 text-xs leading-relaxed focus:outline-none focus:border-brand-stone-dark resize-none"
                        />
                      </div>

                      {/* Attachments indicators */}
                      <div className="p-3 rounded border border-premium bg-brand-soft flex items-center justify-between text-[10px] text-brand-slate font-mono uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <HardDrive className="w-3.5 h-3.5 text-brand-blue-muted" />
                          <span>Attachment: {activeDoc.recordName.replace(/\s+/g, "_")}_SLA.pdf</span>
                        </div>
                        <span className="text-brand-green-muted font-bold">Auto-sync active</span>
                      </div>
                    </div>

                    {/* Email Dispatch primary trigger */}
                    {activeDoc.status === "approved" && (
                      <div className="border-t border-premium pt-4 flex justify-end">
                        <button
                          onClick={() => sendEmail(activeDoc.id)}
                          className="flex items-center gap-1.5 px-4 h-9 rounded bg-brand-navy text-brand-warm text-xs font-semibold uppercase tracking-widest transition-all hover:bg-brand-slate-dark active:scale-[0.98]"
                        >
                          <Send className="w-3.5 h-3.5 fill-current" />
                          Dispatch Email
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Reviewer Comments Feed Section */}
              <div className="border-t border-premium pt-6 mt-6 space-y-4">
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-brand-blue-muted" />
                  <span className="text-xs font-bold uppercase text-brand-navy tracking-wider">
                    Comments & Audit Trail
                  </span>
                </div>

                {/* Feed */}
                <div className="space-y-3.5 max-h-[150px] overflow-y-auto pr-1">
                  {activeDoc.comments.map(c => (
                    <div key={c.id} className="text-xs p-2.5 rounded bg-brand-soft border border-premium leading-relaxed">
                      <div className="flex justify-between items-center mb-1 font-mono text-[9px] uppercase tracking-wider text-brand-stone-dark">
                        <span className="font-semibold text-brand-navy">{c.user}</span>
                        <span>{c.time}</span>
                      </div>
                      <p className="text-brand-slate font-serif italic">{c.text}</p>
                    </div>
                  ))}
                </div>

                {/* Form to submit comment */}
                <form onSubmit={handlePostComment} className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    placeholder="Write a comment, review note, or audit request..."
                    className="flex-1 bg-brand-soft-white border border-premium rounded-md px-3 h-9 text-xs focus:outline-none focus:border-brand-stone-dark"
                  />
                  <button
                    type="submit"
                    className="px-4 h-9 rounded bg-brand-soft border border-premium text-brand-navy hover:bg-brand-stone-light text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Post Note
                  </button>
                </form>
              </div>

            </div>
          ) : (
            <div className="py-24 text-center text-brand-stone-dark text-xs flex flex-col items-center gap-2 border border-premium border-dashed rounded-lg bg-brand-warm">
              <Sparkles className="w-5 h-5 text-brand-stone" />
              <span>No document selected. Compile records in the AI Generator tab first.</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
