import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, HelpCircle, ChevronRight } from "lucide-react";


export const metadata: Metadata = {
  title: "Intensive IELTS Course UAE | Fast-Track Private Coaching",
  description: "Have an upcoming exam? Get a focused IELTS study plan, private classes and targeted practice from the UAE.",
  alternates: {
    canonical: "https://uae.ielts-vibe.com/intensive-course",
  },
};

export default function IntensiveCoursePage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 text-xs text-slate-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center gap-1.5">
          <Link href="/" className="hover:text-navy-900 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-navy-900 font-semibold capitalize">intensive course</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-950 border border-sky-700/50 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
            Vibe IELTS UAE · 100% Online
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Intensive IELTS Preparation UAE
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            If your examination is approaching, make the remaining preparation time count. We begin by identifying the gap between your current skills and target bands, then prioritize the tasks most likely to need attention.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/study-plans"
              className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider shadow transition-all"
            >
              Request an Intensive Study Plan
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
              A Focused Preparation Schedule
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">Combine timed exercises, trainer-led error correction and structured independent practice. For a short timeline, focus on recurring weaknesses rather than trying to cover every topic equally.</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">Your trainer can adjust the plan after reviewing your daily performance, ensuring maximum improvement in minimal days.</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">Available across 7-day and 15-day intensive sprints with high scheduling flexibility.</p>
          </div>

          
          
        {/* Contextual Internal Links */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 mt-8">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
            Related Guides & Resources
          </span>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/study-plans" className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-sky-600 hover:border-sky-300 transition-colors">Study Plans →</Link>
            <Link href="/mock-tests" className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-sky-600 hover:border-sky-300 transition-colors">Mock Tests →</Link>
            <Link href="/private-classes" className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-sky-600 hover:border-sky-300 transition-colors">Private Classes →</Link>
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
                  Can I achieve my target band in seven days?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  That depends on your starting level, study time and target. We do not guarantee a score or a fixed improvement.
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
