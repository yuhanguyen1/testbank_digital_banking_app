"use client";

import { useEffect } from "react";
import Icon from "./Icon";

type ToastProps = {
  message: string;
  type?: "success" | "info" | "error";
  onDismiss: () => void;
  duration?: number;
};

export default function Toast({
  message,
  type = "success",
  onDismiss,
  duration = 2500,
}: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, duration);
    return () => clearTimeout(t);
  }, [duration, onDismiss]);

  const icon =
    type === "success"
      ? "check_circle"
      : type === "error"
        ? "error"
        : "info";

  const color =
    type === "success"
      ? "text-primary-container"
      : type === "error"
        ? "text-error-red"
        : "text-secondary";

  return (
    <div
      role="status"
      className="toast-in fixed left-1/2 bottom-[110px] z-[60] -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-md py-sm rounded-lg shadow-card flex items-center gap-xs max-w-[90vw]"
    >
      <Icon name={icon} className={`text-[22px] ${color}`} filled />
      <span className="font-body text-body">{message}</span>
    </div>
  );
}
