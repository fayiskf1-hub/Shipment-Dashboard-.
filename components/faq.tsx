"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How quickly can we get FlowChain live?",
    answer:
      "Most teams connect their first carrier and warehouse integration in under 10 minutes using our guided setup. Full rollout across a multi-carrier network typically takes 1-2 weeks.",
  },
  {
    question: "Does FlowChain integrate with our existing WMS or ERP?",
    answer:
      "Yes. We support pre-built connectors for major WMS, ERP, and TMS platforms, plus a REST API and webhooks for custom systems.",
  },
  {
    question: "What carriers and modes of transport are supported?",
    answer:
      "Ocean, air, rail, and road across 200+ carriers globally, including LTL/FTL trucking networks and last-mile providers.",
  },
  {
    question: "Is there a limit on users per account?",
    answer:
      "No. Every plan includes unlimited seats — pricing scales with shipment volume, not headcount, so your whole team can collaborate.",
  },
  {
    question: "Can we cancel or change plans at any time?",
    answer:
      "Absolutely. Upgrade, downgrade, or cancel from your billing settings at any time with no long-term contracts required.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="container max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Can&apos;t find the answer you&apos;re looking for? Reach out to
            our support team.
          </p>
        </div>

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="px-6">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-muted-foreground"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className={cn("overflow-hidden")}
                    >
                      <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
