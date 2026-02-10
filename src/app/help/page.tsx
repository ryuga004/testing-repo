"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    Search,
    HelpCircle,
    MessageCircle,
    Mail,
    ChevronDown,
    ShieldCheck,
    CreditCard,
    Package,
    Settings
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const faqs = [
    {
        category: "Getting Started",
        icon: Package,
        questions: [
            { q: "How do I start renting?", a: "Simply sign up, browse our catalog, select an item and your dates, and complete the secure checkout." },
            { q: "What do I need to verify my account?", a: "We require a valid ID, email verification, and a phone number to ensure community safety." }
        ]
    },
    {
        category: "Payments & Fees",
        icon: CreditCard,
        questions: [
            { q: "When am I charged?", a: "You are charged at the time of booking. However, the owner only receives payment after you pick up the item." },
            { q: "How do security deposits work?", a: "Deposits are held by us and automatically refunded 24 hours after the rental ends, provided there is no damage." }
        ]
    },
    {
        category: "Owner Support",
        icon: ShieldCheck,
        questions: [
            { q: "What if my item is damaged?", a: "Our $10,000 Guarantee covers damages. Document the damage immediately and file a claim through your dashboard." },
            { q: "How much can I earn?", a: "Earnings depend on the item value and demand. Most owners recoup the cost of their gear within 15-20 rentals." }
        ]
    }
];

export default function HelpPage() {
    const [openIndex, setOpenIndex] = useState<string | null>(null);

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />

            <main className="flex-1">
                {/* Search Hero */}
                <section className="py-20 bg-secondary/10 relative overflow-hidden">
                    <div className="container relative z-10 text-center space-y-8">
                        <div className="space-y-2">
                            <h1 className="text-4xl md:text-6xl font-black tracking-tight">How can we help?</h1>
                            <p className="text-muted-foreground italic uppercase tracking-widest text-xs font-bold">Search our knowledge base or browse by category</p>
                        </div>
                        <div className="max-w-2xl mx-auto relative group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                            <Input
                                className="h-16 pl-14 pr-6 rounded-full border-none shadow-card text-lg focus-visible:ring-primary/20"
                                placeholder="Search 'security deposit', 'damages'..."
                            />
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-24">
                    <div className="container max-w-4xl">
                        <div className="space-y-12">
                            {faqs.map((category, catIdx) => (
                                <div key={catIdx} className="space-y-6">
                                    <div className="flex items-center gap-3 px-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                                            <category.icon className="h-5 w-5" />
                                        </div>
                                        <h2 className="text-2xl font-black uppercase tracking-tighter">{category.category}</h2>
                                    </div>
                                    <div className="grid gap-4">
                                        {category.questions.map((item, qIdx) => {
                                            const id = `${catIdx}-${qIdx}`;
                                            const isOpen = openIndex === id;
                                            return (
                                                <div
                                                    key={qIdx}
                                                    className={`rounded-3xl border border-border bg-card transition-all ${isOpen ? 'shadow-elevated' : 'hover:bg-secondary/20'}`}
                                                >
                                                    <button
                                                        className="w-full flex items-center justify-between p-6 text-left"
                                                        onClick={() => setOpenIndex(isOpen ? null : id)}
                                                    >
                                                        <span className="font-bold text-lg pr-8">{item.q}</span>
                                                        <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                                                    </button>
                                                    <AnimatePresence>
                                                        {isOpen && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="p-6 pt-0 text-muted-foreground leading-relaxed italic border-t border-border/50 mx-6">
                                                                    {item.a}
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Still need help? */}
                <section className="py-24 bg-secondary/5 border-t border-border">
                    <div className="container text-center space-y-12">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-black">Still need help?</h2>
                            <p className="text-muted-foreground">Our support team is available 24/7 to assist you.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                            <div className="p-8 rounded-[2rem] bg-card border border-border flex flex-col items-center gap-4 text-center">
                                <MessageCircle className="h-8 w-8 text-primary" />
                                <h3 className="text-xl font-bold">Live Chat</h3>
                                <p className="text-xs text-muted-foreground italic">Connect with an agent for instant support.</p>
                                <Button className="w-full mt-4 rounded-full font-bold">Launch Chat</Button>
                            </div>
                            <div className="p-8 rounded-[2rem] bg-card border border-border flex flex-col items-center gap-4 text-center">
                                <Mail className="h-8 w-8 text-primary" />
                                <h3 className="text-xl font-bold">Email Support</h3>
                                <p className="text-xs text-muted-foreground italic">Send us an email and we'll reply within 2 hours.</p>
                                <Button variant="outline" className="w-full mt-4 rounded-full font-bold">Email Us</Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
