"use client";

import { ChevronDownIcon } from "lucide-react";
import { useState } from "react";
import { faq } from "@/data/home";
import { cn } from "@/lib/utils";

function toValueId(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function FAQSection() {
  const [activeCategory, setActiveCategory] = useState(
    faq.categories[0] ? toValueId(faq.categories[0].title) : "",
  );
  const [openItems, setOpenItems] = useState<Record<string, string | null>>({});

  const selectedCategory =
    faq.categories.find(
      (category) => toValueId(category.title) === activeCategory,
    ) ?? faq.categories[0];

  function toggleQuestion(categoryId: string, questionId: string) {
    setOpenItems((current) => ({
      ...current,
      [categoryId]: current[categoryId] === questionId ? null : questionId,
    }));
  }

  return (
    <section className="relative z-20 bg-background px-4 py-12 sm:px-6">
      <h2 className="text-xl font-medium sm:text-xl lg:text-2xl">
        {faq.title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{faq.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {faq.categories.map((category) => {
          const categoryId = toValueId(category.title);

          return (
            <button
              key={category.title}
              type="button"
              onClick={() => setActiveCategory(categoryId)}
              className={cn(
                "rounded-lg px-3 py-2 text-sm transition-colors",
                activeCategory === categoryId
                  ? "bg-muted/60 text-foreground"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
              )}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {selectedCategory ? (
        <div className="mt-6 space-y-2">
          {selectedCategory.questions.map((question, index) => {
            const categoryId = toValueId(selectedCategory.title);
            const questionId = `${categoryId}-${index}-${toValueId(question.label)}`;
            const isOpen = openItems[categoryId] === questionId;

            return (
              <div key={questionId}>
                <button
                  type="button"
                  onClick={() => toggleQuestion(categoryId, questionId)}
                  className="flex w-full items-start justify-between gap-4 rounded-lg bg-muted/60 px-4 py-4 text-left text-base font-medium transition-colors hover:bg-muted/80"
                  aria-expanded={isOpen}
                >
                  <span>{question.label}</span>
                  <ChevronDownIcon
                    className={cn(
                      "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                {isOpen ? (
                  <div className="px-4 pb-4 pt-3 text-sm text-muted-foreground">
                    {question.content}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
