"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    BookOpen,
    Camera,
    Tags,
    MessageSquare,
    ShieldAlert,
    CircleDollarSign,
    Star,
    ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const guides = [
    {
        title: "Photography Masterclass",
        desc: "High-quality photos are the #1 reason users choose a listing. Learn how to light and frame your assets.",
        icon: Camera,
        color: "text-blue-500"
    },
    {
        title: "Competitive Pricing",
        desc: "How to research market rates and set a price that attracts renters while maximizing your ROI.",
        icon: CircleDollarSign,
        color: "text-emerald-500"
    },
    {
        title: "Effective Communication",
        desc: "Speed matters. Tips for responding to requests and building rapport with your renters.",
        icon: MessageSquare,
        color: "text-purple-500"
    },
    {
        title: "Smart Tagging & SEO",
        desc: "Get your listing seen. Use the right keywords and categories to appear in relevant searches.",
        icon: Tags,
        color: "text-rose-500"
    },
    {
        title: "Maintenance & Security",
        desc: "Keeping your gear in top shape and using our security features to protect your investment.",
        icon: ShieldAlert,
        color: "text-amber-500"
    },
    {
        title: "Building Reputation",
        desc: "The secret to consistent bookings is a 5-star rating. Learn how to delight every renter.",
        icon: Star,
        color: "text-indigo-500"
    }
];

export default function OwnerGuidePage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />

            <main className="flex-1">
                {/* Header */}
                <header className="py-24 bg-gradient-to-b from-secondary/20 to-transparent border-b border-border">
                    <div className="container max-w-4xl text-center space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-4">
                            <BookOpen className="h-3 w-3" /> Owner's Playbook
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
                            Maximize Your <br /><span className="text-primary italic">Rental Potential</span>.
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed italic">
                            Everything you need to know about building a successful rental business on AssertRenting.
                        </p>
                    </div>
                </header>

                {/* Content Grid */}
                <section className="py-24">
                    <div className="container">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {guides.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-8 rounded-[2rem] bg-card border border-border shadow-elevated hover:shadow-primary/5 transition-all cursor-pointer group flex flex-col h-full"
                                >
                                    <item.icon className={`h-10 w-10 ${item.color} mb-6 group-hover:scale-110 transition-transform`} />
                                    <h3 className="text-2xl font-black mb-4 tracking-tight">{item.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed flex-1 italic text-sm">"{item.desc}"</p>
                                    <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary group-hover:gap-4 transition-all">
                                        Read Guide <ArrowRight className="h-4 w-4" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 bg-card border-y border-border">
                    <div className="container text-center max-w-3xl space-y-8">
                        <h2 className="text-4xl font-black">Ready to start earning?</h2>
                        <p className="text-muted-foreground">Join thousands of owners who are already turning their gear into gold.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Link href="/list-item">
                                <Button size="lg" className="h-14 px-12 rounded-full font-black text-lg shadow-xl shadow-primary/20">List Your First Item</Button>
                            </Link>
                            <Link href="/dashboard">
                                <Button size="lg" variant="outline" className="h-14 px-12 rounded-full font-black text-lg">Go to Dashboard</Button>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
