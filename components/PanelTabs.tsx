"use client";
import { useApp, type ActivePanel } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Sparkles, FileText, LayoutTemplate, X } from "lucide-react";

const PANELS: { id: ActivePanel; label: string; icon: React.ElementType }[] = [
  { id: "ai-studio", label: "AI Studio", icon: Sparkles },
  { id: "drafts", label: "Drafts", icon: FileText },
  { id: "templates", label: "Templates", icon: LayoutTemplate },
];

export default function PanelTabs() {
  const { activePanel, setActivePanel } = useApp();

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {PANELS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActivePanel(activePanel === id ? null : id)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all border",
            activePanel === id
              ? "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700 shadow-sm"
              : "bg-transparent text-gray-500 dark:text-gray-400 border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:bg-white dark:hover:bg-gray-800"
          )}
        >
          <Icon size={13} />
          {label}
          {activePanel === id && (
            <span
              onClick={(e) => { e.stopPropagation(); setActivePanel(null); }}
              className="ml-0.5 hover:text-gray-600"
            >
              <X size={12} />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
