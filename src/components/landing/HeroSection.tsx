"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/browse?q=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative overflow-hidden bg-secondary py-20 md:py-32">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
            Rent what you need,{" "}
            <span className="text-primary">when you need it.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Access cameras, electronics, tools, games and more — without the commitment of buying. Affordable, flexible, and just around the corner.
          </p>

          <form onSubmit={handleSearch} className="mt-8">
            <div className="flex overflow-hidden rounded-2xl bg-card shadow-elevated">
              <div className="flex flex-1 items-center gap-3 px-5">
                <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="What do you want to rent?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <Button
                type="submit"
                className="m-2 rounded-xl px-6"
              >
                Browse Items
              </Button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
            <span>Popular:</span>
            {["Camera", "Drone", "MacBook", "Nintendo Switch"].map((term) => (
              <button
                key={term}
                onClick={() => router.push(`/browse?q=${encodeURIComponent(term)}`)}
                className="rounded-full border border-border bg-card px-3 py-1 transition-colors hover:border-primary hover:text-foreground"
              >
                {term}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
