"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Toast from "@/components/Toast";
import Toggle from "@/components/Toggle";

const initialDevices = [
  {
    id: "d-1",
    name: "iPhone 15 Pro",
    location: "San Francisco, CA",
    time: "Active now",
    current: true,
  },
  {
    id: "d-2",
    name: "MacBook Pro · Chrome",
    location: "San Francisco, CA",
    time: "2 hours ago",
    current: false,
  },
  {
    id: "d-3",
    name: "iPad Air",
    location: "Oakland, CA",
    time: "Yesterday",
    current: false,
  },
];

export default function SecurityPage() {
  const router = useRouter();
  const [biometric, setBiometric] = useState(true);
  const [twoFA, setTwoFA] = useState(false);
  const [alerts, setAlerts] = useState(true);
  const [largeAlerts, setLargeAlerts] = useState(true);
  const [showLog, setShowLog] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleSignOut = () => {
    setToast("Signing you out…");
    setTimeout(() => router.push("/login"), 600);
  };

  return (
    <AppShell mobileTitle="Security">
      <div className="max-w-container-max mx-auto px-sm py-md">
        <div className="mb-md">
          <h1 className="hidden font-h2 text-h2 text-on-surface mb-xs">
            Security &amp; Settings
          </h1>
          <p className="font-body text-body text-text-secondary">
            Manage your account security and personal preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-md">
          <div className="flex flex-col gap-md">
            {/* Authentication */}
            <section className="bg-surface-container-lowest rounded-lg shadow-card p-md hover:shadow-card-hover transition-shadow">
              <div className="flex items-center gap-3 mb-md">
                <div className="w-10 h-10 rounded-full bg-soft-cream flex items-center justify-center text-primary-container">
                  <Icon name="lock" />
                </div>
                <h2 className="font-h3 text-h3 text-on-surface">
                  Authentication
                </h2>
              </div>
              <div className="flex flex-col divide-y divide-border-light/60">
                <SettingRow
                  title="Biometric Login"
                  description="Use Face ID or Touch ID to log in quickly."
                  control={
                    <Toggle
                      label="Toggle biometric login"
                      checked={biometric}
                      onChange={(v) => {
                        setBiometric(v);
                        setToast(
                          v
                            ? "Biometric login enabled"
                            : "Biometric login disabled",
                        );
                      }}
                    />
                  }
                />
                <SettingRow
                  title="Two-Factor Authentication"
                  description="Require an extra code when logging in."
                  control={
                    <Toggle
                      label="Toggle two-factor authentication"
                      checked={twoFA}
                      onChange={(v) => {
                        setTwoFA(v);
                        setToast(
                          v ? "2FA enabled" : "2FA disabled",
                        );
                      }}
                    />
                  }
                />
              </div>
            </section>

            {/* Alerts & Monitoring */}
            <section className="bg-surface-container-lowest rounded-lg shadow-card p-md hover:shadow-card-hover transition-shadow">
              <div className="flex items-center gap-3 mb-md">
                <div className="w-10 h-10 rounded-full bg-soft-cream flex items-center justify-center text-primary-container">
                  <Icon name="notifications_active" />
                </div>
                <h2 className="font-h3 text-h3 text-on-surface">
                  Alerts &amp; Monitoring
                </h2>
              </div>
              <div className="flex flex-col divide-y divide-border-light/60">
                <SettingRow
                  title="Transaction Alerts"
                  description="Get notified for purchases over a set amount."
                  control={
                    <Toggle
                      label="Toggle transaction alerts"
                      checked={alerts}
                      onChange={setAlerts}
                    />
                  }
                />
                <SettingRow
                  title="Large Purchase Alerts"
                  description="Send an alert when a charge exceeds $250."
                  control={
                    <Toggle
                      label="Toggle large purchase alerts"
                      checked={largeAlerts}
                      onChange={setLargeAlerts}
                    />
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowLog((v) => !v)}
                  className="flex items-center justify-between py-md min-h-[48px] hover:bg-surface-off-white -mx-md px-md transition-colors text-left"
                >
                  <div className="flex flex-col">
                    <span className="font-h3 text-body text-text-primary">
                      Security Log
                    </span>
                    <span className="font-caption text-caption text-text-secondary">
                      Review recent login activity and devices.
                    </span>
                  </div>
                  <Icon
                    name={showLog ? "expand_less" : "chevron_right"}
                    className="text-text-secondary"
                  />
                </button>
                {showLog && (
                  <div className="py-sm space-y-sm">
                    {initialDevices.map((d) => (
                      <div
                        key={d.id}
                        className="flex items-center justify-between bg-surface-container-low rounded-lg px-sm py-2"
                      >
                        <div className="flex items-center gap-sm">
                          <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-text-secondary">
                            <Icon
                              name={
                                d.name.toLowerCase().includes("mac")
                                  ? "laptop_mac"
                                  : d.name.toLowerCase().includes("ipad")
                                    ? "tablet_mac"
                                    : "phone_iphone"
                              }
                            />
                          </div>
                          <div>
                            <p className="font-button text-button text-on-surface">
                              {d.name}
                              {d.current && (
                                <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded-full bg-primary-container/30 text-on-primary-container text-[10px] font-bold uppercase">
                                  This device
                                </span>
                              )}
                            </p>
                            <p className="font-caption text-caption text-text-secondary">
                              {d.location} · {d.time}
                            </p>
                          </div>
                        </div>
                        {!d.current && (
                          <button
                            type="button"
                            onClick={() => setToast(`${d.name} signed out`)}
                            className="text-error-red font-caption text-caption hover:underline"
                          >
                            Sign out
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* PIN & Passwords */}
            <section className="bg-surface-container-lowest rounded-lg shadow-card p-md hover:shadow-card-hover transition-shadow">
              <div className="flex items-center gap-3 mb-md">
                <div className="w-10 h-10 rounded-full bg-soft-cream flex items-center justify-center text-primary-container">
                  <Icon name="pin" />
                </div>
                <h2 className="font-h3 text-h3 text-on-surface">
                  PIN &amp; Passwords
                </h2>
              </div>
              <div className="flex flex-col divide-y divide-border-light/60">
                <ActionRow
                  title="Change PIN"
                  description="Update your 4-digit access code."
                  onClick={() => setToast("PIN change flow opened")}
                />
                <ActionRow
                  title="Change Password"
                  description="Update your online banking password."
                  onClick={() => setToast("Password reset email sent")}
                />
                <ActionRow
                  title="Manage Trusted Devices"
                  description="View and revoke devices that can skip 2FA."
                  onClick={() => setShowLog(true)}
                />
              </div>
            </section>

            {/* Danger zone */}
            <section className="bg-surface-container-lowest rounded-lg shadow-card p-md">
              <div className="flex items-center gap-3 mb-md">
                <div className="w-10 h-10 rounded-full bg-error-container flex items-center justify-center text-error">
                  <Icon name="logout" />
                </div>
                <h2 className="font-h3 text-h3 text-on-surface">Account</h2>
              </div>
              <div className="flex flex-col divide-y divide-border-light/60">
                <ActionRow
                  title="Sign Out"
                  description="End your session on this device."
                  onClick={handleSignOut}
                  destructive
                />
                <Link
                  href="/login"
                  className="flex items-center justify-between py-md min-h-[48px] -mx-md px-md hover:bg-surface-off-white transition-colors"
                >
                  <div>
                    <p className="font-h3 text-body text-text-primary">
                      Switch Account
                    </p>
                    <p className="font-caption text-caption text-text-secondary">
                      Log in with a different profile.
                    </p>
                  </div>
                  <Icon name="chevron_right" className="text-text-secondary" />
                </Link>
              </div>
            </section>
          </div>

          {/* Profile Settings (right column) */}
          <aside className="flex flex-col gap-md">
            <ProfileCardLink />
          </aside>
        </div>
      </div>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </AppShell>
  );
}

function SettingRow({
  title,
  description,
  control,
}: {
  title: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-md min-h-[48px]">
      <div className="flex flex-col pr-sm">
        <span className="font-h3 text-body text-text-primary">{title}</span>
        <span className="font-caption text-caption text-text-secondary">
          {description}
        </span>
      </div>
      {control}
    </div>
  );
}

function ActionRow({
  title,
  description,
  onClick,
  destructive,
}: {
  title: string;
  description: string;
  onClick: () => void;
  destructive?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-between py-md min-h-[48px] -mx-md px-md hover:bg-surface-off-white transition-colors text-left"
    >
      <div>
        <p
          className={`font-h3 text-body ${destructive ? "text-error-red" : "text-text-primary"}`}
        >
          {title}
        </p>
        <p className="font-caption text-caption text-text-secondary">
          {description}
        </p>
      </div>
      <Icon name="chevron_right" className="text-text-secondary" />
    </button>
  );
}

function ProfileCardLink() {
  return (
    <Link
      href="/profile"
      className="bg-surface-off-white rounded-lg border border-border-light p-md flex items-center gap-3 hover:shadow-card transition-shadow"
    >
      <div className="w-12 h-12 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary-container">
        <Icon name="person" />
      </div>
      <div className="flex-1">
        <p className="font-h3 text-body text-on-surface">Profile Settings</p>
        <p className="font-caption text-caption text-text-secondary">
          Update name, contact, and address.
        </p>
      </div>
      <Icon name="chevron_right" className="text-text-secondary" />
    </Link>
  );
}
