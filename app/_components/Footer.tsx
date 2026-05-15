import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#27272a] bg-[#0d0d0f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-lg font-bold tracking-tight">
              Peak<span className="text-[#f59e0b]">Mind</span>
            </Link>
            <p className="mt-3 text-xs text-[#71717a] leading-relaxed">
              Mental health support built for the way founders and creators actually think.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717a] mb-4">Therapy</p>
            <ul className="space-y-2 text-xs text-[#a1a1aa]">
              <li><Link href="/therapists" className="hover:text-[#f59e0b] transition-colors">Find a Therapist</Link></li>
              <li><Link href="/sessions/group" className="hover:text-[#f59e0b] transition-colors">Group Sessions</Link></li>
              <li><Link href="/onboarding" className="hover:text-[#f59e0b] transition-colors">Get Matched</Link></li>
              <li><Link href="/billing" className="hover:text-[#f59e0b] transition-colors">Plans & Pricing</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717a] mb-4">Community</p>
            <ul className="space-y-2 text-xs text-[#a1a1aa]">
              <li><Link href="/community" className="hover:text-[#f59e0b] transition-colors">Community Feed</Link></li>
              <li><Link href="/community" className="hover:text-[#f59e0b] transition-colors">Peer Groups</Link></li>
              <li><Link href="/community" className="hover:text-[#f59e0b] transition-colors">Events</Link></li>
              <li><Link href="/referral" className="hover:text-[#f59e0b] transition-colors">Refer a Friend</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717a] mb-4">My Account</p>
            <ul className="space-y-2 text-xs text-[#a1a1aa]">
              <li><Link href="/dashboard" className="hover:text-[#f59e0b] transition-colors">Dashboard</Link></li>
              <li><Link href="/appointments" className="hover:text-[#f59e0b] transition-colors">Appointments</Link></li>
              <li><Link href="/journal" className="hover:text-[#f59e0b] transition-colors">Mood Journal</Link></li>
              <li><Link href="/settings" className="hover:text-[#f59e0b] transition-colors">Settings</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717a] mb-4">Resources</p>
            <ul className="space-y-2 text-xs text-[#a1a1aa]">
              <li><Link href="/resources" className="hover:text-[#f59e0b] transition-colors">Articles & Guides</Link></li>
              <li><a href="#" className="hover:text-[#f59e0b] transition-colors">About PeakMind</a></li>
              <li><a href="#" className="hover:text-[#f59e0b] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#f59e0b] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#27272a] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#52525b]">© 2026 PeakMind. All rights reserved.</p>
          <p className="text-xs text-[#52525b]">
            🚨 Not a crisis service. If you're in crisis, call or text{" "}
            <span className="text-[#a1a1aa] font-semibold">988</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
