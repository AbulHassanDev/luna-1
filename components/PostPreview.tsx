"use client";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Monitor, Smartphone, Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";

export default function PostPreview() {
  const { postData, previewDevice, setPreviewDevice } = useApp();

  const firstAsset = postData.assets[0];
  const captionText = postData.caption;
  const hashtagText = postData.hashtags;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1a1a1a] rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">Post Preview</span>
        <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setPreviewDevice("mobile")}
            className={cn(
              "p-1.5 rounded-md transition-all",
              previewDevice === "mobile"
                ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-gray-100"
                : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            )}
          >
            <Smartphone size={15} />
          </button>
          <button
            onClick={() => setPreviewDevice("desktop")}
            className={cn(
              "p-1.5 rounded-md transition-all",
              previewDevice === "desktop"
                ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-gray-100"
                : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            )}
          >
            <Monitor size={15} />
          </button>
        </div>
      </div>

      {/* Preview content */}
      <div className="flex-1 overflow-y-auto p-4 flex items-start justify-center">
        <div
          className={cn(
            "bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 transition-all duration-300",
            previewDevice === "mobile" ? "w-full max-w-[320px]" : "w-full"
          )}
        >
          {/* Post header */}
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 flex items-center justify-center text-white text-xs font-bold">L</div>
              <div>
                <p className="text-xs font-semibold text-gray-900 dark:text-gray-100">Luna_wear</p>
                {previewDevice === "desktop" && (
                  <p className="text-[10px] text-gray-400">Just now</p>
                )}
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal size={18} />
            </button>
          </div>

          {/* Post image */}
          <div className={cn("w-full overflow-hidden bg-gray-100 dark:bg-gray-800", previewDevice === "mobile" ? "aspect-square" : "aspect-[4/3]")}>
            {firstAsset ? (
              <img src={firstAsset.url} alt="Post" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300 dark:text-gray-600">
                <p className="text-sm">No image selected</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center px-3 py-2">
            <div className="flex items-center gap-3 flex-1">
              <button className="text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                <Heart size={20} />
              </button>
              <button className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors">
                <MessageCircle size={20} />
              </button>
              <button className="text-gray-700 dark:text-gray-300 hover:text-green-500 transition-colors">
                <Send size={20} />
              </button>
            </div>
            <button className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              <Bookmark size={20} />
            </button>
          </div>

          {/* Caption */}
          <div className="px-3 pb-3">
            <p className="text-xs text-gray-900 dark:text-gray-100 leading-relaxed line-clamp-3">
              <span className="font-semibold">Luna_wear </span>
              {captionText}
            </p>
            <p className="text-xs text-blue-500 dark:text-blue-400 mt-1 leading-relaxed line-clamp-2">
              {hashtagText}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
        <button className="flex-1 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Schedule
        </button>
        <button className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium text-white flex items-center justify-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          Publish Now
        </button>
      </div>
    </div>
  );
}
