"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenIds?: string[];
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({
  items,
  defaultOpenIds = [],
  allowMultiple = true,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  function toggle(id: string) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const triggers = Array.from(
      event.currentTarget
        .closest("[data-febtith-accordion]")
        ?.querySelectorAll<HTMLButtonElement>("[data-accordion-trigger]") ?? []
    );
    if (triggers.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      triggers[(index + 1) % triggers.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      triggers[(index - 1 + triggers.length) % triggers.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      triggers[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      triggers[triggers.length - 1]?.focus();
    }
  }

  return (
    <div
      data-febtith-accordion
      className={cn("divide-y divide-[var(--border-ornate)] border-y border-[var(--border-ornate)]", className)}
    >
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                data-accordion-trigger
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-[family-name:var(--font-sans)] text-[length:var(--text-body)] font-semibold text-[var(--text-primary)] transition-[color] duration-[150ms] ease-out hover:text-[var(--accent-gold)]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 shrink-0 text-[var(--accent-gold)] transition-[transform] duration-[180ms] ease-out",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8"
            >
              <p className="max-w-[65ch] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-muted)]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
