"use client";

import React, { useState } from "react";
import { Settings, Key, Users, CreditCard, Layers, Plus, Trash, Copy, Check, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SettingsView() {
  const [activeSubTab, setActiveSubTab] = useState<"workspace" | "team" | "keys" | "billing" | "integrations">("workspace");

  // API Keys state
  const [apiKeys, setApiKeys] = useState([
    { id: "key-1", name: "Salesforce Sync Webhook", key: "ap_live_79a2f...91bc", created: "2 days ago" },
    { id: "key-2", name: "Google Drive Folder Backup", key: "ap_live_5f30e...b401", created: "July 1, 2026" }
  ]);
  const [newKeyName, setNewKeyName] = useState("");
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  // Team state
  const [teamMembers, setTeamMembers] = useState([
    { id: "tm-1", name: "Guillermo Rauch", email: "rauch@vercel.com", role: "Owner" },
    { id: "tm-2", name: "Sarah Jenkins", email: "sjenkins@acme.com", role: "Reviewer" },
    { id: "tm-3", name: "Robert Vance", email: "vance@atticus.law", role: "AI Auditor" }
  ]);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("Reviewer");

  // Copy API key simulation
  const handleCopyKey = (id: string) => {
    setCopiedKeyId(id);
    navigator.clipboard.writeText("ap_live_mock_token_synthesis_guidelines_99182301");
    setTimeout(() => setCopiedKeyId(null), 1500);
  };

  // Add key
  const handleAddKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    const newKey = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      key: `ap_live_${Math.random().toString(36).substring(2, 7)}...${Math.random().toString(36).substring(2, 6)}`,
      created: "Just now"
    };
    setApiKeys([...apiKeys, newKey]);
    setNewKeyName("");
  };

  // Add team member
  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberEmail.trim() || !newMemberName.trim()) return;
    const newMember = {
      id: `tm-${Date.now()}`,
      name: newMemberName,
      email: newMemberEmail,
      role: newMemberRole
    };
    setTeamMembers([...teamMembers, newMember]);
    setNewMemberName("");
    setNewMemberEmail("");
  };

  // Delete handlers
  const handleDeleteKey = (id: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
  };

  const handleDeleteMember = (id: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div>
        <h2 className="text-xl font-light tracking-tight text-brand-navy">Workspace Settings</h2>
        <p className="text-xs text-brand-slate">Configure authentication credentials, API endpoints, payment billing cycles, and organization access.</p>
      </div>

      {/* 2. Sub Tabs Header */}
      <div className="flex border-b border-premium gap-6 font-mono text-[10px] uppercase tracking-wider text-brand-stone-dark select-none">
        <button
          onClick={() => setActiveSubTab("workspace")}
          className={`pb-3 border-b -mb-[1px] transition-all flex items-center gap-1.5 ${
            activeSubTab === "workspace" ? "border-brand-navy text-brand-navy font-semibold" : "border-transparent hover:text-brand-navy"
          }`}
        >
          <Settings className="w-3.5 h-3.5" /> Workspace Config
        </button>
        <button
          onClick={() => setActiveSubTab("team")}
          className={`pb-3 border-b -mb-[1px] transition-all flex items-center gap-1.5 ${
            activeSubTab === "team" ? "border-b-brand-navy border-brand-navy text-brand-navy font-semibold" : "border-transparent hover:text-brand-navy"
          }`}
        >
          <Users className="w-3.5 h-3.5" /> Team Members
        </button>
        <button
          onClick={() => setActiveSubTab("keys")}
          className={`pb-3 border-b -mb-[1px] transition-all flex items-center gap-1.5 ${
            activeSubTab === "keys" ? "border-brand-navy text-brand-navy font-semibold" : "border-transparent hover:text-brand-navy"
          }`}
        >
          <Key className="w-3.5 h-3.5" /> API Keys
        </button>
        <button
          onClick={() => setActiveSubTab("integrations")}
          className={`pb-3 border-b -mb-[1px] transition-all flex items-center gap-1.5 ${
            activeSubTab === "integrations" ? "border-brand-navy text-brand-navy font-semibold" : "border-transparent hover:text-brand-navy"
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Cloud Integrations
        </button>
        <button
          onClick={() => setActiveSubTab("billing")}
          className={`pb-3 border-b -mb-[1px] transition-all flex items-center gap-1.5 ${
            activeSubTab === "billing" ? "border-brand-navy text-brand-navy font-semibold" : "border-transparent hover:text-brand-navy"
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" /> Licensing & Billing
        </button>
      </div>

      {/* 3. Sub Tabs Content */}
      <div className="min-h-[300px]">
        
        {/* Workspace general tab */}
        {activeSubTab === "workspace" && (
          <div className="p-5 rounded-lg border border-premium bg-brand-warm max-w-xl space-y-4">
            <h3 className="text-xs font-bold uppercase text-brand-navy tracking-wider mb-2">General Details</h3>
            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                  Workspace Name
                </label>
                <input
                  type="text"
                  defaultValue="Aperture Automation Main"
                  className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark text-brand-navy"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                  Workspace Subdomain (Custom Endpoint)
                </label>
                <div className="flex rounded border border-premium overflow-hidden bg-brand-soft-white">
                  <input
                    type="text"
                    defaultValue="aperture-main"
                    className="flex-1 bg-transparent border-none outline-none p-2 text-xs text-brand-navy"
                  />
                  <span className="bg-brand-soft border-l border-premium px-3 py-2 text-brand-stone-dark font-mono text-[10px]">
                    .aperture.io
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Team tab */}
        {activeSubTab === "team" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List */}
            <div className="lg:col-span-7 p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
                Active Users
              </span>
              <div className="divide-y divide-premium">
                {teamMembers.map(m => (
                  <div key={m.id} className="flex justify-between items-center py-3 text-xs">
                    <div>
                      <span className="font-semibold text-brand-navy block">{m.name}</span>
                      <span className="text-[10px] text-brand-stone-dark">{m.email}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-mono bg-brand-soft border border-premium rounded px-2 py-0.5 text-brand-slate">
                        {m.role}
                      </span>
                      {m.role !== "Owner" && (
                        <button
                          onClick={() => handleDeleteMember(m.id)}
                          className="p-1 rounded text-brand-stone hover:text-brand-orange-muted transition-colors"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Invite Form */}
            <div className="lg:col-span-5 p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
                Invite New User
              </span>
              <form onSubmit={handleAddMember} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={newMemberName}
                    onChange={e => setNewMemberName(e.target.value)}
                    placeholder="E.g. Liam Neeson"
                    className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark text-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={newMemberEmail}
                    onChange={e => setNewMemberEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark text-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                    Workspace Role
                  </label>
                  <select
                    value={newMemberRole}
                    onChange={e => setNewMemberRole(e.target.value)}
                    className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark text-brand-navy cursor-pointer"
                  >
                    <option>Admin</option>
                    <option>Reviewer</option>
                    <option>AI Auditor</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-1.5 h-9 rounded bg-brand-navy text-brand-warm text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-slate-dark"
                >
                  <Plus className="w-3.5 h-3.5" /> Invite Member
                </button>
              </form>
            </div>
          </div>
        )}

        {/* API keys tab */}
        {activeSubTab === "keys" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List */}
            <div className="lg:col-span-7 p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
                Active Client Tokens
              </span>
              <div className="divide-y divide-premium">
                {apiKeys.map(k => (
                  <div key={k.id} className="flex justify-between items-center py-3 text-xs">
                    <div>
                      <span className="font-semibold text-brand-navy block">{k.name}</span>
                      <span className="text-[10px] text-brand-stone-dark font-mono mt-0.5 block">{k.key}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleCopyKey(k.id)}
                        className="p-1 rounded text-brand-stone-dark hover:text-brand-navy hover:bg-brand-soft transition-colors"
                      >
                        {copiedKeyId === k.id ? <Check className="w-3.5 h-3.5 text-brand-teal-soft" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => handleDeleteKey(k.id)}
                        className="p-1 rounded text-brand-stone hover:text-brand-orange-muted transition-colors"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Create Form */}
            <div className="lg:col-span-5 p-5 rounded-lg border border-premium bg-brand-warm space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
                Generate API Secret Key
              </span>
              <form onSubmit={handleAddKey} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark mb-1">
                    Token Label
                  </label>
                  <input
                    type="text"
                    value={newKeyName}
                    onChange={e => setNewKeyName(e.target.value)}
                    placeholder="E.g. HubSpot Sync Webhook"
                    className="w-full bg-brand-soft-white border border-premium rounded p-2 focus:outline-none focus:border-brand-stone-dark text-brand-navy"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-1.5 h-9 rounded bg-brand-navy text-brand-warm text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-slate-dark"
                >
                  <Plus className="w-3.5 h-3.5" /> Generate API Key
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Cloud integrations tab */}
        {activeSubTab === "integrations" && (
          <div className="p-5 rounded-lg border border-premium bg-brand-warm max-w-xl space-y-4">
            <h3 className="text-xs font-bold uppercase text-brand-navy tracking-wider mb-4">REST Service Integrations</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-3 rounded border border-premium bg-brand-soft">
                <div>
                  <span className="font-semibold text-brand-navy block">Google Drive Storage REST API</span>
                  <span className="text-[10px] text-brand-slate">Required to push backup proposal archives to Client Folders automatically.</span>
                </div>
                <span className="text-[10px] font-mono bg-brand-green-muted/10 text-brand-green-muted px-2.5 py-0.5 rounded border border-brand-green-muted/20">
                  Connected
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded border border-premium bg-brand-soft">
                <div>
                  <span className="font-semibold text-brand-navy block">HubSpot CRM Integration</span>
                  <span className="text-[10px] text-brand-slate">Fetch contact tags, industry descriptions, and proposal guidelines.</span>
                </div>
                <span className="text-[10px] font-mono bg-brand-green-muted/10 text-brand-green-muted px-2.5 py-0.5 rounded border border-brand-green-muted/20">
                  Connected
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded border border-premium bg-brand-soft-white">
                <div>
                  <span className="font-semibold text-brand-navy block">Salesforce API Gateway</span>
                  <span className="text-[10px] text-brand-slate">Query custom pipeline stages and assign pricing structures.</span>
                </div>
                <button className="text-[10px] font-mono border border-premium rounded px-2.5 py-0.5 hover:bg-brand-soft">
                  [Connect]
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Billing tab */}
        {activeSubTab === "billing" && (
          <div className="p-5 rounded-lg border border-premium bg-brand-warm max-w-xl space-y-4">
            <div className="flex justify-between items-start border-b border-premium pb-4 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-stone-dark block">
                  Current Subscriptions
                </span>
                <span className="text-sm font-bold text-brand-navy block mt-1">Scale Plan License</span>
              </div>
              <span className="text-xl font-light tracking-tight text-brand-navy">$4,500/month</span>
            </div>

            <div className="space-y-3.5 text-xs leading-relaxed text-brand-slate">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal-soft" />
                <span>Unlimited automated document generations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal-soft" />
                <span>Uptime SLA verification loops</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal-soft" />
                <span>Next billing date: August 1, 2026</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
