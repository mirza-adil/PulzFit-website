import { pulzPalette } from "@/lib/theme";
import {
  Activity,
  HeartPulse,
  Heart,
  Gauge,
  Droplets,
  Thermometer,
  Moon,
  Brain,
  Flower2,
  Pill,
  Users,
  BellRing,
  FlaskConical,
  Droplet,
  PersonStanding,
  Scale,
  Percent,
  type LucideIcon,
} from "lucide-react";

export type VizType = "wave" | "pulse" | "bars" | "ring" | "spark" | "dots";

export interface HealthFeature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  viz: VizType;
  metric?: string;
  /** URL slug: the guide lives at /features/<slug>/ once it exists. */
  slug: string;
  /** Homepage section to link to while the guide isn't built. */
  section: string;
  /**
   * 40–60 word answer-first summary for the /features/ hub ("X measures… It helps you…
   * It doesn't…"). Uses only facts stated elsewhere on the site.
   */
  summary?: string;
  /** Show the "not a medical device" note on this feature's card. */
  medicalNote?: boolean;
  /** Hidden from the site for now; set to false (or remove) to show again */
  hidden?: boolean;
}

export const allHealthFeatures: HealthFeature[] = [
  {
    id: "ecg",
    summary:
      "PulzFit's ECG records a single-lead (Lead I) electrocardiogram whenever you take a reading, in about 30 seconds. It helps you spot a rhythm that looks irregular and save recordings to show a clinician. It doesn't monitor continuously, detect a heart attack or diagnose a heart condition.",
    medicalNote: true,
    slug: "ecg",
    section: "heart",
    title: "ECG Heart Health Analysis",
    description:
      "Single-lead ECG captures your heart's electrical rhythm and flags irregularities in seconds.",
    icon: Activity,
    accent: pulzPalette.deep,
    viz: "wave",
    metric: "Lead-I ECG",
  },
  {
    id: "hr",
    summary:
      "Heart rate monitoring measures your heart rate around the clock, day and night. It helps you see how your heart responds to sleep, training and stress over weeks, and gives context to your ECG readings. It doesn't diagnose heart conditions; PulzFit is a wellness device, not a medical device.",
    slug: "heart-rate",
    section: "heart",
    title: "Heart Rate Monitoring",
    description:
      "Continuous 24/7 heart-rate tracking, day and night.",
    icon: HeartPulse,
    accent: pulzPalette.deep,
    viz: "pulse",
    metric: "62 BPM",
  },
  {
    id: "hrv",
    summary:
      "HRV monitoring measures heart-rate variability, a marker of how recovered and balanced your nervous system is. It helps you judge your readiness to train and how sleep and stress affect you. PulzFit Plus adds deep HRV analysis. It doesn't diagnose any condition; it's a wellness measure.",
    slug: "hrv",
    section: "heart",
    title: "HRV Monitoring",
    description:
      "Heart-rate variability reveals your nervous-system balance and readiness to perform.",
    icon: Heart,
    accent: pulzPalette.dark,
    viz: "bars",
    metric: "68 ms",
  },
  {
    id: "bp",
    summary:
      "Blood pressure monitoring gives cuffless, on-demand estimates using optical pulse-wave analysis. It helps you spot trends in your readings over time. It doesn't replace a blood-pressure cuff: the estimates are for general wellness insight only, so use a cuff or see a clinician for medical decisions.",
    medicalNote: true,
    slug: "blood-pressure",
    section: "heart",
    title: "Blood Pressure Monitoring",
    description:
      "Cuffless, on-demand blood-pressure estimates powered by optical pulse-wave analysis.",
    icon: Gauge,
    accent: pulzPalette.accent,
    viz: "ring",
    metric: "118/76",
  },
  {
    id: "spo2",
    summary:
      "Blood oxygen tracking measures your blood-oxygen saturation (SpO₂) overnight. It helps you understand your breathing and recovery quality while you sleep. It doesn't replace a clinical pulse oximeter: readings are most reliable when you're still and the band fits snugly, so use a medical device for medical decisions.",
    slug: "spo2",
    section: "features",
    title: "Blood Oxygen (SpO₂)",
    description:
      "Track blood-oxygen saturation overnight to understand breathing and recovery quality.",
    icon: Droplets,
    accent: pulzPalette.accent,
    viz: "ring",
    metric: "98%",
  },
  {
    id: "temp",
    summary:
      "Body temperature tracking senses your skin temperature continuously. It helps you notice subtle shifts that are easy to miss, and it feeds PulzFit's sleep stages and cycle insights. It doesn't diagnose illness or replace a medical thermometer reading; PulzFit is a wellness device, not a medical device.",
    slug: "body-temperature",
    section: "features",
    title: "Body Temperature",
    description:
      "Continuous skin-temperature sensing surfaces subtle shifts before you feel them.",
    icon: Thermometer,
    accent: pulzPalette.light,
    viz: "spark",
    metric: "36.6°C",
  },
  {
    id: "sleep",
    summary:
      "Sleep monitoring sorts each night into light, deep and REM sleep using your heart rate, HRV, movement and temperature. It helps you understand your nights through a nightly Sleep Score and recovery guidance. It doesn't diagnose sleep disorders; talk to a doctor if poor sleep persists.",
    slug: "sleep-tracking",
    section: "sleep",
    title: "Sleep Monitoring",
    description:
      "Stage-by-stage sleep analysis across light, deep and REM with a nightly sleep score.",
    icon: Moon,
    accent: pulzPalette.dark,
    viz: "bars",
    metric: "Score 88",
  },
  {
    id: "stress",
    summary:
      "Stress monitoring calculates a real-time stress index from your HRV and skin response. It helps explain why some days feel harder than others, and the AI Health Coach on PulzFit Plus turns it into daily recovery advice. It doesn't diagnose anxiety or any other condition.",
    slug: "stress",
    section: "features",
    title: "Stress Monitoring",
    description:
      "Real-time stress index derived from HRV and skin response keeps you in balance.",
    icon: Brain,
    accent: pulzPalette.accent,
    viz: "wave",
    metric: "Calm",
  },
  {
    id: "womens",
    summary:
      "Women's health and cycle tracking uses your skin temperature to give menstrual and fertility insights with predictive cycle tracking. It helps you understand and plan around your cycle. It isn't a medical device and isn't intended to diagnose, treat or prevent any condition.",
    slug: "womens-health",
    section: "features",
    title: "Women's Health & Cycle",
    description:
      "Temperature-based menstrual and fertility insights with predictive cycle tracking.",
    icon: Flower2,
    accent: pulzPalette.deep,
    viz: "dots",
    metric: "Cycle 14",
  },
  {
    id: "meds",
    summary:
      "Medication reminders send smart, adaptive prompts so you don't miss a dose, synced across your devices. They help you keep to the routine your doctor or pharmacist set. They don't change or manage your medication, and they don't check whether a dose was actually taken.",
    slug: "medication-reminders",
    section: "features",
    title: "Medication Reminders",
    description:
      "Smart, adaptive reminders ensure you never miss a dose, synced across your devices.",
    icon: Pill,
    accent: pulzPalette.light,
    viz: "dots",
    metric: "On time",
  },
  {
    id: "family",
    summary:
      "Remote family care lets you share live health status with people you care about and get notified when something matters. The Family plan links up to six people. It helps you stay close from a distance. It doesn't replace emergency services: in an emergency, call 112.",
    slug: "family-health-monitoring",
    section: "family",
    title: "Remote Family Care",
    description:
      "Share live health status with loved ones and get notified the moment something matters.",
    icon: Users,
    accent: pulzPalette.accent,
    viz: "pulse",
    metric: "4 linked",
  },
  {
    id: "alerts",
    summary:
      "Smart health alerts watch your baselines around the clock and tell you when a reading looks unusual or changes meaningfully. They help you notice when it might be worth checking in with a doctor. They can't detect or rule out a medical emergency, and they aren't a diagnosis.",
    medicalNote: true,
    slug: "smart-alerts",
    section: "features",
    title: "Smart Health Alerts",
    description:
      "AI watches your baselines around the clock and alerts you to meaningful changes.",
    icon: BellRing,
    accent: pulzPalette.deep,
    viz: "spark",
    metric: "Live",
  },
  {
    id: "blood",
    slug: "blood-components",
    section: "features",
    hidden: true,
    title: "Blood Component Monitoring",
    description:
      "Optical sensing estimates key blood components to give a fuller wellness picture.",
    icon: FlaskConical,
    accent: pulzPalette.dark,
    viz: "bars",
    metric: "Optical",
  },
  {
    id: "glucose",
    slug: "blood-sugar",
    section: "features",
    hidden: true,
    title: "Non-Invasive Blood Sugar",
    description:
      "Needle-free glucose trend assessment to help you understand metabolic patterns.",
    icon: Droplet,
    accent: pulzPalette.accent,
    viz: "wave",
    metric: "Trend",
  },
  {
    id: "body-comp",
    slug: "body-composition",
    section: "features",
    hidden: true,
    title: "Body Composition Analysis",
    description:
      "Understand muscle, water and fat distribution to guide smarter training.",
    icon: PersonStanding,
    accent: pulzPalette.accent,
    viz: "ring",
    metric: "Lean",
  },
  {
    id: "bmi",
    slug: "bmi",
    section: "features",
    hidden: true,
    title: "BMI Monitoring",
    description:
      "Track body-mass index over time with clear, trend-aware visualizations.",
    icon: Scale,
    accent: pulzPalette.light,
    viz: "spark",
    metric: "22.4",
  },
  {
    id: "body-fat",
    slug: "body-fat",
    section: "features",
    hidden: true,
    title: "Body Fat Percentage",
    description:
      "Monitor body-fat percentage trends and celebrate progress over time.",
    icon: Percent,
    accent: pulzPalette.dark,
    viz: "ring",
    metric: "18%",
  },
];

/** One-line note shown beside health features that could be mistaken for diagnostics. */
export const MEDICAL_NOTE = "Wellness feature, not a medical device. Not for diagnosis.";

/** Features currently shown on the site. */
export const healthFeatures = allHealthFeatures.filter((f) => !f.hidden);
