"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Bell, CreditCard, User, Globe, Lock, Trash2, AlertTriangle } from "lucide-react";

export default function SettingsPage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your account preferences and security settings.</p>
            </div>

            <Tabs defaultValue="account" className="space-y-6">
                <TabsList className="bg-muted/50 p-1">
                    <TabsTrigger value="account" className="gap-2">
                        <User className="h-4 w-4" /> Account
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="gap-2">
                        <Bell className="h-4 w-4" /> Notifications
                    </TabsTrigger>
                    <TabsTrigger value="security" className="gap-2">
                        <Lock className="h-4 w-4" /> Security
                    </TabsTrigger>
                    <TabsTrigger value="billing" className="gap-2">
                        <CreditCard className="h-4 w-4" /> Billing
                    </TabsTrigger>
                </TabsList>

                {/* Account Settings */}
                <TabsContent value="account">
                    <Card className="shadow-card border-none bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Account Preferences</CardTitle>
                            <CardDescription>Update your language, timezone, and general account behavior.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="language">Language</Label>
                                    <select id="language" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                        <option>English (US)</option>
                                        <option>Spanish</option>
                                        <option>French</option>
                                        <option>German</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="timezone">Timezone</Label>
                                    <select id="timezone" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                        <option>Pacific Time (PT) - Los Angeles</option>
                                        <option>Eastern Time (ET) - New York</option>
                                        <option>UTC +00:00 - London</option>
                                        <option>IST (UTC +5:30) - Mumbai</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-border/50">
                                <SettingItem
                                    title="Public Profile"
                                    description="Allow others to see your listings, reviews, and badges."
                                    defaultChecked={true}
                                />
                                <SettingItem
                                    title="Show Activity"
                                    description="Display your recent rental activity on your public profile."
                                    defaultChecked={false}
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="justify-end gap-2 border-t border-border/50 pt-6">
                            <Button variant="ghost">Reset Defaults</Button>
                            <Button>Save Settings</Button>
                        </CardFooter>
                    </Card>

                    <Card className="mt-6 border-destructive/20 bg-destructive/5 shadow-none">
                        <CardHeader>
                            <CardTitle className="text-destructive flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5" /> Danger Zone
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">Deleting your account is permanent and cannot be undone. All your data will be permanently removed.</p>
                            <Button variant="destructive" className="gap-2">
                                <Trash2 className="h-4 w-4" /> Delete Account
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notifications Settings */}
                <TabsContent value="notifications">
                    <Card className="shadow-card border-none bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Notification Preferences</CardTitle>
                            <CardDescription>Decide how and when you want to be notified by AssertRenting.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-foreground/70 uppercase tracking-wider">Email Notifications</h3>
                                <SettingItem
                                    title="Booking Updates"
                                    description="Get notified about status changes to your active bookings."
                                    defaultChecked={true}
                                />
                                <SettingItem
                                    title="Marketing Emails"
                                    description="Receive news about features, promotions and special offers."
                                    defaultChecked={false}
                                />
                                <SettingItem
                                    title="Security Alerts"
                                    description="Alerts for new logins or password changes."
                                    defaultChecked={true}
                                />
                            </div>

                            <div className="space-y-4 pt-6 border-t border-border/50">
                                <h3 className="text-sm font-semibold text-foreground/70 uppercase tracking-wider">Browser & Push</h3>
                                <SettingItem
                                    title="Desktop Notifications"
                                    description="Show notifications on your desktop even when the tab is closed."
                                    defaultChecked={false}
                                />
                                <SettingItem
                                    title="Real-time Messages"
                                    description="Get instant alerts when someone messages you."
                                    defaultChecked={true}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Security Settings */}
                <TabsContent value="security">
                    <Card className="shadow-card border-none bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Security Settings</CardTitle>
                            <CardDescription>Keep your account secure with MFA and password management.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="currentPass">Current Password</Label>
                                    <Input id="currentPass" type="password" placeholder="••••••••" className="bg-background/50" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="newPass">New Password</Label>
                                        <Input id="newPass" type="password" placeholder="••••••••" className="bg-background/50" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPass">Confirm Password</Label>
                                        <Input id="confirmPass" type="password" placeholder="••••••••" className="bg-background/50" />
                                    </div>
                                </div>
                                <Button size="sm" className="mt-2">Change Password</Button>
                            </div>

                            <div className="pt-6 border-t border-border/50">
                                <SettingItem
                                    title="Two-Factor Authentication (2FA)"
                                    description="Add an extra layer of security to your account."
                                    defaultChecked={false}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

function SettingItem({ title, description, defaultChecked }: any) {
    return (
        <div className="flex items-center justify-between gap-4 p-2">
            <div className="space-y-0.5">
                <Label className="text-sm font-semibold">{title}</Label>
                <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            <Switch defaultChecked={defaultChecked} />
        </div>
    );
}
