import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Phone, Mail, MapPin, Globe, CheckCircle2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Header with Logo */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 mb-10 border-b border-slate-800 gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 rounded-xl overflow-hidden bg-white p-1 flex items-center justify-center">
              <Image
                src="/images/vibe_ielts.png"
                alt="Vibe IELTS UAE"
                width={44}
                height={44}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold text-white tracking-tight">
                  VIBE <span className="text-sky-400">IELTS</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-800 uppercase">
                  UAE
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Powered by Vibe Training · Online 1-on-1 IELTS Preparation Across All 7 Emirates
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">Need Guidance?</span>
            <a
              href="https://wa.me/971563044749"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-colors"
            >
              WhatsApp: +971 56 304 4749
            </a>
          </div>
        </div>

        {/* Main Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Col 1: Courses */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">
              IELTS Courses
            </h4>
            <ul className="space-y-2">
              <li><Link href="/ielts-academic" className="hover:text-white transition-colors">IELTS Academic</Link></li>
              <li><Link href="/ielts-general" className="hover:text-white transition-colors">IELTS General Training</Link></li>
              <li><Link href="/ielts-ukvi" className="hover:text-white transition-colors">IELTS for UKVI</Link></li>
              <li><Link href="/ielts-life-skills-a1" className="hover:text-white transition-colors">IELTS Life Skills A1</Link></li>
              <li><Link href="/ielts-life-skills-b1" className="hover:text-white transition-colors">IELTS Life Skills B1</Link></li>
              <li><Link href="/private-classes" className="hover:text-white transition-colors">1-on-1 Private Classes</Link></li>
              <li><Link href="/intensive-course" className="hover:text-white transition-colors">Intensive Course</Link></li>
              <li><Link href="/course-fees" className="text-sky-400 hover:text-sky-300 font-semibold">Course Fees (AED 49+)</Link></li>
            </ul>
          </div>

          {/* Col 2: Practice & Skills */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">
              Practice & Skills
            </h4>
            <ul className="space-y-2">
              <li><Link href="/speaking" className="hover:text-white transition-colors">Speaking Coaching</Link></li>
              <li><Link href="/writing" className="hover:text-white transition-colors">Writing Task 1 & 2</Link></li>
              <li><Link href="/reading" className="hover:text-white transition-colors">Reading Accuracy</Link></li>
              <li><Link href="/listening" className="hover:text-white transition-colors">Listening Practice</Link></li>
              <li><Link href="/writing-correction" className="hover:text-white transition-colors">Writing Correction & AI</Link></li>
              <li><Link href="/speaking-mock-test" className="hover:text-white transition-colors">Speaking Mock Test</Link></li>
              <li><Link href="/practice-portal" className="hover:text-white transition-colors">Practice Portal Access</Link></li>
              <li><Link href="/mock-tests" className="hover:text-white transition-colors">IELTS Mock Tests</Link></li>
            </ul>
          </div>

          {/* Col 3: Free Resources */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">
              Free Tools
            </h4>
            <ul className="space-y-2">
              <li><Link href="/free-assessment" className="text-sky-400 hover:text-sky-300 font-semibold">Free 1-on-1 Assessment</Link></li>
              <li><Link href="/band-calculator" className="hover:text-white transition-colors">Overall Band Calculator</Link></li>
              <li><Link href="/clb-calculator" className="hover:text-white transition-colors">IELTS to CLB Calculator</Link></li>
              <li><Link href="/study-plans" className="hover:text-white transition-colors">7, 15 & 30-Day Study Plans</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">IELTS UAE Blog</Link></li>
              <li><Link href="/success-stories" className="hover:text-white transition-colors">Student Success Stories</Link></li>
            </ul>
          </div>

          {/* Col 4: Exam Guidance & Goals */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">
              Exam & Destinations
            </h4>
            <ul className="space-y-2">
              <li><Link href="/exam-booking" className="hover:text-white transition-colors">Exam Booking Assistance</Link></li>
              <li><Link href="/exam-fees" className="hover:text-white transition-colors">Official Exam Fees UAE</Link></li>
              <li><Link href="/test-centres" className="hover:text-white transition-colors">UAE Test Centres Directory</Link></li>
              <li><Link href="/one-skill-retake" className="hover:text-white transition-colors">One Skill Retake Guide</Link></li>
              <li><Link href="/ielts-for-australia" className="hover:text-white transition-colors">IELTS for Australia</Link></li>
              <li><Link href="/ielts-for-canada" className="hover:text-white transition-colors">IELTS for Canada PR</Link></li>
              <li><Link href="/ielts-for-uk" className="hover:text-white transition-colors">IELTS for the UK</Link></li>
              <li><Link href="/ielts-for-nurses" className="hover:text-white transition-colors">IELTS for Nurses</Link></li>
            </ul>
          </div>

          {/* Col 5: Trust, Legal & Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">
              Trust & Support
            </h4>
            <ul className="space-y-2 mb-4">
              <li><Link href="/about" className="hover:text-white transition-colors">About Vibe IELTS</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms and Conditions</Link></li>
              <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300">UAE Direct WhatsApp:</p>
              <a
                href="https://wa.me/971563044749"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:text-sky-300 font-bold block"
              >
                +971 56 304 4749
              </a>
              <p className="text-[10px] text-slate-500">Every day 8:00 AM – 11:00 PM (UTC+4)</p>
            </div>
          </div>
        </div>

        {/* Emirates Coverage Banner */}
        <div className="bg-navy-900/80 rounded-xl p-4 border border-slate-800 mb-8 text-center text-slate-400 text-xs">
          <p className="font-semibold text-slate-200 mb-1">
            Online 1-on-1 IELTS Preparation Across All Seven Emirates:
          </p>
          <p className="text-[11px]">
            Dubai · Abu Dhabi (including Al Ain) · Sharjah · Ajman · Ras Al Khaimah · Fujairah · Umm Al Quwain
          </p>
        </div>

        {/* Legal Disclaimers & Compliance Statement */}
        <div className="border-t border-slate-800 pt-6 text-[11px] text-slate-500 space-y-2 leading-relaxed">
          <p>
            <strong>Compliance & Legal Notice:</strong> Vibe IELTS is an independent online English test preparation brand powered by Vibe Training. We deliver 100% online private coaching via Google Meet across the UAE. We do not operate physical test venues or training centers. Official IELTS examinations are administered independently by authorized test providers (British Council & IDP). Official exam fees are separate and paid directly to test providers upon booking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-900 text-[11px] gap-2">
            <p>© {new Date().getFullYear()} Vibe IELTS UAE. Powered by Vibe Training. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/privacy-policy" className="hover:underline">Privacy</Link>
              <Link href="/terms" className="hover:underline">Terms</Link>
              <Link href="/refund-policy" className="hover:underline">Refunds</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
