"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />

            <main className="flex-1 py-24">
                <div className="container max-w-3xl">
                    <header className="mb-16 space-y-4">
                        <h1 className="text-4xl font-black uppercase tracking-tighter">Terms of Service</h1>
                        <p className="text-muted-foreground italic">Last Updated: February 10, 2026</p>
                    </header>

                    <article className="prose prose-slate dark:prose-invert max-w-none space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">01</span>
                                Acceptance of Terms
                            </h2>
                            <p className="text-muted-foreground leading-relaxed italic">
                                By accessing or using the AssertRenting platform, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">02</span>
                                User Responsibilities
                            </h2>
                            <p className="text-muted-foreground leading-relaxed italic">
                                Users are responsible for providing accurate information, maintaining the security of their accounts, and conducting themselves professionally. Renters must return items in original condition, and owners must provide items as described.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">03</span>
                                Fees and Payments
                            </h2>
                            <p className="text-muted-foreground leading-relaxed italic">
                                AssertRenting charges a service fee for facilitating rentals. All payments are processed through our secure third-party payment partner. Cancellations are subject to our refund policy.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold italic border-b border-border pb-2 group flex items-center gap-4">
                                <span className="text-primary text-xs font-black not-italic bg-primary/10 px-2 py-0.5 rounded">04</span>
                                Limitation of Liability
                            </h2>
                            <p className="text-muted-foreground leading-relaxed italic">
                                AssertRenting is a marketplace platform and is not liable for the condition of assets or the actions of users beyond what is expressly covered by our Owner Guarantee.
                            </p>
                        </section>
                    </article>
                </div>
            </main>

            <Footer />
        </div>
    );
}
