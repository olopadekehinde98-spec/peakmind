"use client";

import { useState, useRef, useEffect, use } from "react";
import Link from "next/link";

const therapistNames: Record<string, { name: string; photo: string; title: string }> = {
  "dr-amara-osei":   { name: "Dr. Amara Osei",      photo: "AO", title: "Licensed Psychologist" },
  "marcus-chen":     { name: "Marcus Chen, LMFT",    photo: "MC", title: "Licensed Marriage & Family Therapist" },
  "dr-priya-nair":   { name: "Dr. Priya Nair",       photo: "PN", title: "Clinical Psychologist" },
  "jerome-okafor":   { name: "Jerome Okafor, LPC",   photo: "JO", title: "Licensed Professional Counselor" },
  "dr-saoirse-kelly":{ name: "Dr. Saoirse Kelly",    photo: "SK", title: "Licensed Psychologist" },
  "taylor-brooks":   { name: "Taylor Brooks, LCSW",  photo: "TB", title: "Licensed Clinical Social Worker" },
};

interface Message {
  id: string;
  from: "user" | "therapist";
  text: string;
  time: string;
}

const seedMessages: Message[] = [
  {
    id: "1", from: "therapist",
    text: "Hi! I've reviewed your intake responses. Before our session, is there anything specific you'd like to make sure we cover? No pressure — just want to make sure our time is well spent.",
    time: "Yesterday, 4:12 PM",
  },
  {
    id: "2", from: "user",
    text: "Yes — I've been struggling a lot with the feeling that I can't switch off. Even on weekends. My mind just keeps running through work scenarios.",
    time: "Yesterday, 6:38 PM",
  },
  {
    id: "3", from: "therapist",
    text: "That's really common in high-performance roles and there's a lot we can work with there. It often connects to how we've learned to measure our own worth. We'll dig into that. See you at our session!",
    time: "Yesterday, 7:02 PM",
  },
];

const therapistReplies = [
  "That makes a lot of sense. Can you tell me more about when that feeling first started?",
  "I hear you. That pattern is really worth exploring — it often has deeper roots than just 'being busy'.",
  "Thank you for sharing that. It takes courage to name these things. We'll work through it together.",
  "That's a really important insight. Hold onto that thought for our session — it's a great thread to pull.",
  "Noted. I'll make sure we create space for exactly that in our next session.",
];

function now() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export default function MessagesPage({ params }: { params: Promise<{ therapistId: string }> }) {
  const { therapistId } = use(params);
  const therapist = therapistNames[therapistId];

  const [messages, setMessages] = useState<Message[]>(seedMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const replyIdx = useRef(0);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function send() {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { id: Date.now().toString(), from: "user", text, time: `Today, ${now()}` };
    setMessages((p) => [...p, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        from: "therapist",
        text: therapistReplies[replyIdx.current % therapistReplies.length],
        time: `Today, ${now()}`,
      };
      replyIdx.current += 1;
      setMessages((p) => [...p, reply]);
    }, 1800 + Math.random() * 1200);
  }

  if (!therapist) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#71717a] mb-4">Conversation not found.</p>
          <Link href="/appointments" className="text-[#f59e0b]">← Back to Appointments</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      {/* Header */}
      <div className="border-b border-[#27272a] bg-[#18181b] px-4 py-3 flex items-center gap-4">
        <Link href="/appointments" className="text-[#71717a] hover:text-[#a1a1aa] text-sm">←</Link>
        <div className="h-9 w-9 rounded-xl bg-[#f59e0b22] text-[#f59e0b] text-sm font-bold flex items-center justify-center">
          {therapist.photo}
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight">{therapist.name}</p>
          <p className="text-xs text-[#71717a]">{therapist.title}</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
          <span className="text-xs text-[#71717a]">Secure & private</span>
        </div>
      </div>

      {/* Encryption notice */}
      <div className="bg-[#f59e0b08] border-b border-[#f59e0b22] px-4 py-2 text-center">
        <p className="text-xs text-[#a1a1aa]">🔒 Messages are end-to-end encrypted. Only you and your therapist can read them.</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"} gap-3`}>
            {m.from === "therapist" && (
              <div className="h-8 w-8 rounded-full bg-[#f59e0b22] text-[#f59e0b] text-xs font-bold flex items-center justify-center shrink-0 mt-1">
                {therapist.photo}
              </div>
            )}
            <div className={`max-w-[75%] ${m.from === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.from === "user"
                    ? "bg-[#f59e0b] text-black rounded-br-sm"
                    : "bg-[#27272a] text-[#fafafa] rounded-bl-sm"
                }`}
              >
                {m.text}
              </div>
              <p className="text-[10px] text-[#52525b] px-1">{m.time}</p>
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex justify-start gap-3">
            <div className="h-8 w-8 rounded-full bg-[#f59e0b22] text-[#f59e0b] text-xs font-bold flex items-center justify-center shrink-0">
              {therapist.photo}
            </div>
            <div className="bg-[#27272a] rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-[#71717a] animate-bounce [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#71717a] animate-bounce [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#71717a] animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-[#27272a] bg-[#18181b] px-4 py-3">
        <div className="flex items-end gap-3 max-w-3xl mx-auto">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }}}
            placeholder="Message your therapist..."
            rows={1}
            className="flex-1 rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm text-[#fafafa] placeholder-[#52525b] resize-none focus:border-[#f59e0b] focus:outline-none transition-colors max-h-32"
            style={{ overflowY: "auto" }}
          />
          <button
            onClick={send}
            disabled={!input.trim()}
            className="shrink-0 h-11 w-11 rounded-xl bg-[#f59e0b] flex items-center justify-center text-black text-lg hover:bg-[#fbbf24] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            ↑
          </button>
        </div>
        <p className="text-center text-[10px] text-[#3f3f46] mt-2">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
