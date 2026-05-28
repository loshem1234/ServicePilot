"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Zap, ArrowRight } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Quick-reply suggestions shown at the start and after certain responses
const QUICK_REPLIES = [
  "What services do you offer?",
  "How does it work?",
  "I need a handyman",
  "I manage rental properties",
  "I'm a local contractor",
];

// Links the assistant may suggest based on keywords in the reply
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
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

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
      const reply = data.message || data.error || "Sorry, something went wrong. Please try again.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I couldn't connect. Please try again or email us at hello@servicepilot.app",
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

  const handleQuickReply = (text: string) => {
    sendMessage(text);
  };

  const handleOpen = () => {
    setIsOpen(true);
    // Show greeting on first open
    if (messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          content:
            "Hi! I'm the ServicePilot assistant. I can help you find the right service, explain how things work, or point you in the right direction. What can I help you with?",
        },
      ]);
    }
  };

  const lastAssistantMessage = [...messages].reverse().find((m) => m.role === "assistant");
  const suggestedLink = lastAssistantMessage
    ? extractSuggestedLink(lastAssistantMessage.content)
    : null;

  return (
    <>
      {/* Chat window */}
      {isOpen && (
        <div
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm flex flex-col rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-slide-up"
          style={{ height: "min(520px, calc(100dvh - 120px))" }}
          role="dialog"
          aria-label="ServicePilot chat assistant"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#0a1628] shrink-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0ea5e9]">
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm leading-tight">ServicePilot</p>
              <p className="text-[#0ea5e9] text-xs">Assistant</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#0ea5e9] text-white rounded-br-sm"
                      : "bg-white text-[#1e293b] border border-slate-200 rounded-bl-sm shadow-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 shadow-sm">
                  <Loader2 className="w-4 h-4 text-[#0ea5e9] animate-spin" />
                </div>
              </div>
            )}

            {/* Suggested link button after assistant reply */}
            {suggestedLink && !isLoading && (
              <div className="flex justify-start">
                <a
                  href={suggestedLink.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0ea5e9] bg-[#0ea5e9]/10 border border-[#0ea5e9]/25 px-3 py-1.5 rounded-xl hover:bg-[#0ea5e9]/20 transition-colors"
                >
                  {suggestedLink.label}
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            )}

            {/* Quick replies — shown only at the start */}
            {showQuickReplies && messages.length <= 1 && !isLoading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-[#0a1628] hover:border-[#0ea5e9] hover:text-[#0ea5e9] transition-colors shadow-sm"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3 py-3 bg-white border-t border-slate-200 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything…"
              className="flex-1 px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/40 focus:border-[#0ea5e9] transition-colors"
              disabled={isLoading}
              aria-label="Chat message input"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#0ea5e9] text-white hover:bg-[#0284c7] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating chat bubble trigger */}
      <button
        onClick={isOpen ? () => setIsOpen(false) : handleOpen}
        className={`fixed bottom-5 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl transition-all duration-200 ${
          isOpen
            ? "bg-slate-700 hover:bg-slate-600 text-white"
            : "bg-[#0a1628] hover:bg-[#162d58] text-white shadow-[#0ea5e9]/20"
        }`}
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4" />
            <span className="text-sm font-semibold">Close</span>
          </>
        ) : (
          <>
            <MessageCircle className="w-4 h-4 text-[#0ea5e9]" />
            <span className="text-sm font-semibold">Ask a Question</span>
          </>
        )}
      </button>
    </>
  );
}
