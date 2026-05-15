"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

const mainNav = [
  { label: "Find a Therapist", href: "/therapists" },
  { label: "Group Sessions", href: "/sessions/group" },
  { label: "Community", href: "/community" },
  { label: "Resources", href: "/resources" },
];

const userMenu = [
  { label: "🏠  Dashboard", href: "/dashboard" },
  { label: "📅  My Appointments", href: "/appointments" },
  { label: "📓  Mood Journal", href: "/journal" },
  { label: "💬  Messages", href: "/messages/marcus-chen" },
  { label: "💳  Billing", href: "/billing" },
  { label: "🎁  Refer a Friend", href: "/referral" },
  { label: "⚙️  Settings", href: "/settings" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#27272a] bg-[#0d0d0f]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="shrink-0 text-xl font-bold tracking-tight">
            Peak<span className="text-[#f59e0b]">Mind</span>
          </Link>

          {/* Main nav — desktop */}
          <nav className="hidden lg:flex items-center gap-6 flex-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm whitespace-nowrap transition-colors hover:text-[#f59e0b] ${
                  pathname === item.href ? "text-[#f59e0b]" : "text-[#a1a1aa]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side — desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {/* User dropdown */}
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-all ${
                  dropOpen ? "border-[#f59e0b44] bg-[#f59e0b08] text-[#fbbf24]" : "border-[#27272a] text-[#a1a1aa] hover:border-[#3f3f46]"
                }`}
              >
                <span className="h-6 w-6 rounded-lg bg-[#f59e0b22] text-[#f59e0b] text-xs font-bold flex items-center justify-center">A</span>
                <span className="text-xs">My Account</span>
                <span className={`text-[10px] transition-transform ${dropOpen ? "rotate-180" : ""}`}>▼</span>
              </button>

              {dropOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-[#27272a] bg-[#18181b] shadow-xl overflow-hidden z-50">
                  {userMenu.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropOpen(false)}
                      className={`block px-4 py-2.5 text-sm transition-colors hover:bg-[#27272a] ${
                        pathname === item.href ? "text-[#fbbf24] bg-[#f59e0b08]" : "text-[#a1a1aa]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="border-t border-[#27272a]">
                    <Link href="/login" onClick={() => setDropOpen(false)} className="block px-4 py-2.5 text-sm text-[#71717a] hover:bg-[#27272a] transition-colors">
                      🚪  Log out
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/login" className="text-sm text-[#a1a1aa] hover:text-[#fafafa] transition-colors">
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-[#f59e0b] px-4 py-2 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors"
            >
              Get Matched
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-[#a1a1aa]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <span className="text-lg leading-none">✕</span>
            ) : (
              <div>
                <span className="block w-5 h-0.5 bg-current mb-1" />
                <span className="block w-5 h-0.5 bg-current mb-1" />
                <span className="block w-5 h-0.5 bg-current" />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#27272a] bg-[#0d0d0f] px-4 py-4">
          <p className="text-[10px] uppercase tracking-widest text-[#52525b] mb-2 px-1">Explore</p>
          <div className="space-y-1 mb-4">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  pathname === item.href ? "text-[#fbbf24] bg-[#f59e0b08]" : "text-[#a1a1aa] hover:bg-[#18181b]"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <p className="text-[10px] uppercase tracking-widest text-[#52525b] mb-2 px-1">My Account</p>
          <div className="space-y-1 mb-4">
            {userMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  pathname === item.href ? "text-[#fbbf24] bg-[#f59e0b08]" : "text-[#a1a1aa] hover:bg-[#18181b]"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-3 pt-3 border-t border-[#27272a]">
            <Link href="/login" className="flex-1 rounded-xl border border-[#27272a] py-2.5 text-sm font-semibold text-center text-[#a1a1aa]" onClick={() => setMobileOpen(false)}>
              Log in
            </Link>
            <Link href="/signup" className="flex-1 rounded-xl bg-[#f59e0b] py-2.5 text-sm font-semibold text-black text-center hover:bg-[#fbbf24]" onClick={() => setMobileOpen(false)}>
              Get Matched
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
