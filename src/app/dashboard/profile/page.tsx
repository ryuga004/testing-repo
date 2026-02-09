"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/lib/redux/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Camera, Mail, Shield, User, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function ProfilePage() {
    const { user } = useSelector((state: RootState) => state.auth);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
                <p className="text-muted-foreground">Manage your personal information and public profile.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Profile Card */}
                <Card className="lg:col-span-1 shadow-card border-none bg-card/50 backdrop-blur-sm">
                    <CardHeader className="text-center pb-2">
                        <div className="relative mx-auto h-24 w-24">
                            <Avatar className="h-full w-full border-4 border-background shadow-xl">
                                <AvatarImage src={undefined} />
                                <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                                    {user?.name?.[0] || "U"}
                                </AvatarFallback>
                            </Avatar>
                            <Button size="icon" variant="secondary" className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full shadow-lg border-2 border-background">
                                <Camera className="h-4 w-4" />
                            </Button>
                        </div>
                        <CardTitle className="mt-4 text-xl">{user?.name}</CardTitle>
                        <CardDescription className="flex items-center justify-center gap-1">
                            <Badge variant="secondary" className="capitalize">{user?.role}</Badge>
                            {user?.role === "owner" && <Badge variant="default" className="bg-emerald-500/10 text-emerald-600 border-none shadow-none"><CheckCircle2 className="mr-1 h-3 w-3" /> Verified Owner</Badge>}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-4 border-t border-border/50">
                        <div className="flex items-center gap-3 text-sm">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{user?.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground italic">Location not set</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>Joined March 2024</span>
                        </div>
                    </CardContent>
                    <CardFooter className="pt-2">
                        <Button variant="outline" className="w-full">View Public Profile</Button>
                    </CardFooter>
                </Card>

                {/* Edit Form */}
                <Card className="lg:col-span-2 shadow-card border-none bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Update your profile details and how others see you on the platform.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <Input id="fullName" defaultValue={user?.name} className="bg-background/50" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="displayEmail">Display Email</Label>
                                <Input id="displayEmail" defaultValue={user?.email} className="bg-background/50" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="bio">Bio</Label>
                            <textarea
                                id="bio"
                                className="flex min-h-[100px] w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Tell us a little about yourself..."
                            ></textarea>
                            <p className="text-[11px] text-muted-foreground">Brief description for your profile. URLs are allowed.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" placeholder="e.g. New York, USA" className="bg-background/50" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" placeholder="+1 (555) 000-0000" className="bg-background/50" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="justify-end gap-2 border-t border-border/50 pt-6">
                        <Button variant="ghost">Cancel</Button>
                        <Button>Save Changes</Button>
                    </CardFooter>
                </Card>

                {/* Verification/Trust (Optional Card) */}
                <Card className="lg:col-span-full shadow-card border-none bg-card/50 backdrop-blur-sm mt-2">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0">
                        <div className="space-y-1">
                            <CardTitle>Trust & Verification</CardTitle>
                            <CardDescription>Improve your credibility to rent more premium items.</CardDescription>
                        </div>
                        <Shield className="h-8 w-8 text-primary/40" />
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-3 gap-4 pt-4">
                        <VerificationItem
                            title="Email Verified"
                            status="verified"
                            icon={Mail}
                        />
                        <VerificationItem
                            title="Identity Check"
                            status="not-started"
                            description="Upload a valid ID"
                            icon={User}
                        />
                        <VerificationItem
                            title="Phone Number"
                            status="not-started"
                            description="OTP verification"
                            icon={MapPin}
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function VerificationItem({ title, status, description, icon: Icon }: any) {
    return (
        <div className="flex items-center gap-4 p-4 rounded-xl bg-background/30 border border-border/50">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground">{description || (status === "verified" ? "Completed" : "Not started")}</p>
            </div>
            {status === "verified" ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            ) : (
                <Button variant="link" className="p-0 h-auto text-xs text-primary font-semibold">Start</Button>
            )}
        </div>
    );
}
