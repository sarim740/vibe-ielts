/**
 * Vibe IELTS UAE - Course Packages & Pricing Specification
 * Source: Vibe IELTS UAE Developer Content Specification (Page 04)
 * Currency: AED (United Arab Emirates Dirham)
 */

export interface IeltsPackage {
  id: string;
  classes: number;
  title: string;
  priceAed: number;
  portalAccess: string;
  durationMins: number;
  popular?: boolean;
  bestValue?: boolean;
  description: string;
  features: string[];
}

export const IELTS_PACKAGES: IeltsPackage[] = [
  {
    id: "ielts-1-class",
    classes: 1,
    title: "1 Private Class",
    priceAed: 49,
    portalAccess: "Purchase separately",
    durationMins: 60,
    description: "Single skill diagnostic or targeted exam technique session.",
    features: [
      "1x 60-min live 1-on-1 class via Google Meet",
      "Audio-only with trainer screen sharing",
      "Focus on Speaking, Writing, Reading or Listening",
      "Class notes & actionable feedback",
      "Flexible timing (8:00 AM - 11:00 PM UAE Time)"
    ],
  },
  {
    id: "ielts-4-classes",
    classes: 4,
    title: "4 Private Classes",
    priceAed: 196,
    portalAccess: "Purchase separately",
    durationMins: 60,
    description: "Focused practice across chosen skills or rapid exam refresher.",
    features: [
      "4x 60-min live 1-on-1 classes via Google Meet",
      "Audio-only with trainer screen sharing",
      "Targeted error correction & strategy guidance",
      "Class notes after every session & homework",
      "Flexible scheduling across all 7 emirates"
    ],
  },
  {
    id: "ielts-8-classes",
    classes: 8,
    title: "8 Private Classes",
    priceAed: 385,
    portalAccess: "1 month included",
    durationMins: 60,
    description: "Foundation preparation covering core question types and timing.",
    features: [
      "8x 60-min live 1-on-1 classes via Google Meet",
      "1 Month Free IELTS Practice Portal Access",
      "Covers Academic or General Training skills",
      "Detailed writing correction & speaking mock feedback",
      "Study materials & session notes included"
    ],
  },
  {
    id: "ielts-12-classes",
    classes: 12,
    title: "12 Private Classes",
    priceAed: 585,
    portalAccess: "1 month included",
    durationMins: 60,
    popular: true,
    description: "Our most popular comprehensive preparation course for target bands 7.0+.",
    features: [
      "12x 60-min live 1-on-1 classes via Google Meet",
      "1 Month Free IELTS Practice Portal Access",
      "Complete coverage of all 4 modules (L, R, W, S)",
      "Writing Task 1 & Task 2 detailed evaluations",
      "Speaking Part 1, 2 & 3 mock interview simulations"
    ],
  },
  {
    id: "ielts-16-classes",
    classes: 16,
    title: "16 Private Classes",
    priceAed: 785,
    portalAccess: "1 month included",
    durationMins: 60,
    description: "Intensive training tailored for high band scores and university entry.",
    features: [
      "16x 60-min live 1-on-1 classes via Google Meet",
      "1 Month Free IELTS Practice Portal Access",
      "Thorough practice on tricky reading & listening types",
      "Advanced essay coherence & lexical resource drills",
      "Personalized pacing adapted to your schedule"
    ],
  },
  {
    id: "ielts-20-classes",
    classes: 20,
    title: "20 Private Classes",
    priceAed: 985,
    portalAccess: "1 month included",
    durationMins: 60,
    description: "Deep preparation for professional registration and immigration goals.",
    features: [
      "20x 60-min live 1-on-1 classes via Google Meet",
      "1 Month Free IELTS Practice Portal Access",
      "Target Band 7.5+ or CLB 9/10 strategies",
      "In-depth writing correction & recurring error fix",
      "Full simulated mock tests with trainer analysis"
    ],
  },
  {
    id: "ielts-24-classes",
    classes: 24,
    title: "24 Private Classes",
    priceAed: 1176,
    portalAccess: "1 month included",
    durationMins: 60,
    description: "Extended mastery program for complete confidence in all components.",
    features: [
      "24x 60-min live 1-on-1 classes via Google Meet",
      "1 Month Free IELTS Practice Portal Access",
      "Extensive question bank drills & vocabulary bank",
      "Multiple mock interviews & full writing revisions",
      "Weekly performance review with senior trainer"
    ],
  },
  {
    id: "ielts-30-classes",
    classes: 30,
    title: "30 Private Classes",
    priceAed: 1385,
    portalAccess: "2 months included",
    durationMins: 60,
    bestValue: true,
    description: "Advanced preparation with 2 months unlimited portal practice.",
    features: [
      "30x 60-min live 1-on-1 classes via Google Meet",
      "2 Months Free IELTS Practice Portal Access",
      "Comprehensive mastery from foundational grammar to Band 8+",
      "Specialized Canadian CLB 9 preparation drills",
      "Priority scheduling with senior IELTS specialist"
    ],
  },
  {
    id: "ielts-40-classes",
    classes: 40,
    title: "40 Private Classes",
    priceAed: 1850,
    portalAccess: "3 months included",
    durationMins: 60,
    description: "Complete immersion course with 3 months portal access.",
    features: [
      "40x 60-min live 1-on-1 classes via Google Meet",
      "3 Months Free IELTS Practice Portal Access",
      "Full language development and examination mastery",
      "Unlimited essay evaluations & speaking simulations",
      "VIP scheduling flexibility & ongoing trainer support"
    ],
  },
];

export const STANDALONE_PORTAL = {
  priceAed: 49,
  period: "1 month",
  features: [
    "Comprehensive Academic & General Training practice",
    "Practice question banks for Listening, Reading, Writing, Speaking",
    "Instant answer explanations & AI feedback indicators",
    "Full timed simulated mock tests",
    "Study progress dashboard & error review"
  ]
};

export const OFFICIAL_EXAM_FEES_REFERENCE = [
  { test: "IELTS on Computer (Academic / General)", feeAed: "1,590", provider: "British Council UAE", reviewed: "29 Nov 2026" },
  { test: "IELTS for UKVI (Academic / General)", feeAed: "1,680", provider: "British Council UAE", reviewed: "29 Nov 2026" },
  { test: "IELTS Life Skills (A1 / B1)", feeAed: "810", provider: "British Council UAE", reviewed: "29 Nov 2026" },
  { test: "IELTS One Skill Retake (Standard)", feeAed: "1,000.70", provider: "British Council UAE", reviewed: "29 Nov 2026" },
  { test: "IELTS One Skill Retake (UKVI)", feeAed: "1,058.40", provider: "British Council UAE", reviewed: "29 Nov 2026" },
];
