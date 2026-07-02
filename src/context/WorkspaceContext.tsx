"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export interface RecordItem {
  id: string;
  name: string;
  domain: string;
  contactName: string;
  contactEmail: string;
  industry: string;
  status: "idle" | "generating" | "review" | "approved" | "sent";
  templateId: string;
  prompt: string;
  customSettings: {
    tone: string;
    maxLength: number;
    includePricing: boolean;
  };
  lastActivity: string;
}

export interface TemplateBlock {
  id: string;
  type: "header" | "text" | "table" | "footer";
  title: string;
  content: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  variables: string[];
  blocks: TemplateBlock[];
}

export interface GeneratedDoc {
  id: string;
  recordId: string;
  recordName: string;
  templateName: string;
  title: string;
  content: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
  comments: { id: string; user: string; text: string; time: string }[];
  emailSubject: string;
  emailBody: string;
}

export interface DriveItem {
  id: string;
  name: string;
  type: "folder" | "file";
  size?: string;
  modified: string;
  children?: DriveItem[];
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  type: "system" | "user" | "ai" | "email" | "drive";
  time: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning";
  read: boolean;
  time: string;
}

interface WorkspaceContextType {
  activeView: string;
  setActiveView: (view: string) => void;
  prevView: string;
  setPrevView: (view: string) => void;
  
  // Records
  records: RecordItem[];
  setRecords: React.Dispatch<React.SetStateAction<RecordItem[]>>;
  selectedRecordIds: string[];
  setSelectedRecordIds: (ids: string[]) => void;
  activeRecordId: string | null;
  setActiveRecordId: (id: string | null) => void;
  
  // Templates
  templates: Template[];
  setTemplates: React.Dispatch<React.SetStateAction<Template[]>>;
  activeTemplateId: string | null;
  setActiveTemplateId: (id: string | null) => void;
  
  // Generation Pipeline
  isGenerating: boolean;
  genStep: "idle" | "preparing" | "researching" | "generating" | "reviewing" | "quality-check" | "formatting" | "complete";
  genStatusText: string;
  genProgress: number;
  triggerGeneration: (recordIds: string[]) => void;
  
  // Quality & Approvals
  docs: GeneratedDoc[];
  setDocs: React.Dispatch<React.SetStateAction<GeneratedDoc[]>>;
  activeDocId: string | null;
  setActiveDocId: (id: string | null) => void;
  approveDoc: (id: string) => void;
  rejectDoc: (id: string) => void;
  updateDocContent: (id: string, newContent: string) => void;
  addDocComment: (docId: string, text: string) => void;
  
  // Emails
  sentHistory: { id: string; to: string; subject: string; sentAt: string; status: "delivered" | "failed" }[];
  sendEmail: (docId: string) => void;
  
  // Google Drive
  driveRoot: DriveItem[];
  setDriveRoot: React.Dispatch<React.SetStateAction<DriveItem[]>>;
  uploadToDrive: (fileName: string, content: string) => void;
  
  // Logs
  logs: ActivityLog[];
  addLog: (action: string, target: string, type: ActivityLog["type"]) => void;
  
  // Notifications
  notifications: NotificationItem[];
  addNotification: (title: string, message: string, type: NotificationItem["type"]) => void;
  clearNotifications: () => void;
  markNotificationsAsRead: () => void;
  
  // Search Menu
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveViewRaw] = useState<string>("landing");
  const [prevView, setPrevView] = useState<string>("landing");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const setActiveView = (view: string) => {
    setPrevView(activeView);
    setActiveViewRaw(view);
  };

  // 1. Mock Records
  const [records, setRecords] = useState<RecordItem[]>([
    {
      id: "rec-1",
      name: "Acme Corporation",
      domain: "acme.com",
      contactName: "Sarah Jenkins",
      contactEmail: "sjenkins@acme.com",
      industry: "Manufacturing & Logistics",
      status: "idle",
      templateId: "tpl-1",
      prompt: "Generate an executive briefing emphasizing our high-speed automated warehouses and custom transit tracking API integrations.",
      customSettings: { tone: "Formal & Professional", maxLength: 800, includePricing: true },
      lastActivity: "2 hours ago"
    },
    {
      id: "rec-2",
      name: "Linear Software Inc.",
      domain: "linear.app",
      contactName: "Marc Deffand",
      contactEmail: "mdeffand@linear.app",
      industry: "Software Engineering Tools",
      status: "idle",
      templateId: "tpl-2",
      prompt: "Synthesize software release templates for corporate accounts looking to transition away from legacy Jira systems.",
      customSettings: { tone: "Concise & Analytical", maxLength: 600, includePricing: false },
      lastActivity: "1 day ago"
    },
    {
      id: "rec-3",
      name: "Stripe Finance",
      domain: "stripe.com",
      contactName: "Liam Henderson",
      contactEmail: "l.henderson@stripe.com",
      industry: "Fintech & Payments Infrastructure",
      status: "idle",
      templateId: "tpl-1",
      prompt: "Outline cross-border remittance integrations for enterprise marketplaces, focusing on automated compliance and low latency payouts.",
      customSettings: { tone: "Technical & Authoritative", maxLength: 1000, includePricing: true },
      lastActivity: "3 days ago"
    },
    {
      id: "rec-4",
      name: "Attio CRM Ltd.",
      domain: "attio.com",
      contactName: "Alex Rhyse",
      contactEmail: "arhyse@attio.com",
      industry: "Customer Relationship Management",
      status: "idle",
      templateId: "tpl-2",
      prompt: "Formulate custom webhook and real-time streaming data synchronization guides for Attio Workspace admins.",
      customSettings: { tone: "Inspiring & Modern", maxLength: 700, includePricing: false },
      lastActivity: "4 days ago"
    },
    {
      id: "rec-5",
      name: "Vercel Web Platform",
      domain: "vercel.com",
      contactName: "Guillermo Rauch",
      contactEmail: "grauch@vercel.com",
      industry: "Cloud Infrastructure & Hosting",
      status: "idle",
      templateId: "tpl-3",
      prompt: "Detail edge network routing structures and sub-millisecond cold starts for Next.js applications deploying globally.",
      customSettings: { tone: "Technical & Friendly", maxLength: 900, includePricing: true },
      lastActivity: "Just now"
    },
    {
      id: "rec-6",
      name: "Atticus Law Partners",
      domain: "atticus.law",
      contactName: "Robert Vance",
      contactEmail: "vance@atticus.law",
      industry: "Legal & Compliance Consulting",
      status: "idle",
      templateId: "tpl-1",
      prompt: "Draft an overview of intellectual property risk structures for venture-backed cloud infrastructure companies.",
      customSettings: { tone: "Formal & Professional", maxLength: 1200, includePricing: true },
      lastActivity: "1 week ago"
    }
  ]);

  const [selectedRecordIds, setSelectedRecordIds] = useState<string[]>([]);
  const [activeRecordId, setActiveRecordId] = useState<string | null>(null);

  // 2. Mock Templates
  const [templates, setTemplates] = useState<Template[]>([
    {
      id: "tpl-1",
      name: "Enterprise Partnership Proposal",
      description: "Standard layout for formal business proposals, including executive briefing, scope, pricing model, and integration SLAs.",
      variables: ["company_name", "contact_name", "date", "industry"],
      blocks: [
        { id: "b1", type: "header", title: "Strategic Collaboration Proposal", content: "Prepared for: {{company_name}}\nDate: {{date}}\nPrepared by: Workspace Automations Inc." },
        { id: "b2", type: "text", title: "1. Executive Summary", content: "As leading organizations in our respective fields, we have a unique opportunity to build a powerful alliance. For {{company_name}}, operating in the {{industry}} industry, this means scaling core operations using automated pipelines while maintaining the highest standard of security." },
        { id: "b3", type: "table", title: "2. Strategic Milestones", content: "Phase | Objective | Estimated Timeline\nPhase 1 | Scope & Context Mapping | 2 Weeks\nPhase 2 | Custom Model Alignment | 4 Weeks\nPhase 3 | Production Deployment & Audit | 3 Weeks" },
        { id: "b4", type: "footer", title: "Signatures & Acceptance", content: "Authorized Representative, {{company_name}}:\n________________________\nSarah Jenkins, VP of Partnerships" }
      ]
    },
    {
      id: "tpl-2",
      name: "Technical Integration SLA",
      description: "Sleek outline targeting CTOs and Engineering VPs, detailing api webhooks, sandbox testing parameters, and uptime agreements.",
      variables: ["company_name", "contact_name", "domain"],
      blocks: [
        { id: "b1", type: "header", title: "API Integration SLA", content: "Contracting Partner: {{company_name}}\nDomain Target: https://{{domain}}\nAuthor: Systems Engineering Group" },
        { id: "b2", type: "text", title: "Uptime & High Availability SLA", content: "We commit to maintaining a 99.95% API uptime for all transaction webhooks routing requests to the target domain {{domain}}. Failures of endpoint resolution will automatically trigger secondary queue failover mechanisms within 150ms." },
        { id: "b3", type: "footer", title: "Engineering Sign-off", content: "This document certifies that both engineering parties agree to run continuous load testing prior to public deployment." }
      ]
    },
    {
      id: "tpl-3",
      name: "Product Feature Release Announcement",
      description: "Clean layout designed to announce major feature rollouts, highlighting feature specifications and customer migration paths.",
      variables: ["company_name", "date"],
      blocks: [
        { id: "b1", type: "header", title: "Feature Release Bulletin", content: "Announcing Version 2.4.0\nBroadcast Date: {{date}}\nWorkspace: {{company_name}} Global" },
        { id: "b2", type: "text", title: "The Next-Gen Automation Pipeline", content: "We are thrilled to release our real-time synchronization engine. Teams can now compile layouts, perform double-pass validation, and push straight to connected clouds in less than 10 seconds." }
      ]
    }
  ]);

  const [activeTemplateId, setActiveTemplateId] = useState<string | null>("tpl-1");

  // 3. Mock Generation Docs (Awaiting Review / Done)
  const [docs, setDocs] = useState<GeneratedDoc[]>([
    {
      id: "doc-init-1",
      recordId: "rec-1",
      recordName: "Acme Corporation",
      templateName: "Enterprise Partnership Proposal",
      title: "Partnership Briefing: Acme Corporation",
      content: "# Strategic Collaboration Proposal\n\n**Prepared for:** Acme Corporation\n**Date:** July 3, 2026\n**Prepared by:** Workspace Automations Inc.\n\n## 1. Executive Summary\nAs leading organizations in our respective fields, we have a unique opportunity to build a powerful alliance. For Acme Corporation, operating in the Manufacturing & Logistics industry, this means scaling core operations using automated pipelines while maintaining the highest standard of security. Our AI-driven engine has tailored this document to highlight Acme's specific need to sync warehouse tracking tags directly to connected clouds.\n\n## 2. Strategic Milestones\n\n| Phase | Objective | Estimated Timeline |\n| --- | --- | --- |\n| Phase 1 | Scope & Context Mapping | 2 Weeks |\n| Phase 2 | Custom Model Alignment | 4 Weeks |\n| Phase 3 | Production Deployment & Audit | 3 Weeks |\n\n## 3. Financial Integration & Pricing Model\nBased on Acme's scale, we propose our Tier 2 enterprise license at $4,500/month, covering unlimited document flows, double-pass formatting validation, and dedicated hosting.\n\n---\n*Authorized Representative, Acme Corporation:* \n\n**Sarah Jenkins, VP of Partnerships**",
      createdAt: "1 hour ago",
      status: "pending",
      comments: [
        { id: "c1", user: "Rob Vance (AI Auditor)", text: "Verified variable formatting. Passed all automated tone audits.", time: "1 hour ago" },
        { id: "c2", user: "Sarah Jenkins (Client)", text: "Looks good, but please confirm the Tier 2 license pricing details.", time: "45 mins ago" }
      ],
      emailSubject: "Proposed Enterprise Partnership & Automation SLA - Acme Corp",
      emailBody: "Hi Sarah,\n\nI have generated our custom integration proposal based on our call. It outlines the strategic milestones and the $4,500/month license SLA we discussed.\n\nI've also saved a secure PDF copy inside our shared Google Drive folder for your records.\n\nPlease let me know if this looks good to sign off.\n\nBest regards,\nWorkspace Automations Team"
    }
  ]);

  const [activeDocId, setActiveDocId] = useState<string | null>("doc-init-1");

  // 4. Mock Activity Logs
  const [logs, setLogs] = useState<ActivityLog[]>([
    { id: "l1", user: "Rob Vance (System)", action: "Synchronized workspace folders with", target: "Google Drive Client Portal", type: "drive", time: "2 hours ago" },
    { id: "l2", user: "AI Engine", action: "Compiled layout proposal template for", target: "Acme Corporation", type: "ai", time: "1 hour ago" },
    { id: "l3", user: "Sarah Jenkins", action: "Posted comment on proposal", target: "doc-init-1", type: "user", time: "45 mins ago" },
    { id: "l4", user: "System Scheduler", action: "Indexed CRM contact updates from", target: "Vercel Web Platform", type: "system", time: "5 mins ago" }
  ]);

  const addLog = (action: string, target: string, type: ActivityLog["type"]) => {
    const newLog: ActivityLog = {
      id: `l-${Date.now()}`,
      user: "You (Admin)",
      action,
      target,
      type,
      time: "Just now"
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // 5. Mock Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: "n1", title: "New Comment", message: "Sarah Jenkins commented on Acme Corporation proposal.", type: "info", read: false, time: "45 mins ago" },
    { id: "n2", title: "Drive Sync Complete", message: "All local layouts synchronized to Google Drive.", type: "success", read: false, time: "2 hours ago" }
  ]);

  const addNotification = (title: string, message: string, type: NotificationItem["type"]) => {
    const newNotif: NotificationItem = {
      id: `n-${Date.now()}`,
      title,
      message,
      type,
      read: false,
      time: "Just now"
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // 6. Mock Google Drive Files & Folders
  const [driveRoot, setDriveRoot] = useState<DriveItem[]>([
    {
      id: "d-f1",
      name: "Enterprise Client Briefs",
      type: "folder",
      modified: "July 2, 2026",
      children: [
        { id: "d-fi1", name: "Acme_Corp_Briefing_V1.pdf", type: "file", size: "412 KB", modified: "1 hour ago" }
      ]
    },
    {
      id: "d-f2",
      name: "SLA Templates & Agreements",
      type: "folder",
      modified: "June 28, 2026",
      children: [
        { id: "d-fi2", name: "Master_Service_Agreement_Draft.docx", type: "file", size: "1.2 MB", modified: "3 days ago" },
        { id: "d-fi3", name: "Uptime_SLA_Template_2026.pdf", type: "file", size: "285 KB", modified: "June 28, 2026" }
      ]
    },
    {
      id: "d-f3",
      name: "Automations Output Backup",
      type: "folder",
      modified: "July 1, 2026",
      children: []
    }
  ]);

  const uploadToDrive = (fileName: string, content: string) => {
    // Add file to "Automations Output Backup"
    setDriveRoot(prev => {
      return prev.map(folder => {
        if (folder.id === "d-f3" && folder.children) {
          const newFile: DriveItem = {
            id: `df-${Date.now()}`,
            name: fileName,
            type: "file",
            size: `${Math.round(content.length / 102.4) / 10} KB`,
            modified: "Just now"
          };
          return {
            ...folder,
            children: [newFile, ...folder.children]
          };
        }
        return folder;
      });
    });
    addLog("Uploaded document copy", fileName, "drive");
    addNotification("Saved to Google Drive", `Saved a PDF backup of ${fileName} to Google Drive.`, "success");
  };

  // 7. Mock Sent Emails
  const [sentHistory, setSentHistory] = useState([
    { id: "sh-1", to: "sjenkins@acme.com", subject: "Meeting Recap & Automations Introduction", sentAt: "2 hours ago", status: "delivered" as const }
  ]);

  const sendEmail = (docId: string) => {
    const doc = docs.find(d => d.id === docId);
    if (!doc) return;

    const newEmail = {
      id: `sh-${Date.now()}`,
      to: records.find(r => r.id === doc.recordId)?.contactEmail || "client@domain.com",
      subject: doc.emailSubject,
      sentAt: "Just now",
      status: "delivered" as const
    };

    setSentHistory(prev => [newEmail, ...prev]);

    // Update record status
    setRecords(prev => prev.map(r => r.id === doc.recordId ? { ...r, status: "sent" } : r));

    addLog("Dispatched executive proposal email to", newEmail.to, "email");
    addNotification("Email Dispatched", `Sent "${doc.emailSubject}" to ${newEmail.to} successfully.`, "success");
  };

  // 8. AI Generation Loop
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStep, setGenStep] = useState<WorkspaceContextType["genStep"]>("idle");
  const [genStatusText, setGenStatusText] = useState("");
  const [genProgress, setGenProgress] = useState(0);

  const triggerGeneration = (recordIds: string[]) => {
    if (recordIds.length === 0 || isGenerating) return;
    
    setIsGenerating(true);
    setGenProgress(5);
    setGenStep("preparing");
    setGenStatusText("Loading automation pipeline and preparing dataset...");
    
    // Mark generating records
    setRecords(prev => prev.map(r => recordIds.includes(r.id) ? { ...r, status: "generating" } : r));
    
    addLog("Triggered AI document generation for", `${recordIds.length} target records`, "ai");
  };

  // Run the generation timer pipeline
  useEffect(() => {
    if (!isGenerating) return;

    const timer = setInterval(() => {
      setGenProgress(prev => {
        const next = prev + 12;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isGenerating]);

  useEffect(() => {
    if (!isGenerating) return;

    // Simulate stage switches based on progress
    if (genProgress >= 100) {
      // Finished!
      setGenStep("complete");
      setGenStatusText("Verification completed. Document added to approval center.");
      setIsGenerating(false);

      // Create new documents for the generating records
      const generatingRecords = records.filter(r => r.status === "generating");
      
      const newDocs: GeneratedDoc[] = generatingRecords.map(rec => {
        const template = templates.find(t => t.id === rec.templateId) || templates[0];
        
        let headerContent = template.blocks.find(b => b.type === "header")?.content || "";
        let bodyContent = template.blocks.find(b => b.type === "text")?.content || "";
        let tableContent = template.blocks.find(b => b.type === "table")?.content || "";
        let footerContent = template.blocks.find(b => b.type === "footer")?.content || "";

        // Fill variables
        const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
        const replaceVars = (str: string) => {
          return str
            .replace(/\{\{company_name\}\}/g, rec.name)
            .replace(/\{\{contact_name\}\}/g, rec.contactName)
            .replace(/\{\{domain\}\}/g, rec.domain)
            .replace(/\{\{industry\}\}/g, rec.industry)
            .replace(/\{\{date\}\}/g, today);
        };

        headerContent = replaceVars(headerContent);
        bodyContent = replaceVars(bodyContent);
        tableContent = replaceVars(tableContent);
        footerContent = replaceVars(footerContent);

        const fullMarkdown = `# ${template.name}\n\n${headerContent}\n\n## 1. Executive Summary\n${bodyContent}\n\n${rec.prompt ? `## 2. Customer Specific Context\n${rec.prompt}\n\n` : ""}${tableContent ? `## 3. Scope of Engagement\n${tableContent}\n\n` : ""}${footerContent ? `---\n${footerContent}` : ""}`;

        return {
          id: `doc-${Date.now()}-${rec.id}`,
          recordId: rec.id,
          recordName: rec.name,
          templateName: template.name,
          title: `Proposal: ${rec.name}`,
          content: fullMarkdown,
          createdAt: "Just now",
          status: "pending",
          comments: [
            { id: "c-a1", user: "L1 Quality Check Agent", text: "Approved styling integrity. Verified formatting standard.", time: "Just now" }
          ],
          emailSubject: `SLA & Integration Proposal - ${rec.name}`,
          emailBody: `Hi ${rec.contactName},\n\nI have generated our custom SLA proposals and technical milestones sheet for ${rec.name}.\n\nYou can review it on our portal or download a secure PDF backup from our shared Google Drive.\n\nLooking forward to aligning on these details.\n\nBest,\nWorkspace Automations Team`
        };
      });

      setDocs(prev => [...newDocs, ...prev]);
      
      if (newDocs.length > 0) {
        setActiveDocId(newDocs[0].id);
      }

      // Update records to review
      setRecords(prev => prev.map(r => r.status === "generating" ? { ...r, status: "review" } : r));

      // Add system logs & notification
      generatingRecords.forEach(rec => {
        addLog("Compiled AI layout proposal for", rec.name, "ai");
        addNotification("Draft Compiled", `AI layout proposal for ${rec.name} is ready for approval.`, "success");
      });

      // Clear selection
      setSelectedRecordIds([]);
      
      // Auto redirect to approval view
      setActiveView("approval");

    } else if (genProgress >= 80) {
      setGenStep("formatting");
      setGenStatusText("Quality check Pass 3: Formatting markdown and embedding Drive structures...");
    } else if (genProgress >= 65) {
      setGenStep("quality-check");
      setGenStatusText("Quality check Pass 2: Fixing spacing in tables, auto-correcting prompt drift...");
    } else if (genProgress >= 50) {
      setGenStep("reviewing");
      setGenStatusText("Quality check Pass 1: Reviewing generated content for business compliance...");
    } else if (genProgress >= 30) {
      setGenStep("generating");
      setGenStatusText("AI Model generating document layout blocks...");
    } else if (genProgress >= 15) {
      setGenStep("researching");
      setGenStatusText("Web crawler scanning target domain data & context databases...");
    } else if (genProgress > 0) {
      setGenStep("preparing");
      setGenStatusText("Assembling context tokens and loading template parameters...");
    }
  }, [genProgress, isGenerating]);

  // Document actions
  const approveDoc = (id: string) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, status: "approved" as const } : d));
    
    const doc = docs.find(d => d.id === id);
    if (doc) {
      setRecords(prev => prev.map(r => r.id === doc.recordId ? { ...r, status: "approved" } : r));
      addLog("Approved generated document for", doc.recordName, "user");
      addNotification("Document Approved", `Successfully approved document for ${doc.recordName}. Ready to email.`, "success");
      // Save a copy in Google Drive automatically
      uploadToDrive(`${doc.recordName.replace(/\s+/g, "_")}_SLA_Proposal.pdf`, doc.content);
    }
  };

  const rejectDoc = (id: string) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, status: "rejected" as const } : d));
    
    const doc = docs.find(d => d.id === id);
    if (doc) {
      setRecords(prev => prev.map(r => r.id === doc.recordId ? { ...r, status: "idle" } : r));
      addLog("Rejected generated document for", doc.recordName, "user");
      addNotification("Document Rejected", `Rejected document for ${doc.recordName}. Settings restored to edit.`, "warning");
    }
  };

  const updateDocContent = (id: string, newContent: string) => {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, content: newContent } : d));
  };

  const addDocComment = (docId: string, text: string) => {
    setDocs(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          comments: [
            ...d.comments,
            { id: `c-${Date.now()}`, user: "You (Admin)", text, time: "Just now" }
          ]
        };
      }
      return d;
    }));
    addLog("Added review comment on proposal", docId, "user");
  };

  return (
    <WorkspaceContext.Provider
      value={{
        activeView,
        setActiveView,
        prevView,
        setPrevView,
        records,
        setRecords,
        selectedRecordIds,
        setSelectedRecordIds,
        activeRecordId,
        setActiveRecordId,
        templates,
        setTemplates,
        activeTemplateId,
        setActiveTemplateId,
        isGenerating,
        genStep,
        genStatusText,
        genProgress,
        triggerGeneration,
        docs,
        setDocs,
        activeDocId,
        setActiveDocId,
        approveDoc,
        rejectDoc,
        updateDocContent,
        addDocComment,
        sentHistory,
        sendEmail,
        driveRoot,
        setDriveRoot,
        uploadToDrive,
        logs,
        addLog,
        notifications,
        addNotification,
        clearNotifications,
        markNotificationsAsRead,
        commandPaletteOpen,
        setCommandPaletteOpen
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
