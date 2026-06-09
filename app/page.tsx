"use client";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import CreateEditor from "@/components/CreateEditor";
import PostPreview from "@/components/PostPreview";
import AIStudioPanel from "@/components/AIStudioPanel";
import DraftsPanel from "@/components/DraftsPanel";
import TemplatesPanel from "@/components/TemplatesPanel";
import PanelTabs from "@/components/PanelTabs";
import { useApp } from "@/context/AppContext";
import { Calendar, FileText, LayoutTemplate } from "lucide-react";
import { cn } from "@/lib/utils";

function RightPanel() {
  const { activePanel } = useApp();
  if (!activePanel) return null;
  if (activePanel === "ai-studio") return <AIStudioPanel />;
  if (activePanel === "drafts") return <DraftsPanel />;
  if (activePanel === "templates") return <TemplatesPanel />;
  return null;
}

export default function Home() {
  const { activePanel } = useApp();
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-[#0f0f0f]">
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 ml-14">
        <TopBar />

        {/* Page */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Page header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Create</h1>
              <div className="hidden sm:flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
                <span className="flex items-center gap-1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-3.5 h-3.5">
                    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  Saved 32 min ago
                </span>
                <button className="flex items-center gap-1 hover:text-gray-600 dark:hover:text-gray-300">
                  <Calendar size={13} />
                  Calendar
                </button>
              </div>
            </div>
            <PanelTabs />
          </div>

          {/* Grid */}
          <div
            className={cn(
              "flex-1 overflow-hidden px-4 sm:px-6 pb-4 grid gap-4",
              activePanel
                ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                : "grid-cols-1 md:grid-cols-2"
            )}
          >
            {/* Editor */}
            <div className="min-h-0 overflow-hidden">
              <CreateEditor />
            </div>

            {/* Preview */}
            <div className={cn("min-h-0 overflow-hidden", activePanel && "hidden xl:block")}>
              <PostPreview />
            </div>

            {/* Right panel */}
            {activePanel && (
              <div className="min-h-0 overflow-hidden col-span-1 md:col-span-1">
                <RightPanel />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
