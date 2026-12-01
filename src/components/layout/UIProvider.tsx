"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";

/** App-wide client bits: toast notifications (email copied, form sent). */
export function UIProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster position="top-center" closeButton toastOptions={{ style: { fontFamily: "var(--font-inter)", borderRadius: 14 } }} />
    </>
  );
}
