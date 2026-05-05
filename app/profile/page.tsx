"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Toast from "@/components/Toast";
import { profile } from "@/data/mockData";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    address: profile.address,
  });
  const [editing, setEditing] = useState<keyof typeof data | null>(null);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [confirmingLogout, setConfirmingLogout] = useState(false);

  const startEdit = (field: keyof typeof data) => {
    setEditing(field);
    setDraft(data[field]);
  };

  const saveEdit = () => {
    if (!editing) return;
    setData((prev) => ({ ...prev, [editing]: draft }));
    setToast(`${labelFor(editing)} updated`);
    setEditing(null);
  };

  const handleSignOut = () => {
    setConfirmingLogout(false);
    setToast("Signing you out…");
    setTimeout(() => router.push("/login"), 600);
  };

  return (
    <AppShell mobileTitle="Profile" showMobileBack>
      <div className="max-w-container-max mx-auto px-sm py-md">
        <div className="hidden mb-md">
          <h1 className="font-h2 text-h2 text-on-surface mb-xs">Profile</h1>
          <p className="font-body text-body text-text-secondary">
            Manage your personal information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-md">
          {/* Profile Card */}
          <section className="bg-surface-container-lowest rounded-xl shadow-card p-md flex flex-col items-center text-center">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-soft-cream mb-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setToast("Photo upload coming soon")}
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-card hover:bg-action-green-hover transition-colors"
                aria-label="Change photo"
              >
                <Icon name="photo_camera" className="text-base" />
              </button>
            </div>
            <h2 className="font-h3 text-h3 text-on-surface">{data.name}</h2>
            <p className="font-caption text-caption text-text-secondary mb-md">
              {data.email}
            </p>
            <div className="grid grid-cols-3 gap-2 w-full">
              <Stat label="Member" value="2 yrs" />
              <Stat label="Tier" value="Plus" />
              <Stat label="Cards" value="2" />
            </div>
          </section>

          {/* Editable Details */}
          <section className="bg-surface-container-lowest rounded-xl shadow-card p-md">
            <h3 className="font-h3 text-h3 text-on-surface mb-md">
              Personal Details
            </h3>
            <div className="flex flex-col gap-md">
              <Field
                label="Full Name"
                value={data.name}
                editing={editing === "name"}
                draft={draft}
                onDraftChange={setDraft}
                onEdit={() => startEdit("name")}
                onSave={saveEdit}
                onCancel={() => setEditing(null)}
              />
              <Field
                label="Email Address"
                value={data.email}
                editing={editing === "email"}
                draft={draft}
                onDraftChange={setDraft}
                onEdit={() => startEdit("email")}
                onSave={saveEdit}
                onCancel={() => setEditing(null)}
                type="email"
              />
              <Field
                label="Phone Number"
                value={data.phone}
                editing={editing === "phone"}
                draft={draft}
                onDraftChange={setDraft}
                onEdit={() => startEdit("phone")}
                onSave={saveEdit}
                onCancel={() => setEditing(null)}
                type="tel"
              />
              <Field
                label="Mailing Address"
                value={data.address}
                editing={editing === "address"}
                draft={draft}
                onDraftChange={setDraft}
                onEdit={() => startEdit("address")}
                onSave={saveEdit}
                onCancel={() => setEditing(null)}
                multiline
              />
            </div>

            <div className="border-t border-border-light/60 mt-md pt-md">
              <h3 className="font-h3 text-h3 text-on-surface mb-md">
                Preferences
              </h3>
              <div className="flex flex-col divide-y divide-border-light/60">
                <Link
                  href="/security"
                  className="flex items-center justify-between py-md min-h-[48px] hover:bg-surface-off-white -mx-md px-md transition-colors"
                >
                  <div>
                    <p className="font-h3 text-body text-text-primary">
                      Security &amp; Sign-in
                    </p>
                    <p className="font-caption text-caption text-text-secondary">
                      Biometric login, 2FA, devices.
                    </p>
                  </div>
                  <Icon name="chevron_right" className="text-text-secondary" />
                </Link>
                <button
                  type="button"
                  onClick={() => setToast("Statement exported as PDF")}
                  className="flex items-center justify-between py-md min-h-[48px] hover:bg-surface-off-white -mx-md px-md transition-colors text-left"
                >
                  <div>
                    <p className="font-h3 text-body text-text-primary">
                      Download Statement
                    </p>
                    <p className="font-caption text-caption text-text-secondary">
                      Export the last 90 days as PDF.
                    </p>
                  </div>
                  <Icon name="chevron_right" className="text-text-secondary" />
                </button>
                <button
                  type="button"
                  onClick={() => setToast("Help center opened")}
                  className="flex items-center justify-between py-md min-h-[48px] hover:bg-surface-off-white -mx-md px-md transition-colors text-left"
                >
                  <div>
                    <p className="font-h3 text-body text-text-primary">
                      Help &amp; Support
                    </p>
                    <p className="font-caption text-caption text-text-secondary">
                      Contact us or browse FAQ.
                    </p>
                  </div>
                  <Icon name="chevron_right" className="text-text-secondary" />
                </button>
              </div>
            </div>
          </section>

          {/* Sign Out */}
          <button
            type="button"
            onClick={() => setConfirmingLogout(true)}
            className="w-full h-12 flex items-center justify-center gap-xs bg-error-container text-on-error-container font-button text-button rounded-lg hover:bg-error-container/80 active:scale-[0.99] transition-all border border-error/20"
          >
            <Icon name="logout" className="text-[20px]" />
            Sign Out
          </button>
          <p className="font-caption text-caption text-text-secondary text-center">
            You&rsquo;ll need to log in again to access your account.
          </p>
        </div>
      </div>

      {confirmingLogout && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm sign out"
          className="fixed inset-0 z-[60] bg-black/50 flex items-end sm:items-center justify-center p-sm"
          onClick={() => setConfirmingLogout(false)}
        >
          <div
            className="bg-surface-container-lowest rounded-xl p-md w-full max-w-[380px] shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-md">
              <div className="w-10 h-10 rounded-full bg-error-container flex items-center justify-center text-error">
                <Icon name="logout" />
              </div>
              <h2 className="font-h3 text-h3 text-on-surface">Sign out?</h2>
            </div>
            <p className="font-body text-body text-text-secondary mb-md">
              You&rsquo;ll need to enter your username and password to sign back
              in.
            </p>
            <div className="flex gap-sm">
              <button
                type="button"
                onClick={() => setConfirmingLogout(false)}
                className="flex-1 h-12 bg-transparent border border-border-light text-text-secondary font-button text-button rounded-lg hover:bg-surface-container-low transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex-1 h-12 bg-error text-on-error font-button text-button rounded-lg hover:opacity-90 transition-opacity"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </AppShell>
  );
}

function labelFor(key: string) {
  switch (key) {
    case "name":
      return "Full name";
    case "email":
      return "Email address";
    case "phone":
      return "Phone number";
    case "address":
      return "Mailing address";
    default:
      return "Field";
  }
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface-container-low rounded-lg py-2">
      <p className="font-h3 text-body text-on-surface">{value}</p>
      <p className="font-caption text-[12px] text-text-secondary">{label}</p>
    </div>
  );
}

function Field({
  label,
  value,
  editing,
  draft,
  onDraftChange,
  onEdit,
  onSave,
  onCancel,
  type = "text",
  multiline,
}: {
  label: string;
  value: string;
  editing: boolean;
  draft: string;
  onDraftChange: (s: string) => void;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  type?: string;
  multiline?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-label text-label text-text-secondary">
        {label}
      </label>
      {editing ? (
        <div className="flex flex-col gap-2">
          {multiline ? (
            <textarea
              value={draft}
              onChange={(e) => onDraftChange(e.target.value)}
              rows={3}
              className="w-full bg-surface-container-lowest border border-border-light rounded p-3 font-body text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
            />
          ) : (
            <input
              type={type}
              value={draft}
              onChange={(e) => onDraftChange(e.target.value)}
              className="w-full h-12 bg-surface-container-lowest border border-border-light rounded px-4 font-body text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
            />
          )}
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1.5 rounded-lg border border-border-light text-text-secondary font-caption text-caption hover:bg-surface-container-low transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onSave}
              className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-caption text-caption hover:bg-action-green-hover transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-surface-container-lowest border border-border-light rounded p-3 flex items-start justify-between min-h-[48px]">
          <p className="font-body text-body text-text-primary whitespace-pre-line max-w-[80%]">
            {value}
          </p>
          <button
            type="button"
            onClick={onEdit}
            className="p-2 text-text-secondary hover:text-primary-container transition-colors h-9 min-w-[36px] flex items-center justify-center"
            aria-label={`Edit ${label}`}
          >
            <Icon name="edit" className="text-[20px]" />
          </button>
        </div>
      )}
    </div>
  );
}
