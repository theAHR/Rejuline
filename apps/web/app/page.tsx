"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { defaultProductPath } from "@/lib/content/navigation";

/** Client redirect — works with static export; uses Next router so basePath is respected. */
export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(defaultProductPath.tr);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-bone font-mono text-sm text-charcoal/60">
      Redirecting…
    </main>
  );
}
