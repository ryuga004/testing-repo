"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
    Search,
    Calendar,
    CheckCircle2,
    ShieldCheck,
    Zap,
    HandIcon,
    DollarSign,
    PackageCheck,
    MessageCircle
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const renterSteps = [
    {
        title: "Browse & Find",
        description: "Search our extensive library of premium assets. From pro cameras to high-end electronics.",
        icon: Search,
        color: "bg-blue-500/10 text-blue-500"
    },
    {
        title: "Book & Pay",
        description: "Select your dates and pay securely. Your payment is held until you confirm pickup.",
        icon: Calendar,
        color: "bg-emerald-500/10 text-emerald-500"
    },
    {
        title: "Pickup & Use",
        description: "Coordinate with the owner and pick up your item. Use it for your project or event.",
        icon: Zap,
        color: "bg-amber-500/10 text-amber-500"
    },
    {
        title: "Return & Review",
        description: "Return the item in the same condition and leave a review for the owner.",
        icon: PackageCheck,
        color: "bg-purple-500/10 text-purple-500"
    }
];

const ownerSteps = [
    {
        title: "List Your Asset",
        description: "Take high-quality photos and set your price. It takes less than 5 minutes.",
        icon: HandIcon,
        color: "bg-rose-500/10 text-rose-500"
    },
    {
        title: "Respond to Requests",
        description: "Accept rental requests and chat with potential renters to coordinate pickup.",
        icon: MessageCircle,
        color: "bg-indigo-500/10 text-indigo-500"
    },
    {
        title: "Earn Money",
        description: "Get paid securely after the rental is completed. We handle the payment processing.",
        icon: DollarSign,
        color: "bg-emerald-500/10 text-emerald-500"
    },
    {
        title: "Build Trust",
        description: "Receive reviews and build your reputation as a top-rated owner on our platform.",
        icon: ShieldCheck,
        color: "bg-sky-500/10 text-sky-500"
    }
];

export default function HowItWorksPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
            <Navbar />

            <main className="flex-1">
                {/* Hero Section */}
                <section className="py-20 bg-secondary/10 border-b border-border">
                    <div className="container text-center space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
                                Simple, Secure <span className="text-primary">Renting</span>.
                            </h1>
                            <p className="text-muted-foreground text-xl max-w-2xl mx-auto italic uppercase tracking-widest text-sm font-bold">
                                Sharing the world's finest assets, one rental at a time.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="flex justify-center gap-4"
                        >
                            <Link href="/browse"><Button size="lg" className="rounded-full px-8 font-bold">Start Renting</Button></Link>
                            <Link href="/list-item"><Button size="lg" variant="outline" className="rounded-full px-8 font-bold">Start Earning</Button></Link>
                        </motion.div>
                    </div>
                </section>

                {/* For Renters */}
                <section className="py-20 border-b border-border">
                    <div className="container">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-black uppercase tracking-tighter">For Renters</h2>
                                <p className="text-muted-foreground">Access premium gear without the heavy investment.</p>
                            </div>
                            <div className="h-px bg-border flex-1 hidden md:block mx-8 mb-4"></div>
                            <span className="text-8xl font-black text-primary/5 select-none leading-none">01</span>
                        </div>

                        <div className="grid md:grid-cols-4 gap-8">
                            {renterSteps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-3xl bg-card border border-border shadow-elevated hover:shadow-primary/5 transition-all group"
                                >
                                    <div className={`h-14 w-14 ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                        <step.icon className="h-7 w-7" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* For Owners */}
                <section className="py-20 bg-secondary/5">
                    <div className="container text-right">
                        <div className="flex flex-col md:flex-row-reverse justify-between items-end mb-12 gap-4">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-black uppercase tracking-tighter">For Owners</h2>
                                <p className="text-muted-foreground">Turn your idle assets into a steady income stream.</p>
                            </div>
                            <div className="h-px bg-border flex-1 hidden md:block mx-8 mb-4"></div>
                            <span className="text-8xl font-black text-primary/5 select-none leading-none">02</span>
                        </div>

                        <div className="grid md:grid-cols-4 gap-8 text-left">
                            {ownerSteps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-3xl bg-card border border-border shadow-elevated hover:shadow-primary/5 transition-all group"
                                >
                                    <div className={`h-14 w-14 ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                        <step.icon className="h-7 w-7" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Trust Section */}
                <section className="py-24 border-t border-border">
                    <div className="container">
                        <div className="max-w-4xl mx-auto rounded-[3rem] bg-primary p-12 text-primary-foreground text-center space-y-8 shadow-2xl shadow-primary/20">
                            <ShieldCheck className="h-16 w-16 mx-auto" />
                            <h2 className="text-4xl font-black">Your peace of mind is our priority.</h2>
                            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto italic">
                                Every rental on AssertRenting is backed by our $10,000 owner guarantee and 24/7 support.
                                We verify every user so you can rent with total confidence.
                            </p>
                            <div className="flex justify-center gap-6 pt-4">
                                <div className="text-center">
                                    <p className="text-2xl font-black">100%</p>
                                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">Verified Users</p>
                                </div>
                                <div className="w-px bg-primary-foreground/20" />
                                <div className="text-center">
                                    <p className="text-2xl font-black">SSL</p>
                                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">Secure Payments</p>
                                </div>
                                <div className="w-px bg-primary-foreground/20" />
                                <div className="text-center">
                                    <p className="text-2xl font-black">24/7</p>
                                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">Live Support</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
