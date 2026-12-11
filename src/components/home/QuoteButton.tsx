"use client";

import { requestQuote, type NeedId } from "@/lib/quote";
import { cn } from "@/lib/utils";

export function QuoteButton({ needs, children, className }: { needs: NeedId[]; children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={cn("btn", className)} onClick={() => requestQuote(needs)}>
      {children}
    </button>
  );
}
