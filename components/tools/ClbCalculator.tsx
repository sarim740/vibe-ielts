"use client";

import { useState } from "react";
import { calculateOverallClb } from "@/lib/tools/calculators";
import { Award, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const GT_SCORES = [4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];

export function ClbCalculator() {
  const [listening, setListening] = useState<number>(8.0);
  const [reading, setReading] = useState<number>(7.0);
  const [writing, setWriting] = useState<number>(7.0);
  const [speaking, setSpeaking] = useState<number>(7.0);

  const result = calculateOverallClb(listening, reading, writing, speaking);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <Award className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-navy-900">IELTS to CLB Calculator</h2>
          <p className="text-xs text-slate-500">Official IRCC Canadian Language Benchmarks conversion</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Listening Score (GT)
          </label>
          <select
            value={listening}
            onChange={(e) => setListening(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          >
            {GT_SCORES.map((s) => (
              <option key={s} value={s}>
                Band {s.toFixed(1)} {s >= 8.5 ? "→ CLB 10+" : s >= 8.0 ? "→ CLB 9" : s >= 7.5 ? "→ CLB 8" : s >= 6.0 ? "→ CLB 7" : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Reading Score (GT)
          </label>
          <select
            value={reading}
            onChange={(e) => setReading(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          >
            {GT_SCORES.map((s) => (
              <option key={s} value={s}>
                Band {s.toFixed(1)} {s >= 8.0 ? "→ CLB 10+" : s >= 7.0 ? "→ CLB 9" : s >= 6.5 ? "→ CLB 8" : s >= 6.0 ? "→ CLB 7" : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Writing Score (GT)
          </label>
          <select
            value={writing}
            onChange={(e) => setWriting(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          >
            {GT_SCORES.map((s) => (
              <option key={s} value={s}>
                Band {s.toFixed(1)} {s >= 7.5 ? "→ CLB 10+" : s >= 7.0 ? "→ CLB 9" : s >= 6.5 ? "→ CLB 8" : s >= 6.0 ? "→ CLB 7" : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Speaking Score (GT)
          </label>
          <select
            value={speaking}
            onChange={(e) => setSpeaking(parseFloat(e.target.value))}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          >
            {GT_SCORES.map((s) => (
              <option key={s} value={s}>
                Band {s.toFixed(1)} {s >= 7.5 ? "→ CLB 10+" : s >= 7.0 ? "→ CLB 9" : s >= 6.5 ? "→ CLB 8" : s >= 6.0 ? "→ CLB 7" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Results */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
          <span className="text-[11px] font-semibold text-slate-500 block">Listening</span>
          <span className="text-xl font-bold text-navy-900 mt-1 block">
            {result.listening.label}
          </span>
          <span className="text-[10px] text-slate-500">Band {listening.toFixed(1)}</span>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
          <span className="text-[11px] font-semibold text-slate-500 block">Reading</span>
          <span className="text-xl font-bold text-navy-900 mt-1 block">
            {result.reading.label}
          </span>
          <span className="text-[10px] text-slate-500">Band {reading.toFixed(1)}</span>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
          <span className="text-[11px] font-semibold text-slate-500 block">Writing</span>
          <span className="text-xl font-bold text-navy-900 mt-1 block">
            {result.writing.label}
          </span>
          <span className="text-[10px] text-slate-500">Band {writing.toFixed(1)}</span>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
          <span className="text-[11px] font-semibold text-slate-500 block">Speaking</span>
          <span className="text-xl font-bold text-navy-900 mt-1 block">
            {result.speaking.label}
          </span>
          <span className="text-[10px] text-slate-500">Band {speaking.toFixed(1)}</span>
        </div>
      </div>

      {/* Status Banner */}
      <div className="mb-6">
        {result.isAllClb10 ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-emerald-900 text-sm block">Full CLB 10+ Achieved Across All Skills!</span>
              <p className="text-xs text-emerald-700 mt-0.5">
                Maximum language points awarded under the Express Entry Comprehensive Ranking System (CRS).
              </p>
            </div>
          </div>
        ) : result.isAllClb9 ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-emerald-900 text-sm block">Full CLB 9 (8777) Achieved!</span>
              <p className="text-xs text-emerald-700 mt-0.5">
                Eligible for major skill transferability bonus points for Canadian Express Entry.
              </p>
            </div>
          </div>
        ) : result.isAllClb7 ? (
          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-sky-900 text-sm block">CLB 7 Baseline Met (6.0 in All Skills)</span>
              <p className="text-xs text-sky-700 mt-0.5">
                Meets the minimum requirement for the Federal Skilled Worker (FSW) stream. Aim for CLB 9 to boost CRS score.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-900 text-sm block">One or More Skills Below CLB 7</span>
              <p className="text-xs text-amber-700 mt-0.5">
                Canadian immigration evaluates each skill separately. An overall band score cannot compensate for a low individual component.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/ielts-for-canada"
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors text-center"
        >
          <span>IELTS for Canada PR Guide</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/free-assessment"
          className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 font-semibold text-sm transition-colors text-center"
        >
          Book CLB Assessment
        </Link>
      </div>
    </div>
  );
}
