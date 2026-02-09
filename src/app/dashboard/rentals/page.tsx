"use client";

import { useMemo } from "react";
import Image from "next/image";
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
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MoreHorizontal, ExternalLink, Calendar, RotateCcw } from "lucide-react";

const mockRentals = [
    {
        id: "RENT-101",
        itemName: "Canon EOS R5 Mirrorless Camera",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=200",
        startDate: "2024-03-01",
        endDate: "2024-03-05",
        totalPrice: "$240.00",
        status: "Active",
        owner: "Alex Rivers",
    },
    {
        id: "RENT-102",
        itemName: "DJI Mavic 3 Pro Drone",
        image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=200",
        startDate: "2024-02-15",
        endDate: "2024-02-20",
        totalPrice: "$180.00",
        status: "Completed",
        owner: "Sarah Smith",
    },
    {
        id: "RENT-103",
        itemName: "MacBook Pro M2 14-inch",
        image: "https://images.unsplash.com/photo-1517336712461-481ec4947f4b?auto=format&fit=crop&q=80&w=200",
        startDate: "2024-03-10",
        endDate: "2024-03-12",
        totalPrice: "$95.00",
        status: "Pending",
        owner: "TechRentals Co.",
    },
];

export default function RentalsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My Rentals</h1>
                    <p className="text-muted-foreground">Manage and track your active and past rentals.</p>
                </div>
                <Button asChild>
                    <Link href="/browse">Browse More Items</Link>
                </Button>
            </div>

            <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/50">
                            <TableHead className="w-[300px]">Item</TableHead>
                            <TableHead>Dates</TableHead>
                            <TableHead>Owner</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockRentals.map((rental) => (
                            <TableRow key={rental.id} className="group transition-colors hover:bg-secondary/20">
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={rental.image}
                                            alt={rental.itemName}
                                            className="h-12 w-12 rounded-lg object-cover border border-border"
                                        />
                                        <div className="flex flex-col">
                                            <span className="line-clamp-1">{rental.itemName}</span>
                                            <span className="text-xs text-muted-foreground">{rental.id}</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col text-sm">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3 text-muted-foreground" />
                                            <span>{rental.startDate}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <span className="ml-4">to {rental.endDate}</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="text-sm">{rental.owner}</TableCell>
                                <TableCell className="text-sm font-semibold">{rental.totalPrice}</TableCell>
                                <TableCell>
                                    <Badge
                                        variant={
                                            rental.status === "Active" ? "secondary" :
                                                rental.status === "Completed" ? "outline" :
                                                    "default"
                                        }
                                        className={cn(
                                            "capitalize shadow-none",
                                            rental.status === "Active" && "bg-primary/10 text-primary border-primary/20"
                                        )}
                                    >
                                        {rental.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 transition-opacity opacity-0 group-hover:opacity-100">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-40">
                                            <DropdownMenuItem className="gap-2">
                                                <ExternalLink className="h-4 w-4" /> View Details
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="gap-2">
                                                <RotateCcw className="h-4 w-4" /> Rent Again
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="gap-2 text-primary">
                                                Contact Owner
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


