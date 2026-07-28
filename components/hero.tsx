"use client";

import { motion } from "framer-motion";
import { ArrowRight, PackageCheck, Radar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-24 pt-36 sm:pt-44"
    >
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black_10%,transparent_70%)]" />
      <div className="absolute left-1/2 top-[-10%] -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute right-[5%] top-[20%] -z-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float" />

      <div className="container flex flex-col items-center text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Trusted by 1,200+ logistics teams worldwide
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl"
        >
          One dashboard for your{" "}
          <span className="gradient-text">entire supply chain</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 max-w-xl text-balance text-lg text-muted-foreground"
        >
          FlowChain unifies shipment tracking, inventory, and carrier data in
          real time — so your team catches delays before customers do.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button size="lg" className="group">
            Start free trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline">
            Book a demo
          </Button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-6 flex items-center gap-2 text-xs text-muted-foreground"
        >
          <PackageCheck className="h-3.5 w-3.5 text-accent" />
          No credit card required · Live in under 10 minutes
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="relative mt-20 w-full max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/10">
            <div className="flex items-center gap-1.5 border-b border-border bg-muted/50 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-3">
              {[
                { label: "In transit", value: "1,284", trend: "+4.2%" },
                { label: "On-time rate", value: "97.8%", trend: "+1.1%" },
                { label: "Avg. dwell time", value: "3.2h", trend: "-8.4%" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                  className="rounded-xl border border-border bg-background p-4 text-left"
                >
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Radar className="h-3.5 w-3.5" />
                    {stat.label}
                  </div>
                  <div className="mt-2 text-2xl font-semibold">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-accent">
                    {stat.trend} this week
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
