"use client";

import { useState } from "react";
import { CheckCircle2, Shield, Calendar, Clock, Video } from "lucide-react";

export function AssessmentBookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate instant local submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center max-w-lg mx-auto">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-navy-900 mb-2">Assessment Request Received!</h3>
        <p className="text-sm text-slate-600 mb-4">
          Our senior IELTS coordinator will message you on WhatsApp to confirm your free 1-on-1 Google Meet consultation at your preferred UAE time.
        </p>
        <div className="bg-white p-3 rounded-xl border border-emerald-200 text-xs text-slate-500 text-left space-y-1.5">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-emerald-600" />
            <span>Duration: 15–20 minutes diagnostic</span>
          </div>
          <div className="flex items-center gap-2">
            <Video className="h-4 w-4 text-emerald-600" />
            <span>Audio-only Google Meet (No camera required)</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 max-w-xl mx-auto">
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3">
          <CheckCircle2 className="h-3.5 w-3.5 text-sky-600" />
          <span>100% Free · No Payment Needed · Audio-Only</span>
        </div>
        <h2 className="text-2xl font-extrabold text-navy-900 tracking-tight">
          Book Your Free 1-on-1 IELTS Assessment
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
          Meet a senior IELTS trainer via Google Meet. Understand your current level, target band, and receive a customized preparation roadmap.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Candidate Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Fatima Al Zahra"
            className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp / Mobile Number *
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 text-xs font-semibold text-slate-600">
                🇦🇪 +971
              </span>
              <input
                type="tel"
                required
                placeholder="50 123 4567"
                className="w-full h-11 px-3 rounded-r-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address (Optional)
            </label>
            <input
              type="email"
              placeholder="candidate@example.com"
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Emirate in UAE *
            </label>
            <select
              required
              className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
            >
              <option value="Dubai">Dubai</option>
              <option value="Abu Dhabi">Abu Dhabi</option>
              <option value="Sharjah">Sharjah</option>
              <option value="Ajman">Ajman</option>
              <option value="Ras Al Khaimah">Ras Al Khaimah</option>
              <option value="Fujairah">Fujairah</option>
              <option value="Umm Al Quwain">Umm Al Quwain</option>
              <option value="Al Ain">Al Ain</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              IELTS Exam Type *
            </label>
            <select
              required
              className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
            >
              <option value="IELTS Academic">IELTS Academic (Study / Healthcare)</option>
              <option value="IELTS General">IELTS General Training (Canada / Aus PR)</option>
              <option value="IELTS UKVI">IELTS for UKVI (UK Visas & Work)</option>
              <option value="IELTS Life Skills A1/B1">IELTS Life Skills (A1 / B1)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Target Band Goal *
            </label>
            <select
              required
              className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
            >
              <option value="Band 7.0">Band 7.0</option>
              <option value="Band 7.5+">Band 7.5+</option>
              <option value="Band 8.0+">Band 8.0+ (Superior English)</option>
              <option value="CLB 9 (8777)">CLB 9 (8777 Canada)</option>
              <option value="Band 6.5">Band 6.5</option>
              <option value="Not Sure">Not Sure (Need Assessment)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Preferred UAE Lesson Time
            </label>
            <select
              className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
            >
              <option value="Morning">Morning (8:00 AM - 12:00 PM)</option>
              <option value="Afternoon">Afternoon (12:00 PM - 5:00 PM)</option>
              <option value="Evening">Evening (5:00 PM - 8:00 PM)</option>
              <option value="Night">Night (8:00 PM - 11:00 PM)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
        >
          {loading ? (
            <span>Submitting Request...</span>
          ) : (
            <>
              <span>BOOK FREE 1-ON-1 ASSESSMENT</span>
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 pt-1 text-center">
          <Shield className="h-3.5 w-3.5 text-slate-400" />
          <span>Zero payment required · No camera required · Confidential guidance</span>
        </div>
      </form>
    </div>
  );
}
