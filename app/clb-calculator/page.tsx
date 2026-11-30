import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, HelpCircle, ChevronRight } from "lucide-react";
import { ClbCalculator } from "@/components/tools/ClbCalculator";


export const metadata: Metadata = {
  title: "IELTS to CLB Calculator UAE | Canada Immigration Scores",
  description: "Convert IELTS General Training skill bands to Canadian Language Benchmarks and plan your CLB 7, 9 or 10 preparation.",
  alternates: {
    canonical: "https://uae.ielts-vibe.com/clb-calculator",
  },
};

export default function ClbCalculatorPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 text-xs text-slate-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center gap-1.5">
          <Link href="/" className="hover:text-navy-900 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-navy-900 font-semibold capitalize">clb calculator</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-950 border border-sky-700/50 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
            Vibe IELTS UAE · 100% Online
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            IELTS General Training to CLB Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Convert each General Training skill separately to a Canadian Language Benchmark. Use your individual Listening, Reading, Writing and Speaking scores, not your overall IELTS band.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#calc"
              className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider shadow transition-all"
            >
              Calculate My CLB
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
              Popular Target Levels for Express Entry
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">CLB 7 corresponds to 6.0 in all four skills (baseline threshold for FSW).</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">CLB 9 requires Listening 8.0 and Reading, Writing, Speaking 7.0 (the coveted 8777 benchmark for bonus CRS points).</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">CLB 10 requires Listening 8.5, Reading 8.0, Writing 7.5, and Speaking 7.5 for maximum possible language points under Express Entry.</p>
          </div>

          
        <div id="calc" className="mt-8">
          <ClbCalculator />
        </div>

          
        {/* Contextual Internal Links */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 mt-8">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
            Related Guides & Resources
          </span>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/ielts-for-canada" className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-sky-600 hover:border-sky-300 transition-colors">IELTS for Canada PR →</Link>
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
                  Can I use Academic scores for Express Entry?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  No. IRCC specifies General Training only and does not accept One Skill Retake for Canadian Express Entry.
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
