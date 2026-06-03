"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bug,
  Check,
  Code2,
  Gauge,
  Github,
  Globe,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { CountUp, Reveal } from "@/components/motion-primitives";

const features = [
  {
    icon: Code2,
    title: "AI Code Review",
    description:
      "Get structured feedback on readability, architecture, naming, and maintainability in seconds.",
  },
  {
    icon: Bug,
    title: "Bug Detection",
    description:
      "Surface risky conditions, missing checks, and logic issues before they reach production.",
  },
  {
    icon: Zap,
    title: "Performance Suggestions",
    description:
      "Find slow paths, unnecessary work, and opportunities to simplify hot code paths.",
  },
  {
    icon: ShieldCheck,
    title: "Security Analysis",
    description:
      "Spot unsafe patterns, validation gaps, and common vulnerabilities in pasted snippets.",
  },
  {
    icon: Gauge,
    title: "Code Quality Scoring",
    description:
      "Track quality with clear scores, improvement categories, and team-friendly summaries.",
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description:
      "Review JavaScript, TypeScript, Python, Java, C++, and more with language-aware feedback.",
  },
];

const stats = [
  { value: 10000, suffix: "+", label: "Code Reviews" },
  { value: 95, suffix: "%", label: "Bug Detection Accuracy" },
  { value: 50, suffix: "+", label: "Supported Languages" },
  { value: 4.9, suffix: "/5", label: "Developer Rating", decimals: 1 },
];

const testimonials = [
  {
    name: "Maya Chen",
    title: "Senior Frontend Engineer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    quote:
      "DevFlow catches the little review details that are easy to miss when a sprint is moving fast.",
  },
  {
    name: "Ethan Brooks",
    title: "Platform Engineer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    quote:
      "The feedback is practical, concise, and close to how our strongest reviewers explain tradeoffs.",
  },
  {
    name: "Priya Nair",
    title: "Engineering Manager",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
    quote:
      "It gives junior developers a review loop before they open a PR, which has made mentorship smoother.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "Free",
    description: "For trying AI-assisted reviews.",
    features: ["20 reviews/month", "Quality score", "Basic suggestions"],
  },
  {
    name: "Pro",
    price: "$19/month",
    description: "For developers who review daily.",
    features: ["Unlimited reviews", "Priority analysis", "Advanced issue detection"],
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49/month",
    description: "For engineering teams.",
    features: ["Team collaboration", "Advanced analytics", "Shared review history"],
  },
];

function DashboardPreview() {
  const floatingCards = [
    { label: "Bug Detection", value: "0 critical", top: "12%", left: "-5%", icon: Bug },
    { label: "Security Scan", value: "Safe", top: "8%", right: "-3%", icon: Lock },
    { label: "Code Quality Score", value: "8.5/10", bottom: "16%", left: "-2%", icon: BadgeCheck },
    { label: "Performance Analysis", value: "Good", bottom: "9%", right: "-5%", icon: Gauge },
  ];

  return (
    <div className="relative mx-auto mt-14 w-full max-w-6xl px-4">
      <motion.div
        className="glass relative overflow-hidden rounded-[28px] p-3"
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.25 }}
      >
        <div className="soft-border rounded-[22px] bg-[#0d1428]/90 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ef4444]" />
              <span className="h-3 w-3 rounded-full bg-[#f59e0b]" />
              <span className="h-3 w-3 rounded-full bg-[#10b981]" />
            </div>
            <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-xs text-slate-400 sm:block">
              DevFlow review workspace
            </div>
          </div>
          <div className="grid gap-0 lg:grid-cols-[1.25fr_0.95fr]">
            <div className="border-white/10 p-5 lg:border-r">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-300">review.ts</p>
                  <p className="text-xs text-slate-500">TypeScript analysis</p>
                </div>
                <span className="rounded-full bg-[#7c3aed]/20 px-3 py-1 text-xs font-medium text-violet-200">
                  Analyzing
                </span>
              </div>
              <div className="space-y-3 rounded-2xl bg-[#050816] p-5 font-mono text-sm text-slate-300">
                {[
                  "function calculateTotal(items) {",
                  "  return items.map(item => item.price)",
                  "    .reduce((sum, price) => sum + price)",
                  "}",
                  "",
                  "export async function checkout(cart) {",
                  "  const total = calculateTotal(cart.items)",
                  "  return await createOrder(total)",
                  "}",
                ].map((line, index) => (
                  <div className="flex gap-4" key={line + index}>
                    <span className="w-5 text-right text-slate-600">{index + 1}</span>
                    <span className={index === 2 ? "text-cyan-200" : ""}>{line || " "}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-200">AI Analysis</p>
                  <p className="text-xs text-slate-500">Generated just now</p>
                </div>
                <Sparkles className="h-5 w-5 text-cyan-300" />
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-slate-300">Quality Score</span>
                    <span className="text-xl font-semibold text-white">8.5</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#10b981] via-[#06b6d4] to-[#8b5cf6]"
                      initial={{ width: 0 }}
                      animate={{ width: "85%" }}
                      transition={{ duration: 1.2, delay: 0.8 }}
                    />
                  </div>
                </div>
                {["Add input validation", "Handle empty arrays", "Avoid unneeded await"].map((item) => (
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111827]/70 p-3" key={item}>
                    <Check className="h-4 w-4 text-[#10b981]" />
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
                <div className="grid grid-cols-3 gap-3 pt-1">
                  {[42, 68, 54].map((height, index) => (
                    <div className="flex h-24 items-end rounded-xl bg-white/[0.04] p-2" key={height}>
                      <motion.div
                        className="w-full rounded-lg bg-gradient-to-t from-[#06b6d4] to-[#7c3aed]"
                        initial={{ height: 0 }}
                        animate={{ height }}
                        transition={{ duration: 1, delay: 0.9 + index * 0.12 }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      {floatingCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            className="glass absolute hidden rounded-2xl px-4 py-3 lg:block"
            style={card}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
            key={card.label}
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/10 p-2">
                <Icon className="h-4 w-4 text-cyan-200" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{card.label}</p>
                <p className="text-sm font-semibold text-white">{card.value}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1020]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link className="flex items-center gap-3" href="/">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] shadow-lg shadow-violet-950/40">
              <Code2 className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold tracking-tight">DevFlow</span>
          </Link>
          <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#features">Features</a>
            <a className="transition hover:text-white" href="#reviews">Reviews</a>
            <a className="transition hover:text-white" href="#pricing">Pricing</a>
            <a className="transition hover:text-white" href="#docs">Docs</a>
          </div>
          <div className="flex items-center gap-3">
            <Link className="hidden rounded-xl px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white sm:block" href="/dashboard">
              Login
            </Link>
            <Link className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#0b1020] transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-950/40" href="/dashboard">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative px-5 pb-24 pt-24 sm:pt-28">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles className="h-4 w-4" />
            AI review intelligence for modern engineering teams
          </motion.div>
          <motion.h1
            className="text-gradient text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            AI-Powered Code Reviews in Seconds
          </motion.h1>
          <motion.p
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
          >
            Paste your code and receive intelligent feedback, bug detection, performance suggestions, and code quality insights powered by AI.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
          >
            <Link className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] px-6 py-3 font-semibold text-white shadow-xl shadow-violet-950/30 transition hover:-translate-y-1 sm:w-auto" href="/dashboard">
              Start Reviewing
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <a className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-white/[0.08] sm:w-auto" href="#demo">
              <Play className="h-4 w-4" />
              View Demo
            </a>
          </motion.div>
        </div>
        <div id="demo">
          <DashboardPreview />
        </div>
      </section>

      <section id="features" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Features</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Everything a review loop needs.</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal delay={index * 0.04} key={feature.title}>
                  <motion.div
                    className="glass h-full rounded-2xl p-6 transition hover:border-cyan-300/35"
                    whileHover={{ y: -8, scale: 1.01 }}
                  >
                    <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#7c3aed]/80 to-[#06b6d4]/80">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-3 leading-7 text-slate-400">{feature.description}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="glass mx-auto grid max-w-7xl gap-6 rounded-3xl p-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div className="rounded-2xl bg-white/[0.035] p-6 text-center" key={stat.label}>
              <div className="text-3xl font-semibold text-white">
                <CountUp value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </div>
              <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Reviews</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Loved by developers shipping real products.</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal delay={index * 0.07} key={testimonial.name}>
                <div className="glass h-full rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <img className="h-12 w-12 rounded-full object-cover ring-2 ring-cyan-300/30" src={testimonial.image} alt={`${testimonial.name} profile`} />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-slate-400">{testimonial.title}</p>
                    </div>
                  </div>
                  <p className="mt-6 leading-7 text-slate-300">"{testimonial.quote}"</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Pricing</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Plans that scale with your review flow.</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-3">
            {pricing.map((plan) => (
              <Reveal key={plan.name}>
                <div className={`relative h-full rounded-2xl p-6 ${plan.highlighted ? "border border-cyan-300/40 bg-gradient-to-b from-[#1e1b4b]/80 to-[#111827]/80 shadow-2xl shadow-violet-950/50" : "glass"}`}>
                  {plan.highlighted && (
                    <span className="absolute right-5 top-5 rounded-full bg-cyan-300 px-3 py-1 text-xs font-semibold text-[#07111f]">Popular</span>
                  )}
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
                  <p className="mt-8 text-3xl font-semibold">{plan.price}</p>
                  <Link className={`mt-6 flex items-center justify-center rounded-xl px-4 py-3 font-semibold transition hover:-translate-y-0.5 ${plan.highlighted ? "bg-white text-[#0b1020]" : "bg-white/[0.07] text-white hover:bg-white/[0.11]"}`} href="/dashboard">
                    Choose {plan.name}
                  </Link>
                  <div className="mt-6 space-y-3">
                    {plan.features.map((item) => (
                      <div className="flex items-center gap-3 text-sm text-slate-300" key={item}>
                        <Check className="h-4 w-4 text-[#10b981]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer id="docs" className="border-t border-white/10 px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#06b6d4]">
                <Code2 className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold">DevFlow</span>
            </div>
            <p className="mt-3 text-sm text-slate-500">Copyright 2026 DevFlow. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-slate-400">
            <a className="hover:text-white" href="#features">Product</a>
            <a className="hover:text-white" href="#pricing">Pricing</a>
            <Link className="hover:text-white" href="/analytics">Analytics</Link>
            <a className="hover:text-white" href="https://github.com" target="_blank" rel="noreferrer">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
