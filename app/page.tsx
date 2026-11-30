import Link from "next/link";
import { CheckCircle2, Shield, Star, Clock, BookOpen, Video, Award, ArrowRight, HelpCircle, Users, Check, Globe } from "lucide-react";
import { AssessmentBookingForm } from "@/components/booking/AssessmentBookingForm";
import { PackagesSection } from "@/components/courses/PackagesSection";
import { BandCalculator } from "@/components/tools/BandCalculator";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white pt-12 pb-20 overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.15),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-700/50 text-sky-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Vibe IELTS · Powered by Vibe Training</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Online IELTS Preparation in the UAE –{" "}
                <span className="text-sky-400">Private Classes from AED 49</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Prepare for your IELTS examination with Vibe IELTS, powered by Vibe Training. Study through personalized one-to-one online lessons, customized materials, regular practice and individual trainer feedback. Whether you are preparing for international education, professional registration or an eligible immigration route, we help you work towards your target band.
              </p>

              {/* Core Value Props */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left max-w-xl mx-auto lg:mx-0">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-xs font-bold text-white">Learn from any emirate</h2>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      60-min audio-only classes via Google Meet from Dubai, Abu Dhabi, Sharjah & all emirates.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <Clock className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-xs font-bold text-white">Flexible UAE Timings</h2>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      8:00 AM – 11:00 PM every day to suit working professionals and busy schedules.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <Award className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-xs font-bold text-white">Choose the right IELTS course</h2>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Academic, General Training, UKVI & Life Skills preparation tailored to your target.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                  <BookOpen className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-xs font-bold text-white">A complete learning experience</h2>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Personalized study plans, class notes after every session, homework & portal access.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
                <a
                  href="#assessment-form"
                  className="px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                >
                  Book Your Free Assessment
                </a>
                <Link
                  href="/course-fees"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all"
                >
                  View Course Fees (from AED 49)
                </Link>
                <Link
                  href="/practice-portal"
                  className="px-5 py-3.5 rounded-xl text-sky-300 hover:text-white font-semibold text-xs transition-colors"
                >
                  Explore Practice Portal →
                </Link>
              </div>
            </div>

            {/* Right Column: Embedded Assessment Form */}
            <div id="assessment-form" className="lg:col-span-5">
              <AssessmentBookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
              All IELTS Formats Covered
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Specialized Preparation for Every IELTS Goal
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Whether you are applying to universities, seeking immigration to Canada or Australia, or registering as a healthcare professional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Academic */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between hover:border-sky-300 hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-800 uppercase tracking-wider">
                  Higher Education
                </span>
                <h3 className="text-lg font-bold text-navy-900 mt-2">IELTS Academic</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Tailored for university admission, medical licensing (GMC, NMC, AHPRA), and professional bodies. Deep practice in Task 1 graph analysis and complex academic reading.
                </p>
              </div>
              <Link
                href="/ielts-academic"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700"
              >
                <span>Learn about Academic</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Card 2: General Training */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                  Migration & Work
                </span>
                <h3 className="text-lg font-bold text-navy-900 mt-2">IELTS General Training</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Designed for Canadian Express Entry (targeting CLB 9/10), Australian PR, and work visas. Focuses on letter writing, workplace texts, and conversation strategies.
                </p>
              </div>
              <Link
                href="/ielts-general"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"
              >
                <span>Learn about General</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Card 3: UKVI */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 uppercase tracking-wider">
                  UK Visas & SELT
                </span>
                <h3 className="text-lg font-bold text-navy-900 mt-2">IELTS for UKVI</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Preparation for UK Home Office-approved Secure English Language Tests (SELT) required for work, study, or family routes in the United Kingdom.
                </p>
              </div>
              <Link
                href="/ielts-ukvi"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700"
              >
                <span>Learn about UKVI</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Card 4: Life Skills */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between hover:border-amber-300 hover:shadow-md transition-all">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 uppercase tracking-wider">
                  Spouse & Settlement
                </span>
                <h3 className="text-lg font-bold text-navy-900 mt-2">Life Skills A1 & B1</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Speaking and listening-only tests for UK Spouse, Family, or Settlement visas. Simple, structured conversational training with pass/fail outcomes.
                </p>
              </div>
              <Link
                href="/ielts-life-skills-a1"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700"
              >
                <span>Life Skills Prep</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section (Approved UAE Fees) */}
      <PackagesSection limit={9} showTeaserOnly={false} />

      {/* Free Interactive Band Calculator on Homepage */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
              Free Online Tool
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Test Your Estimated IELTS Band Score
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Input your individual skill scores to see your calculated overall band using official quarter-band rounding rules.
            </p>
          </div>

          <BandCalculator />
        </div>
      </section>

      {/* Why Choose Vibe IELTS UAE */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
              Built for UAE Success
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Why Candidates Across the UAE Choose Vibe IELTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold mb-4">
                1:1
              </div>
              <h3 className="text-base font-bold text-navy-900 mb-2">Pure 1-on-1 Attention</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No group classrooms or generic lectures. Every minute of your 60-minute Google Meet lesson is dedicated entirely to your specific weaknesses, essay errors, and pronunciation goals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold mb-4">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900 mb-2">Flexible UAE Timezone</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Classes available daily between 8:00 AM and 11:00 PM UAE time (UTC+4). Reschedule lessons around work commitments and shift rotations with ease.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900 mb-2">100% Online & Audio-Only</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Learn from the comfort of your home in Dubai, Abu Dhabi, Sharjah or any emirate. Our audio-only policy means no camera is required, with trainer screen sharing for clear visual guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
              Clear Answers
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 className="text-sm font-bold text-navy-900 mb-2">
                Is Vibe IELTS a physical training centre in the UAE?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No. We deliver 100% online preparation across all seven emirates of the UAE through live 1-on-1 Google Meet classes. Official IELTS examinations are taken at authorized British Council or IDP test centres.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 className="text-sm font-bold text-navy-900 mb-2">
                Can I achieve my target band in 7 or 15 days?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                That depends entirely on your starting level, study dedication, and target band. We do not guarantee a fixed score improvement; rather, our trainers identify your precise weaknesses and prioritize high-yield techniques to maximize your remaining preparation time.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 className="text-sm font-bold text-navy-900 mb-2">
                Does the course fee include the official IELTS exam fee?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                No. Course fees cover private online coaching and practice portal access. The official exam fee (approx. AED 1,590 for computer IELTS) is paid directly to British Council UAE or IDP upon booking your official test date.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 className="text-sm font-bold text-navy-900 mb-2">
                How does the free diagnostic assessment work?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The free assessment is a 15–20 minute 1-on-1 consultation via Google Meet with a senior IELTS trainer. We discuss your test version, analyze your current English proficiency, and recommend a realistic study plan. It is 100% free with zero payment or camera requirement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-navy-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Start Your UAE IELTS Preparation Today
          </h2>
          <p className="text-sm text-slate-300 mb-8 max-w-xl mx-auto">
            Book your free 15–20 minute 1-on-1 diagnostic consultation or explore private preparation packages from AED 49.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/free-assessment"
              className="px-8 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              Book Free Assessment
            </Link>
            <Link
              href="/course-fees"
              className="px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all"
            >
              View All 9 Packages (from AED 49)
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
