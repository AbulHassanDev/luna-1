"use client";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import {
  Paperclip, Sparkles, Plus, X, ChevronDown,
  Hash, MessageCircle, Calendar, Palette, Image
} from "lucide-react";

const TABS = [
  { id: "assets" as const, label: "Assets", icon: Image },
  { id: "hashtags" as const, label: "Hashtags", icon: Hash },
  { id: "first-comment" as const, label: "Firs Comment", icon: MessageCircle },
  { id: "schedule" as const, label: "Schedule", icon: Calendar },
  { id: "branding" as const, label: "Branding", icon: Palette },
];

export default function CreateEditor() {
  const {
    postData, setCaption, setHashtags, addAsset, removeAsset,
    activeTab, setActiveTab, version, setVersion, sendAiMessage, setAiInput
  } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [versionOpen, setVersionOpen] = useState(false);

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      addAsset({ id: Date.now().toString(), url, name: file.name });
    });
  };

  const handleImprove = async () => {
    const prompt = `Please improve this caption for maximum engagement:\n\n${postData.caption}\n\nHashtags: ${postData.hashtags}`;
    setAiInput(prompt);
    await sendAiMessage(prompt);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1a1a1a] rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="relative">
          <button
            onClick={() => setVersionOpen(!versionOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {version}
            <ChevronDown size={14} className="text-gray-400" />
          </button>
          {versionOpen && (
            <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 py-1 z-10 min-w-[130px]">
              {["Version 1", "Version 2", "Version 3"].map((v) => (
                <button
                  key={v}
                  onClick={() => { setVersion(v); setVersionOpen(false); }}
                  className={cn(
                    "w-full px-3 py-1.5 text-sm text-left hover:bg-gray-50 dark:hover:bg-gray-700",
                    v === version ? "text-green-600 dark:text-green-400 font-medium" : "text-gray-700 dark:text-gray-300"
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Caption textarea */}
      <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto">
        <textarea
          value={postData.caption}
          onChange={(e) => setCaption(e.target.value)}
          className="w-full h-28 resize-none bg-transparent text-sm text-gray-800 dark:text-gray-200 leading-relaxed focus:outline-none placeholder:text-gray-400"
          placeholder="Write your caption here..."
        />

        {/* Hashtags */}
        <textarea
          value={postData.hashtags}
          onChange={(e) => setHashtags(e.target.value)}
          className="w-full h-14 resize-none bg-transparent text-sm text-blue-500 dark:text-blue-400 leading-relaxed focus:outline-none placeholder:text-gray-400"
          placeholder="#hashtag1 #hashtag2..."
        />

        {/* Actions row */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm border border-gray-200 dark:border-gray-700"
          >
            <Paperclip size={14} />
            <span>Attach</span>
          </button>
          <input ref={fileRef} type="file" multiple accept="image/*,video/*" className="hidden" onChange={(e) => handleFileUpload(e.target.files)} />

          <button
            onClick={handleImprove}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium ml-auto"
          >
            <Sparkles size={14} />
            Improve
          </button>
        </div>

        {/* Publish to */}
        <div className="flex items-center gap-2 py-2 border-t border-gray-100 dark:border-gray-800">
          <span className="text-sm text-gray-400 dark:text-gray-500 flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
            Publish to
          </span>
          <div className="flex items-center gap-1.5 ml-auto">
            {[
              { icon: "fb", color: "bg-blue-600", label: "Facebook" },
              { icon: "ig", color: "bg-gradient-to-br from-pink-500 to-orange-400", label: "Instagram" },
            ].map((p) => (
              <div key={p.icon} className={cn("w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer", p.color)}>
                {p.icon === "fb" ? "f" : "📷"}
              </div>
            ))}
            <button className="w-6 h-6 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center hover:border-green-500 dark:hover:border-green-400">
              <Plus size={12} className="text-gray-400 dark:text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-100 dark:border-gray-800">
        <div className="flex overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors",
                activeTab === id
                  ? "text-gray-900 dark:text-gray-100 border-b-2 border-green-600"
                  : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
              )}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-4">
          {activeTab === "assets" && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assets</span>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 hover:text-green-700 font-medium"
                >
                  <Plus size={12} />
                  Add asset
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {postData.assets.map((asset) => (
                  <div key={asset.id} className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 group">
                    <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                    <button
                      onClick={() => removeAsset(asset.id)}
                      className="absolute top-0.5 right-0.5 w-4 h-4 bg-gray-900/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={9} className="text-white" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-16 h-16 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 flex items-center justify-center hover:border-green-400 dark:hover:border-green-600 transition-colors"
                >
                  <Plus size={20} className="text-gray-300 dark:text-gray-600" />
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">Drop files anywhere on the page – they land here. Paste images too.</p>
            </div>
          )}

          {activeTab === "hashtags" && (
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Manage hashtag sets for quick insertion.</p>
              <div className="flex flex-wrap gap-1.5">
                {postData.hashtags.replace(/\n/g, " ").split(" ").filter(Boolean).map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          )}

          {activeTab === "schedule" && (
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Choose when to publish this post.</p>
              <input
                type="datetime-local"
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-green-500"
              />
            </div>
          )}

          {activeTab === "branding" && (
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Configure brand colors, fonts, and templates.
            </div>
          )}

          {activeTab === "first-comment" && (
            <textarea
              placeholder="Write a first comment to boost engagement..."
              className="w-full h-16 text-sm bg-transparent text-gray-700 dark:text-gray-300 focus:outline-none placeholder:text-gray-400 resize-none"
            />
          )}
        </div>
      </div>
    </div>
  );
}
