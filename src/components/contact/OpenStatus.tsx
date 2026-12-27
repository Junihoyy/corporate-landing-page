"use client";

import { useSyncExternalStore } from "react";
import { getOpenState, subscribeToClock } from "./company";

const getServerSnapshot = () => null;

/**
 * Displays a live Open / Closed badge based on Asia/Jakarta business hours.
 */
export default function OpenStatus() {
  const state = useSyncExternalStore(
    subscribeToClock,
    getOpenState,
    getServerSnapshot,
  );

  if (state === null) return null;

  const isOpen = state === "open";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-poppins text-xs font-semibold ${
        isOpen
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-[#d9d9d9] bg-[#f5f5f5] text-[#5f6b76]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${
          isOpen ? "bg-emerald-600" : "bg-[#898989]"
        }`}
      />
      {isOpen ? "Open now" : "Closed now"}
    </span>
  );
}
