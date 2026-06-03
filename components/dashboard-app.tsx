"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Lock,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardShell } from "@/components/dashboard-shell";

const reviewTrend = [
  { day: "Mon", score: 7.8 },
  { day: "Tue", score: 8.2 },
  { day: "Wed", score: 8.1 },
  { day: "Thu", score: 8.7 },
  { day: "Fri", score: 8.5 },
  { day: "Sat", score: 9.0 },
];

const suggestions = [
  "Add input validation",
  "Improve variable naming",
  "Add comments",
  "Handle edge cases",
];

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-400">{label}</span>
        <span className="font-medium text-white">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-800">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function DashboardApp() {
  const [language, setLanguage] = useState("JavaScript");
  const [code, setCode] = useState("function add(a,b){\nreturn a+b\n}");
  const [reviewed, setReviewed] = useState(false);
  const lineCount = useMemo(() => code.split("\n").length, [code]);

  return (
    <DashboardShell>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">AI code review workspace</h1>
            <p className="mt-3 max-w-2xl text-slate-400">Paste a snippet, choose the language, and generate a polished review with quality metrics and practical fixes.</p>
          </div>
          <div className="glass rounded-2xl px-4 py-3">
            <p className="text-xs text-slate-500">Current usage</p>
            <p className="font-semibold">18 / 20 reviews</p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.85fr]">
          <section className="glass overflow-hidden rounded-3xl">
            <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-500/20">
                  <Code2 className="h-5 w-5 text-violet-200" />
                </div>
                <div>
                  <h2 className="font-semibold">Code editor</h2>
                  <p className="text-sm text-slate-500">{lineCount} lines ready for analysis</p>
                </div>
              </div>
              <div className="relative">
                <select
                  aria-label="Language"
                  className="w-full appearance-none rounded-xl border border-white/10 bg-[#0b1020] px-4 py-3 pr-10 text-sm text-slate-200 outline-none transition focus:border-cyan-300/60 sm:w-48"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                >
                  {["JavaScript", "Python", "Java", "C++", "TypeScript"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-slate-500" />
              </div>
            </div>
            <div className="p-5">
              <textarea
                className="min-h-[430px] w-full resize-none rounded-2xl border border-white/10 bg-[#050816] p-5 font-mono text-sm leading-7 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                spellCheck={false}
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder={"function add(a,b){\nreturn a+b\n}"}
              />
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500">Mock AI response. No backend required.</p>
                <motion.button
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] px-6 py-3 font-semibold text-white shadow-xl shadow-violet-950/30"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setReviewed(true)}
                >
                  <Play className="h-4 w-4" />
                  Review Code
                </motion.button>
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <AnimatePresence mode="wait">
              {reviewed ? (
                <motion.div
                  className="glass rounded-3xl p-6"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  key="review"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-cyan-300">AI Analysis Results</p>
                      <h2 className="mt-1 text-2xl font-semibold">8.5 / 10</h2>
                    </div>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10">
                      <Sparkles className="h-5 w-5 text-cyan-200" />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <MetricBar label="Code Quality Score" value={85} color="linear-gradient(90deg, #10B981, #06B6D4, #8B5CF6)" />
                    <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                        <div>
                          <p className="font-medium text-emerald-100">Bug Detection</p>
                          <p className="text-sm text-slate-400">No critical bugs found</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="mb-3 font-medium">Suggestions</p>
                      <div className="space-y-2">
                        {suggestions.map((item) => (
                          <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3 text-sm text-slate-300" key={item}>
                            <AlertTriangle className="h-4 w-4 text-[#f59e0b]" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
                      {[
                        { label: "Performance", value: "Good", icon: Cpu, color: "text-cyan-200" },
                        { label: "Security", value: "Safe", icon: Lock, color: "text-emerald-200" },
                        { label: "Best Practices", value: "3 improvements", icon: Target, color: "text-violet-200" },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4" key={item.label}>
                            <Icon className={`mb-3 h-5 w-5 ${item.color}`} />
                            <p className="text-xs text-slate-500">{item.label}</p>
                            <p className="mt-1 text-sm font-semibold">{item.value}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className="glass rounded-3xl p-6"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  key="empty"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/[0.06]">
                    <Sparkles className="h-6 w-6 text-cyan-200" />
                  </div>
                  <h2 className="mt-5 text-xl font-semibold">Analysis panel</h2>
                  <p className="mt-2 leading-7 text-slate-400">Run a review to see bug detection, suggestions, security status, and quality scoring.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="glass rounded-3xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Quality trend</p>
                  <h3 className="font-semibold">Average score</h3>
                </div>
                <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-sm text-emerald-200">+12%</span>
              </div>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={reviewTrend}>
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.55} />
                        <stop offset="100%" stopColor="#7C3AED" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <YAxis domain={[6, 10]} hide />
                    <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12 }} />
                    <Area type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={3} fill="url(#scoreGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
