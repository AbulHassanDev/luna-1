"use client";
import { useApp } from "@/context/AppContext";
import { LayoutTemplate, X } from "lucide-react";

const TEMPLATES = [
  { id: "1", name: "Product Launch", emoji: "🚀", description: "Announce new products with impact", hashtags: "#newlaunch #product #brand" },
  { id: "2", name: "Behind the Scenes", emoji: "🎬", description: "Show your creative process", hashtags: "#bts #process #fashion" },
  { id: "3", name: "Style Guide", emoji: "✨", description: "Outfit inspiration content", hashtags: "#styleinspo #ootd #fashion" },
  { id: "4", name: "Flash Sale", emoji: "⚡", description: "Urgency-driven promotion", hashtags: "#sale #discount #limited" },
];

export default function TemplatesPanel() {
  const { setCaption, setHashtags, setActivePanel } = useApp();
  const TEMPLATE_CAPTIONS: Record<string, string> = {
    "1": "🚀 Something new is here! Introducing our latest addition to the collection.\nCrafted with precision. Designed with purpose.",
    "2": "🎬 A little peek behind the curtain... \nEvery piece starts as a vision, shaped by hands and heart.",
    "3": "✨ Your everyday, elevated. \nThe art of dressing well is in the details.",
    "4": "⚡ Flash Sale — 24 hours only!\nYour favorite pieces, now at their best price.",
  };
  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1a1a1a] rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <LayoutTemplate size={16} className="text-gray-600 dark:text-gray-400" />
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">Templates</span>
        </div>
        <button onClick={() => setActivePanel(null)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
          <X size={14} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 grid grid-cols-1 gap-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => { setCaption(TEMPLATE_CAPTIONS[t.id]); setHashtags(t.hashtags); }}
            className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-800 hover:border-green-200 dark:hover:border-green-800 hover:bg-green-50 dark:hover:bg-green-900/10 text-left transition-all"
          >
            <span className="text-2xl">{t.emoji}</span>
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{t.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t.description}</p>
              <p className="text-xs text-blue-500 dark:text-blue-400 mt-1">{t.hashtags}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
