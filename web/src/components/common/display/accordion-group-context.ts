import { createContext } from "react";

interface AccordionGroupContextValue {
  expandedId?: string;
  onExpandedChange: (expandedId?: string) => void;
}

export const AccordionGroupContext = createContext<
  AccordionGroupContextValue | undefined
>(undefined);
