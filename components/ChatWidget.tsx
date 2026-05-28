"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Loader2, Zap, ArrowRight, ChevronDown } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_REPLIES = [
  "What services do you offer?",
  "How does it work?",
  "I need a repair done",
  "I manage rental properties",
  "I'm a local contractor",
];

// Proactive greeting shown in the teaser bubble before the chat is opened
const TEASER_MESSAGE =
  "Hey! Got a home project in mind? I can help figure out what you need and point you in the right direction. 👋";

// Opening message inside the chat window
const GREETING_MESSAGE =
  "Hi there! I'm the ServicePilot assistant. Whether you need a repair, a renovation, or a rental turnover — I can help you figure out next steps. What's going on?";

function extractSuggestedLink(text: string): { label: string; href: string } | null {
  const lower = text.toLowerCase();
  if (lower.includes("/request") || lower.includes("submit a request") || lower.includes("request service"))
    return { label: "Submit a Request", href: "/request" };
  if (lower.includes("/providers") || lower.includes("join the network") || lower.includes("join as a provider"))
    return { label: "Join as a Provider", href: "/providers" };
  if (lower.includes("/property-managers") || lower.includes("property manager"))
    return { label: "For Property Managers", href: "/property-managers" };
  if (lower.includes("/services") || lower.includes("browse our services"))
    return { label: "View All Services", href: "/services" };
  return null;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [teaserDismissed, setTeaserDismissed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Show the teaser bubble after 4 seconds (only once per session)
  useEffect(() => {
    const dismissed = sessionStorage.getItem("sp_chat_dismissed");
    if (dismissed) return;

    const timer = setTimeout(() => {
      setShowTeaser(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const openChat = () => {
    setShowTeaser(false);
    setIsOpen(true);
    if (messages.length === 0) {
      setMessages([{ role: "assistant", content: GREETING_MESSAGE }]);
    }
  };

  const dismissTeaser = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowTeaser(false);
    setTeaserDismissed(true);
    sessionStorage.setItem("sp_chat_dismissed", "1");
  };

  const closeChat = () => setIsOpen(false);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: text.trim() };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);
    setShowQuickReplies(false);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await res.json();
      const reply =
        data.message || data.error || "Sorry, something went wrong. Please try again.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't connect. You can also reach us at hello@servicepilot.app",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const lastAssistantMessage = [...messages].reverse().find((m) => m.role === "assistant");
  const suggestedLink = lastAssistantMessage
    ? extractSuggestedLink(lastAssistantMessage.content)
    : null;

  return (
    <>
      {/* ── TEASER BUBBLE ── */}
      {showTeaser && !isOpen && !teaserDismissed && (
        <div
          className="fixed bottom-24 right-4 sm:right-6 z-50 max-w-[280px] animate-slide-up cursor-pointer"
          onClick={openChat}
          role="button"
          aria-label="Open chat assistant"
        >
          <div className="relative bg-[#0a1628] text-white rounded-2xl rounded-br-sm px-4 py-3.5 shadow-2xl border border-white/10">
            {/* Dismiss button */}
            <button
              onClick={dismissTeaser}
              className="absolute top-2 right-2 p-0.5 text-slate-400 hover:text-white transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Avatar + name */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#0ea5e9] shrink-0">
                <Zap className="w-3 h-3 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xs font-semibold text-[#38bdf8]">ServicePilot</span>
              <span className="ml-auto w-2 h-2 rounded-full bg-green-400 shrink-0" aria-hidden="true" />
            </div>

            <p className="text-sm leading-relaxed pr-4">{TEASER_MESSAGE}</p>

            <p className="mt-2 text-xs text-[#0ea5e9] font-medium">
              Tap to reply →
            </p>

            {/* Tail */}
            <div
              className="absolute -bottom-2 right-4 w-4 h-4 bg-[#0a1628] border-r border-b border-white/10 rotate-45"
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      {/* ── CHAT WINDOW ── */}
      {isOpen && (
        <div
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm flex flex-col rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-slide-up bg-white"
          style={{ height: "min(540px, calc(100dvh - 110px))" }}
          role="dialog"
          aria-label="ServicePilot chat assistant"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#0a1628] shrink-0">
            <div className="relative">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#0ea5e9] shadow-md">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              {/* Online dot */}
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#0a1628]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm leading-tight">ServicePilot</p>
              <p className="text-green-400 text-xs">Online now</p>
            </div>
            <button
              onClick={closeChat}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Minimize chat"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {/* Assistant avatar on first message in a run */}
                {msg.role === "assistant" && (
                  <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#0ea5e9] shrink-0 mb-0.5">
                    <Zap className="w-3 h-3 text-white" strokeWidth={2.5} />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#0ea5e9] text-white rounded-br-sm"
                      : "bg-white text-[#1e293b] border border-slate-200 rounded-bl-sm shadow-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#0ea5e9] shrink-0">
                  <Zap className="w-3 h-3 text-white" strokeWidth={2.5} />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                  <div className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            {/* Contextual CTA link after assistant reply */}
            {suggestedLink && !isLoading && (
              <div className="flex justify-start pl-8">
                <a
                  href={suggestedLink.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0ea5e9] bg-[#0ea5e9]/10 border border-[#0ea5e9]/25 px-3 py-1.5 rounded-xl hover:bg-[#0ea5e9]/20 transition-colors"
                >
                  {suggestedLink.label}
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            )}

            {/* Quick replies — shown at the start */}
            {showQuickReplies && messages.length <= 1 && !isLoading && (
              <div className="flex flex-wrap gap-2 pl-8 pt-1">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => sendMessage(reply)}
                    className="text-xs px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-[#0a1628] hover:border-[#0ea5e9] hover:text-[#0ea5e9] transition-colors shadow-sm"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3 py-3 bg-white border-t border-slate-200 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/40 focus:border-[#0ea5e9] transition-colors"
              disabled={isLoading}
              aria-label="Type your message"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0ea5e9] text-white hover:bg-[#0284c7] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0 shadow-md shadow-sky-500/20"
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </form>
        </div>
      )}

      {/* ── CHAT BUBBLE TRIGGER ── */}
      <button
        onClick={isOpen ? closeChat : openChat}
        className={`fixed bottom-5 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border transition-all duration-200 ${
          isOpen
            ? "bg-[#0a1628] border-white/10 text-slate-300 hover:text-white"
            : "bg-[#0a1628] border-white/10 text-white hover:bg-[#162d58]"
        }`}
        aria-label={isOpen ? "Close chat" : "Chat with us"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <>
            <ChevronDown className="w-4 h-4" />
            <span className="text-sm font-semibold">Close</span>
          </>
        ) : (
          <>
            <span className="relative flex">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-[#0ea5e9] opacity-60 top-0 left-0" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ea5e9]" />
            </span>
            <span className="text-sm font-semibold">Ask a Question</span>
          </>
        )}
      </button>
    </>
  );
}
