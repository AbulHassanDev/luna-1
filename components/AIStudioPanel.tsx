"use client";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { useRef, useEffect, useState } from "react";
import { Send, ThumbsUp, ThumbsDown, Copy, RefreshCw, Mic, Paperclip, Sparkles, X } from "lucide-react";

function formatMessage(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return <p key={i} className="font-semibold text-gray-900 dark:text-gray-100 mt-2 first:mt-0">{line.replace(/\*\*/g, "")}</p>;
    }
    if (line.match(/^\*\*.*\*\*/)) {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={i} className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          {parts.map((part, j) =>
            part.startsWith("**") ? <strong key={j}>{part.replace(/\*\*/g, "")}</strong> : part
          )}
        </p>
      );
    }
    if (line.trim() === "") return <div key={i} className="h-1" />;
    return <p key={i} className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{line}</p>;
  });
}

export default function AIStudioPanel() {
  const { aiMessages, aiInput, setAiInput, sendAiMessage, isAiLoading, setActivePanel } = useApp();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [aiMessages, isAiLoading]);

  const handleSend = () => {
    if (aiInput.trim() && !isAiLoading) sendAiMessage(aiInput);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(idx);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const QUICK_PROMPTS = [
    "Write a reel hook",
    "Suggest 5 captions",
    "Optimize hashtags",
    "Add a CTA",
  ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1a1a1a] rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
            <span className="text-sm">🐱</span>
          </div>
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">AI Studio</span>
        </div>
        <button
          onClick={() => setActivePanel(null)}
          className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <X size={14} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {aiMessages.map((msg, idx) => (
          <div key={idx} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
            {msg.role === "assistant" && (
              <div className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0 mr-2 mt-0.5">
                <span className="text-xs">🐱</span>
              </div>
            )}
            <div
              className={cn(
                "max-w-[85%] rounded-xl px-3 py-2.5",
                msg.role === "user"
                  ? "bg-green-600 text-white text-sm"
                  : "bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
              )}
            >
              {msg.role === "assistant" ? (
                <div className="space-y-0.5">{formatMessage(msg.content)}</div>
              ) : (
                <p className="text-sm">{msg.content}</p>
              )}

              {msg.role === "assistant" && (
                <div className="flex items-center gap-1 mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => copyToClipboard(msg.content, idx)}
                    className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    title="Copy"
                  >
                    <Copy size={12} />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600">
                    <RefreshCw size={12} />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-green-600">
                    <ThumbsUp size={12} />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-red-500">
                    <ThumbsDown size={12} />
                  </button>
                  {copiedId === idx && (
                    <span className="text-xs text-green-600 dark:text-green-400 ml-1">Copied!</span>
                  )}

                  <button
                    onClick={() => {
                      const lines = msg.content.split("\n");
                      const captionStart = lines.findIndex(l => l.includes("Caption"));
                      if (captionStart !== -1) {
                        // Use this suggestion in editor
                      }
                    }}
                    className="ml-auto px-2.5 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded-lg font-medium"
                  >
                    Use This
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isAiLoading && (
          <div className="flex items-start gap-2">
            <div className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
              <span className="text-xs">🐱</span>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl px-3 py-2.5 flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-t border-gray-50 dark:border-gray-800/50">
        {QUICK_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => sendAiMessage(p)}
            className="whitespace-nowrap px-2.5 py-1 rounded-full bg-gray-50 dark:bg-gray-800 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 flex items-center gap-1"
          >
            <Sparkles size={10} className="text-green-500" />
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-3 pb-3">
        <div className="flex items-end gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl px-3 py-2 border border-gray-200 dark:border-gray-700 focus-within:border-green-500 dark:focus-within:border-green-500 transition-colors">
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 pb-0.5">
            <Paperclip size={16} />
          </button>
          <textarea
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            rows={1}
            className="flex-1 bg-transparent text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none resize-none min-h-[24px] max-h-[80px]"
          />
          <div className="flex items-center gap-1 pb-0.5">
            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <Mic size={16} />
            </button>
            <button
              onClick={handleSend}
              disabled={!aiInput.trim() || isAiLoading}
              className={cn(
                "w-7 h-7 rounded-lg flex items-center justify-center transition-all",
                aiInput.trim() && !isAiLoading
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
              )}
            >
              <Send size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
