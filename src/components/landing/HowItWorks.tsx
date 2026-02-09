"use client";

import { motion } from "framer-motion";
import { Search, CalendarDays, RotateCcw } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Find Your Item",
    description: "Browse thousands of items across multiple categories. Filter by price, rating, and availability.",
  },
  {
    icon: CalendarDays,
    title: "Rent for Any Duration",
    description: "Choose daily or weekly rentals. See transparent pricing with no hidden fees.",
  },
  {
    icon: RotateCcw,
    title: "Return Easily",
    description: "Return the item when you're done. Rate your experience and help the community.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            How Renting Works
          </h2>
          <p className="mt-3 text-muted-foreground">
            Three simple steps to get what you need
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="absolute left-[60%] top-8 hidden h-px w-[80%] bg-border md:block" />
              )}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <step.icon className="h-7 w-7 text-primary" />
              </div>
              <div className="mt-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
