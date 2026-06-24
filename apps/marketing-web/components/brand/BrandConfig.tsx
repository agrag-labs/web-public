/**
 * React context providing brand configuration to the component tree.
 * @module @agrag-labs/marketing-web
 */
"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { BrandConfig } from "@/lib/brand";

const BrandContext = createContext<BrandConfig | null>(null);

export function BrandProvider({
  config,
  children,
}: {
  config: BrandConfig;
  children: ReactNode;
}) {
  return <BrandContext.Provider value={config}>{children}</BrandContext.Provider>;
}

export function useBrand(): BrandConfig {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error("useBrand must be used within a BrandProvider");
  return ctx;
}
