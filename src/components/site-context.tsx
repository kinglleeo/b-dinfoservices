"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Segment } from "@/data/features";

export type FeatureFilter = "all" | Segment;

type SiteContextValue = {
  filter: FeatureFilter;
  setFilter: (filter: FeatureFilter) => void;
  quoteOpen: boolean;
  quoteSegment: string;
  openQuoteModal: (segment?: string) => void;
  closeQuoteModal: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<FeatureFilter>("all");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSegment, setQuoteSegment] = useState("Geral");

  const openQuoteModal = useCallback((segment = "Geral") => {
    setQuoteSegment(segment);
    setQuoteOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => setQuoteOpen(false), []);

  const value = useMemo(
    () => ({ filter, setFilter, quoteOpen, quoteSegment, openQuoteModal, closeQuoteModal }),
    [filter, quoteOpen, quoteSegment, openQuoteModal, closeQuoteModal],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used within SiteProvider");
  }
  return context;
}
