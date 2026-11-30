"use client";

import { useState } from "react";
import { X, CheckCircle2, Shield, Calendar, MapPin, AlertCircle } from "lucide-react";

interface ExamBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExamBookingModal({ isOpen, onClose }: ExamBookingModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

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
            <h3 className="text-xl font-bold text-navy-900 mb-2">Booking Guidance Request Received</h3>
            <p className="text-sm text-slate-600 mb-4">
              Our test registration coordinator will connect with you via WhatsApp to guide you through available official test dates and official British Council or IDP booking channels.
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
                Official Exam Assistance
              </span>
              <h3 className="text-xl font-bold text-navy-900 mt-1">IELTS Exam Booking Assistance UAE</h3>
              <p className="text-xs text-slate-500 mt-1">
                British Council & IDP registration guidance across Dubai, Abu Dhabi & all emirates
              </p>
            </div>

            <div className="mb-4 bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-800 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Compliance Notice:</strong> Vibe IELTS provides preparation and booking assistance. Official examination fees are paid directly to the test provider. We never collect passports or sensitive IDs on ordinary web forms.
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
                  placeholder="Full legal name as on passport/ID"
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
                    Preferred City / Emirate *
                  </label>
                  <select
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
                  >
                    <option value="Dubai">Dubai</option>
                    <option value="Abu Dhabi">Abu Dhabi</option>
                    <option value="Al Ain">Al Ain</option>
                    <option value="Sharjah">Sharjah</option>
                    <option value="Ajman">Ajman</option>
                    <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                    <option value="Fujairah">Fujairah</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Target Exam *
                  </label>
                  <select
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
                  >
                    <option value="Academic">IELTS Academic</option>
                    <option value="General">IELTS General Training</option>
                    <option value="UKVI">IELTS for UKVI</option>
                    <option value="One Skill Retake">One Skill Retake</option>
                    <option value="Life Skills">Life Skills (A1/B1)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Target Month *
                  </label>
                  <select
                    className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
                  >
                    <option value="Next 2 Weeks">Next 2 Weeks (Urgent)</option>
                    <option value="This Month">This Month</option>
                    <option value="Next Month">Next Month</option>
                    <option value="In 2-3 Months">In 2–3 Months</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm tracking-wide shadow-md transition-all cursor-pointer mt-2"
              >
                {loading ? "Submitting..." : "REQUEST OFFICIAL BOOKING GUIDANCE"}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center">
                <Shield className="h-3 w-3" />
                <span>Authorized provider assistance · 100% free guidance</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
