"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import {
  formatCurrency,
  notifications,
  transactions,
  type Transaction,
} from "@/data/mockData";

const groupOrder: Transaction["dateGroup"][] = [
  "Today",
  "Yesterday",
  "This Week",
  "Earlier",
];

function HistoryContent() {
  const params = useSearchParams();
  const initialTab = params.get("tab") === "notifications" ? "notifications" : "transactions";
  const [tab, setTab] = useState<"transactions" | "notifications">(initialTab);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");

  const filteredTx = useMemo(() => {
    return transactions.filter((tx) => {
      if (filter === "income" && tx.amount <= 0) return false;
      if (filter === "expense" && tx.amount >= 0) return false;
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        tx.merchant.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q)
      );
    });
  }, [filter, search]);

  const grouped = useMemo(() => {
    const map = new Map<Transaction["dateGroup"], Transaction[]>();
    for (const tx of filteredTx) {
      const list = map.get(tx.dateGroup) ?? [];
      list.push(tx);
      map.set(tx.dateGroup, list);
    }
    return groupOrder
      .map((g) => ({ group: g, items: map.get(g) ?? [] }))
      .filter((entry) => entry.items.length > 0);
  }, [filteredTx]);

  const monthSpend = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of transactions) {
      if (t.amount >= 0) continue;
      map.set(t.category, (map.get(t.category) ?? 0) + Math.abs(t.amount));
    }
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, []);

  return (
    <div className="max-w-container-max mx-auto px-sm py-md">
      {/* Tabs */}
      <div className="flex items-center mb-md bg-surface-container-low rounded-lg p-1 max-w-md mx-auto shadow-sm">
        <button
          type="button"
          onClick={() => setTab("transactions")}
          className={`flex-1 py-3 text-center font-button text-button rounded-md transition-all ${
            tab === "transactions"
              ? "bg-surface-container-lowest shadow-sm text-on-surface"
              : "text-text-secondary hover:text-on-surface"
          }`}
        >
          Transactions
        </button>
        <button
          type="button"
          onClick={() => setTab("notifications")}
          className={`flex-1 py-3 text-center font-button text-button rounded-md transition-all relative ${
            tab === "notifications"
              ? "bg-surface-container-lowest shadow-sm text-on-surface"
              : "text-text-secondary hover:text-on-surface"
          }`}
        >
          Notifications
          {notifications.some((n) => !n.read) && (
            <span className="absolute top-2 right-3 w-2 h-2 rounded-full bg-error-red" />
          )}
        </button>
      </div>

      {tab === "transactions" ? (
        <>
          <div className="flex flex-col gap-sm mb-md">
            <div className="relative flex-1">
              <Icon
                name="search"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search transactions..."
                className="w-full h-12 pl-12 pr-4 bg-surface-container-lowest border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent font-body text-body text-on-surface shadow-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className="h-12 px-6 bg-surface-container-lowest border border-border-light rounded-lg flex items-center gap-xs font-button text-button text-text-secondary hover:bg-surface-container-low transition-colors shadow-sm"
            >
              <Icon name="filter_list" />
              Filter
              {filter !== "all" && (
                <span className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-container text-on-primary-container text-[10px] font-bold">
                  1
                </span>
              )}
            </button>
          </div>

          {showFilters && (
            <div className="bg-surface-container-lowest rounded-lg shadow-sm border border-border-light p-sm mb-md flex gap-2 flex-wrap">
              {(["all", "income", "expense"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`px-md py-1.5 rounded-full font-caption text-caption transition-colors ${
                    filter === f
                      ? "bg-primary-container text-on-primary-container"
                      : "bg-surface-container text-text-tertiary hover:bg-surface-container-high"
                  }`}
                >
                  {f === "all" ? "All" : f === "income" ? "Income" : "Expense"}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-md">
            <div className="space-y-md">
              {grouped.length === 0 && (
                <div className="bg-surface-container-lowest rounded-xl border border-border-light p-lg text-center">
                  <Icon
                    name="search_off"
                    className="text-[40px] text-text-secondary mb-2"
                  />
                  <p className="font-body text-body text-text-secondary">
                    No transactions match your filters.
                  </p>
                </div>
              )}
              {grouped.map(({ group, items }) => (
                <section key={group}>
                  <h3 className="font-h3 text-h3 text-text-tertiary mb-sm px-2">
                    {group}
                  </h3>
                  <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-border-light overflow-hidden">
                    {items.map((tx, i) => (
                      <div
                        key={tx.id}
                        id={tx.id}
                        className={`flex items-center justify-between p-md hover:bg-surface-off-white transition-colors group ${
                          i !== items.length - 1
                            ? "border-b border-border-light/60"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-sm">
                          <div
                            className={`w-12 h-12 rounded-full ${tx.iconBg} flex items-center justify-center group-hover:scale-105 transition-transform`}
                          >
                            <Icon
                              name={tx.icon}
                              className={`${tx.iconColor} text-[20px]`}
                            />
                          </div>
                          <div>
                            <h4 className="font-h3 text-body text-on-surface mb-1">
                              {tx.merchant}
                            </h4>
                            <p className="font-caption text-caption text-text-secondary">
                              {tx.category} · {tx.date}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p
                            className={`font-h3 text-body mb-1 ${
                              tx.amount > 0
                                ? "text-primary"
                                : "text-on-surface"
                            }`}
                          >
                            {formatCurrency(tx.amount, { sign: true })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <aside className="hidden">
              <div className="bg-surface-container-lowest rounded-xl shadow-card p-md border border-border-light/40 sticky top-[110px]">
                <h3 className="font-h3 text-h3 text-on-surface mb-md">
                  This Month
                </h3>
                <div className="flex items-end gap-xs mb-lg">
                  <span className="font-display text-[36px] text-on-surface leading-none">
                    {formatCurrency(monthSpend)}
                  </span>
                  <span className="font-body text-body text-text-secondary mb-1">
                    spent
                  </span>
                </div>
                <div className="space-y-sm">
                  {categoryBreakdown.map(([cat, total], idx) => (
                    <div
                      key={cat}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            ["bg-primary-container",
                            "bg-secondary-fixed",
                            "bg-tertiary-fixed",
                            "bg-outline-variant"][idx % 4]
                          }`}
                        />
                        <span className="font-body text-body text-text-secondary">
                          {cat}
                        </span>
                      </div>
                      <span className="font-button text-button text-on-surface">
                        {formatCurrency(total)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </>
      ) : (
        <NotificationsList />
      )}
    </div>
  );
}

function NotificationsList() {
  const [list, setList] = useState(notifications);
  const markAllRead = () =>
    setList((prev) => prev.map((n) => ({ ...n, read: true })));
  const toggleRead = (id: string) =>
    setList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
    );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-md">
        <h3 className="font-h3 text-h3 text-on-surface">Notifications</h3>
        <button
          type="button"
          onClick={markAllRead}
          className="font-caption text-caption text-secondary hover:underline"
        >
          Mark all as read
        </button>
      </div>
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-border-light overflow-hidden">
        {list.map((n, i) => (
          <button
            key={n.id}
            type="button"
            onClick={() => toggleRead(n.id)}
            className={`w-full text-left flex items-start gap-sm p-md hover:bg-surface-off-white transition-colors ${
              i !== list.length - 1 ? "border-b border-border-light/60" : ""
            } ${!n.read ? "bg-soft-cream/20" : ""}`}
          >
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                n.type === "security"
                  ? "bg-error-container/40 text-on-error-container"
                  : n.type === "promo"
                    ? "bg-tertiary-fixed text-on-tertiary-fixed"
                    : "bg-soft-cream text-primary-container"
              }`}
            >
              <Icon name={n.icon} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-h3 text-body text-on-surface truncate">
                  {n.title}
                </h4>
                <span className="font-caption text-caption text-text-secondary shrink-0">
                  {n.time}
                </span>
              </div>
              <p className="font-caption text-caption text-text-secondary mt-1">
                {n.body}
              </p>
            </div>
            {!n.read && (
              <span className="w-2 h-2 rounded-full bg-error-red mt-2 shrink-0" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HistoryPage() {
  return (
    <AppShell mobileTitle="History">
      <Suspense fallback={<div className="p-md">Loading…</div>}>
        <HistoryContent />
      </Suspense>
    </AppShell>
  );
}
