import { ReactNode, SyntheticEvent, useContext, useId, useState } from "react";

import {
  Accordion as MuiAccordion,
  AccordionDetails as MuiAccordionDetails,
  AccordionSummary as MuiAccordionSummary,
  styled,
} from "@mui/material";

import { AccordionGroupContext } from "@/components/common/display/accordion-group-context";
import { Icon } from "@/components/common/display/Icon";

interface AccordionProps {
  children: NonNullable<ReactNode>;
}

export function Accordion({ children }: AccordionProps) {
  const id = useId();

  const group = useContext(AccordionGroupContext);

  const handleChange = (_: SyntheticEvent, isExpanded: boolean) => {
    group?.onExpandedChange(isExpanded ? id : null);
  };

  return (
    <StyledAccordionContainer
      square
      disableGutters
      elevation={0}
      expanded={group ? group.expandedId === id : undefined}
      onChange={handleChange}
    >
      {children}
    </StyledAccordionContainer>
  );
}

interface AccordionSummaryProps {
  children: ReactNode;
}

function AccordionSummary({ children }: AccordionSummaryProps) {
  return (
    <MuiAccordionSummary expandIcon={<Icon iconName="ExpandMore" />}>
      {children}
    </MuiAccordionSummary>
  );
}

interface AccordionDetailsProps {
  children: ReactNode;
}

function AccordionDetails({ children }: AccordionDetailsProps) {
  return <MuiAccordionDetails>{children}</MuiAccordionDetails>;
}

interface AccordionGroupProps {
  children: ReactNode;
}

function AccordionGroup({ children }: AccordionGroupProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <AccordionGroupContext
      value={{ expandedId, onExpandedChange: setExpandedId }}
    >
      {children}
    </AccordionGroupContext>
  );
}

Accordion.Group = AccordionGroup;
Accordion.Summary = AccordionSummary;
Accordion.Details = AccordionDetails;

const StyledAccordionContainer = styled(MuiAccordion)(({ theme }) => ({
  width: "100%",

  border: `1px solid ${theme.palette.scale[300]}`,
  borderRadius: theme.shape.borderRadiusScale.lg,

  backgroundColor: theme.palette.surface.raised,

  "&::before": {
    display: "none",
  },
}));
