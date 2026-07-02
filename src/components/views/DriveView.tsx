"use client";

import React, { useState } from "react";
import { useWorkspace, DriveItem } from "@/context/WorkspaceContext";
import { HardDrive, Folder, File, ArrowLeft, Plus, Upload, Trash, RefreshCw, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DriveView() {
  const { driveRoot, setDriveRoot, uploadToDrive } = useWorkspace();
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  
  // Drag and drop / uploader mock state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingFile, setUploadingFile] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Retrieve current directory path and folder children
  const currentFolder = driveRoot.find(f => f.id === currentFolderId);
  const itemsList = currentFolder ? currentFolder.children || [] : driveRoot;

  const handleFolderClick = (folder: DriveItem) => {
    if (folder.type === "folder") {
      setCurrentFolderId(folder.id);
    }
  };

  const handleBack = () => {
    setCurrentFolderId(null);
  };

  // Uploader trigger mock
  const handleFileUploadMock = (e: React.FormEvent) => {
    e.preventDefault();
    const mockFileNames = ["Client_SLA_Pricing_Revision.pdf", "Engineering_Integrations_SLA_V3.pdf", "Acme_Q2_Performance_Sheet.xlsx"];
    const randomFile = mockFileNames[Math.floor(Math.random() * mockFileNames.length)];
    
    setUploadingFile(randomFile);
    setUploadProgress(10);
    
    // Simulate upload timer
    const timer = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            // Actually push to folder list
            if (currentFolderId) {
              setDriveRoot(prevRoot =>
                prevRoot.map(f => {
                  if (f.id === currentFolderId && f.children) {
                    const newFile: DriveItem = {
                      id: `df-${Date.now()}`,
                      name: randomFile,
                      type: "file",
                      size: "612 KB",
                      modified: "Just now"
                    };
                    return { ...f, children: [newFile, ...f.children] };
                  }
                  return f;
                })
              );
            } else {
              setDriveRoot(prevRoot => {
                const newFile: DriveItem = {
                  id: `df-${Date.now()}`,
                  name: randomFile,
                  type: "file",
                  size: "612 KB",
                  modified: "Just now"
                };
                return [newFile, ...prevRoot];
              });
            }
            setUploadingFile(null);
            setUploadProgress(0);
          }, 500);
          return 100;
        }
        return prev + 22;
      });
    }, 200);
  };

  // Delete file
  const handleDeleteItem = (itemId: string) => {
    setDriveRoot(prevRoot => {
      if (currentFolderId) {
        return prevRoot.map(f => {
          if (f.id === currentFolderId && f.children) {
            return {
              ...f,
              children: f.children.filter(item => item.id !== itemId)
            };
          }
          return f;
        });
      }
      return prevRoot.filter(item => item.id !== itemId);
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-light tracking-tight text-brand-navy">Google Drive Sync Center</h2>
          <p className="text-xs text-brand-slate">Review and manage synchronized proposal folders, template structures, and backup archives.</p>
        </div>
        <button
          onClick={handleFileUploadMock}
          className="flex items-center gap-2 px-4 h-9 rounded bg-brand-navy text-brand-warm text-xs font-medium uppercase tracking-wider transition-all hover:bg-brand-slate-dark active:scale-[0.98]"
        >
          <Upload className="w-3.5 h-3.5" /> Upload File Mockup
        </button>
      </div>

      {/* 2. Drag & Drop File Mock box */}
      <div
        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={e => { e.preventDefault(); setIsDragging(false); handleFileUploadMock(e); }}
        className={`p-6 rounded-lg border border-dashed text-center transition-all ${
          isDragging
            ? "border-brand-teal-soft bg-brand-cream/35"
            : "border-premium bg-brand-warm hover:bg-brand-soft-white/60"
        }`}
      >
        <div className="max-w-xs mx-auto flex flex-col items-center gap-2 py-4">
          <Upload className="w-8 h-8 text-brand-stone-dark animate-bounce-subtle" />
          <span className="text-xs font-semibold text-brand-navy">Drag files here to simulate sync</span>
          <span className="text-[10px] text-brand-stone-dark">Automatically parses and saves records inside drive hierarchies.</span>
        </div>
      </div>

      {/* Uploader progress notification */}
      <AnimatePresence>
        {uploadingFile && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="p-4 rounded-lg border border-brand-teal-soft/20 bg-brand-cream/90 flex flex-col gap-2"
          >
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-brand-navy flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 text-brand-teal-soft animate-spin" />
                Syncing file: {uploadingFile}
              </span>
              <span className="font-mono text-brand-stone-dark">{Math.min(uploadProgress, 100)}%</span>
            </div>
            <div className="w-full h-1 bg-brand-stone/30 rounded-full overflow-hidden">
              <div className="h-full bg-brand-teal-soft" style={{ width: `${uploadProgress}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Folder Breadcrumbs and Navigation */}
      <div className="p-4 rounded-lg border border-premium bg-brand-warm flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-xs text-brand-navy">
          <button
            disabled={!currentFolderId}
            onClick={handleBack}
            className="p-1 rounded hover:bg-brand-soft disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-brand-stone-dark" />
          </button>
          
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-brand-stone-dark">
            <span className="cursor-pointer hover:text-brand-navy" onClick={() => setCurrentFolderId(null)}>
              Root_Drive
            </span>
            {currentFolder && (
              <>
                <span>/</span>
                <span className="font-semibold text-brand-navy">{currentFolder.name}</span>
              </>
            )}
          </div>
        </div>

        <span className="text-[10px] font-mono text-brand-stone-dark">Sync: Auto-Active</span>
      </div>

      {/* 4. Drive Folders & Files Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {itemsList.map(item => (
          <div
            key={item.id}
            onClick={() => handleFolderClick(item)}
            className={`p-4 rounded-lg border border-premium bg-brand-warm transition-all flex flex-col justify-between h-[120px] ${
              item.type === "folder"
                ? "cursor-pointer hover:bg-brand-soft hover:shadow-premium-subtle"
                : ""
            }`}
          >
            <div className="flex justify-between items-start">
              <div className={`w-8 h-8 rounded flex items-center justify-center ${
                item.type === "folder" ? "bg-brand-sky/20 text-brand-blue-muted" : "bg-brand-cream text-brand-teal-soft"
              }`}>
                {item.type === "folder" ? <Folder className="w-4 h-4" /> : <File className="w-4 h-4" />}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteItem(item.id);
                }}
                className="p-1 text-brand-stone hover:text-brand-orange-muted rounded transition-colors"
              >
                <Trash className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <span className="text-xs font-semibold text-brand-navy line-clamp-1 block mb-1">
                {item.name}
              </span>
              <div className="flex justify-between text-[9px] font-mono text-brand-stone-dark uppercase">
                <span>{item.type === "folder" ? "Directory" : item.size || "102 KB"}</span>
                <span>{item.modified}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
