"use client";

import { useState } from "react";
import { calculateIeltsOverallBand } from "@/lib/tools/calculators";
import { Calculator, CheckCircle2, Info, ArrowRight } from "lucide-react";
import Link from "next/link";

const BAND_OPTIONS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

export function BandCalculator() {
  const [listening, setListening] = useState<number>(6.5);
  const [reading, setReading] = useState<number>(6.5);
  const [writing, setWriting] = useState<number>(6.0);
  const [speaking, setSpeaking] = useState<number>(6.5);

  const { overall, rawAverage } = calculateIeltsOverallBand(
    listening,
    reading,
    writing,
    speaking
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-navy-900">IELTS Overall Band Calculator</h2>
          <p className="text-xs text-slate-500">Official IELTS quarter-band rounding rules (0.25 & 0.75 round up)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Listening Band (0 - 9.0)
          </label>
          <select
            value={listening}
            onChange={(e) => setListening(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            {BAND_OPTIONS.map((b) => (
              <option key={b} value={b}>
                Band {b.toFixed(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Reading Band (0 - 9.0)
          </label>
          <select
            value={reading}
            onChange={(e) => setReading(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            {BAND_OPTIONS.map((b) => (
              <option key={b} value={b}>
                Band {b.toFixed(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Writing Band (0 - 9.0)
          </label>
          <select
            value={writing}
            onChange={(e) => setWriting(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            {BAND_OPTIONS.map((b) => (
              <option key={b} value={b}>
                Band {b.toFixed(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Speaking Band (0 - 9.0)
          </label>
          <select
            value={speaking}
            onChange={(e) => setSpeaking(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            {BAND_OPTIONS.map((b) => (
              <option key={b} value={b}>
                Band {b.toFixed(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result Display */}
      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Calculated Overall Band
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-extrabold text-sky-600">
                {overall.toFixed(1)}
              </span>
              <span className="text-sm text-slate-500">
                (Raw Average: {rawAverage})
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-600 bg-white p-3 rounded-lg border border-slate-200 max-w-xs">
            <div className="flex items-start gap-1.5">
              <Info className="h-4 w-4 text-sky-500 shrink-0 mt-0.5" />
              <span>
                Rounding Rule: 6.25 rounds up to 6.5; 6.75 rounds up to 7.0. Component scores have equal weight.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/free-assessment"
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors text-center"
        >
          <span>Book Free Diagnostic Assessment</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/course-fees"
          className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 font-semibold text-sm transition-colors text-center"
        >
          View Course Fees
        </Link>
      </div>
    </div>
  );
}
