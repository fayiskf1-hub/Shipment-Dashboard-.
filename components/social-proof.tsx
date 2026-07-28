"use client";

import { motion } from "framer-motion";

const logos = [
  "Meridian Freight",
  "Northpoint Logistics",
  "Cargora",
  "Blue Harbor",
  "Atlas Rail",
  "Portside Group",
];

const stats = [
  { value: "1,200+", label: "Logistics teams" },
  { value: "48M", label: "Shipments tracked / year" },
  { value: "99.95%", label: "Platform uptime" },
  { value: "35%", label: "Avg. reduction in delays" },
];

export function SocialProof() {
  const loop = [...logos, ...logos];

  return (
    <section id="social-proof" className="border-y border-border py-20">
      <div className="container">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Powering logistics for teams at
        </p>

        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            className="flex w-max gap-16"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            {loop.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap text-xl font-semibold text-muted-foreground/60"
              >
                {name}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
