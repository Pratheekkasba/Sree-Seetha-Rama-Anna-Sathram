import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Send, X } from "lucide-react";

type ChatMessage = {
  id: string;
  role: "system" | "user" | "assistant";
  content: string;
};

const WEBHOOK_URL = "https://n8n-xrhm.onrender.com/webhook/AIChatbot";

const DEFAULT_FAQ = [
  "How can I donate?",
  "Where are you located?",
  "How do I volunteer?",
  "What is Annadanaam?",
];

const ChatbotWidget = () => {
  const STORAGE_KEY = "ssras-chat-state-v1";
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: "Hi! I’m here to help. What’s your name?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const faqs = useMemo(() => DEFAULT_FAQ, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  // Persist minimal state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name }));
    } catch {}
  }, [name]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.name) setName(parsed.name);
      }
    } catch {}
  }, []);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    // first time capture name if not set
    if (!name) {
      setName(trimmed.split(" ")[0]);
      const greet: ChatMessage = { id: crypto.randomUUID(), role: "assistant", content: `Nice to meet you, ${trimmed.split(" ")[0]}! How can I help you today?` };
      setMessages((m) => [...m, greet]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message: trimmed }),
      });
      let reply = "Thanks! We'll get back to you.";
      if (res.ok) {
        const data = await res.json().catch(() => null);
        reply = (data?.reply || data?.message || data?.text || reply) as string;
      } else {
        reply = `Sorry, there was an issue (${res.status}).`;
      }
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const botMsg: ChatMessage = { id: crypto.randomUUID(), role: "assistant", content: reply };
        setMessages((m) => [...m, botMsg]);
      }, 350);
    } catch {
      const botMsg: ChatMessage = { id: crypto.randomUUID(), role: "assistant", content: "Network error. Please try again." };
      setMessages((m) => [...m, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const onEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <div className="fixed z-[120] bottom-6 right-6">
      {!open && (
        <button
          aria-label="Open chat"
          title="Chat with us"
          onClick={() => setOpen(true)}
          className="rounded-full w-14 h-14 flex items-center justify-center shadow-deep"
          style={{ background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--spiritual-gold)))" }}
        >
          <Heart className="h-6 w-6 text-primary-foreground" fill="currentColor" />
        </button>
      )}

      {open && (
        <div className="w-[320px] sm:w-[360px] bg-card/95 backdrop-blur-md border border-border rounded-2xl shadow-deep overflow-hidden">
          <div className="px-4 py-3 flex items-center justify-between text-primary-foreground" style={{ background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--spiritual-gold)))" }}>
            <div className="font-semibold inline-flex items-center gap-2">
              <Heart className="h-4 w-4" />
              {name ? `Hello, ${name}` : "Chat with us"}
            </div>
            <button aria-label="Close chat" onClick={() => setOpen(false)} className="p-1 rounded hover:bg-white/10">
              <X className="h-4 w-4" />
            </button>
          </div>

          {!name && (
            <div className="p-3 bg-background border-b border-border text-sm text-muted-foreground">Tell me your name to get started.</div>
          )}

          <div ref={scrollRef} className="max-h-[360px] overflow-auto p-3 space-y-3 bg-background">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`rounded-2xl px-3 py-2 max-w-[80%] ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:0.1s]" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:0.2s]" />
              </div>
            )}
          </div>

          {!!faqs.length && (
            <div className="px-3 pb-2 grid grid-cols-2 gap-2 bg-background">
              {faqs.map((q, i) => (
                <button key={i} onClick={() => send(q)} className="text-xs text-foreground/80 border border-border rounded-full px-3 py-1 hover:bg-muted">
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="p-3 bg-card border-t border-border flex items-center gap-2">
            <div className="flex-1 flex items-center bg-background border border-border rounded-full pl-4 pr-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onEnter}
                placeholder={name ? "Type your message…" : "Type your name…"}
                className="flex-1 bg-transparent outline-none py-2"
              />
              <button
                aria-label="Send message"
                onClick={() => send(input)}
                disabled={loading}
                className="rounded-full p-2 text-primary-foreground"
                style={{ background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--spiritual-gold)))" }}
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;




