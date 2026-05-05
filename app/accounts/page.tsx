"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import Icon from "@/components/Icon";
import Toast from "@/components/Toast";
import {
  accounts as initialAccounts,
  cards as initialCards,
  formatCurrency,
} from "@/data/mockData";

export default function AccountsPage() {
  const [cards, setCards] = useState(initialCards);
  const [toast, setToast] = useState<string | null>(null);
  const [openCard, setOpenCard] = useState<string | null>(null);

  const totalCombined = initialAccounts.reduce((s, a) => s + a.balance, 0);

  const toggleFreeze = (id: string) => {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, frozen: !c.frozen } : c)),
    );
    const card = cards.find((c) => c.id === id);
    setToast(
      card?.frozen
        ? `${card.brand} unfrozen — payments enabled`
        : `${card?.brand ?? "Card"} frozen — payments paused`,
    );
  };

  return (
    <AppShell mobileTitle="Accounts">
      <section className="px-sm max-w-container-max mx-auto mt-md mb-section">
        <div className="flex flex-col items-center justify-center py-xl bg-surface-container-lowest rounded-xl shadow-card border border-border-light/30">
          <h2 className="font-caption text-caption text-text-secondary uppercase tracking-widest mb-2">
            Total Combined Balance
          </h2>
          <div className="font-display text-[40px] text-text-primary">
            {formatCurrency(totalCombined)}
          </div>
        </div>
      </section>

      {/* Cards Carousel */}
      <section className="mb-section max-w-container-max mx-auto overflow-hidden">
        <div className="flex items-center justify-between px-sm mb-md">
          <h3 className="font-h3 text-h3 text-text-primary">My Cards</h3>
          <button
            type="button"
            onClick={() => setToast("Card application opened")}
            className="font-caption text-caption text-secondary hover:underline flex items-center gap-1"
          >
            <Icon name="add" className="text-base" /> New Card
          </button>
        </div>
        <div className="flex overflow-x-auto gap-md pb-6 snap-x snap-mandatory px-sm hide-scrollbar">
          {cards.map((card) => (
            <div
              key={card.id}
              className="snap-center shrink-0 w-[300px] flex flex-col gap-3"
            >
              <div
                className={`h-[200px] w-full rounded-xl ${card.themeClass} p-md flex flex-col justify-between shadow-card hover:shadow-card-hover hover:scale-[1.02] transition-all duration-300 relative overflow-hidden ${
                  card.frozen ? "opacity-70 grayscale-[40%]" : ""
                }`}
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -ml-10 -mb-10" />
                <div className="relative flex justify-between items-start z-10">
                  <span className="font-label text-label opacity-90 font-semibold tracking-wide">
                    {card.brand}
                  </span>
                  <Icon name="contactless" filled className="opacity-80" />
                </div>
                <div className="relative z-10">
                  <div className="font-button text-button mb-2 text-lg tracking-widest">
                    •••• •••• •••• {card.last4}
                  </div>
                  <div className="flex justify-between font-caption text-caption opacity-80">
                    <span className="uppercase tracking-wide">
                      {card.holder}
                    </span>
                    <span>{card.expires}</span>
                  </div>
                </div>
                {card.frozen && (
                  <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                    <div className="bg-white/85 text-on-surface px-md py-xs rounded-full flex items-center gap-1 shadow-card">
                      <Icon name="ac_unit" className="text-base" />
                      <span className="font-button text-button">Frozen</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-xs">
                <button
                  type="button"
                  onClick={() => toggleFreeze(card.id)}
                  className={`flex-1 h-12 rounded-lg flex items-center justify-center gap-2 font-button text-button border transition-all ${
                    card.frozen
                      ? "bg-primary-container border-primary-container text-on-primary-container"
                      : "bg-surface-container-lowest border-border-light text-text-secondary hover:bg-surface-variant hover:text-text-primary"
                  }`}
                >
                  <Icon name="ac_unit" className="text-[20px]" />
                  {card.frozen ? "Unfreeze" : "Freeze"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenCard(openCard === card.id ? null : card.id)
                  }
                  className="flex-1 h-12 bg-surface-container-lowest border border-border-light rounded-lg flex items-center justify-center gap-2 font-button text-button text-text-secondary hover:bg-surface-variant hover:text-text-primary transition-all"
                >
                  <Icon name="info" className="text-[20px]" /> Details
                </button>
              </div>
              {openCard === card.id && (
                <div className="bg-surface-container-low rounded-lg p-sm border border-border-light/40 grid grid-cols-2 gap-sm font-caption text-caption text-text-secondary">
                  <div>
                    <p className="text-text-tertiary font-semibold">Network</p>
                    <p className="text-on-surface">{card.network}</p>
                  </div>
                  <div>
                    <p className="text-text-tertiary font-semibold">Type</p>
                    <p className="text-on-surface">{card.type}</p>
                  </div>
                  <div>
                    <p className="text-text-tertiary font-semibold">CVV</p>
                    <p className="text-on-surface">•••</p>
                  </div>
                  <div>
                    <p className="text-text-tertiary font-semibold">Limit</p>
                    <p className="text-on-surface">$5,000.00 / day</p>
                  </div>
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => setToast("New card request submitted")}
            className="snap-center shrink-0 w-[300px] h-[200px] rounded-xl border-2 border-dashed border-border-light flex flex-col items-center justify-center gap-2 text-text-secondary hover:border-primary-container hover:text-on-surface transition-colors"
          >
            <Icon name="add_card" className="text-[32px]" />
            <span className="font-button text-button">Add a new card</span>
          </button>
        </div>
      </section>

      {/* Linked Accounts */}
      <section className="px-sm max-w-container-max mx-auto mb-section">
        <h3 className="font-h3 text-h3 mb-md text-text-primary">
          Linked Accounts
        </h3>
        <div className="flex flex-col gap-sm">
          {initialAccounts.map((acct) => (
            <button
              key={acct.id}
              type="button"
              onClick={() => setToast(`Opening ${acct.name}`)}
              className="text-left bg-surface-container-lowest rounded-xl p-md shadow-card flex items-center justify-between hover:shadow-card-hover hover:scale-[1.005] transition-all border border-transparent hover:border-border-light"
            >
              <div className="flex items-center gap-md">
                <div
                  className={`w-12 h-12 rounded-full ${acct.iconBg} flex items-center justify-center shrink-0`}
                >
                  <Icon
                    name={acct.icon}
                    className={`${acct.iconColor} text-[24px]`}
                  />
                </div>
                <div>
                  <div className="font-button text-button text-text-primary">
                    {acct.name}
                  </div>
                  <div className="font-caption text-caption text-text-secondary mt-1">
                    Account ending in {acct.last4}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-button text-button text-text-primary">
                  {formatCurrency(acct.balance)}
                </div>
                <div className="font-caption text-caption text-text-secondary mt-1">
                  Available
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </AppShell>
  );
}
