"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, Eye, ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const data = [
    { name: "Mon", earnings: 145, views: 240 },
    { name: "Tue", earnings: 280, views: 410 },
    { name: "Wed", earnings: 190, views: 320 },
    { name: "Thu", earnings: 420, views: 580 },
    { name: "Fri", earnings: 350, views: 490 },
    { name: "Sat", earnings: 590, views: 820 },
    { name: "Sun", earnings: 480, views: 710 },
];

export default function AnalyticsPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Analytics</h1>
                <p className="text-muted-foreground">Detailed performance metrics for your listings.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <AnalyticsCard
                    title="Conversion Rate"
                    value="4.2%"
                    change="+0.8%"
                    trend="up"
                    icon={TrendingUp}
                />
                <AnalyticsCard
                    title="Average Booking"
                    value="$82.50"
                    change="-2.4%"
                    trend="down"
                    icon={DollarSign}
                />
                <AnalyticsCard
                    title="Traffic Origin"
                    value="Direct"
                    change="60% share"
                    trend="none"
                    icon={Eye}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="shadow-card">
                    <CardHeader>
                        <CardTitle>Daily Earnings</CardTitle>
                        <CardDescription>Revenue tracked for the past 7 days.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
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
                                    <Area
                                        type="monotone"
                                        dataKey="earnings"
                                        stroke="hsl(var(--primary))"
                                        fillOpacity={1}
                                        fill="url(#colorEarnings)"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-card">
                    <CardHeader>
                        <CardTitle>Listing Visibility</CardTitle>
                        <CardDescription>Daily page views across all your items.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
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
                                    <Bar dataKey="views" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function AnalyticsCard({ title, value, change, trend, icon: Icon }: any) {
    return (
        <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <div className="flex items-center gap-1 mt-1">
                    {trend === "up" ? (
                        <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                    ) : trend === "down" ? (
                        <ArrowDownRight className="h-3 w-3 text-rose-500" />
                    ) : null}
                    <span className={cn(
                        "text-xs font-medium",
                        trend === "up" && "text-emerald-500",
                        trend === "down" && "text-rose-500",
                        trend === "none" && "text-muted-foreground"
                    )}>
                        {change}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
