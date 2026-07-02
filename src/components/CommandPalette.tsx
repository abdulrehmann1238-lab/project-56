"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Compass, FileText, Settings, Play, Database, CheckSquare, HardDrive, CornerDownLeft, ShieldAlert } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActiveView,
    records,
    triggerGeneration
  } = useWorkspace();

  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Toggle Command Palette via Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === "Escape") {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  // Focus input on open
  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSearchQuery("");
    }
  }, [commandPaletteOpen]);

  // Available shortcuts
  const navigationItems = [
    { name: "Dashboard Summary", view: "dashboard", icon: Compass, shortcut: "G D" },
    { name: "Records Database", view: "records", icon: Database, shortcut: "G R" },
    { name: "Template Builder Workspace", view: "templates", icon: FileText, shortcut: "G T" },
    { name: "Approval Hub & Comments", view: "approval", icon: CheckSquare, shortcut: "G A" },
    { name: "Google Drive Client Portal", view: "drive", icon: HardDrive, shortcut: "G C" },
    { name: "Settings & API Keys", view: "settings", icon: Settings, shortcut: "G S" }
  ];

  const actionItems = [
    {
      name: "Trigger Generation (All Records)",
      action: () => triggerGeneration(records.map(r => r.id)),
      icon: Play,
      shortcut: "↵"
    }
  ];

  // Filter lists based on search
  const filteredNavigation = navigationItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredActions = actionItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRecords = records
    .filter(rec => rec.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .slice(0, 4);

  const handleSelectView = (view: string) => {
    setActiveView(view);
    setCommandPaletteOpen(false);
  };

  const handleRunAction = (action: () => void) => {
    action();
    setCommandPaletteOpen(false);
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandPaletteOpen(false)}
            className="fixed inset-0 bg-brand-navy/30 backdrop-blur-[2px]"
          />

          {/* Palette Dialog Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="relative w-full max-w-xl rounded-xl border border-premium bg-brand-warm p-4 shadow-premium-modal overflow-hidden mx-4 flex flex-col max-h-[500px]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-premium pb-3 mb-3">
              <Search className="w-4 h-4 text-brand-stone-dark" />
              <input
                ref={inputRef}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search views, actions, or client records..."
                className="w-full bg-transparent text-sm border-none outline-none placeholder:text-brand-stone-dark text-brand-navy font-sans"
              />
              <span className="text-[10px] font-mono border border-premium px-1.5 py-0.5 rounded bg-brand-soft text-brand-stone-dark">
                ESC
              </span>
            </div>

            {/* Results Scroll List */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {/* Navigation Section */}
              {filteredNavigation.length > 0 && (
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-brand-stone-dark block mb-2 px-2">
                    Navigation
                  </span>
                  <div className="space-y-0.5">
                    {filteredNavigation.map(item => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.name}
                          onClick={() => handleSelectView(item.view)}
                          className="w-full flex items-center justify-between px-2 h-9 rounded-md text-xs text-brand-slate hover:bg-brand-soft-white hover:text-brand-navy group text-left"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="w-3.5 h-3.5 text-brand-stone-dark group-hover:text-brand-navy" />
                            <span>{item.name}</span>
                          </div>
                          <span className="text-[9px] font-mono text-brand-stone-dark">{item.shortcut}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Actions Section */}
              {filteredActions.length > 0 && (
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-brand-stone-dark block mb-2 px-2">
                    Command Shortcuts
                  </span>
                  <div className="space-y-0.5">
                    {filteredActions.map(item => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.name}
                          onClick={() => handleRunAction(item.action)}
                          className="w-full flex items-center justify-between px-2 h-9 rounded-md text-xs text-brand-slate hover:bg-brand-soft-white hover:text-brand-navy group text-left"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="w-3.5 h-3.5 text-brand-teal-soft" />
                            <span>{item.name}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CornerDownLeft className="w-3 h-3 text-brand-stone-dark" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Records Section */}
              {filteredRecords.length > 0 && (
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-brand-stone-dark block mb-2 px-2">
                    Client Records
                  </span>
                  <div className="space-y-0.5">
                    {filteredRecords.map(rec => (
                      <button
                        key={rec.id}
                        onClick={() => handleSelectView("records")}
                        className="w-full flex items-center justify-between px-2 h-9 rounded-md text-xs text-brand-slate hover:bg-brand-soft-white hover:text-brand-navy group text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-stone" />
                          <span>{rec.name}</span>
                        </div>
                        <span className="text-[10px] text-brand-stone-dark">{rec.industry}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty state */}
              {filteredNavigation.length === 0 && filteredActions.length === 0 && filteredRecords.length === 0 && (
                <div className="py-8 text-center text-brand-stone-dark text-xs flex flex-col items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-brand-stone" />
                  <span>No results match your search parameters.</span>
                </div>
              )}
            </div>

            {/* Footer Information */}
            <div className="border-t border-premium pt-3 mt-3 flex items-center justify-between text-[9px] font-mono text-brand-stone-dark">
              <span>Use ↑↓ keys to cycle, ↵ to run</span>
              <span>Aperture CMD Palette V1.0</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
