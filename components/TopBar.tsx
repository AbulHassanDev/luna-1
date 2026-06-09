"use client";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Menu, Moon, Sun, Bell, ChevronDown, Circle } from "lucide-react";

const SocialIcon = ({ platform }: { platform: string }) => {
  const icons: Record<string, React.ReactNode> = {
    facebook: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-blue-600">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-pink-600">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
    tiktok: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-900 dark:text-white">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.32a8.16 8.16 0 004.77 1.52V7.39a4.85 4.85 0 01-1-.7z"/>
      </svg>
    ),
  };
  return <>{icons[platform]}</>;
};

export default function TopBar() {
  const { isDark, toggleTheme, automationActive, toggleAutomation, setSidebarOpen } = useApp();

  return (
    <header className="h-14 bg-white dark:bg-[#1a1a1a] border-b border-gray-100 dark:border-gray-800 flex items-center px-4 gap-3 sticky top-0 z-30">
      {/* Mobile menu */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <Menu size={20} className="text-gray-600 dark:text-gray-400" />
      </button>

      {/* Brand selector */}
      <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
        <div className="w-6 h-6 rounded bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
          L
        </div>
        <span className="text-sm font-medium text-gray-800 dark:text-gray-200 hidden sm:block">Luna Wear</span>
        <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
      </div>

      {/* Social icons */}
      <div className="flex items-center gap-1.5">
        {["facebook", "instagram", "tiktok"].map((p) => (
          <div key={p} className="w-7 h-7 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
            <SocialIcon platform={p} />
          </div>
        ))}
      </div>

      <div className="flex-1" />

      {/* Automation status */}
      <button
        onClick={toggleAutomation}
        className={cn(
          "hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors",
          automationActive
            ? "border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400"
            : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
        )}
      >
        <Circle
          size={8}
          className={cn(automationActive ? "fill-green-500 text-green-500" : "fill-gray-400 text-gray-400")}
        />
        Automation {automationActive ? "Active" : "Paused"}
      </button>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
      >
        {isDark ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} className="text-gray-600" />}
      </button>

      {/* Notifications */}
      <button className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center relative">
        <Bell size={16} className="text-gray-600 dark:text-gray-400" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-full overflow-hidden cursor-pointer ring-2 ring-gray-200 dark:ring-gray-700">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
          alt="User"
          className="w-full h-full object-cover"
        />
      </div>
    </header>
  );
}
