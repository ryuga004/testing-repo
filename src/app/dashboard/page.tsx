"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/redux/store";
import {
    TrendingUp,
    ShoppingBag,
    DollarSign,
    Star,
    Clock,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from "recharts";

const mockBarData = [
    { name: "Jan", total: 1200 },
    { name: "Feb", total: 2100 },
    { name: "Mar", total: 800 },
    { name: "Apr", total: 1600 },
    { name: "May", total: 2400 },
    { name: "Jun", total: 1800 },
];

const mockLineData = [
    { name: "Mon", cost: 40 },
    { name: "Tue", cost: 65 },
    { name: "Wed", cost: 32 },
    { name: "Thu", cost: 89 },
    { name: "Fri", cost: 54 },
    { name: "Sat", cost: 120 },
    { name: "Sun", cost: 95 },
];

export default function DashboardPage() {
    const [mounted, setMounted] = useState(false);
    const { user } = useSelector((state: RootState) => state.auth);
    const isOwner = user?.role === "owner";

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="h-96 w-full animate-pulse bg-secondary/10 rounded-2xl" />;
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">
                    Welcome back, {user?.name || "User"}
                </h1>
                <p className="text-muted-foreground">
                    {isOwner
                        ? "Here's what's happening with your listings today."
                        : "Here's an overview of your recent rental activity."}
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {isOwner ? (
                    <>
                        <StatsCard
                            title="Total Revenue"
                            value="$4,250.00"
                            description="+20.1% from last month"
                            icon={DollarSign}
                            trend="up"
                        />
                        <StatsCard
                            title="Active Bookings"
                            value="12"
                            description="+4 since yesterday"
                            icon={Clock}
                        />
                        <StatsCard
                            title="Listing Views"
                            value="1,429"
                            description="+573 this week"
                            icon={TrendingUp}
                            trend="up"
                        />
                        <StatsCard
                            title="Average Rating"
                            value="4.9"
                            description="From 84 reviews"
                            icon={Star}
                        />
                    </>
                ) : (
                    <>
                        <StatsCard
                            title="Active Rentals"
                            value="3"
                            description="Next return in 2 days"
                            icon={ShoppingBag}
                        />
                        <StatsCard
                            title="Total Saved"
                            value="$1,240"
                            description="Compared to buying items"
                            icon={DollarSign}
                            trend="up"
                        />
                        <StatsCard
                            title="Rental History"
                            value="24"
                            description="Completed rentals"
                            icon={CheckCircle2}
                        />
                        <StatsCard
                            title="Reward Points"
                            value="850"
                            description="150 points until next tier"
                            icon={Star}
                        />
                    </>
                )}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Chart Column */}
                <Card className="col-span-full lg:col-span-4 shadow-card">
                    <CardHeader>
                        <CardTitle>{isOwner ? "Monthly Earnings" : "Spending Habits"}</CardTitle>
                        <CardDescription>
                            {isOwner
                                ? "Revenue collected across all your listings."
                                : "Your rental expenditure over the last 7 days."}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                {isOwner ? (
                                    <BarChart data={mockBarData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                                            tickFormatter={(value) => `$${value}`}
                                        />
                                        <Tooltip
                                            cursor={{ fill: "hsl(var(--secondary))", opacity: 0.4 }}
                                            contentStyle={{
                                                backgroundColor: "hsl(var(--card))",
                                                borderColor: "hsl(var(--border))",
                                                borderRadius: "8px",
                                                fontSize: "12px"
                                            }}
                                        />
                                        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={40} />
                                    </BarChart>
                                ) : (
                                    <LineChart data={mockLineData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                                            tickFormatter={(value) => `$${value}`}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: "hsl(var(--card))",
                                                borderColor: "hsl(var(--border))",
                                                borderRadius: "8px",
                                                fontSize: "12px"
                                            }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="cost"
                                            stroke="hsl(var(--primary))"
                                            strokeWidth={2}
                                            dot={{ r: 4, fill: "hsl(var(--primary))" }}
                                            activeDot={{ r: 6 }}
                                        />
                                    </LineChart>
                                )}
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activity Column */}
                <Card className="col-span-full lg:col-span-3 shadow-card">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>
                            Your latest notifications and updates.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className={cn(
                                        "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                                        i === 1 ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                                    )}>
                                        {i === 1 ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            {isOwner
                                                ? i === 1 ? "New booking for Canon R5" : "Listing update request"
                                                : i === 1 ? "Booking confirmed: Drone Mavic 3" : "Remaining balance due soon"}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {i} hour{i > 1 ? "s" : ""} ago
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function StatsCard({ title, value, description, icon: Icon, trend }: any) {
    return (
        <Card className="shadow-card overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className={cn(
                    "text-xs mt-1",
                    trend === "up" ? "text-primary" : "text-muted-foreground"
                )}>
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}
