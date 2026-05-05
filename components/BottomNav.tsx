"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const items = [
  { href: "/dashboard", label: "Home", icon: "home" },
  { href: "/accounts", label: "Accounts", icon: "credit_card" },
  { href: "/transfer", label: "Transfers", icon: "swap_horiz" },
  { href: "/history", label: "History", icon: "history" },
  { href: "/security", label: "Security", icon: "shield" },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="bg-white/95 backdrop-blur-md fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] rounded-t-2xl shadow-nav z-50 flex justify-around items-center px-3 py-2 pb-safe">
      {items.map((item) => {
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center gap-0.5 transition-all active:scale-95 min-w-[48px] min-h-[48px] rounded-xl px-2 py-1 ${
              active
                ? "bg-[#87E64B] text-zinc-900"
                : "text-zinc-400 hover:text-zinc-600"
            }`}
          >
            <Icon name={item.icon} filled={active} className="text-[22px]" />
            <span className="text-[11px] font-bold font-h3">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
