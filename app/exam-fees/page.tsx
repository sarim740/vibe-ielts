import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, HelpCircle, ChevronRight } from "lucide-react";


export const metadata: Metadata = {
  title: "IELTS Exam Fees UAE | Academic, General & UKVI Prices",
  description: "Check the published IELTS exam fee reference for the UAE and compare test types before booking with an official provider.",
  alternates: {
    canonical: "https://uae.ielts-vibe.com/exam-fees",
  },
};

export default function ExamFeesPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 text-xs text-slate-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center gap-1.5">
          <Link href="/" className="hover:text-navy-900 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-navy-900 font-semibold capitalize">exam fees</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-950 border border-sky-700/50 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
            Vibe IELTS UAE · 100% Online
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            IELTS Exam Fees UAE
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Exam fees are separate from Vibe IELTS preparation course fees. The British Council UAE published standard computer-delivered Academic and General Training at AED 1,590, UKVI Academic or General Training at AED 1,680 and Life Skills A1/B1 at AED 810 when reviewed on 29 November 2026.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/exam-booking"
              className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider shadow transition-all"
            >
              Check Official Exam Fees
            </Link>
            <Link
              href="/course-fees"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider border border-white/20 transition-all"
            >
              View Packages (from AED 49)
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="prose prose-slate max-w-none">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-6">
              Check Fees Before Paying
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">The provider also listed standard One Skill Retake at AED 1,000.70 and UKVI One Skill Retake at AED 1,058.40.</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">Fees may change, and IDP or other venue options may differ slightly. Visit the official provider for a final quote and live booking details.</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">Course packages cover private coaching and portal access; exam fees must be paid directly to the test provider upon registration.</p>
          </div>

          
          
        {/* Contextual Internal Links */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 mt-8">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
            Related Guides & Resources
          </span>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/course-fees" className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-sky-600 hover:border-sky-300 transition-colors">Course Fees →</Link>
            <Link href="/exam-booking" className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-sky-600 hover:border-sky-300 transition-colors">Exam Booking Guidance →</Link>
          </div>
        </div>
  

          {/* Official FAQ Block */}
          <div className="mt-12 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900">
                  Does the course fee include the IELTS examination?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  No. Course packages cover preparation; pay the official examination fee separately to British Council or IDP.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Action Card */}
          <div className="mt-12 bg-navy-900 rounded-2xl p-8 text-white text-center">
            <h3 className="text-xl font-bold mb-2">Ready to Start Your IELTS Journey?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-6">
              Book a free 15–20 minute diagnostic consultation via Google Meet or explore flexible private classes from AED 49.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/free-assessment"
                className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider shadow"
              >
                Book Free Assessment
              </Link>
              <Link
                href="/course-fees"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20"
              >
                All 9 Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
