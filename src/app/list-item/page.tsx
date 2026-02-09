"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
    Upload,
    X,
    Plus,
    Minus,
    Check,
    ArrowRight,
    ArrowLeft,
    Info,
    Camera,
    DollarSign,
    Box
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const categories = [
    "Photography", "Electronics", "Outdoor", "Tools", "Gaming", "Vehicles"
];

const steps = ["Basic Info", "Details", "Pricing", "Photos"];

export default function ListItemPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        brand: "",
        description: "",
        price: "10",
        condition: "Excellent",
        location: "",
        features: [""]
    });
    const router = useRouter();

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
            window.scrollTo(0, 0);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
            window.scrollTo(0, 0);
        }
    };

    const handleSubmit = () => {
        toast.success("Listing created successfully!");
        router.push("/dashboard/listings");
    };

    return (
        <div className="min-h-screen flex flex-col bg-secondary/10">
            <Navbar />

            <main className="flex-1 container py-12 max-w-4xl">
                <div className="mb-10 text-center space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight">List your asset</h1>
                    <p className="text-muted-foreground text-lg italic">Start earning by renting out your unused high-quality items.</p>
                </div>

                {/* Progress Bar */}
                <div className="mb-12 relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 -z-10" />
                    <div className="flex justify-between">
                        {steps.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2 bg-secondary/10 px-2 lg:px-4">
                                <div className={cn(
                                    "h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-md",
                                    currentStep >= idx
                                        ? "bg-primary text-primary-foreground scale-110 shadow-primary/20"
                                        : "bg-background text-muted-foreground border border-border"
                                )}>
                                    {currentStep > idx ? <Check className="h-5 w-5" /> : idx + 1}
                                </div>
                                <span className={cn(
                                    "text-xs font-bold uppercase tracking-wider",
                                    currentStep >= idx ? "text-primary" : "text-muted-foreground"
                                )}>
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid gap-8">
                    {/* Step 1: Basic Info */}
                    {currentStep === 0 && (
                        <Card className="shadow-elevated border-none overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="h-2 bg-primary" />
                            <CardHeader>
                                <CardTitle className="text-2xl">Basic Information</CardTitle>
                                <CardDescription>Tell us the fundamental details about your item.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="itemName">Item Name</Label>
                                    <Input
                                        id="itemName"
                                        placeholder="e.g. Sony Alpha a7 IV Mirrorless Camera"
                                        className="h-12 text-lg font-medium"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                    <p className="text-[11px] text-muted-foreground">Catchy titles help your listing stand out.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label>Category</Label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {categories.map((cat) => (
                                                <Button
                                                    key={cat}
                                                    type="button"
                                                    variant={formData.category === cat ? "default" : "outline"}
                                                    className="justify-start h-10 px-3 py-2 text-xs"
                                                    onClick={() => setFormData({ ...formData, category: cat })}
                                                >
                                                    {cat}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="brand">Brand / Model</Label>
                                            <Input
                                                id="brand"
                                                placeholder="e.g. Sony"
                                                className="bg-muted/30"
                                                value={formData.brand}
                                                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="condition">Condition</Label>
                                            <select
                                                id="condition"
                                                className="flex h-10 w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                                value={formData.condition}
                                                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                                            >
                                                <option>Like New</option>
                                                <option>Excellent</option>
                                                <option>Good</option>
                                                <option>Fair</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Step 2: Details */}
                    {currentStep === 1 && (
                        <Card className="shadow-elevated border-none overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="h-2 bg-primary" />
                            <CardHeader>
                                <CardTitle className="text-2xl">Item Specification</CardTitle>
                                <CardDescription>Detailed descriptions attract serious renters.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="desc">Description</Label>
                                    <textarea
                                        id="desc"
                                        className="flex min-h-[150px] w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                        placeholder="Describe your item, its features, and any specific rental terms..."
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    ></textarea>
                                </div>
                                <div className="space-y-4">
                                    <Label>Key Features</Label>
                                    {formData.features.map((feature, idx) => (
                                        <div key={idx} className="flex gap-2">
                                            <Input
                                                placeholder={`Feature ${idx + 1}`}
                                                className="bg-muted/30 h-10"
                                                value={feature}
                                                onChange={(e) => {
                                                    const newFeatures = [...formData.features];
                                                    newFeatures[idx] = e.target.value;
                                                    setFormData({ ...formData, features: newFeatures });
                                                }}
                                            />
                                            {idx === formData.features.length - 1 ? (
                                                <Button size="icon" variant="outline" className="shrink-0 h-10 w-10" onClick={() => setFormData({ ...formData, features: [...formData.features, ""] })}>
                                                    <Plus className="h-4 w-4" />
                                                </Button>
                                            ) : (
                                                <Button size="icon" variant="ghost" className="shrink-0 h-10 w-10 text-destructive" onClick={() => {
                                                    const newFeatures = formData.features.filter((_, i) => i !== idx);
                                                    setFormData({ ...formData, features: newFeatures });
                                                }}>
                                                    <Minus className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Step 3: Pricing */}
                    {currentStep === 2 && (
                        <Card className="shadow-elevated border-none overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="h-2 bg-primary" />
                            <CardHeader>
                                <CardTitle className="text-2xl">Pricing & Logistics</CardTitle>
                                <CardDescription>Set competitive rates and where you are located.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <Label className="text-base">Daily Rental Price</Label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                            <Input
                                                type="number"
                                                className="pl-10 h-14 text-2xl font-bold bg-muted/30"
                                                value={formData.price}
                                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            />
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">/ DAY</span>
                                        </div>
                                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">AssertRenting Fee (10%)</span>
                                                <span className="font-semibold text-rose-500">-${(Number(formData.price) * 0.1).toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between text-base font-bold pt-2 border-t border-primary/10">
                                                <span>You will earn</span>
                                                <span className="text-emerald-500">${(Number(formData.price) * 0.9).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="loc">Pickup Location</Label>
                                            <Input id="loc" placeholder="City, Station or Neighborhood" className="bg-muted/30 h-12" />
                                        </div>
                                        <div className="p-4 rounded-xl border border-dashed border-border flex items-center justify-center gap-2 text-muted-foreground text-sm cursor-pointer hover:bg-secondary/20 transition-colors">
                                            <Box className="h-4 w-4" /> <span>Enable Delivery Options</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Step 4: Photos */}
                    {currentStep === 3 && (
                        <Card className="shadow-elevated border-none overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="h-2 bg-primary" />
                            <CardHeader>
                                <CardTitle className="text-2xl">Photos</CardTitle>
                                <CardDescription>Upload high-quality images. Listings with 5+ photos rent 3x faster.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="aspect-square rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-primary/10 transition-all group">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Camera className="h-5 w-5 text-primary" />
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Add Photos</span>
                                    </div>
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="aspect-square rounded-2xl bg-muted/40 animate-pulse border border-border" />
                                    ))}
                                </div>
                                <div className="mt-8 p-4 rounded-xl bg-orange-500/5 border border-orange-500/10 flex gap-4">
                                    <Info className="h-5 w-5 text-orange-500 shrink-0" />
                                    <p className="text-xs text-orange-600/80 leading-relaxed">Please ensure you have the rights to use the photos you upload. Avoid using stock images from the manufacturer as they are less trusted by local renters.</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Footer Nav */}
                    <div className="flex items-center justify-between pt-4">
                        <Button
                            variant="ghost"
                            disabled={currentStep === 0}
                            onClick={handleBack}
                            className="gap-2"
                        >
                            <ArrowLeft className="h-4 w-4" /> Back
                        </Button>
                        <Button
                            className="px-8 h-12 text-base font-bold rounded-full shadow-lg hover:shadow-primary/30 transition-all gap-2"
                            onClick={handleNext}
                        >
                            {currentStep === steps.length - 1 ? "Publish Listing" : "Continue"}
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
