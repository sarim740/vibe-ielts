"use client";

import { useState } from "react";
import { IELTS_PACKAGES, IeltsPackage, STANDALONE_PORTAL } from "@/lib/pricing/courses";
import { Check, Star, Shield, Clock, BookOpen, CreditCard } from "lucide-react";
import { CourseEnrollmentModal } from "@/components/booking/CourseEnrollmentModal";
import Link from "next/link";

interface PackagesSectionProps {
  limit?: number;
  showTeaserOnly?: boolean;
}

export function PackagesSection({ limit, showTeaserOnly = false }: PackagesSectionProps) {
  const [selectedPackage, setSelectedPackage] = useState<IeltsPackage | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const displayedPackages = limit ? IELTS_PACKAGES.slice(0, limit) : IELTS_PACKAGES;

  const handleEnroll = (pkg: IeltsPackage) => {
    setSelectedPackage(pkg);
    setModalOpen(true);
  };

  return (
    <section id="packages" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Official UAE Pricing (AED)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Choose Your IELTS Private Preparation Package
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Select from one private class to forty classes. Every lesson is a 60-minute live one-to-one session through Google Meet with personalized feedback.
          </p>

          {/* Tabby & Tamara Installment Banner */}
          <div className="mt-4 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm text-xs text-slate-700">
            <CreditCard className="h-4 w-4 text-sky-600" />
            <span>
              <strong>Interest-Free Installments:</strong> Split your course fee into 4 monthly payments with Tabby or Tamara.
            </span>
          </div>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative bg-white rounded-2xl border transition-all duration-200 flex flex-col p-6 sm:p-7 shadow-sm hover:shadow-md ${
                pkg.popular
                  ? "border-sky-500 ring-2 ring-sky-500/20"
                  : pkg.bestValue
                  ? "border-emerald-500 ring-2 ring-emerald-500/20"
                  : "border-slate-200"
              }`}
            >
              {/* Badges */}
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-sky-600 text-white font-bold text-[11px] shadow-sm uppercase tracking-wider">
                  Most Popular Choice
                </div>
              )}
              {pkg.bestValue && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-emerald-600 text-white font-bold text-[11px] shadow-sm uppercase tracking-wider">
                  Best Value Package
                </div>
              )}

              <div className="mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  {pkg.classes} {pkg.classes === 1 ? "Class" : "Classes"} · 60 Mins Each
                </span>
                <h3 className="text-xl font-bold text-navy-900 mt-1">{pkg.title}</h3>
                <p className="text-xs text-slate-500 mt-1 min-h-[32px]">{pkg.description}</p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3 pb-4 border-b border-slate-100">
                <span className="text-3xl sm:text-4xl font-extrabold text-navy-900">
                  AED {pkg.priceAed}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  ({Math.round(pkg.priceAed / 4)}/mo x 4 with Tabby)
                </span>
              </div>

              {/* Portal Access Callout */}
              <div className="mb-4 px-3 py-1.5 rounded-lg bg-sky-50/70 text-sky-800 text-xs font-medium flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-sky-600 shrink-0" />
                <span>Practice Portal: <strong>{pkg.portalAccess}</strong></span>
              </div>

              {/* Features List */}
              <ul className="space-y-2.5 mb-6 flex-grow text-xs text-slate-600">
                {pkg.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handleEnroll(pkg)}
                className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm ${
                  pkg.popular
                    ? "bg-sky-600 hover:bg-sky-700 text-white"
                    : pkg.bestValue
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-navy-900 hover:bg-navy-800 text-white"
                }`}
              >
                Enroll Now · AED {pkg.priceAed}
              </button>
            </div>
          ))}
        </div>

        {/* Teaser CTA to View All */}
        {showTeaserOnly && (
          <div className="mt-10 text-center">
            <Link
              href="/course-fees"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-navy-900 font-bold text-xs shadow-sm transition-all"
            >
              <span>View All 9 Private Preparation Packages</span>
              <span>→</span>
            </Link>
          </div>
        )}

        {/* Standalone Portal Notice */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block">
              Self-Study Portal Option
            </span>
            <h3 className="text-xl font-bold text-navy-900 mt-1">
              Standalone IELTS Practice Portal Subscription
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
              Access extensive Cambridge IELTS practice question banks, timed mock tests, and AI feedback without booking live classes.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <div className="text-center sm:text-right">
              <span className="text-2xl font-extrabold text-navy-900">AED 49</span>
              <span className="text-xs text-slate-500 block">/ month</span>
            </div>
            <Link
              href="/practice-portal"
              className="px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs shadow-sm transition-all text-center"
            >
              Explore Practice Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Enrollment Modal */}
      <CourseEnrollmentModal
        pkg={selectedPackage}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
