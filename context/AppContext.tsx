"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

export type Tab = "assets" | "hashtags" | "first-comment" | "schedule" | "branding";
export type PreviewDevice = "mobile" | "desktop";
export type ActivePanel = "ai-studio" | "drafts" | "templates" | null;
export type SocialPlatform = "facebook" | "instagram" | "tiktok";

export interface Asset {
  id: string;
  url: string;
  name: string;
}

export interface AIMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface PostData {
  caption: string;
  hashtags: string;
  assets: Asset[];
  scheduledDate?: Date;
}

interface AppContextType {
  // Theme
  isDark: boolean;
  toggleTheme: () => void;

  // Post
  postData: PostData;
  setCaption: (v: string) => void;
  setHashtags: (v: string) => void;
  addAsset: (asset: Asset) => void;
  removeAsset: (id: string) => void;

  // UI state
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
  previewDevice: PreviewDevice;
  setPreviewDevice: (d: PreviewDevice) => void;
  activePanel: ActivePanel;
  setActivePanel: (p: ActivePanel) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;

  // Social platforms
  selectedPlatforms: SocialPlatform[];
  togglePlatform: (p: SocialPlatform) => void;

  // AI Studio
  aiMessages: AIMessage[];
  aiInput: string;
  setAiInput: (v: string) => void;
  sendAiMessage: (msg: string) => Promise<void>;
  isAiLoading: boolean;

  // Automation
  automationActive: boolean;
  toggleAutomation: () => void;

  // Drafts / version
  version: string;
  setVersion: (v: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const DEFAULT_CAPTION = `Minimal pieces. Maximum presence. ✨
Designed for slow mornings, city evenings, and everything in between.
Our new summer collection blends effortless comfort with timeless silhouettes made to elevate your everyday style.`;

const DEFAULT_HASHTAGS = `#summerstyle #minimalfashion #luxuryaesthetic #neutralstyle #fashionreel
#modernwardrobe #streetstyle #everydayluxury #styleinspo #ootd`;

const DEFAULT_ASSETS: Asset[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80",
    name: "White linen set",
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [postData, setPostData] = useState<PostData>({
    caption: DEFAULT_CAPTION,
    hashtags: DEFAULT_HASHTAGS,
    assets: DEFAULT_ASSETS,
  });
  const [activeTab, setActiveTab] = useState<Tab>("assets");
  const [previewDevice, setPreviewDevice] = useState<PreviewDevice>("mobile");
  const [activePanel, setActivePanel] = useState<ActivePanel>("ai-studio");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>(["facebook", "instagram"]);
  const [aiMessages, setAiMessages] = useState<AIMessage[]>([
    {
      role: "assistant",
      content: `Perfect — I'll create a luxury-style reel concept inspired by your reference image.\n\n**Reel Hook**\n"Minimal style that speaks for itself."\n\n**Caption**\nMinimal pieces. Maximum presence. ✨\nDesigned for slow mornings, city evenings, and everything in between.\nOur new summer collection blends effortless comfort with timeless silhouettes made to elevate your everyday style.\n\n**Suggested Hashtags**\n#SummerStyle #MinimalFashion #LuxuryAesthetic #NeutralBrand #FashionReel #ModernWardrobe #StreetStyle #EverydayLuxury #StyleInspo #OOTD\n\n**Recommended CTA**\n"Which look is your favorite?"`,
      timestamp: new Date(),
    },
  ]);
  const [aiInput, setAiInput] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [automationActive, setAutomationActive] = useState(true);
  const [version, setVersion] = useState("Version 2");

  const toggleTheme = () => {
    setIsDark((d) => {
      const next = !d;
      if (next) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
      return next;
    });
  };

  const setCaption = (v: string) => setPostData((p) => ({ ...p, caption: v }));
  const setHashtags = (v: string) => setPostData((p) => ({ ...p, hashtags: v }));
  const addAsset = (asset: Asset) =>
    setPostData((p) => ({ ...p, assets: [...p.assets, asset] }));
  const removeAsset = (id: string) =>
    setPostData((p) => ({ ...p, assets: p.assets.filter((a) => a.id !== id) }));

  const togglePlatform = (p: SocialPlatform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const sendAiMessage = useCallback(
    async (msg: string) => {
      if (!msg.trim()) return;
      const userMsg: AIMessage = { role: "user", content: msg, timestamp: new Date() };
      setAiMessages((prev) => [...prev, userMsg]);
      setAiInput("");
      setIsAiLoading(true);

      try {
        const res = await fetch("/api/ai-studio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: msg,
            postCaption: postData.caption,
            hashtags: postData.hashtags,
            history: aiMessages.map((m) => ({ role: m.role, content: m.content })),
          }),
        });
        const data = await res.json();
        setAiMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, timestamp: new Date() },
        ]);
      } catch {
        setAiMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, I couldn't process that. Please try again.",
            timestamp: new Date(),
          },
        ]);
      } finally {
        setIsAiLoading(false);
      }
    },
    [postData, aiMessages]
  );

  return (
    <AppContext.Provider
      value={{
        isDark, toggleTheme,
        postData, setCaption, setHashtags, addAsset, removeAsset,
        activeTab, setActiveTab,
        previewDevice, setPreviewDevice,
        activePanel, setActivePanel,
        sidebarOpen, setSidebarOpen,
        selectedPlatforms, togglePlatform,
        aiMessages, aiInput, setAiInput, sendAiMessage, isAiLoading,
        automationActive, toggleAutomation: () => setAutomationActive((v) => !v),
        version, setVersion,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
