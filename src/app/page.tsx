"use client";

import React, { useState } from "react";
import { WorkspaceProvider } from "@/context/WorkspaceContext";
import LandingPage from "@/components/LandingPage";
import CinematicLoader from "@/components/CinematicLoader";
import WorkspaceShell from "@/components/WorkspaceShell";
import CommandPalette from "@/components/CommandPalette";
import { AnimatePresence } from "framer-motion";

function AppContent() {
  // Application progression flow states
  const [appState, setAppState] = useState<"landing" | "loading" | "workspace">("landing");

  return (
    <>
      <AnimatePresence mode="wait">
        {appState === "landing" && (
          <LandingPage key="landing" onEnterWorkspace={() => setAppState("loading")} />
        )}
        {appState === "loading" && (
          <CinematicLoader key="loading" onComplete={() => setAppState("workspace")} />
        )}
        {appState === "workspace" && (
          <WorkspaceShell key="workspace" />
        )}
      </AnimatePresence>
      {/* Global Raycast Menu */}
      <CommandPalette />
    </>
  );
}

export default function Home() {
  return (
    <WorkspaceProvider>
      <AppContent />
    </WorkspaceProvider>
  );
}
