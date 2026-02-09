"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import {
    MoreHorizontal,
    Plus,
    Eye,
    Edit,
    Trash2,
    ArrowUpRight,
    BarChart2
} from "lucide-react";
import { cn } from "@/lib/utils";

const mockListings = [
    {
        id: "LIST-501",
        name: "Sony Alpha a7 IV Mirrorless Engine",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=200",
        price: "$45/day",
        views: 842,
        rentals: 15,
        status: "Available",
        earnings: "$675.00"
    },
    {
        id: "LIST-502",
        name: "Nintendo Switch OLED Model",
        image: "https://images.unsplash.com/photo-1578303372216-814059046552?auto=format&fit=crop&q=80&w=200",
        price: "$15/day",
        views: 1250,
        rentals: 32,
        status: "Rented",
        earnings: "$480.00"
    },
    {
        id: "LIST-503",
        name: "DeWalt Cordless Drill Kit",
        image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=200",
        price: "$20/day",
        views: 420,
        rentals: 8,
        status: "Maintenance",
        earnings: "$160.00"
    },
];

export default function ListingsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Manage Listings</h1>
                    <p className="text-muted-foreground">Keep track of your items, their status, and earnings.</p>
                </div>
                <Button className="gap-2" asChild>
                    <Link href="/list-item">
                        <Plus className="h-4 w-4" /> List New Item
                    </Link>
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <OverviewCard title="Total Listings" value="8" subtitle="2 awaiting review" />
                <OverviewCard title="Total Earnings" value="$1,315.00" subtitle="+12% from last month" />
                <OverviewCard title="Outstanding Balances" value="$120.00" subtitle="Due by end of week" />
            </div>

            <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/50">
                            <TableHead className="w-[300px]">Item Details</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Performance</TableHead>
                            <TableHead>Total Earnings</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockListings.map((listing) => (
                            <TableRow key={listing.id} className="group transition-colors hover:bg-secondary/20">
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={listing.image}
                                            alt={listing.name}
                                            className="h-12 w-12 rounded-lg object-cover border border-border"
                                        />
                                        <div className="flex flex-col">
                                            <span className="line-clamp-1 font-medium">{listing.name}</span>
                                            <span className="text-xs text-muted-foreground">{listing.id}</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="text-sm">{listing.price}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Eye className="h-3 w-3" /> {listing.views} views
                                        </div>
                                        <span>{listing.rentals} total rentals</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-sm font-semibold">{listing.earnings}</TableCell>
                                <TableCell>
                                    <Badge
                                        variant={
                                            listing.status === "Available" ? "secondary" :
                                                listing.status === "Rented" ? "default" :
                                                    "destructive"
                                        }
                                        className={cn(
                                            "capitalize shadow-none border-transparent",
                                            listing.status === "Available" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                                            listing.status === "Rented" && "bg-primary/10 text-primary"
                                        )}
                                    >
                                        {listing.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 transition-opacity opacity-0 group-hover:opacity-100">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-48">
                                            <DropdownMenuItem className="gap-2">
                                                <Edit className="h-4 w-4" /> Edit Listing
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="gap-2">
                                                <BarChart2 className="h-4 w-4" /> View Analytics
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="gap-2" asChild>
                                                <Link href={`/item/1`}>
                                                    <ArrowUpRight className="h-4 w-4" /> View Live Page
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
                                                <Trash2 className="h-4 w-4" /> Deactivate
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

function OverviewCard({ title, value, subtitle }: any) {
    return (
        <div className="rounded-xl border border-border bg-card p-4 shadow-card">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
        </div>
    );
}
