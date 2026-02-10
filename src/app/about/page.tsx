"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Users, Globe, Building2, ShieldCheck, Heart } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />

            <main className="flex-1">
                {/* Story Section */}
                <section className="py-24 border-b border-border">
                    <div className="container max-w-4xl space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                        >
                            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none italic uppercase text-primary">Our Story.</h1>
                            <p className="text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-snug">
                                We believe in a world where access is better than ownership.
                                A world where premium assets are shared, not stored.
                            </p>
                        </motion.div>

                        <div className="h-px bg-border w-1/3" />

                        <div className="grid md:grid-cols-2 gap-12 pt-8">
                            <p className="text-lg text-muted-foreground leading-relaxed italic">
                                Started in San Francisco in 2024, AssertRenting was born out of a simple frustration: seeing thousands of dollars' worth of professional gear sitting idle on shelves.
                                We set out to build the world's most trusted marketplace for premium assets.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed italic">
                                Today, we're a community of dreamers, creators, and entrepreneurs who believe that sharing gear isn't just about saving money—it's about empowering others to create, build, and explore.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-24 bg-secondary/10">
                    <div className="container">
                        <div className="grid md:grid-cols-3 gap-12">
                            <div className="space-y-4">
                                <ShieldCheck className="h-10 w-10 text-primary" />
                                <h3 className="text-2xl font-black uppercase tracking-tighter">Radical Trust</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    We build systems that make sharing safe. From identity verification to our $10k guarantee, trust is our foundation.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <Heart className="h-10 w-10 text-primary" />
                                <h3 className="text-2xl font-black uppercase tracking-tighter">Community First</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    We're not just a platform; we're a community. We support our owners and renters through every step of their journey.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <Globe className="h-10 w-10 text-primary" />
                                <h3 className="text-2xl font-black uppercase tracking-tighter">Sustainability</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Sharing reduces waste. By making better use of existing assets, we're helping build a more sustainable future.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team/Mission Stats */}
                <section className="py-24">
                    <div className="container text-center">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto">
                            <div className="space-y-2">
                                <p className="text-5xl font-black text-primary leading-none">50k+</p>
                                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Active Members</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-5xl font-black text-primary leading-none">12M+</p>
                                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Assets Shared</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-5xl font-black text-primary leading-none">150</p>
                                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Cities Covered</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-5xl font-black text-primary leading-none">4.9</p>
                                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Avg. User Rating</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
