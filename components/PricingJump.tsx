"use client";

import type { ReactNode } from "react";
import { GEN_APP_URL } from "@/lib/data";

/**
 * Work-entry CTA — hands the user off to the gen app, which owns the login,
 * workspace and creation flow. The www site is promotional only.
 *
 * Pass `href` when the CTA should deep-link into a specific surface of the gen
 * app (e.g. /canvas) instead of its landing page.
 */
export default function PricingJump({
  className = "btn btn-primary",
  href = GEN_APP_URL,
  children,
}: {
  className?: string;
  href?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
