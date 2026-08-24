import * as RadixAccordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";

interface AccordionItemProps {
  value: string;
  trigger: ReactNode;
  children: ReactNode;
}

export function Accordion({ children }: { children: ReactNode }) {
  return (
    <RadixAccordion.Root type="single" collapsible className="space-y-2">
      {children}
    </RadixAccordion.Root>
  );
}

export function AccordionItem({ value, trigger, children }: AccordionItemProps) {
  return (
    <RadixAccordion.Item
      value={value}
      className="overflow-hidden rounded-md border border-border bg-surface"
    >
      <RadixAccordion.Header>
        <RadixAccordion.Trigger className="group flex w-full items-center justify-between px-4 py-3 text-left text-body-sm font-medium text-fg hover:bg-bg-secondary transition-colors duration-micro">
          {trigger}
          <ChevronDown
            size={16}
            className="text-fg-muted transition-transform duration-base group-data-[state=open]:rotate-180"
          />
        </RadixAccordion.Trigger>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out px-4 pb-4 text-body-sm text-fg-secondary">
        {children}
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  );
}
