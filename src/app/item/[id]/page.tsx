"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Star, Heart, ArrowLeft, Shield, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { featuredItems } from "@/data/mockData";
import { motion } from "framer-motion";

export default function ItemDetailPage() {
    const { id } = useParams();
    const item = featuredItems.find((i) => i.id === id);
    const [selectedImage, setSelectedImage] = useState(0);
    const [rentalDays, setRentalDays] = useState(1);
    const [pricingMode, setPricingMode] = useState<"day" | "week">("day");

    const totalCost = useMemo(() => {
        if (!item) return 0;
        if (pricingMode === "week") {
            const weeks = Math.ceil(rentalDays / 7);
            return weeks * item.pricePerWeek;
        }
        return rentalDays * item.pricePerDay;
    }, [item, rentalDays, pricingMode]);

    if (!item) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex flex-1 items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-foreground">Item not found</h1>
                        <Link href="/browse" className="mt-4 inline-block text-primary hover:underline">
                            ← Back to browse
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <div className="container py-8">
                    <Link
                        href="/browse"
                        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to browse
                    </Link>

                    <div className="grid gap-10 lg:grid-cols-2">
                        {/* Gallery */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="relative overflow-hidden rounded-2xl bg-card shadow-card">
                                <img
                                    src={item.images[selectedImage] || item.image}
                                    alt={item.name}
                                    className="aspect-[4/3] w-full object-cover"
                                />
                                {item.images.length > 1 && (
                                    <>
                                        <button
                                            onClick={() => setSelectedImage((p) => (p - 1 + item.images.length) % item.images.length)}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-card/80 p-2 backdrop-blur-sm transition-colors hover:bg-card"
                                        >
                                            <ChevronLeft className="h-5 w-5 text-foreground" />
                                        </button>
                                        <button
                                            onClick={() => setSelectedImage((p) => (p + 1) % item.images.length)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-card/80 p-2 backdrop-blur-sm transition-colors hover:bg-card"
                                        >
                                            <ChevronRight className="h-5 w-5 text-foreground" />
                                        </button>
                                    </>
                                )}
                            </div>
                            {item.images.length > 1 && (
                                <div className="mt-3 flex gap-2">
                                    {item.images.map((img, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedImage(i)}
                                            className={`h-16 w-16 overflow-hidden rounded-lg border-2 transition-colors ${selectedImage === i ? "border-primary" : "border-transparent"
                                                }`}
                                        >
                                            <img src={img} alt="" className="h-full w-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                        {/* Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary">{item.category}</Badge>
                                <Badge variant="outline">{item.condition}</Badge>
                                <Badge variant={item.available ? "secondary" : "destructive"}>
                                    {item.available ? "Available" : "Rented Out"}
                                </Badge>
                            </div>

                            <h1 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">{item.name}</h1>

                            <div className="mt-3 flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-primary text-primary" />
                                    <span className="font-medium text-foreground">{item.rating}</span>
                                </div>
                                <span className="text-sm text-muted-foreground">({item.reviewCount} reviews)</span>
                            </div>

                            <p className="mt-5 text-muted-foreground leading-relaxed">{item.description}</p>

                            {/* Specs */}
                            <div className="mt-6">
                                <h3 className="mb-3 text-sm font-semibold text-foreground">Specifications</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {Object.entries(item.specs).map(([key, val]) => (
                                        <div key={key} className="rounded-lg bg-secondary p-3">
                                            <span className="text-xs text-muted-foreground">{key}</span>
                                            <p className="text-sm font-medium text-foreground">{val}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Included */}
                            <div className="mt-6">
                                <h3 className="mb-3 text-sm font-semibold text-foreground">What's Included</h3>
                                <div className="flex flex-wrap gap-2">
                                    {item.features.map((f) => (
                                        <Badge key={f} variant="outline">{f}</Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Pricing card */}
                            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-card">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => setPricingMode("day")}
                                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${pricingMode === "day"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-secondary text-secondary-foreground"
                                            }`}
                                    >
                                        ${item.pricePerDay} / day
                                    </button>
                                    <button
                                        onClick={() => setPricingMode("week")}
                                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${pricingMode === "week"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-secondary text-secondary-foreground"
                                            }`}
                                    >
                                        ${item.pricePerWeek} / week
                                    </button>
                                </div>

                                <div className="mt-4">
                                    <label className="mb-1 block text-sm text-muted-foreground">
                                        Rental duration (days)
                                    </label>
                                    <input
                                        type="number"
                                        min={1}
                                        max={90}
                                        value={rentalDays}
                                        onChange={(e) => setRentalDays(Math.max(1, Number(e.target.value)))}
                                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                                    />
                                </div>

                                <div className="mt-4 space-y-2 border-t border-border pt-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">
                                            Rental ({rentalDays} day{rentalDays > 1 ? "s" : ""})
                                        </span>
                                        <span className="text-foreground">${totalCost}</span>
                                    </div>
                                    {item.deposit > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Security deposit (refundable)</span>
                                            <span className="text-foreground">${item.deposit}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                                        <span className="text-foreground">Total</span>
                                        <span className="text-primary">${totalCost + item.deposit}</span>
                                    </div>
                                </div>

                                <div className="mt-5 flex gap-3">
                                    <Link href={`/checkout/${item.id}?days=${rentalDays}&mode=${pricingMode}`} className="flex-1">
                                        <Button className="w-full" disabled={!item.available}>
                                            {item.available ? "Rent Now" : "Not Available"}
                                        </Button>
                                    </Link>
                                    <Button variant="outline" size="icon">
                                        <Heart className="h-4 w-4" />
                                    </Button>
                                </div>

                                <Link href={`/dashboard/messages?userId=${item.owner.name.split(" ")[0].toLowerCase()}`}>
                                    <Button variant="ghost" className="mt-2 w-full gap-2 text-muted-foreground">
                                        <MessageCircle className="h-4 w-4" />
                                        Contact Owner
                                    </Button>
                                </Link>

                                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                                    <Shield className="h-4 w-4 text-accent" />
                                    Protected by Rentify Guarantee
                                </div>
                            </div>

                            {/* Owner */}
                            <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                                    {item.owner.name[0]}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">{item.owner.name}</p>
                                    <div className="flex items-center gap-1">
                                        <Star className="h-3 w-3 fill-primary text-primary" />
                                        <span className="text-xs text-muted-foreground">{item.owner.rating} rating</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
