"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, Phone, Globe, BookOpen, Calculator, Award, ShieldCheck, CheckCircle2 } from "lucide-react";
import { ExamBookingModal } from "@/components/booking/ExamBookingModal";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdown, setCoursesDropdown] = useState(false);
  const [toolsDropdown, setToolsDropdown] = useState(false);
  const [examModalOpen, setExamModalOpen] = useState(false);

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-[#0f172a] text-slate-300 text-[11px] sm:text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live 1-on-1 IELTS Classes Available (8:00 AM – 11:00 PM UAE Time)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/971563044749"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-sky-400"
            >
              <span>UAE Support: +971 56 304 4749</span>
            </a>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400">Audio-Only via Google Meet</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 lg:shrink-0">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-xl overflow-hidden bg-white border border-slate-200 p-1 flex items-center justify-center shadow-sm group-hover:border-sky-400 transition">
                <Image
                  src="/images/vibe_ielts.png"
                  alt="Vibe IELTS UAE - Online 1-on-1 IELTS Coaching"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                  <span className="text-lg sm:text-xl font-extrabold text-navy-900 tracking-tight leading-none">
                    VIBE <span className="text-sky-600">IELTS</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 tracking-wide uppercase">
                    UAE
                  </span>
                </div>
                <p className="text-[9px] sm:text-[11px] text-slate-500 font-medium mt-0.5 tracking-tight truncate">
                  Online IELTS Test Booking &amp; Coaching
                </p>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link
                href="/"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Home
              </Link>

              {/* Courses Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCoursesDropdown(true)}
                onMouseLeave={() => setCoursesDropdown(false)}
              >
                <button
                  className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1"
                >
                  <span>Courses</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {coursesDropdown && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <Link
                      href="/ielts-academic"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      IELTS Academic
                    </Link>
                    <Link
                      href="/ielts-general"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      IELTS General Training
                    </Link>
                    <Link
                      href="/ielts-ukvi"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      IELTS for UKVI
                    </Link>
                    <Link
                      href="/ielts-life-skills-a1"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      IELTS Life Skills A1
                    </Link>
                    <Link
                      href="/ielts-life-skills-b1"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      IELTS Life Skills B1
                    </Link>
                    <div className="border-t border-slate-100 my-1"></div>
                    <Link
                      href="/private-classes"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      1-on-1 Private Classes
                    </Link>
                    <Link
                      href="/intensive-course"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      Intensive Fast-Track Course
                    </Link>
                    <Link
                      href="/course-fees"
                      className="block px-4 py-2 text-xs font-semibold text-sky-600 hover:bg-sky-50 font-bold"
                    >
                      View All 9 Course Fees (from AED 49)
                    </Link>
                  </div>
                )}
              </div>

              {/* Practice & Skills Link */}
              <Link
                href="/practice-portal"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Practice Portal
              </Link>

              {/* Free Tools Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setToolsDropdown(true)}
                onMouseLeave={() => setToolsDropdown(false)}
              >
                <button
                  className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1"
                >
                  <span>Free Tools</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {toolsDropdown && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <Link
                      href="/band-calculator"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      Overall Band Calculator
                    </Link>
                    <Link
                      href="/clb-calculator"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      IELTS to CLB Calculator (Canada)
                    </Link>
                    <Link
                      href="/study-plans"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      7, 15 & 30-Day Study Plans
                    </Link>
                    <Link
                      href="/mock-tests"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      Mock Tests & Scoring
                    </Link>
                    <Link
                      href="/writing-correction"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      Writing Correction & AI
                    </Link>
                    <Link
                      href="/speaking-mock-test"
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-600"
                    >
                      Speaking Mock Test
                    </Link>
                  </div>
                )}
              </div>

              {/* Classes & Pricing */}
              <Link
                href="/course-fees"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Classes & Pricing
              </Link>

              {/* Blog */}
              <Link
                href="/blog"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Blog
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Desktop Action CTAs */}
            <div className="hidden lg:flex items-center gap-2.5">
              <button
                onClick={() => setExamModalOpen(true)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 text-navy-900 font-semibold text-xs transition-colors cursor-pointer"
              >
                Book Test
              </button>
              <Link
                href="/free-assessment"
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-all hover:shadow cursor-pointer"
              >
                FREE ASSESSMENT
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <Link
                href="/free-assessment"
                className="px-3 py-1.5 rounded-lg bg-sky-600 text-white font-bold text-xs"
              >
                Free Demo
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-800"
            >
              Home
            </Link>
            <div className="border-t border-slate-100 pt-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Courses
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Link href="/ielts-academic" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">IELTS Academic</Link>
                <Link href="/ielts-general" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">IELTS General</Link>
                <Link href="/ielts-ukvi" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">IELTS UKVI</Link>
                <Link href="/private-classes" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">Private 1-on-1</Link>
                <Link href="/intensive-course" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">Intensive Course</Link>
                <Link href="/course-fees" onClick={() => setMobileMenuOpen(false)} className="py-1 text-sky-600 font-bold">Course Fees</Link>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Free Tools & Calculators
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Link href="/band-calculator" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">Band Calculator</Link>
                <Link href="/clb-calculator" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">CLB Calculator</Link>
                <Link href="/study-plans" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">Study Plans</Link>
                <Link href="/mock-tests" onClick={() => setMobileMenuOpen(false)} className="py-1 text-slate-600">Mock Tests</Link>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setExamModalOpen(true);
                }}
                className="w-full py-2.5 rounded-xl border border-slate-300 text-center text-xs font-semibold text-navy-900"
              >
                Book Test (Exam Guidance)
              </button>
              <Link
                href="/free-assessment"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-sky-600 text-white text-center text-xs font-bold shadow"
              >
                BOOK FREE 1-ON-1 ASSESSMENT
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Exam Booking Modal */}
      <ExamBookingModal isOpen={examModalOpen} onClose={() => setExamModalOpen(false)} />
    </>
  );
}
