"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Code2, Gauge, History, LayoutDashboard, Settings } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Code Reviews", href: "/dashboard", icon: Code2 },
  { label: "History", href: "/dashboard", icon: History },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/dashboard", icon: Settings },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="dashboard-grid min-h-screen bg-[#0b1020] text-white">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="soft-border glass lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:rounded-none lg:border-y-0 lg:border-l-0">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 p-5 lg:block">
            <Link href="/" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#06b6d4]">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">DevFlow</p>
                <p className="text-xs text-slate-500">AI Review Platform</p>
              </div>
            </Link>
            <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200 lg:mt-6 lg:inline-block">
              Live demo
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto p-3 lg:block lg:space-y-2 lg:p-5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.label === "Dashboard" && pathname === "/dashboard");
              return (
                <Link
                  className={`group relative flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    active ? "bg-white/[0.09] text-white" : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                  href={item.href}
                  key={item.label}
                >
                  {active && (
                    <motion.span
                      className="absolute inset-y-2 left-0 w-1 rounded-full bg-cyan-300"
                      layoutId="sidebar-active"
                    />
                  )}
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="m-5 hidden rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 lg:block">
            <p className="text-sm font-semibold text-cyan-100">Team workspace</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">47 reviews completed this week with an average score of 8.7.</p>
          </div>
        </aside>
        <section className="flex-1 p-4 sm:p-6 lg:p-8">{children}</section>
      </div>
    </main>
  );
}
