"use client";

import { motion } from "framer-motion";
import { BarChart3, Globe2, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Globe2,
    title: "Real-time visibility",
    description:
      "Track every shipment across ocean, air, and road carriers on one live map — updated the moment status changes.",
  },
  {
    icon: BarChart3,
    title: "Predictive analytics",
    description:
      "Machine-learning delay predictions flag at-risk shipments days in advance, so you can act before customers notice.",
  },
  {
    icon: ShieldCheck,
    title: "Automated compliance",
    description:
      "Customs documents, HS codes, and audit trails generated automatically — reducing clearance delays and manual errors.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for teams who can&apos;t afford blind spots
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to move from reactive firefighting to
            proactive supply chain control.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
