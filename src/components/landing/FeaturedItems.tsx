"use client";

import Link from "next/link";
import { Star, Heart } from "lucide-react";
import { featuredItems } from "@/data/mockData";
import { motion } from "framer-motion";

const FeaturedItems = () => {
  return (
    <section className="bg-secondary/50 py-16 md:py-24">
      <div className="container">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Trending Rentals
            </h2>
            <p className="mt-2 text-muted-foreground">
              Most popular items this week
            </p>
          </div>
          <Link
            href="/browse"
            className="hidden text-sm font-medium text-primary hover:underline md:block"
          >
            View all →
          </Link>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory">
          {featuredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="w-[280px] shrink-0 snap-start"
            >
              <Link href={`/item/${item.id}`} className="group block">
                <div className="relative overflow-hidden rounded-2xl bg-card shadow-card transition-all group-hover:shadow-card-hover">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-colors hover:bg-card">
                    <Heart className="h-4 w-4 text-muted-foreground" />
                  </button>
                  {!item.available && (
                    <span className="absolute left-3 top-3 rounded-full bg-destructive/90 px-2 py-0.5 text-xs font-medium text-destructive-foreground">
                      Rented Out
                    </span>
                  )}
                  <div className="p-4">
                    <span className="text-xs text-muted-foreground">{item.category}</span>
                    <h3 className="mt-1 font-semibold text-foreground">{item.name}</h3>
                    <div className="mt-2 flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-primary">${item.pricePerDay}</span>
                        <span className="text-xs text-muted-foreground"> / day</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                        <span className="text-sm font-medium text-foreground">{item.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <Link
          href="/browse"
          className="mt-6 block text-center text-sm font-medium text-primary hover:underline md:hidden"
        >
          View all →
        </Link>
      </div>
    </section>
  );
};

export default FeaturedItems;
