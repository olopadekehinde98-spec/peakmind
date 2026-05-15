"use client";

import { useState } from "react";
import Link from "next/link";

type Answer = string | string[];

interface Step {
  id: string;
  question: string;
  sub?: string;
  type: "single" | "multi" | "text";
  options?: { value: string; label: string; emoji: string }[];
  placeholder?: string;
}

const steps: Step[] = [
  {
    id: "role",
    question: "What best describes you?",
    sub: "We use this to match you with therapists who know your world.",
    type: "single",
    options: [
      { value: "founder", label: "Founder / Co-founder", emoji: "🚀" },
      { value: "creator", label: "Content Creator / Influencer", emoji: "🎥" },
      { value: "executive", label: "Exec / Senior Leader", emoji: "💼" },
      { value: "freelancer", label: "Freelancer / Solopreneur", emoji: "⚡" },
      { value: "other", label: "Other high-performer", emoji: "🏆" },
    ],
  },
  {
    id: "struggles",
    question: "What are you dealing with right now?",
    sub: "Select all that apply — no judgment.",
    type: "multi",
    options: [
      { value: "burnout", label: "Burnout / exhaustion", emoji: "🔥" },
      { value: "anxiety", label: "Anxiety / constant stress", emoji: "😰" },
      { value: "identity", label: "Identity tied to work", emoji: "🪞" },
      { value: "isolation", label: "Loneliness / isolation", emoji: "🏝️" },
      { value: "relationships", label: "Relationships suffering", emoji: "💔" },
      { value: "decision", label: "Decision fatigue", emoji: "🧠" },
    ],
  },
  {
    id: "tried",
    question: "Have you tried therapy before?",
    sub: "Helps us pitch the approach that makes sense for you.",
    type: "single",
    options: [
      { value: "no", label: "No, first time", emoji: "✨" },
      { value: "yes_ok", label: "Yes, it was okay", emoji: "👍" },
      { value: "yes_bad", label: "Yes, didn't relate to it", emoji: "👎" },
      { value: "yes_stopped", label: "Yes, stopped going", emoji: "🛑" },
    ],
  },
  {
    id: "format",
    question: "How do you want to work with your therapist?",
    sub: "Pick your preferred format.",
    type: "single",
    options: [
      { value: "video", label: "Video sessions", emoji: "📹" },
      { value: "text", label: "Text / async messaging", emoji: "💬" },
      { value: "phone", label: "Phone calls", emoji: "📞" },
      { value: "flexible", label: "Whatever fits my schedule", emoji: "🔄" },
    ],
  },
  {
    id: "goal",
    question: "What's the #1 thing you want from this?",
    sub: "Be honest — there are no wrong answers.",
    type: "text",
    placeholder:
      "e.g. Stop waking up at 3am panicking about my company. Actually enjoy what I've built.",
  },
];

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="w-full bg-[#27272a] rounded-full h-1 mb-8">
      <div
        className="bg-[#f59e0b] h-1 rounded-full transition-all duration-500"
        style={{ width: `${((current + 1) / total) * 100}%` }}
      />
    </div>
  );
}

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [done, setDone] = useState(false);

  const current = steps[step];

  function selectSingle(value: string) {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
  }

  function toggleMulti(value: string) {
    setAnswers((prev) => {
      const existing = (prev[current.id] as string[]) || [];
      return {
        ...prev,
        [current.id]: existing.includes(value)
          ? existing.filter((v) => v !== value)
          : [...existing, value],
      };
    });
  }

  function setText(value: string) {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
  }

  function canAdvance() {
    const ans = answers[current.id];
    if (current.type === "text") return typeof ans === "string" && ans.trim().length > 0;
    if (current.type === "multi") return Array.isArray(ans) && ans.length > 0;
    return Boolean(ans);
  }

  function next() {
    if (step < steps.length - 1) setStep((s) => s + 1);
    else setDone(true);
  }

  if (done) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="text-5xl mb-6">🎯</div>
          <h1 className="text-3xl font-bold mb-3">You're matched.</h1>
          <p className="text-[#a1a1aa] mb-8">
            Based on your answers, we've found therapists who specialize in exactly what you're
            dealing with. Browse your matches now.
          </p>
          <Link
            href="/therapists"
            className="inline-block rounded-xl bg-[#f59e0b] px-8 py-3.5 text-base font-semibold text-black hover:bg-[#fbbf24] transition-colors"
          >
            See My Matches →
          </Link>
          <p className="mt-4 text-xs text-[#52525b]">
            First session free · No commitment
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-start justify-center px-4 pt-16 pb-24">
      <div className="max-w-xl w-full">
        <ProgressBar current={step} total={steps.length} />

        <p className="text-xs text-[#71717a] mb-2">
          Step {step + 1} of {steps.length}
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{current.question}</h1>
        {current.sub && (
          <p className="text-sm text-[#a1a1aa] mb-8">{current.sub}</p>
        )}

        {current.type === "single" && current.options && (
          <div className="space-y-3">
            {current.options.map((opt) => {
              const selected = answers[current.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => selectSingle(opt.value)}
                  className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#f59e0b] bg-[#f59e0b12]"
                      : "border-[#27272a] bg-[#18181b] hover:border-[#3f3f46]"
                  }`}
                >
                  <span className="text-xl">{opt.emoji}</span>
                  <span className={`text-sm font-medium ${selected ? "text-[#fbbf24]" : ""}`}>
                    {opt.label}
                  </span>
                  {selected && (
                    <span className="ml-auto text-[#f59e0b] text-lg">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {current.type === "multi" && current.options && (
          <div className="grid grid-cols-2 gap-3">
            {current.options.map((opt) => {
              const selected = ((answers[current.id] as string[]) || []).includes(opt.value);
              return (
                <button
                  key={opt.value}
                  onClick={() => toggleMulti(opt.value)}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#f59e0b] bg-[#f59e0b12]"
                      : "border-[#27272a] bg-[#18181b] hover:border-[#3f3f46]"
                  }`}
                >
                  <span className="text-lg">{opt.emoji}</span>
                  <span className={`text-xs font-medium ${selected ? "text-[#fbbf24]" : ""}`}>
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {current.type === "text" && (
          <textarea
            value={(answers[current.id] as string) || ""}
            onChange={(e) => setText(e.target.value)}
            placeholder={current.placeholder}
            rows={4}
            className="w-full rounded-xl border border-[#27272a] bg-[#18181b] p-4 text-sm text-[#fafafa] placeholder-[#52525b] resize-none focus:border-[#f59e0b] focus:outline-none transition-colors"
          />
        )}

        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={`text-sm text-[#71717a] hover:text-[#a1a1aa] transition-colors ${
              step === 0 ? "invisible" : ""
            }`}
          >
            ← Back
          </button>

          <button
            onClick={next}
            disabled={!canAdvance()}
            className="rounded-xl bg-[#f59e0b] px-7 py-2.5 text-sm font-semibold text-black transition-all hover:bg-[#fbbf24] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {step === steps.length - 1 ? "See My Matches →" : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}
