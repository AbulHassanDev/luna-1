"use client";
import { useApp } from "@/context/AppContext";
import { FileText, Plus, X } from "lucide-react";

const SAMPLE_DRAFTS = [
  { id: "1", title: "Summer Collection Launch", preview: "Minimal pieces. Maximum presence...", date: "Today 2:30 PM" },
  { id: "2", title: "Weekend Styling Tips", preview: "Elevate your weekend look with...", date: "Yesterday" },
  { id: "3", title: "New Arrivals Announcement", preview: "Introducing our latest pieces...", date: "Jun 7" },
];

export default function DraftsPanel() {
  const { setCaption, setActivePanel } = useApp();
  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1a1a1a] rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-gray-600 dark:text-gray-400" />
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">Drafts</span>
          <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">{SAMPLE_DRAFTS.length}</span>
        </div>
        <button onClick={() => setActivePanel(null)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
          <X size={14} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {SAMPLE_DRAFTS.map((d) => (
          <div
            key={d.id}
            onClick={() => setCaption(d.preview + " ✨")}
            className="p-3 rounded-lg border border-gray-100 dark:border-gray-800 hover:border-green-200 dark:hover:border-green-800 cursor-pointer hover:bg-green-50 dark:hover:bg-green-900/10 transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{d.title}</p>
              <span className="text-xs text-gray-400 whitespace-nowrap">{d.date}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{d.preview}</p>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-gray-100 dark:border-gray-800">
        <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 text-sm text-gray-400 dark:text-gray-500 hover:border-green-400 dark:hover:border-green-600 hover:text-green-600 dark:hover:text-green-400 transition-all">
          <Plus size={14} /> New Draft
        </button>
      </div>
    </div>
  );
}
