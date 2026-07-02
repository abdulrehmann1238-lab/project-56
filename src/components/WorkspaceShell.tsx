"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useWorkspace,
  RecordItem
} from "@/context/WorkspaceContext";
import {
  Compass,
  Database,
  FileText,
  Play,
  ShieldCheck,
  CheckSquare,
  HardDrive,
  Mail,
  BarChart2,
  Clock,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  Check,
  Trash2,
  X,
  AlertCircle
} from "lucide-react";

// Views imports
import DashboardView from "./views/DashboardView";
import RecordsView from "./views/RecordsView";
import TemplatesView from "./views/TemplatesView";
import GeneratorView from "./views/GeneratorView";
import QualityReviewView from "./views/QualityReviewView";
import ApprovalView from "./views/ApprovalView";
import DriveView from "./views/DriveView";
import AnalyticsView from "./views/AnalyticsView";
import SettingsView from "./views/SettingsView";

export default function WorkspaceShell() {
  const {
    activeView,
    setActiveView,
    setCommandPaletteOpen,
    notifications,
    clearNotifications,
    markNotificationsAsRead
  } = useWorkspace();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Grouped Navigation Items
  const navGroups = [
    {
      title: "Core Automation",
      items: [
        { id: "dashboard", label: "Dashboard Summary", icon: Compass, view: "dashboard" },
        { id: "records", label: "Records Database", icon: Database, view: "records" },
        { id: "templates", label: "Template Builder", icon: FileText, view: "templates" },
        { id: "generator", label: "AI Generator Pipeline", icon: Play, view: "generator" },
        { id: "quality-review", label: "Quality Audit Board", icon: ShieldCheck, view: "quality-review" },
        { id: "approval", label: "Approval Center", icon: CheckSquare, view: "approval" }
      ]
    },
    {
      title: "Cloud & Delivery",
      items: [
        { id: "drive", label: "Google Drive Sync", icon: HardDrive, view: "drive" },
        { id: "analytics", label: "Metrics & Reports", icon: BarChart2, view: "analytics" },
        { id: "settings", label: "System Config", icon: Settings, view: "settings" }
      ]
    }
  ];

  // Dynamic Breadcrumb resolving
  const getBreadcrumbs = () => {
    switch (activeView) {
      case "dashboard":
        return ["Aperture Workspace", "Dashboard Summary"];
      case "records":
        return ["Aperture Workspace", "Records Database"];
      case "templates":
        return ["Layout Builder", "Active Templates"];
      case "generator":
        return ["AI Processing Engine", "Pipeline Generator"];
      case "quality-review":
        return ["Quality Board", "Double-Pass Checks"];
      case "approval":
        return ["Approval Center", "Document Drafts"];
      case "drive":
        return ["Google Drive Sync", "Cloud Folders"];
      case "analytics":
        return ["System Analytics", "Metrics Reports"];
      case "settings":
        return ["Workspace Setup", "Credentials & API"];
      default:
        return ["Workspace", "Overview"];
    }
  };

  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return <DashboardView />;
      case "records":
        return <RecordsView />;
      case "templates":
        return <TemplatesView />;
      case "generator":
        return <GeneratorView />;
      case "quality-review":
        return <QualityReviewView />;
      case "approval":
        return <ApprovalView />;
      case "drive":
        return <DriveView />;
      case "analytics":
        return <AnalyticsView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex h-screen overflow-hidden bg-brand-warm text-brand-navy">
      {/* 1. Collapsible Sidebar Panel */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 68 : 240 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="hidden md:flex flex-col border-r border-premium bg-brand-soft h-full relative shrink-0 overflow-x-hidden justify-between select-none"
      >
        <div>
          {/* Logo Branding */}
          <div className="h-16 flex items-center px-5 gap-3 border-b border-premium shrink-0">
            <div className="w-7 h-7 rounded border border-brand-navy flex items-center justify-center font-mono text-xs font-bold bg-brand-navy text-brand-warm shrink-0">
              A
            </div>
            {!sidebarCollapsed && (
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-navy truncate">
                Aperture // Auto
              </span>
            )}
          </div>

          {/* Navigation Links */}
          <div className="p-4 space-y-6 overflow-y-auto">
            {navGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="space-y-1.5">
                {!sidebarCollapsed && (
                  <span className="text-[9px] font-mono uppercase tracking-widest text-brand-stone-dark block px-2.5 mb-2">
                    {group.title}
                  </span>
                )}
                <nav className="space-y-0.5">
                  {group.items.map(item => {
                    const IconComponent = item.icon;
                    const isActive = activeView === item.view || (item.view === "settings" && ["integrations", "billing", "keys"].includes(activeView));
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveView(item.view)}
                        className={`w-full flex items-center gap-3 px-2.5 h-9 rounded-md text-xs font-medium transition-all group relative ${
                          isActive
                            ? "bg-brand-warm border border-premium text-brand-navy shadow-premium-subtle"
                            : "text-brand-slate hover:bg-brand-soft-white hover:text-brand-navy border border-transparent"
                        }`}
                      >
                        <IconComponent className={`w-4 h-4 shrink-0 transition-transform ${
                          isActive ? "text-brand-teal-soft" : "text-brand-stone-dark group-hover:text-brand-navy"
                        }`} />
                        
                        {!sidebarCollapsed && (
                          <span className="truncate">{item.label}</span>
                        )}

                        {/* Collapsed Tooltip info */}
                        {sidebarCollapsed && (
                          <div className="absolute left-14 top-1.5 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-navy text-brand-warm font-mono text-[9px] uppercase px-2 py-1 rounded shadow-premium-modal pointer-events-none z-50 whitespace-nowrap tracking-wider">
                            {item.label}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-4 border-t border-premium space-y-3 shrink-0 bg-brand-soft-white/40">
          {/* Collapse toggle */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center h-8 rounded border border-premium bg-brand-warm hover:bg-brand-soft transition-colors"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {/* Profile block */}
          <div className="flex items-center gap-3 px-1.5">
            <div className="w-7 h-7 rounded-full bg-brand-stone flex items-center justify-center font-bold text-xs uppercase font-mono relative shrink-0">
              GR
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-brand-teal-soft border-2 border-brand-warm" />
            </div>
            {!sidebarCollapsed && (
              <div className="truncate">
                <span className="text-xs font-semibold text-brand-navy block leading-tight">Guillermo Rauch</span>
                <span className="text-[10px] text-brand-stone-dark block truncate">rauch@vercel.com</span>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* 2. Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Sticky Topbar */}
        <header className="h-16 border-b border-premium bg-brand-warm flex items-center justify-between px-6 shrink-0 z-30">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 rounded hover:bg-brand-soft text-brand-navy mr-1"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs select-none">
              {getBreadcrumbs().map((b, idx, arr) => (
                <React.Fragment key={idx}>
                  <span className={idx === arr.length - 1 ? "font-semibold text-brand-navy" : "text-brand-stone-dark font-mono text-[10px] uppercase tracking-wider"}>
                    {b}
                  </span>
                  {idx < arr.length - 1 && (
                    <span className="text-brand-stone font-mono">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Global Search and Actions */}
          <div className="flex items-center gap-4">
            {/* Command Palette trigger input */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:flex items-center gap-6 px-3 h-9 rounded-md border border-premium bg-brand-soft hover:border-brand-stone-dark text-xs text-brand-stone-dark select-none transition-colors"
            >
              <div className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5" />
                <span>Search workspace...</span>
              </div>
              <span className="font-mono text-[9px] border border-premium px-1.5 py-0.5 rounded bg-brand-warm">
                ⌘K
              </span>
            </button>

            {/* Workspace Status Tag */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded bg-brand-sky/20 border border-brand-sky/30 text-[9px] font-mono uppercase tracking-wider text-brand-blue-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue-muted animate-pulse-subtle" />
              <span>Gateway: Active</span>
            </div>

            {/* Notifications Button */}
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                if (!notificationsOpen) markNotificationsAsRead();
              }}
              className="p-2 rounded-full border border-premium bg-brand-soft-white hover:bg-brand-soft relative transition-colors"
            >
              <Bell className="w-4 h-4 text-brand-navy" />
              {unreadNotifsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-brand-orange-muted text-brand-warm text-[8px] font-bold flex items-center justify-center font-mono">
                  {unreadNotifsCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Dynamic View Scroll Panel */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full max-w-7xl mx-auto"
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 3. Slide-in Notifications Drawer Panel */}
      <AnimatePresence>
        {notificationsOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNotificationsOpen(false)}
              className="fixed inset-0 z-40 bg-brand-navy/10 backdrop-blur-[1px]"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-brand-warm border-l border-premium shadow-premium-modal p-5 z-40 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center border-b border-premium pb-3.5 mb-5">
                  <span className="text-xs font-bold uppercase text-brand-navy tracking-wider">
                    Notification center
                  </span>
                  <button
                    onClick={() => setNotificationsOpen(false)}
                    className="p-1 rounded text-brand-stone hover:text-brand-navy transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Notifications list */}
                <div className="space-y-3.5 max-h-[450px] overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <div className="py-12 text-center text-brand-stone-dark text-xs flex flex-col items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-brand-stone" />
                      <span>Workspace alerts are clear.</span>
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div
                        key={notif.id}
                        className={`p-3 rounded border text-xs leading-relaxed transition-all ${
                          notif.read ? "border-premium bg-brand-soft-white opacity-70" : "border-brand-teal-soft/20 bg-brand-cream/30"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1 font-mono text-[9px] uppercase tracking-wider text-brand-stone-dark">
                          <span className="font-semibold text-brand-navy">{notif.title}</span>
                          <span>{notif.time}</span>
                        </div>
                        <p className="text-brand-slate font-serif italic">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="border-t border-premium pt-4 mt-6 flex justify-between items-center">
                <button
                  onClick={clearNotifications}
                  className="flex items-center gap-1.5 text-xs text-brand-stone-dark hover:text-brand-orange-muted font-medium font-mono uppercase tracking-wider transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear All
                </button>
                <button
                  onClick={() => setNotificationsOpen(false)}
                  className="px-4 h-8 rounded bg-brand-soft border border-premium text-brand-navy hover:bg-brand-stone-light text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. Slide-in Mobile Sidebar Overlay Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-brand-navy md:hidden"
            />

            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed top-0 left-0 h-full w-[240px] bg-brand-soft border-r border-premium p-4 z-50 flex flex-col justify-between md:hidden select-none"
            >
              <div>
                <div className="h-16 flex justify-between items-center border-b border-premium pb-3 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded border border-brand-navy flex items-center justify-center font-mono text-xs font-bold bg-brand-navy text-brand-warm">
                      A
                    </div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-navy">
                      Aperture
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded text-brand-stone hover:text-brand-navy transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-6 overflow-y-auto max-h-[70vh] pr-1">
                  {navGroups.map((group, groupIdx) => (
                    <div key={groupIdx} className="space-y-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-brand-stone-dark block px-2.5 mb-2">
                        {group.title}
                      </span>
                      <nav className="space-y-0.5">
                        {group.items.map(item => {
                          const IconComponent = item.icon;
                          const isActive = activeView === item.view || (item.view === "settings" && ["integrations", "billing", "keys"].includes(activeView));
                          return (
                            <button
                              key={item.id}
                              onClick={() => {
                                setActiveView(item.view);
                                setMobileMenuOpen(false);
                              }}
                              className={`w-full flex items-center gap-3 px-2.5 h-9 rounded-md text-xs font-medium transition-all group relative ${
                                isActive
                                  ? "bg-brand-warm border border-premium text-brand-navy shadow-premium-subtle"
                                  : "text-brand-slate hover:bg-brand-soft-white hover:text-brand-navy border border-transparent"
                              }`}
                            >
                              <IconComponent className={`w-4 h-4 shrink-0 ${
                                isActive ? "text-brand-teal-soft" : "text-brand-stone-dark group-hover:text-brand-navy"
                              }`} />
                              <span className="truncate">{item.label}</span>
                            </button>
                          );
                        })}
                      </nav>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar drawer footer */}
              <div className="p-2 border-t border-premium pt-4 space-y-3 shrink-0 bg-brand-soft-white/40">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-stone flex items-center justify-center font-bold text-xs uppercase font-mono relative shrink-0">
                    GR
                    <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-brand-teal-soft border-2 border-brand-warm" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-brand-navy block leading-tight">Guillermo Rauch</span>
                    <span className="text-[10px] text-brand-stone-dark block">rauch@vercel.com</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
