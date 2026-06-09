"use client";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, PenLine, Image, Zap, Package, MessageSquare,
  RefreshCw, Settings, Layers, X
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: false },
  { icon: PenLine, label: "Create", active: true },
  { icon: Image, label: "Media", active: false },
  { icon: Zap, label: "Automations", active: false },
  { icon: Package, label: "Products", active: false },
  { icon: MessageSquare, label: "Inbox", active: false },
  { icon: RefreshCw, label: "Analytics", active: false },
  { icon: Layers, label: "Integrations", active: false },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useApp();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full z-50 bg-white dark:bg-[#1a1a1a] border-r border-gray-100 dark:border-gray-800",
          "flex flex-col items-center py-4 gap-1 transition-transform duration-300",
          "w-14 lg:w-14 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-3 relative">
          <span className="text-orange-500 font-bold text-sm">🐱</span>
          {sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute -right-8 top-0 lg:hidden p-1 bg-white dark:bg-gray-800 rounded-full shadow"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {navItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            title={label}
            className={cn(
              "w-9 h-9 rounded-lg flex items-center justify-center transition-all",
              active
                ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                : "text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-300"
            )}
          >
            <Icon size={18} />
          </button>
        ))}

        <div className="flex-1" />
        <button
          title="Settings"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-300"
        >
          <Settings size={18} />
        </button>
      </aside>
    </>
  );
}
