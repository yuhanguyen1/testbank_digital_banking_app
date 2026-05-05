"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { profile } from "@/data/mockData";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";

type TopAppBarProps = {
  mobileTitle?: string;
  showMobileBack?: boolean;
};

export default function TopAppBar({
  mobileTitle,
  showMobileBack = false,
}: TopAppBarProps) {
  const router = useRouter();

  return (
    <header className="flex items-center justify-between px-sm h-14 bg-surface sticky top-0 z-40 border-b border-border-light/50">
      {showMobileBack ? (
        <button
          type="button"
          onClick={() => router.back()}
          className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors"
          aria-label="Back"
        >
          <Icon name="arrow_back" className="text-on-surface" />
        </button>
      ) : (
        <div className="flex items-center gap-xs">
          <Icon
            name="account_balance_wallet"
            filled
            className="text-primary-container text-2xl"
          />
          <span className="font-h3 text-h3 text-on-surface">TestBank</span>
        </div>
      )}
      {mobileTitle && (
        <span className="font-h3 text-h3 text-on-surface absolute left-1/2 -translate-x-1/2">
          {mobileTitle}
        </span>
      )}
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <button
          type="button"
          onClick={() => router.push("/history?tab=notifications")}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low text-text-secondary transition-colors"
          aria-label="Notifications"
        >
          <Icon name="notifications" />
        </button>
        <Link
          href="/profile"
          className="w-9 h-9 rounded-full bg-surface-variant overflow-hidden border border-border-light"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={profile.name}
            src={profile.avatar}
            className="w-full h-full object-cover"
          />
        </Link>
      </div>
    </header>
  );
}
