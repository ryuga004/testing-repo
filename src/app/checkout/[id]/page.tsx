"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft,
    CreditCard,
    Lock,
    ShieldCheck,
    Info,
    CheckCircle2,
    Calendar as CalendarIcon,
    AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { featuredItems } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
    const { id } = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();

    const initialDays = Number(searchParams.get("days")) || 1;
    const initialMode = searchParams.get("mode") as "day" | "week" || "day";

    const [rentalDays, setRentalDays] = useState(initialDays);
    const [pricingMode, setPricingMode] = useState<"day" | "week">(initialMode);
    const [isProcessing, setIsProcessing] = useState(false);
    const [mounted, setMounted] = useState(false);

    const item = featuredItems.find((i) => i.id === id);

    useEffect(() => {
        setMounted(true);
    }, []);

    const pricing = useMemo(() => {
        if (!item) return { base: 0, deposit: 0, total: 0, platformFee: 0 };
        let base = 0;
        if (pricingMode === "week") {
            const weeks = Math.ceil(rentalDays / 7);
            base = weeks * item.pricePerWeek;
        } else {
            base = rentalDays * item.pricePerDay;
        }

        const platformFee = Math.round(base * 0.05); // 5% fee
        return {
            base,
            deposit: item.deposit,
            platformFee,
            total: base + item.deposit + platformFee
        };
    }, [item, rentalDays, pricingMode]);

    if (!mounted) return null;

    if (!item) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex flex-1 items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold">Item not found</h1>
                        <Link href="/browse" className="mt-4 inline-block text-primary hover:underline">
                            ← Back to browse
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const handleConfirmBooking = () => {
        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            router.push(`/checkout/success?id=${item.id}&total=${pricing.total}`);
        }, 1500);
    };

    return (
        <div className="flex min-h-screen flex-col bg-secondary/20">
            <Navbar />
            <main className="flex-1 py-10 container">
                <div className="max-w-5xl mx-auto">
                    <Link
                        href={`/item/${item.id}`}
                        className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to item details
                    </Link>

                    <h1 className="text-3xl font-bold tracking-tight mb-8">Secure Checkout</h1>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Main Checkout Form */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* 1. Rental Details */}
                            <Card className="border-none shadow-card bg-card/50 backdrop-blur-sm overflow-hidden">
                                <div className="h-1 bg-primary" />
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">1</div>
                                        <CardTitle className="text-lg">Rental Period</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Start Date</Label>
                                            <div className="relative">
                                                <CalendarIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                <Input type="date" className="pl-9 bg-background/50 h-10" defaultValue={new Date().toISOString().split('T')[0]} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>End Date</Label>
                                            <div className="relative">
                                                <CalendarIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                <Input
                                                    type="date"
                                                    className="pl-9 bg-background/50 h-10"
                                                    defaultValue={new Date(Date.now() + rentalDays * 86400000).toISOString().split('T')[0]}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                                        <Info className="h-4 w-4 text-primary" />
                                        <p className="text-xs text-muted-foreground">
                                            You are renting this for <span className="font-bold text-foreground">{rentalDays} days</span>.
                                            Contact owner if you need to extend later.
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* 2. Payment Method */}
                            <Card className="border-none shadow-card bg-card/50 backdrop-blur-sm overflow-hidden">
                                <div className="h-1 bg-primary" />
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">2</div>
                                        <CardTitle className="text-lg">Payment Method</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <RadioGroup defaultValue="card" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <RadioGroupItem value="card" id="card" className="peer sr-only" />
                                            <Label
                                                htmlFor="card"
                                                className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-background/50 p-4 hover:bg-muted/50 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                                            >
                                                <CreditCard className="mb-3 h-6 w-6" />
                                                <span className="text-sm font-semibold">Credit Card</span>
                                            </Label>
                                        </div>
                                        <div>
                                            <RadioGroupItem value="paypal" id="paypal" className="peer sr-only" />
                                            <Label
                                                htmlFor="paypal"
                                                className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-background/50 p-4 hover:bg-muted/50 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                                            >
                                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="mb-3 h-6" alt="PayPal" />
                                                <span className="text-sm font-semibold">PayPal</span>
                                            </Label>
                                        </div>
                                    </RadioGroup>

                                    <div className="space-y-4 pt-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="cardName">Cardholder Name</Label>
                                            <Input id="cardName" placeholder="Jane Doe" className="bg-background/50" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="cardNumber">Card Number</Label>
                                            <div className="relative">
                                                <Input id="cardNumber" placeholder="0000 0000 0000 0000" className="bg-background/50 pr-10" />
                                                <Lock className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground/50" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="expiry">Expiry Date</Label>
                                                <Input id="expiry" placeholder="MM/YY" className="bg-background/50" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="cvv">CVV</Label>
                                                <Input id="cvv" placeholder="123" className="bg-background/50" />
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* 3. Delivery/Pickup */}
                            <Card className="border-none shadow-card bg-card/50 backdrop-blur-sm overflow-hidden">
                                <div className="h-1 bg-primary" />
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">3</div>
                                        <CardTitle className="text-lg">Delivery & Cleanup</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="p-4 rounded-xl border border-dashed border-border bg-background/30 flex items-start gap-4">
                                        <div className="h-10 w-10 shrink-0 rounded-full bg-secondary flex items-center justify-center">
                                            <Info className="h-5 w-5 text-primary" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-bold">Standard Pickup</p>
                                            <p className="text-xs text-muted-foreground leading-relaxed">
                                                This item is available for pickup at <span className="font-semibold text-foreground">Downtown Tech Hub, San Francisco</span>.
                                                The exact address will be shared once the booking is confirmed.
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Order Summary Sidebar */}
                        <div className="space-y-6">
                            <Card className="border-none shadow-elevated bg-card/80 backdrop-blur-xl sticky top-24">
                                <CardHeader className="pb-4">
                                    <CardTitle className="text-lg">Order Summary</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border">
                                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                        </div>
                                        <div className="flex flex-col justify-center">
                                            <h3 className="text-sm font-bold truncate max-w-[150px]">{item.name}</h3>
                                            <p className="text-[10px] text-muted-foreground">{item.category} • {item.condition}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2 border-t border-border pt-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Rental ({rentalDays} days)</span>
                                            <span className="font-medium">${pricing.base}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Service Fee</span>
                                            <span className="font-medium">${pricing.platformFee}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Security Deposit</span>
                                            <span className="font-medium">${pricing.deposit}</span>
                                        </div>
                                        <Separator className="my-2" />
                                        <div className="flex justify-between items-center pt-2">
                                            <span className="text-base font-bold">Total Due Now</span>
                                            <span className="text-2xl font-black text-primary">${pricing.total}</span>
                                        </div>
                                    </div>

                                    <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/10 space-y-2">
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-orange-600 uppercase tracking-wider">
                                            <AlertCircle className="h-3 w-3" />
                                            Deposit Policy
                                        </div>
                                        <p className="text-[10px] text-orange-600/80 leading-relaxed italic">
                                            The ${pricing.deposit} security deposit will be automatically refunded to your original payment method 24 hours after the owner confirms the return is in good condition.
                                        </p>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex-col gap-3 pt-0">
                                    <Button
                                        className="w-full h-12 text-base font-bold rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                        onClick={handleConfirmBooking}
                                        disabled={isProcessing}
                                    >
                                        {isProcessing ? (
                                            <span className="flex items-center gap-2">
                                                <div className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                                                Processing...
                                            </span>
                                        ) : (
                                            "Confirm & Pay"
                                        )}
                                    </Button>
                                    <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
                                        <ShieldCheck className="h-3 w-3 text-emerald-500" />
                                        Encrypted & Secure Payment
                                    </div>
                                </CardFooter>
                            </Card>

                            <div className="space-y-4 px-2">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-foreground">Rentify Guarantee</p>
                                        <p className="text-[10px] text-muted-foreground leading-tight">Your money is safe. We only release payment to the owner when you confirm pickup.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-foreground">Free Cancellation</p>
                                        <p className="text-[10px] text-muted-foreground leading-tight">Full refund if you cancel at least 24 hours before the rental starts.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
