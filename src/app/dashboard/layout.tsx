"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/redux/store";
import {
    LayoutDashboard,
    ShoppingBag,
    ListOrdered,
    Heart,
    User,
    Settings,
    PlusCircle,
    BarChart3,
    ChevronRight,
    MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();
    const { user } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        setMounted(true);
    }, []);

    const commonNav = [
        { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
        { href: "/dashboard/messages", label: "Messages", icon: MessageSquare },
        { href: "/dashboard/favorites", label: "Favorites", icon: Heart },
        { href: "/dashboard/profile", label: "Profile", icon: User },
        { href: "/dashboard/settings", label: "Settings", icon: Settings },
    ];

    const userNav = [
        ...commonNav,
        { href: "/dashboard/rentals", label: "My Rentals", icon: ShoppingBag },
    ];

    const ownerNav = [
        ...commonNav,
        { href: "/dashboard/listings", label: "Manage Listings", icon: ListOrdered },
        { href: "/dashboard/analytics", label: "Earnings", icon: BarChart3 },
        { href: "/list-item", label: "List New Item", icon: PlusCircle },
    ];

    const navigation = user?.role === "owner" ? ownerNav : userNav;

    return (
        <div className="flex min-h-screen flex-col bg-secondary/20">
            <Navbar />
            <div className="container flex-1 items-start md:grid md:grid-cols-[240px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 py-8">
                <aside className="fixed top-20 z-30 hidden h-[calc(100vh-8rem)] w-full shrink-0 overflow-y-auto border-r border-border md:sticky md:block">
                    <div className="space-y-4 py-4 pr-6">
                        <div className="px-3 py-2">
                            <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                                Dashboard
                            </h2>
                            <div className="space-y-1">
                                {mounted && navigation.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "group flex items-center justify-between rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-foreground",
                                            pathname === item.href
                                                ? "bg-secondary text-foreground"
                                                : "text-muted-foreground"
                                        )}
                                    >
                                        <div className="flex items-center gap-3">
                                            <item.icon className="h-4 w-4" />
                                            {item.label}
                                        </div>
                                        {pathname === item.href && (
                                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        {mounted && user?.role === "owner" && (
                            <div className="px-7 py-4 mt-6 rounded-2xl bg-primary/5 border border-primary/10">
                                <p className="text-sm font-semibold text-primary">Need help?</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Check out our guide on how to maximize your earnings as an owner.
                                </p>
                                <Link href="/guide" className="text-xs text-primary font-medium mt-2 block hover:underline">
                                    View Owner Guide →
                                </Link>
                            </div>
                        )}
                    </div>
                </aside>
                <main className="flex w-full flex-col overflow-hidden px-4 md:px-0">
                    {children}
                </main>
            </div>
        </div>
    );
}
