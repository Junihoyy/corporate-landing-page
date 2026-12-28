"use client";

import { useSyncExternalStore } from "react";
import { getOpenState, subscribeToClock } from "@/data/company";

export default function OpenStatus({ className = "" }: { className?: string }) {
  // Di server nilainya null, lalu terisi di browser agar tidak terjadi perbedaan render
  const state = useSyncExternalStore(subscribeToClock, getOpenState, () => null);
  if (!state) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-[#537895]/10 px-3 py-1 font-poppins text-xs font-semibold text-[#537895] ${className}`}
    >
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${state === "open" ? "bg-[#16a34a]" : "bg-[#9ca3af]"}`}
      />
      {state === "open" ? "Open now" : "Closed now"}
    </span>
  );
}
