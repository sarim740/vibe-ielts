"use client";

import { useState } from "react";
import { Calendar, Clock, BookOpen, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

interface PlanSchedule {
  title: string;
  focus: string;
  dailyRoutine: string[];
  trainerAdvice: string;
}

const PLANS: Record<string, PlanSchedule> = {
  "7": {
    title: "7-Day Fast-Track Revision Plan",
    focus: "Error containment, strategy review & timing management",
    dailyRoutine: [
      "Days 1-2: Full timed diagnostic mock test; error log setup for recurrent mistakes.",
      "Days 3-4: Writing Task 1 & 2 frameworks; practice planning essays in 5 minutes.",
      "Day 5: Reading True/False/Not Given traps & Listening Section 3/4 note-taking.",
      "Day 6: Speaking Part 2 cue cards & Part 3 discussion fluency drills.",
      "Day 7: Final review of session notes, restful sleep, and exam venue readiness."
    ],
    trainerAdvice: "Focus strictly on eliminating recurring mistakes rather than trying to study brand new vocabulary.",
  },
  "15": {
    title: "15-Day Structured Study Plan for Working Professionals",
    focus: "Skill gap closure, question-type precision & timed mock drills",
    dailyRoutine: [
      "Days 1-5 (Phase 1): Diagnostic analysis with trainer; in-depth rubric review for Writing & Speaking.",
      "Days 6-10 (Phase 2): Section-by-section timed drills; Academic/GT reading scanning & matching headings.",
      "Days 11-13 (Phase 3): 2 full-length simulated mock tests with detailed error breakdown.",
      "Days 14-15 (Phase 4): Speaking mock interview Polish & high-yield writing revisions."
    ],
    trainerAdvice: "Dedicate 60–90 minutes each evening and one longer block on the weekend. Combine independent practice with private 1-on-1 feedback.",
  },
  "30": {
    title: "30-Day Comprehensive Mastery Plan (Target Band 7.0+ / 8.0)",
    focus: "Holistic language development, advanced cohesion & full exam mastery",
    dailyRoutine: [
      "Week 1: Comprehensive diagnostic, academic collocations bank, grammar range foundation.",
      "Week 2: Reading techniques (Matching headings, summaries) & Listening multi-accent comprehension.",
      "Week 3: Writing Task 1 data comparisons & Task 2 cohesive paragraph development with expert corrections.",
      "Week 4: 4 full timed mock tests, Speaking Parts 1-3 simulations, and test-day psychological conditioning."
    ],
    trainerAdvice: "The gold standard for achieving Band 7.5+ or Canadian CLB 9/10. Allows time to truly absorb natural English collocations.",
  },
};

export function StudyPlanGenerator() {
  const [timeline, setTimeline] = useState<string>("15");
  const [examType, setExamType] = useState<string>("academic");
  const [targetBand, setTargetBand] = useState<string>("7.5");

  const plan = PLANS[timeline];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-navy-900">Personalized IELTS Study Plan Generator</h2>
          <p className="text-xs text-slate-500">Designed for candidates across Dubai, Abu Dhabi & all UAE emirates</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Preparation Timeline
          </label>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            <option value="7">7 Days (Fast-Track)</option>
            <option value="15">15 Days (Accelerated)</option>
            <option value="30">30 Days (Comprehensive)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Test Version
          </label>
          <select
            value={examType}
            onChange={(e) => setExamType(e.target.value)}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            <option value="academic">IELTS Academic</option>
            <option value="general">IELTS General Training</option>
            <option value="ukvi">IELTS for UKVI</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Target Band
          </label>
          <select
            value={targetBand}
            onChange={(e) => setTargetBand(e.target.value)}
            className="w-full h-11 px-3 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            <option value="6.5">Band 6.5 (Undergrad / Baseline)</option>
            <option value="7.0">Band 7.0 (Postgrad / Skilled Migration)</option>
            <option value="7.5">Band 7.5 (Healthcare / Competitive PR)</option>
            <option value="8.0+">Band 8.0+ (Superior English / Top Tiers)</option>
          </select>
        </div>
      </div>

      {/* Generated Schedule Card */}
      <div className="bg-slate-50 rounded-xl p-5 sm:p-6 border border-slate-200 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3 mb-4">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block">
              Customized Schedule
            </span>
            <h3 className="text-lg font-bold text-navy-900 mt-0.5">{plan.title}</h3>
          </div>
          <span className="text-xs bg-white px-3 py-1.5 rounded-full border border-slate-200 font-semibold text-slate-700 self-start sm:self-auto">
            Target: Band {targetBand}
          </span>
        </div>

        <div className="space-y-3 mb-4">
          {plan.dailyRoutine.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
              <CheckCircle className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-600">
          <span className="font-bold text-navy-900 block mb-0.5">Trainer Guidance:</span>
          {plan.trainerAdvice}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/free-assessment"
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors text-center"
        >
          <span>Discuss This Plan in Free 1-on-1 Assessment</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/private-classes"
          className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 font-semibold text-sm transition-colors text-center"
        >
          View Private Classes
        </Link>
      </div>
    </div>
  );
}
