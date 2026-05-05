"use client";

import Link from "next/link";
import { useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Toast from "@/components/Toast";
import {
  formatCurrency,
  profile,
  totalBalance,
  transactions,
} from "@/data/mockData";

const quickActions = [
  { label: "Send", icon: "send", href: "/transfer" },
  { label: "Pay", icon: "payments", href: "/transfer?mode=pay" },
  { label: "Request", icon: "call_received", href: "/transfer?mode=request" },
  { label: "Scan", icon: "qr_code_scanner", href: "/scan" },
];

export default function DashboardPage() {
  const [hidden, setHidden] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const recent = transactions.slice(0, 4);

  return (
    <AppShell>
      <div className="max-w-container-max mx-auto px-sm py-md grid grid-cols-1 gap-md">
        <div className="flex flex-col gap-md">
          {/* Greeting */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-caption text-caption text-text-secondary">
                Good afternoon
              </p>
              <h1 className="font-h3 text-h3 text-on-surface">
                {profile.firstName} 👋
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setHidden((v) => !v)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low text-text-secondary transition-colors"
              aria-label={hidden ? "Show balances" : "Hide balances"}
            >
              <Icon name={hidden ? "visibility_off" : "visibility"} />
            </button>
          </div>

          {/* Total Balance Card */}
          <div className="bg-surface-container-lowest rounded-xl p-md shadow-card hover:shadow-card-hover transition-shadow duration-300 relative overflow-hidden group border border-border-light/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-primary-container/20 transition-colors duration-500" />
            <div className="relative z-10 flex flex-col gap-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label text-text-secondary">
                  Total Balance
                </span>
                <button
                  type="button"
                  onClick={() => setHidden((v) => !v)}
                  className="hidden w-9 h-9 items-center justify-center rounded-full hover:bg-surface-container-low text-text-secondary transition-colors"
                  aria-label={hidden ? "Show balances" : "Hide balances"}
                >
                  <Icon name={hidden ? "visibility_off" : "visibility"} />
                </button>
              </div>
              <div className="flex items-baseline gap-xs flex-wrap">
                <span className="font-display text-[40px] leading-none text-on-surface">
                  {hidden ? "••••••" : formatCurrency(totalBalance)}
                </span>
                <span className="font-body text-body text-primary font-medium flex items-center bg-primary-container/20 px-2 py-1 rounded-full">
                  <Icon name="trending_up" className="text-sm mr-1" /> +2.4%
                </span>
              </div>
            </div>
            <div className="relative z-10 mt-md flex flex-wrap gap-sm">
              <button
                type="button"
                onClick={() => setToast("Funded $250.00 to Everyday Checking")}
                className="bg-primary-container text-on-primary-container font-button text-button px-md py-sm rounded-lg shadow-[0_5px_15px_rgba(135,230,75,0.3)] hover:shadow-[0_8px_25px_rgba(135,230,75,0.5)] active:scale-95 transition-all flex items-center gap-xs"
              >
                <Icon name="add" /> Add Funds
              </button>
              <Link
                href="/history"
                className="bg-transparent border border-border-light text-text-secondary font-button text-button px-md py-sm rounded-lg hover:bg-surface-variant active:scale-95 transition-all"
              >
                Statements
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-sm">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex flex-col items-center justify-center gap-xs bg-surface-container-lowest rounded-xl p-sm shadow-[0_5px_25px_0_rgba(0,0,0,0.05)] hover:shadow-card-hover hover:-translate-y-1 transition-all border border-border-light/30 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center group-hover:bg-primary-container/20 transition-colors">
                  <Icon
                    name={action.icon}
                    filled
                    className="text-primary-container text-2xl"
                  />
                </div>
                <span className="font-label text-label text-on-surface font-semibold">
                  {action.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Promo / Insight */}
          <div className="bg-surface-warm rounded-xl p-md border border-border-light/30">
            <div className="flex items-start gap-md">
              <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 shadow-sm">
                <Icon
                  name="savings"
                  filled
                  className="text-primary-container text-2xl"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-h3 text-h3 text-on-surface mb-1">
                  Earn 4.5% APY
                </h3>
                <p className="font-body text-body text-text-secondary mb-sm">
                  Move idle balances to your High-Yield Savings to grow them
                  faster — no fees, no minimums.
                </p>
                <Link
                  href="/accounts"
                  className="inline-flex items-center gap-xs font-button text-button text-text-primary hover:underline"
                >
                  Learn more <Icon name="arrow_forward" className="text-base" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="flex flex-col gap-md">
          <div className="bg-surface-container-lowest rounded-xl p-md shadow-card border border-border-light/30 flex-1">
            <div className="flex items-center justify-between mb-md">
              <h2 className="font-h3 text-h3 text-on-surface">Recent Activity</h2>
              <Link
                href="/history"
                className="font-caption text-caption text-secondary hover:underline"
              >
                View All
              </Link>
            </div>
            <ul className="flex flex-col gap-sm">
              {recent.map((tx) => (
                <li key={tx.id}>
                  <Link
                    href={`/history#${tx.id}`}
                    className="flex items-center justify-between p-xs hover:bg-surface-container-low rounded-lg transition-colors group"
                  >
                    <div className="flex items-center gap-sm">
                      <div
                        className={`w-10 h-10 rounded-full ${tx.iconBg} flex items-center justify-center ${tx.iconColor} border border-border-light/40`}
                      >
                        <Icon name={tx.icon} className="text-[20px]" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label text-label text-on-surface font-semibold">
                          {tx.merchant}
                        </span>
                        <span className="font-caption text-caption text-text-secondary">
                          {tx.date}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-label text-label font-semibold ${
                        tx.amount > 0 ? "text-primary" : "text-on-surface"
                      }`}
                    >
                      {hidden
                        ? "•••••"
                        : formatCurrency(tx.amount, { sign: true })}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </AppShell>
  );
}
