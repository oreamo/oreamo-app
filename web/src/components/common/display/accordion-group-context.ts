import { createContext } from "react";

interface AccordionGroupContextValue {
  expandedId: string | null;
  onExpandedChange: (expandedId: string | null) => void;
}

export const AccordionGroupContext =
  createContext<AccordionGroupContextValue | null>(null);
