"use client";

import { useEffect, useState } from "react";

/** Timestamp of when the form became interactive (for the time-to-submit check). */
export function useStartedAt() {
  const [t, setT] = useState(0);
  useEffect(() => setT(Date.now()), []);
  return t;
}
