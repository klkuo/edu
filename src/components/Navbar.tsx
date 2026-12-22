"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Languages,
  LayoutDashboard,
  Menu,
  Network,
  RotateCcw,
  Settings,
  X,
  Zap,
} from "lucide-react";
import { useEdu } from "@/lib/storage";
import { SettingsDialog } from "./SettingsDialog";

const NAV_ITEMS = [
  { href: "/", label: "衝刺總覽", icon: LayoutDashboard },
  { href: "/map", label: "國七～九知識地圖", icon: Network },
  { href: "/study", label: "段落學習室", icon: BookOpen },
  { href: "/vocab", label: "英語單字館", icon: Languages },
  { href: "/mnemonics", label: "口訣速記", icon: Zap },
  { href: "/exam", label: "會考實戰＆落點", icon: ClipboardCheck },
  { href: "/mistakes", label: "智慧錯題本", icon: RotateCcw },
];

export function Navbar() {
  const pathname = usePathname();
  const { profile, mistakes } = useEdu();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const activeMistakes = mistakes.filter((m) => !m.resolved).length;

  const isActive = (href: string) => {
    const clean = pathname?.replace(/\/$/, "") || "/";
    if (href === "/") return clean === "/" || clean === "/edu";
    return clean === href || clean.endsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-base font-bold tracking-tight text-slate-900">
                會考通
                <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                  封閉全開版
                </span>
              </div>
              <div className="text-[11px] text-slate-500">國七～九全科融會貫通</div>
            </div>
          </Link>

          <nav aria-label="主要導覽" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-blue-50/70 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{label}</span>
                  {href === "/mistakes" && activeMistakes > 0 && (
                    <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[11px] font-bold text-rose-700">
                      {activeMistakes}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              <Settings className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span className="hidden sm:inline">國{profile.grade}・{profile.displayName}</span>
              <span className="sm:hidden">設定</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label="切換導覽選單"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="行動版導覽"
            className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                        active ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {label}
                      </span>
                      {href === "/mistakes" && activeMistakes > 0 && (
                        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700">
                          {activeMistakes}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
