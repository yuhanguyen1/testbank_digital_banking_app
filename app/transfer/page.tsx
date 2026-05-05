"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import {
  accounts,
  formatCurrency,
  payees,
  type Account,
  type Payee,
} from "@/data/mockData";

type Step = "form" | "review" | "success";

function TransferContent() {
  const router = useRouter();
  const params = useSearchParams();
  const mode = params.get("mode") ?? "send";

  const [fromAccount, setFromAccount] = useState<Account>(accounts[0]);
  const [showAccountPicker, setShowAccountPicker] = useState(false);
  const [recipient, setRecipient] = useState<Payee | null>(null);
  const [search, setSearch] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [step, setStep] = useState<Step>("form");

  const filteredPayees = useMemo(() => {
    if (!search) return payees;
    const q = search.toLowerCase();
    return payees.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.account.toLowerCase().includes(q) ||
        p.bank.toLowerCase().includes(q),
    );
  }, [search]);

  const numericAmount = parseFloat(amount || "0");
  const canReview =
    !!recipient && numericAmount > 0 && numericAmount <= fromAccount.balance;

  const title =
    mode === "request" ? "Request Money" : mode === "pay" ? "Pay" : "Send Funds";
  const subtitle =
    mode === "request"
      ? "Ask anyone for money — instantly."
      : mode === "pay"
        ? "Pay a merchant or biller."
        : "Securely transfer money to anyone, anywhere.";

  if (step === "success") {
    return (
      <div className="max-w-md mx-auto px-sm pt-section text-center">
        <div className="bg-surface-container-lowest rounded-xl p-lg shadow-card border border-border-light/30">
          <div className="w-20 h-20 rounded-full bg-primary-container/20 flex items-center justify-center mx-auto mb-md">
            <Icon
              name="check_circle"
              filled
              className="text-primary-container text-[56px]"
            />
          </div>
          <h2 className="font-h2 text-h3 text-on-surface mb-2">
            Transfer Sent
          </h2>
          <p className="font-body text-body text-text-secondary mb-md">
            {formatCurrency(numericAmount)} sent to{" "}
            <span className="text-on-surface font-semibold">
              {recipient?.name}
            </span>
            .
          </p>
          <div className="bg-surface-container-low rounded-lg p-sm text-left flex flex-col gap-2 mb-md font-caption text-caption">
            <div className="flex justify-between">
              <span className="text-text-secondary">Reference</span>
              <span className="text-on-surface font-semibold">
                TB-{Date.now().toString().slice(-8)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">From</span>
              <span className="text-on-surface">{fromAccount.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Fee</span>
              <span className="text-on-surface">$0.00</span>
            </div>
            {note && (
              <div className="flex justify-between">
                <span className="text-text-secondary">Note</span>
                <span className="text-on-surface">{note}</span>
              </div>
            )}
          </div>
          <div className="flex gap-sm">
            <Link
              href="/dashboard"
              className="flex-1 h-12 flex items-center justify-center bg-transparent border border-border-light text-text-secondary font-button text-button rounded-lg hover:bg-surface-container transition-colors"
            >
              Done
            </Link>
            <button
              type="button"
              onClick={() => {
                setAmount("");
                setNote("");
                setRecipient(null);
                setStep("form");
              }}
              className="flex-1 h-12 bg-primary-container text-on-primary-container font-button text-button rounded-lg hover:bg-action-green-hover shadow-card transition-all"
            >
              Send Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "review") {
    return (
      <div className="max-w-md mx-auto px-sm pt-md">
        <div className="bg-surface-container-lowest rounded-xl shadow-card p-md border border-border-light/30">
          <h2 className="font-h2 text-h3 text-on-surface text-center mb-1">
            Review &amp; Confirm
          </h2>
          <p className="font-caption text-caption text-text-secondary text-center mb-md">
            Make sure these details look right.
          </p>
          <div className="text-center mb-md">
            <p className="font-caption text-caption text-text-secondary uppercase tracking-widest">
              Sending
            </p>
            <p className="font-display text-[40px] text-on-surface">
              {formatCurrency(numericAmount)}
            </p>
          </div>
          <div className="flex flex-col divide-y divide-border-light/60 mb-md">
            <div className="flex items-center justify-between py-sm">
              <span className="font-label text-label text-text-secondary">
                From
              </span>
              <span className="font-button text-button text-on-surface">
                {fromAccount.name}
              </span>
            </div>
            <div className="flex items-center justify-between py-sm">
              <span className="font-label text-label text-text-secondary">
                To
              </span>
              <span className="font-button text-button text-on-surface">
                {recipient?.name}
              </span>
            </div>
            <div className="flex items-center justify-between py-sm">
              <span className="font-label text-label text-text-secondary">
                Account
              </span>
              <span className="font-caption text-caption text-on-surface">
                {recipient?.bank} {recipient?.account}
              </span>
            </div>
            <div className="flex items-center justify-between py-sm">
              <span className="font-label text-label text-text-secondary">
                Fee
              </span>
              <span className="font-button text-button text-primary">Free</span>
            </div>
            {note && (
              <div className="flex items-center justify-between py-sm">
                <span className="font-label text-label text-text-secondary">
                  Note
                </span>
                <span className="font-caption text-caption text-on-surface">
                  {note}
                </span>
              </div>
            )}
          </div>
          <div className="flex gap-sm">
            <button
              type="button"
              onClick={() => setStep("form")}
              className="flex-1 h-12 bg-transparent border border-border-light text-text-secondary font-button text-button rounded-lg hover:bg-surface-container transition-colors"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setStep("success")}
              className="flex-1 h-12 bg-primary-container text-on-primary-container font-button text-button rounded-lg hover:bg-action-green-hover shadow-card transition-all active:scale-[0.99]"
            >
              Confirm &amp; Send
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-sm pt-md">
      <div className="hidden mb-xl text-center">
        <h2 className="font-h1 text-h2 text-on-surface mb-xs">{title}</h2>
        <p className="font-body text-body text-text-secondary">{subtitle}</p>
      </div>

      <div className="bg-surface-container-lowest rounded-xl shadow-card p-md border border-border-light/30">
        <section className="mb-lg">
          <h3 className="font-h3 text-h3 text-on-surface mb-sm flex items-center gap-xs">
            <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm">
              1
            </span>
            From Account
          </h3>
          <button
            type="button"
            onClick={() => setShowAccountPicker((v) => !v)}
            className="w-full text-left border border-border-light rounded-lg p-sm flex items-center justify-between hover:bg-surface-container-low transition-colors"
          >
            <div className="flex items-center gap-sm">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                <Icon
                  name={fromAccount.icon}
                  className="text-text-secondary"
                />
              </div>
              <div>
                <p className="font-label text-label font-bold text-text-primary">
                  {fromAccount.name}
                </p>
                <p className="font-caption text-caption text-text-secondary">
                  Available: {formatCurrency(fromAccount.balance)}
                </p>
              </div>
            </div>
            <Icon
              name={showAccountPicker ? "expand_less" : "expand_more"}
              className="text-text-secondary"
            />
          </button>
          {showAccountPicker && (
            <ul className="mt-2 border border-border-light rounded-lg overflow-hidden">
              {accounts.map((a) => (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setFromAccount(a);
                      setShowAccountPicker(false);
                    }}
                    className={`w-full text-left p-sm flex items-center justify-between hover:bg-surface-container-low transition-colors ${
                      a.id === fromAccount.id ? "bg-surface-container-low" : ""
                    }`}
                  >
                    <span className="font-button text-button text-on-surface">
                      {a.name}
                    </span>
                    <span className="font-caption text-caption text-text-secondary">
                      {formatCurrency(a.balance)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mb-lg">
          <h3 className="font-h3 text-h3 text-on-surface mb-sm flex items-center gap-xs">
            <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm">
              2
            </span>
            To Recipient
          </h3>
          <div className="relative mb-sm">
            <Icon
              name="search"
              className="absolute left-sm top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, or account number"
              className="w-full h-12 pl-xl pr-sm border border-border-light rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none font-body text-body text-text-primary bg-surface-container-lowest"
            />
          </div>
          <div className="flex gap-sm overflow-x-auto pb-sm snap-x hide-scrollbar">
            <button
              type="button"
              onClick={() => alert("Add recipient flow")}
              className="flex-shrink-0 flex flex-col items-center gap-xs snap-start hover:opacity-80 transition-opacity"
            >
              <div className="w-14 h-14 rounded-full border border-border-light flex items-center justify-center border-dashed">
                <Icon name="add" className="text-text-secondary" />
              </div>
              <span className="font-caption text-caption text-text-primary text-center">
                New
              </span>
            </button>
            {filteredPayees.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setRecipient(p)}
                className="flex-shrink-0 flex flex-col items-center gap-xs snap-start hover:opacity-80 transition-opacity"
              >
                <div
                  className={`w-14 h-14 rounded-full overflow-hidden flex items-center justify-center font-bold text-lg shadow-sm ${
                    p.avatar
                      ? ""
                      : "bg-tertiary-container text-on-tertiary-container"
                  } ${
                    recipient?.id === p.id
                      ? "ring-2 ring-primary-container ring-offset-2"
                      : ""
                  }`}
                >
                  {p.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.avatar}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    p.initials
                  )}
                </div>
                <span className="font-caption text-caption text-text-primary text-center max-w-[64px] truncate">
                  {p.shortName}
                </span>
              </button>
            ))}
          </div>
          {recipient && (
            <div className="bg-surface-container-low rounded-lg p-sm flex items-center justify-between mt-2">
              <div>
                <p className="font-label text-label text-text-primary font-semibold">
                  {recipient.name}
                </p>
                <p className="font-caption text-caption text-text-secondary">
                  {recipient.bank} {recipient.account}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRecipient(null)}
                className="text-text-secondary hover:text-on-surface w-8 h-8 flex items-center justify-center rounded-full"
                aria-label="Clear recipient"
              >
                <Icon name="close" />
              </button>
            </div>
          )}
        </section>

        <section className="mb-md text-center">
          <h3 className="font-h3 text-h3 text-on-surface mb-md flex items-center justify-center gap-xs">
            <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm">
              3
            </span>
            Amount
          </h3>
          <div className="flex justify-center items-end gap-xs mb-sm">
            <span className="font-display text-h2 text-text-secondary mb-2">
              $
            </span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="text-5xl font-display font-bold text-text-primary bg-transparent border-none focus:ring-0 w-full max-w-[260px] text-center p-0 outline-none placeholder:text-text-secondary/30"
            />
          </div>
          <p className="font-caption text-caption text-text-secondary mb-sm">
            No transfer fee · Available {formatCurrency(fromAccount.balance)}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[25, 50, 100, 250].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset.toString())}
                className="px-3 py-1.5 rounded-full bg-surface-container text-text-tertiary font-caption text-caption hover:bg-surface-container-high transition-colors"
              >
                ${preset}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-lg">
          <label
            htmlFor="note"
            className="block font-label text-label text-text-tertiary mb-micro"
          >
            Note (optional)
          </label>
          <input
            id="note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's this for?"
            maxLength={64}
            className="w-full h-12 px-sm border border-border-light rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none font-body text-body text-on-surface bg-surface-container-lowest"
          />
        </section>

        {numericAmount > fromAccount.balance && (
          <div className="mb-sm bg-error-container/40 border border-error-red/40 rounded-lg p-sm flex items-center gap-2 text-on-error-container">
            <Icon name="error" />
            <span className="font-caption text-caption">
              Amount exceeds available balance.
            </span>
          </div>
        )}

        <div className="flex gap-sm">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="hidden flex-1 h-12 bg-transparent border border-border-light text-text-secondary font-button text-button rounded-lg hover:bg-surface-container transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canReview}
            onClick={() => setStep("review")}
            className="flex-1 h-12 bg-primary-container text-on-primary-container font-button text-button rounded-lg shadow-card hover:shadow-card-hover hover:bg-action-green-hover transition-all active:scale-[0.99] disabled:bg-border-light disabled:text-text-secondary disabled:shadow-none"
          >
            Review &amp; Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TransferPage() {
  return (
    <AppShell mobileTitle="Transfer" showMobileBack>
      <Suspense fallback={<div className="p-md">Loading…</div>}>
        <TransferContent />
      </Suspense>
    </AppShell>
  );
}
