"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />

            <main className="flex-1 py-24">
                <div className="container max-w-3xl">
                    <header className="mb-16 space-y-4">
                        <h1 className="text-4xl font-black uppercase tracking-tighter">Privacy Policy</h1>
                        <p className="text-muted-foreground italic">Last Updated: February 10, 2026</p>
                    </header>

                    <article className="prose prose-slate dark:prose-invert max-w-none space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">01</span>
                                Information We Collect
                            </h2>
                            <p className="text-muted-foreground leading-relaxed italic">
                                We collect information you provide directly to us when you create an account, list an item, or communicate with other users. This may include your name, email address, phone number, and identity verification documents.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">02</span>
                                How We Use Your Data
                            </h2>
                            <ul className="list-disc list-inside text-muted-foreground space-y-2 italic">
                                <li>To provide and maintain our rental marketplace.</li>
                                <li>To facilitate transactions and verify identities.</li>
                                <li>To communicate with you about your rentals and updates.</li>
                                <li>To protect our users and prevent fraudulent activities.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">03</span>
                                Data Security
                            </h2>
                            <p className="text-muted-foreground leading-relaxed italic">
                                We implement industry-standard security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">04</span>
                                Third-Party Sharing
                            </h2>
                            <p className="text-muted-foreground leading-relaxed italic">
                                We do not sell your personal information. We may share information with service providers (like payment processors) only to the extent necessary to fulfill our service.
                            </p>
                        </section>
                    </article>
                </div>
            </main>

            <Footer />
        </div>
    );
}
