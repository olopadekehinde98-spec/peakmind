"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Booking {
  id: string;
  therapistId: string;
  therapistName: string;
  therapistTitle: string;
  therapistPhoto: string;
  date: string;
  time: string;
  format: string;
  rate: number;
  isFree: boolean;
  status: "upcoming" | "completed" | "cancelled";
}

interface SessionNote { bookingId: string; text: string; savedAt: string }
interface Review { bookingId: string; rating: number; text: string }

const SEED_PAST: Booking[] = [
  {
    id: "PM-INTRO1", therapistId: "marcus-chen", therapistName: "Marcus Chen, LMFT",
    therapistTitle: "Licensed Marriage & Family Therapist", therapistPhoto: "MC",
    date: new Date(Date.now() - 14 * 86400000).toISOString(), time: "2:00 PM",
    format: "Video", rate: 150, isFree: true, status: "completed",
  },
  {
    id: "PM-SESS01", therapistId: "marcus-chen", therapistName: "Marcus Chen, LMFT",
    therapistTitle: "Licensed Marriage & Family Therapist", therapistPhoto: "MC",
    date: new Date(Date.now() - 7 * 86400000).toISOString(), time: "2:00 PM",
    format: "Video", rate: 150, isFree: false, status: "completed",
  },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}
function fmtIcon(f: string) { return f === "Video" ? "📹" : f === "Phone" ? "📞" : "💬"; }

function BookingCard({
  b, onCancel, note, onSaveNote, review, onSaveReview,
}: {
  b: Booking;
  onCancel?: () => void;
  note: string;
  onSaveNote: (text: string) => void;
  review: Review | null;
  onSaveReview: (r: Review) => void;
}) {
  const isUpcoming = b.status === "upcoming";
  const isCompleted = b.status === "completed";
  const meetingLink = `https://peakmind.video/room/${b.therapistId}-session`;

  const [noteText, setNoteText] = useState(note);
  const [noteSaved, setNoteSaved] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [starHover, setStarHover] = useState(0);
  const [starPick, setStarPick] = useState(review?.rating ?? 0);
  const [reviewText, setReviewText] = useState(review?.text ?? "");
  const [reviewSaved, setReviewSaved] = useState(!!review);

  function saveNote() {
    onSaveNote(noteText);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  }

  function submitReview() {
    if (!starPick) return;
    onSaveReview({ bookingId: b.id, rating: starPick, text: reviewText });
    setReviewSaved(true);
    setShowReview(false);
  }

  return (
    <div className={`rounded-2xl border bg-[#18181b] p-5 ${isUpcoming ? "border-[#27272a]" : "border-[#1f1f22]"}`}>
      {/* Top row */}
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl bg-[#f59e0b22] text-[#f59e0b] text-sm font-bold flex items-center justify-center shrink-0">
          {b.therapistPhoto}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <p className="font-semibold text-sm">{b.therapistName}</p>
            <span className={`text-[10px] rounded-full px-2 py-0.5 ${
              b.status === "upcoming" ? "bg-[#f59e0b22] text-[#f59e0b]"
              : b.status === "completed" ? "bg-[#27272a] text-[#71717a]"
              : "bg-[#7f1d1d22] text-[#f87171]"
            }`}>
              {b.status === "upcoming" ? "Upcoming" : b.status === "completed" ? "Completed" : "Cancelled"}
            </span>
            {b.isFree && <span className="text-[10px] rounded-full bg-[#16a34a22] text-[#4ade80] px-2 py-0.5">Free intro</span>}
          </div>
          <p className="text-xs text-[#71717a]">{b.therapistTitle}</p>
          <div className="flex flex-wrap gap-3 mt-2 text-xs text-[#a1a1aa]">
            <span>📅 {formatDate(b.date)}</span>
            <span>⏰ {b.time}</span>
            <span>{fmtIcon(b.format)} {b.format}</span>
            <span className="text-[#52525b]">Ref: {b.id}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-semibold">
            {b.isFree ? <span className="text-[#4ade80]">Free</span> : `$${b.rate}`}
          </p>
        </div>
      </div>

      {/* How to join — upcoming only */}
      {isUpcoming && (
        <div className="mt-4 rounded-xl border border-[#f59e0b33] bg-[#f59e0b08] p-4">
          <p className="text-xs font-semibold text-[#f59e0b] mb-2">How to join</p>
          {b.format === "Video" && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#a1a1aa] flex-1 truncate font-mono">{meetingLink}</span>
              <button onClick={() => navigator.clipboard.writeText(meetingLink)} className="text-xs text-[#71717a] hover:text-[#a1a1aa]">Copy</button>
              <a href={meetingLink} className="shrink-0 rounded-lg bg-[#f59e0b] px-3 py-1 text-xs font-semibold text-black hover:bg-[#fbbf24]">Join →</a>
            </div>
          )}
          {b.format === "Phone" && (
            <p className="text-xs text-[#a1a1aa]">📞 Your therapist calls <strong className="text-[#fafafa]">+1 (888) 742-0031</strong> at session time.</p>
          )}
          {b.format === "Text" && (
            <div className="flex items-center gap-2">
              <p className="text-xs text-[#a1a1aa] flex-1">Your encrypted message thread is ready.</p>
              <Link href={`/messages/${b.therapistId}`} className="shrink-0 rounded-lg bg-[#f59e0b] px-3 py-1 text-xs font-semibold text-black hover:bg-[#fbbf24]">Open Chat →</Link>
            </div>
          )}
        </div>
      )}

      {/* Session Notes — available on all non-cancelled */}
      {b.status !== "cancelled" && (
        <div className="mt-4">
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="flex items-center gap-2 text-xs text-[#71717a] hover:text-[#a1a1aa] transition-colors"
          >
            <span>📝</span>
            <span>Session notes {note ? "· saved" : ""}</span>
            <span className="ml-auto">{showNotes ? "▲" : "▼"}</span>
          </button>

          {showNotes && (
            <div className="mt-3 space-y-2">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="What did you take away from this session? What do you want to remember or work on?"
                rows={3}
                className="w-full rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm text-[#fafafa] placeholder-[#52525b] resize-none focus:border-[#f59e0b] focus:outline-none transition-colors"
              />
              <div className="flex justify-between items-center">
                <p className="text-[10px] text-[#52525b]">Private — only visible to you</p>
                <button
                  onClick={saveNote}
                  className="rounded-lg bg-[#27272a] px-3 py-1.5 text-xs font-medium text-[#fafafa] hover:bg-[#3f3f46] transition-colors"
                >
                  {noteSaved ? "✓ Saved" : "Save Note"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Review — completed sessions only */}
      {isCompleted && (
        <div className="mt-3 border-t border-[#27272a] pt-3">
          {reviewSaved ? (
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map((s) => (
                  <span key={s} className={`text-sm ${s <= starPick ? "text-[#f59e0b]" : "text-[#3f3f46]"}`}>★</span>
                ))}
              </div>
              <p className="text-xs text-[#71717a]">Your review is saved · <button onClick={() => { setReviewSaved(false); setShowReview(true); }} className="text-[#f59e0b] hover:text-[#fbbf24]">Edit</button></p>
            </div>
          ) : (
            <>
              <button
                onClick={() => setShowReview(!showReview)}
                className="text-xs text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
              >
                {showReview ? "Hide" : "Leave a review →"}
              </button>

              {showReview && (
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="text-xs text-[#71717a] mb-2">How would you rate this session?</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map((s) => (
                        <button
                          key={s}
                          onMouseEnter={() => setStarHover(s)}
                          onMouseLeave={() => setStarHover(0)}
                          onClick={() => setStarPick(s)}
                          className={`text-2xl transition-colors ${s <= (starHover || starPick) ? "text-[#f59e0b]" : "text-[#3f3f46]"}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="What was helpful? What did you appreciate? (optional)"
                    rows={2}
                    className="w-full rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm text-[#fafafa] placeholder-[#52525b] resize-none focus:border-[#f59e0b] focus:outline-none transition-colors"
                  />
                  <button
                    onClick={submitReview}
                    disabled={!starPick}
                    className="rounded-xl bg-[#f59e0b] px-5 py-2 text-xs font-semibold text-black hover:bg-[#fbbf24] disabled:opacity-30 transition-all"
                  >
                    Submit Review
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Bottom actions */}
      <div className="flex gap-3 mt-3">
        {isUpcoming && (
          <>
            <Link href={`/therapists/${b.therapistId}`} className="text-xs text-[#71717a] hover:text-[#a1a1aa]">Reschedule</Link>
            <span className="text-[#3f3f46]">·</span>
            {onCancel && <button onClick={onCancel} className="text-xs text-[#71717a] hover:text-[#f87171]">Cancel session</button>}
            <span className="text-[#3f3f46]">·</span>
            <Link href={`/messages/${b.therapistId}`} className="text-xs text-[#71717a] hover:text-[#a1a1aa]">Message therapist</Link>
          </>
        )}
        {isCompleted && (
          <Link href={`/therapists/${b.therapistId}`} className="text-xs text-[#f59e0b] hover:text-[#fbbf24]">Book again →</Link>
        )}
      </div>
    </div>
  );
}

export default function AppointmentsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [reviews, setReviews] = useState<Record<string, Review>>({});
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  useEffect(() => {
    try {
      const saved: Booking[] = JSON.parse(localStorage.getItem("pm_bookings") || "[]");
      setBookings([...saved, ...SEED_PAST]);
      setNotes(JSON.parse(localStorage.getItem("pm_notes") || "{}"));
      setReviews(JSON.parse(localStorage.getItem("pm_reviews") || "{}"));
    } catch {
      setBookings(SEED_PAST);
    }
  }, []);

  function cancelBooking(id: string) {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: "cancelled" as const } : b));
  }

  function saveNote(bookingId: string, text: string) {
    const updated = { ...notes, [bookingId]: text };
    setNotes(updated);
    try { localStorage.setItem("pm_notes", JSON.stringify(updated)); } catch {}
  }

  function saveReview(r: Review) {
    const updated = { ...reviews, [r.bookingId]: r };
    setReviews(updated);
    try { localStorage.setItem("pm_reviews", JSON.stringify(updated)); } catch {}
  }

  const upcoming = bookings.filter((b) => b.status === "upcoming");
  const past = bookings.filter((b) => b.status === "completed" || b.status === "cancelled");
  const shown = tab === "upcoming" ? upcoming : past;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">Your Sessions</p>
        <h1 className="text-3xl font-bold">My Appointments</h1>
      </div>

      {/* Quick links */}
      <div className="flex gap-3 mb-8 flex-wrap">
        <Link href="/journal" className="rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-2 text-xs font-medium text-[#a1a1aa] hover:border-[#3f3f46] transition-colors">
          📓 Mood Journal
        </Link>
        <Link href="/therapists" className="rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-2 text-xs font-medium text-[#a1a1aa] hover:border-[#3f3f46] transition-colors">
          🔍 Find a Therapist
        </Link>
        <Link href="/community" className="rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-2 text-xs font-medium text-[#a1a1aa] hover:border-[#3f3f46] transition-colors">
          👥 Community
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#27272a] mb-6">
        {(["upcoming", "past"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              tab === t ? "border-[#f59e0b] text-[#fbbf24]" : "border-transparent text-[#71717a] hover:text-[#a1a1aa]"
            }`}
          >
            {t === "upcoming" ? `Upcoming${upcoming.length > 0 ? ` (${upcoming.length})` : ""}` : "Past"}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-10 text-center">
          {tab === "upcoming" ? (
            <>
              <p className="text-[#71717a] mb-4">No upcoming sessions yet.</p>
              <Link href="/therapists" className="inline-block rounded-xl bg-[#f59e0b] px-6 py-2.5 text-sm font-semibold text-black hover:bg-[#fbbf24]">
                Book a Session →
              </Link>
            </>
          ) : (
            <p className="text-[#71717a]">No past sessions.</p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {shown.map((b) => (
            <BookingCard
              key={b.id} b={b}
              onCancel={b.status === "upcoming" ? () => cancelBooking(b.id) : undefined}
              note={notes[b.id] ?? ""}
              onSaveNote={(text) => saveNote(b.id, text)}
              review={reviews[b.id] ?? null}
              onSaveReview={saveReview}
            />
          ))}
        </div>
      )}

      {tab === "upcoming" && upcoming.length > 0 && (
        <div className="mt-8 text-center">
          <Link href="/therapists" className="text-sm text-[#f59e0b] hover:text-[#fbbf24]">+ Book another session</Link>
        </div>
      )}
    </div>
  );
}
