"use client";

import { useState } from "react";
import { X, CheckCircle2, Shield, CreditCard } from "lucide-react";
import { IeltsPackage } from "@/lib/pricing/courses";

interface CourseEnrollmentModalProps {
  pkg: IeltsPackage | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CourseEnrollmentModal({ pkg, isOpen, onClose }: CourseEnrollmentModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen || !pkg) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-2">Enrollment Request Received!</h3>
            <p className="text-sm text-slate-600 mb-4">
              You selected <strong>{pkg.title}</strong> (AED {pkg.priceAed}). Our academic coordinator will contact you via WhatsApp to finalize your trainer assignment and schedule your first lesson.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-700 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="border-b border-slate-100 pb-4 mb-4">
              <span className="text-[11px] font-bold text-sky-600 uppercase tracking-wider block">
                Course Enrollment
              </span>
              <div className="flex items-baseline justify-between mt-1">
                <h3 className="text-xl font-bold text-navy-900">{pkg.title}</h3>
                <span className="text-2xl font-extrabold text-sky-600">AED {pkg.priceAed}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Includes {pkg.portalAccess === "Purchase separately" ? "classes only (portal separate)" : pkg.portalAccess + " practice portal"}
              </p>
            </div>

            <div className="mb-4 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-slate-500 shrink-0" />
              <span>
                <strong>Tabby & Tamara:</strong> Split your course fee into 4 interest-free monthly installments.
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Candidate Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+971 50 123 4567"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Emirate *
                  </label>
                  <select
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
                  >
                    <option value="Dubai">Dubai</option>
                    <option value="Abu Dhabi">Abu Dhabi</option>
                    <option value="Sharjah">Sharjah</option>
                    <option value="Ajman">Ajman</option>
                    <option value="RAK">Ras Al Khaimah</option>
                    <option value="Fujairah">Fujairah</option>
                    <option value="UAQ">Umm Al Quwain</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Examination Choice *
                </label>
                <select
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
                >
                  <option value="Academic">IELTS Academic</option>
                  <option value="General">IELTS General Training</option>
                  <option value="UKVI">IELTS for UKVI</option>
                  <option value="Life Skills">IELTS Life Skills (A1 / B1)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm tracking-wide shadow-md transition-all cursor-pointer mt-2"
              >
                {loading ? "Processing..." : `CONFIRM ENROLLMENT (AED ${pkg.priceAed})`}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center">
                <Shield className="h-3 w-3" />
                <span>60-min live Google Meet classes · Secure enrollment</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
