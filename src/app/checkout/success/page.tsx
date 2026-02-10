"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
    CheckCircle2,
    ArrowRight,
    Download,
    Calendar,
    MapPin,
    MessageCircle,
    ShoppingBag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { featuredItems } from "@/data/mockData";

export default function CheckoutSuccessPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    const itemId = searchParams.get("id");
    const total = searchParams.get("total");
    const item = featuredItems.find(i => i.id === itemId);

    useEffect(() => {
        setMounted(true);
        // Clean up or trigger confetti here if needed
    }, []);

    if (!mounted) return null;

    return (
        <div className="flex min-h-screen flex-col bg-secondary/10">
            <Navbar />
            <main className="flex-1 flex items-center justify-center py-20 px-4">
                <div className="max-w-xl w-full text-center">
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="mb-8 flex justify-center"
                    >
                        <div className="h-24 w-24 rounded-full bg-emerald-500/10 flex items-center justify-center border-4 border-emerald-500/20">
                            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                        </div>
                    </motion.div>

                    <h1 className="text-4xl font-extrabold tracking-tight mb-2">Booking Confirmed!</h1>
                    <p className="text-muted-foreground text-lg mb-10 italic">
                        Your rental for {item?.name} has been successfully processed.
                        Order #RT-{Math.floor(Math.random() * 900000 + 100000)}
                    </p>

                    <Card className="border-none shadow-card bg-card/50 backdrop-blur-md mb-10 overflow-hidden text-left">
                        <CardContent className="p-6 space-y-6">
                            <div className="flex gap-4 p-4 rounded-xl bg-secondary/30">
                                <div className="h-16 w-16 shrink-0 rounded-lg overflow-hidden border border-border">
                                    <img src={item?.image} alt={item?.name} className="h-full w-full object-cover" />
                                </div>
                                <div className="flex flex-col justify-center">
                                    <h3 className="font-bold text-base leading-tight">{item?.name}</h3>
                                    <p className="text-xs text-muted-foreground">Total Paid: <span className="text-primary font-bold">${total}</span></p>
                                </div>
                            </div>

                            <div className="grid gap-6 py-2">
                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 shrink-0 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                                        <Calendar className="h-5 w-5" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-bold">Rental Dates</p>
                                        <p className="text-xs text-muted-foreground italic">March 15, 2024 - March 18, 2024</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 shrink-0 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-bold">Pickup Location</p>
                                        <p className="text-xs text-muted-foreground italic">Downtown Tech Hub, San Francisco, CA</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                <p className="text-[10px] text-emerald-600/80 font-medium">Payment is held securely and will be released to the owner after pickup.</p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button className="flex-1 h-12 rounded-xl text-base font-bold gap-2 shadow-lg hover:shadow-primary/30 active:scale-[0.98]" onClick={() => router.push("/dashboard/rentals")}>
                            <ShoppingBag className="h-5 w-5" /> Go to My Rentals
                        </Button>
                        <Button
                            variant="outline"
                            className="flex-1 h-12 rounded-xl text-base font-bold gap-2"
                            onClick={() => router.push(`/dashboard/messages?userId=${item?.owner.name.split(" ")[0].toLowerCase()}`)}
                        >
                            <MessageCircle className="h-5 w-5" /> Message Owner
                        </Button>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                        <button className="text-xs font-bold text-muted-foreground hover:text-primary flex items-center gap-1.5 transition-colors">
                            <Download className="h-4 w-4" /> Download Receipt
                        </button>
                        <Link href="/browse" className="text-xs font-bold text-muted-foreground hover:text-primary flex items-center gap-1.5 transition-colors">
                            Rent something else <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
