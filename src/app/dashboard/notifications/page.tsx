"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    Bell,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    Info,
    Star,
    Trash2,
    Archive,
    ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const mockNotifications = [
    {
        id: "1",
        title: "Booking Confirmed",
        message: "Your rental for the Canon EOS R5 has been confirmed by Alex Rivers.",
        time: "10 minutes ago",
        type: "success",
        unread: true,
        icon: CheckCircle2,
        link: "/dashboard/rentals"
    },
    {
        id: "2",
        title: "New View Milestone",
        message: "Great news! Your Sony Alpha listing just crossed 1,000 views this week.",
        time: "2 hours ago",
        type: "stats",
        unread: true,
        icon: TrendingUp,
        link: "/dashboard/analytics"
    },
    {
        id: "3",
        title: "Payout Sent",
        message: "A payout of $450.00 for your recent rentals has been processed.",
        time: "Yesterday",
        type: "info",
        unread: false,
        icon: Info,
        link: "/dashboard/analytics"
    },
    {
        id: "4",
        title: "New Review Received",
        message: "Sarah Smith left you a 5-star review: 'Great owner, very communicative!'",
        time: "2 days ago",
        type: "success",
        unread: false,
        icon: Star,
        link: "/dashboard/profile"
    },
    {
        id: "5",
        title: "Return Deadline",
        message: "Quick reminder: The DJI Mavic Drone is due for return by tomorrow 6 PM.",
        time: "3 days ago",
        type: "alert",
        unread: false,
        icon: AlertCircle,
        link: "/dashboard/rentals"
    }
];

export default function NotificationsPage() {
    const [mounted, setMounted] = useState(false);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const filteredNotifications = filter === "unread"
        ? mockNotifications.filter(n => n.unread)
        : mockNotifications;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
                    <p className="text-muted-foreground">Keep up with updates, bookings, and performance alerts.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="h-9">Mark all as read</Button>
                    <Button variant="ghost" size="sm" className="h-9 text-muted-foreground"><Trash2 className="mr-2 h-4 w-4" /> Clear All</Button>
                </div>
            </div>

            <Card className="shadow-card border-none bg-card/50 backdrop-blur-sm overflow-hidden">
                <CardHeader className="pb-2 border-b border-border/50">
                    <div className="flex items-center gap-2">
                        <Button
                            variant={filter === "all" ? "secondary" : "ghost"}
                            size="sm"
                            onClick={() => setFilter("all")}
                            className="h-8 rounded-full"
                        >
                            All ({mockNotifications.length})
                        </Button>
                        <Button
                            variant={filter === "unread" ? "secondary" : "ghost"}
                            size="sm"
                            onClick={() => setFilter("unread")}
                            className="h-8 rounded-full"
                        >
                            Unread ({mockNotifications.filter(n => n.unread).length})
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 rounded-full">Archive</Button>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-border/30">
                        {filteredNotifications.map((noti) => (
                            <div
                                key={noti.id}
                                className={cn(
                                    "p-4 md:p-6 transition-all hover:bg-secondary/20 flex gap-4 group relative",
                                    noti.unread && "bg-primary/5"
                                )}
                            >
                                <div className={cn(
                                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                                    noti.type === "success" && "bg-emerald-500/10 text-emerald-600",
                                    noti.type === "stats" && "bg-primary/10 text-primary",
                                    noti.type === "alert" && "bg-rose-500/10 text-rose-600",
                                    noti.type === "info" && "bg-blue-500/10 text-blue-600"
                                )}>
                                    <noti.icon className="h-5 w-5" />
                                </div>
                                <div className="flex-1 space-y-1 pr-12">
                                    <div className="flex items-center gap-2">
                                        <h3 className={cn("text-sm font-bold", noti.unread ? "text-foreground" : "text-foreground/80")}>
                                            {noti.title}
                                        </h3>
                                        {noti.unread && <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />}
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{noti.message}</p>
                                    <div className="flex items-center gap-3 pt-2">
                                        <span className="text-[11px] font-medium text-muted-foreground">{noti.time}</span>
                                        <Link href={noti.link} className="text-[11px] font-bold text-primary flex items-center gap-1 hover:underline">
                                            View details <ArrowRight className="h-3 w-3" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                        <Archive className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}

                        {filteredNotifications.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 bg-muted/20">
                                <Bell className="h-12 w-12 text-muted-foreground/30 mb-4" />
                                <p className="text-lg font-medium text-foreground/50">All caught up!</p>
                                <p className="text-sm text-muted-foreground">You have no new notifications.</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
