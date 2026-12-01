"use client";

import { useEffect } from "react";

// Set only in the browser, after the first page has mounted. The server never
// touches it, so server-rendered HTML is always fully visible on first paint,
// and only later client-side route changes get the soft fade.
let clientHasMounted = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = typeof window !== "undefined" && clientHasMounted;

  useEffect(() => {
    clientHasMounted = true;
  }, []);

  return <div className={animateIn ? "page-in" : undefined}>{children}</div>;
}
