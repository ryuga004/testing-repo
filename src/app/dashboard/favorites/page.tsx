"use client";

import Link from "next/link";
import { Star, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { featuredItems } from "@/data/mockData";

export default function FavoritesPage() {
    // Using some mock data from existing featured items as favorites
    const favorites = featuredItems.slice(0, 3);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Favorites</h1>
                <p className="text-muted-foreground">Items you've saved to rent later.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favorites.map((item) => (
                    <Card key={item.id} className="group overflow-hidden shadow-card hover:shadow-card-hover transition-all">
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="h-full w-full object-cover transition-transform group-hover:scale-110"
                            />
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute right-2 top-2 h-8 w-8 rounded-full bg-card/80 backdrop-blur-sm text-primary"
                            >
                                <Heart className="h-4 w-4 fill-primary" />
                            </Button>
                        </div>
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{item.category}</span>
                                <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 fill-primary text-primary" />
                                    <span className="text-xs font-bold">{item.rating}</span>
                                </div>
                            </div>
                            <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">{item.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1 font-medium">{item.pricePerDay} / day</p>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                            <Button className="w-full gap-2" variant="outline" asChild>
                                <Link href={`/item/${item.id}`}>
                                    View Details <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}

                {favorites.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 bg-muted/40 rounded-2xl border-2 border-dashed border-border">
                        <Heart className="h-12 w-12 text-muted-foreground mb-4" />
                        <p className="text-lg font-medium text-foreground">No favorites yet</p>
                        <p className="text-sm text-muted-foreground mt-1">Start browsing and save items you like!</p>
                        <Button className="mt-6" asChild>
                            <Link href="/browse">Go Browsing</Link>
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
