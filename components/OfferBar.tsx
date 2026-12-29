"use client";

import { useSyncExternalStore } from "react";
import { X } from "lucide-react";

import { RegisterCtaLink } from "@/components/register-cta-link";

const STORAGE_KEY = "dodox-offer-bar-dismissed";
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isDismissed() {
  return sessionStorage.getItem(STORAGE_KEY) === "1";
}

function getServerDismissed() {
  return false;
}

export default function OfferBar() {
  const dismissed = useSyncExternalStore(
    subscribe,
    isDismissed,
    getServerDismissed,
  );

  if (dismissed) return null;

  return (
    <div
      className="relative z-[60] flex items-center justify-center bg-[#11333c] px-10 py-2 text-center text-[12px] font-medium tracking-tight text-white sm:text-[13px]"
      role="region"
      aria-label="Current offer"
    >
      <p className="leading-snug">
        See when ChatGPT and other AI mention your brand. First month free. No
        credit card.{" "}
        <RegisterCtaLink
          source="offer-bar"
          plan="AI Monitoring"
          className="font-semibold text-[#93E85F] underline decoration-[#93E85F]/50 underline-offset-2 transition-colors hover:text-white hover:decoration-white"
        >
          Start free
        </RegisterCtaLink>
      </p>
      <button
        type="button"
        className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        aria-label="Dismiss offer"
        onClick={() => {
          sessionStorage.setItem(STORAGE_KEY, "1");
          emit();
        }}
      >
        <X className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
