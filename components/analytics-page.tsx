"use client";

import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, AlertCircle, Code2, Gauge } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";

const reviewData = [
  { month: "Jan", reviews: 640 },
  { month: "Feb", reviews: 780 },
  { month: "Mar", reviews: 960 },
  { month: "Apr", reviews: 1240 },
  { month: "May", reviews: 1510 },
  { month: "Jun", reviews: 1780 },
];

const scoreData = [
  { week: "W1", score: 7.8 },
  { week: "W2", score: 8.0 },
  { week: "W3", score: 8.4 },
  { week: "W4", score: 8.7 },
  { week: "W5", score: 8.8 },
];

const issueData = [
  { type: "Bugs", count: 34 },
  { type: "Security", count: 16 },
  { type: "Performance", count: 42 },
  { type: "Quality", count: 87 },
];

const languageData = [
  { name: "TypeScript", value: 34, color: "#06B6D4" },
  { name: "JavaScript", value: 28, color: "#F59E0B" },
  { name: "Python", value: 18, color: "#10B981" },
  { name: "Java", value: 12, color: "#8B5CF6" },
  { name: "C++", value: 8, color: "#EF4444" },
];

const cards = [
  { label: "Reviews Completed", value: "8,492", icon: Activity, tone: "text-cyan-200" },
  { label: "Average Score", value: "8.7", icon: Gauge, tone: "text-emerald-200" },
  { label: "Detected Issues", value: "179", icon: AlertCircle, tone: "text-amber-200" },
  { label: "Top Language", value: "TypeScript", icon: Code2, tone: "text-violet-200" },
];

export function AnalyticsPage() {
  return (
    <DashboardShell>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Analytics</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Engineering review intelligence</h1>
          <p className="mt-3 max-w-2xl text-slate-400">A realistic snapshot of code review velocity, quality movement, issue categories, and language usage.</p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                className="glass rounded-2xl p-5"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                key={card.label}
              >
                <Icon className={`h-5 w-5 ${card.tone}`} />
                <p className="mt-5 text-sm text-slate-500">{card.label}</p>
                <p className="mt-1 text-2xl font-semibold">{card.value}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="glass rounded-3xl p-6">
            <div className="mb-6">
              <h2 className="font-semibold">Reviews Completed</h2>
              <p className="text-sm text-slate-500">Monthly review volume</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reviewData}>
                  <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12 }} />
                  <Bar dataKey="reviews" radius={[8, 8, 0, 0]} fill="#06B6D4" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="glass rounded-3xl p-6">
            <div className="mb-6">
              <h2 className="font-semibold">Average Score</h2>
              <p className="text-sm text-slate-500">Weekly quality score trend</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scoreData}>
                  <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis domain={[7, 10]} axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12 }} />
                  <Line type="monotone" dataKey="score" stroke="#10B981" strokeWidth={3} dot={{ r: 5, fill: "#10B981" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="glass rounded-3xl p-6">
            <div className="mb-6">
              <h2 className="font-semibold">Detected Issues</h2>
              <p className="text-sm text-slate-500">Issue categories from recent reviews</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={issueData} layout="vertical">
                  <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" horizontal={false} />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis dataKey="type" type="category" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} width={90} />
                  <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12 }} />
                  <Bar dataKey="count" radius={[0, 8, 8, 0]} fill="#8B5CF6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="glass rounded-3xl p-6">
            <div className="mb-6">
              <h2 className="font-semibold">Language Usage</h2>
              <p className="text-sm text-slate-500">Review distribution by language</p>
            </div>
            <div className="grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-center">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={languageData} dataKey="value" innerRadius={72} outerRadius={120} paddingAngle={5}>
                      {languageData.map((entry) => (
                        <Cell fill={entry.color} key={entry.name} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {languageData.map((item) => (
                  <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3" key={item.name}>
                    <div className="flex items-center gap-3">
                      <span className="h-3 w-3 rounded-full" style={{ background: item.color }} />
                      <span className="text-sm text-slate-300">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
