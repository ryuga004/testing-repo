"use client";

import { useState, useEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";
import { RootState } from "@/lib/redux/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search, Send, MoreVertical, Phone, Video, Info, Paperclip, Smile } from "lucide-react";
import { cn } from "@/lib/utils";

const mockChats = [
    {
        id: "1",
        user: { name: "Alex Rivers", avatar: undefined, status: "online", role: "Owner" },
        lastMessage: "The Canon camera is available for your dates!",
        time: "10:30 AM",
        unread: 2
    },
    {
        id: "2",
        user: { name: "Sarah Smith", avatar: undefined, status: "offline", role: "Owner" },
        lastMessage: "I've processed your refund for the drone.",
        time: "Yesterday",
        unread: 0
    },
    {
        id: "3",
        user: { name: "TechRentals Co.", avatar: undefined, status: "online", role: "Company" },
        lastMessage: "Delivery is scheduled for tomorrow at 9 AM.",
        time: "Tuesday",
        unread: 0
    }
];

const mockMessages = [
    { id: "1", sender: "other", text: "Hi! I saw you're interested in renting the Canon EOS R5.", time: "10:15 AM" },
    { id: "2", sender: "me", text: "Yes, exactly! Is it available from March 1st to 5th?", time: "10:20 AM" },
    { id: "3", sender: "other", text: "The Canon camera is available for your dates!", time: "10:30 AM" },
    { id: "4", sender: "other", text: "Would you like me to reserve it for you?", time: "10:31 AM" },
];

export default function MessagesPage() {
    const searchParams = useSearchParams();
    const userId = searchParams.get("userId");

    const [chats, setChats] = useState(mockChats);
    const [selectedChat, setSelectedChat] = useState(mockChats[0]);
    const [mounted, setMounted] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState(mockMessages);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        setMounted(true);
        if (userId) {
            const chatToSelect = mockChats.find(c => c.user.name.toLowerCase().includes(userId.toLowerCase()));
            if (chatToSelect) setSelectedChat(chatToSelect);
        }
    }, [userId]);

    const filteredChats = useMemo(() => {
        return chats.filter(c => c.user.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [chats, searchQuery]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        const newMessage = {
            id: Date.now().toString(),
            sender: "me",
            text: message,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, newMessage]);
        setMessage("");

        // Update last message in chat list
        setChats(prev => prev.map(c =>
            c.id === selectedChat.id
                ? { ...c, lastMessage: message, time: "Just now" }
                : c
        ));
    };

    if (!mounted) return null;

    return (
        <div className="h-[calc(100vh-12rem)] min-h-[600px] flex items-stretch overflow-hidden rounded-2xl border border-border bg-card shadow-card animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Sidebar: Chat List */}
            <div className="w-80 md:w-96 flex flex-col border-r border-border bg-muted/20">
                <div className="p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-xl font-bold tracking-tight">Messages</h1>
                        <Badge variant="secondary" className="rounded-full px-2 py-0.5">3 New</Badge>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search messages..."
                            className="pl-9 h-10 bg-background/50 border-none ring-1 ring-border/50"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {filteredChats.map((chat) => (
                        <div
                            key={chat.id}
                            onClick={() => setSelectedChat(chat)}
                            className={cn(
                                "flex items-start gap-4 p-4 cursor-pointer transition-all hover:bg-secondary/40 border-b border-border/30",
                                selectedChat.id === chat.id ? "bg-secondary text-foreground" : "text-muted-foreground"
                            )}
                        >
                            <div className="relative">
                                <Avatar className="h-12 w-12 border border-border/50">
                                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                        {chat.user.name[0]}
                                    </AvatarFallback>
                                </Avatar>
                                {chat.user.status === "online" && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-card" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <h3 className="text-sm font-bold text-foreground truncate">{chat.user.name}</h3>
                                    <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs truncate font-medium">{chat.lastMessage}</p>
                                    {chat.unread > 0 && (
                                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground font-bold">
                                            {chat.unread}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col bg-card/50">
                {/* Chat Header */}
                <div className="p-4 border-b border-border flex items-center justify-between bg-card/80 backdrop-blur-md sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-border/50">
                            <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                {selectedChat.user.name[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="text-sm font-bold leading-none mb-1">{selectedChat.user.name}</h3>
                            <div className="flex items-center gap-1.5">
                                <span className={cn(
                                    "h-1.5 w-1.5 rounded-full",
                                    selectedChat.user.status === "online" ? "bg-emerald-500" : "bg-muted-foreground"
                                )} />
                                <span className="text-[10px] leading-none text-muted-foreground capitalize">{selectedChat.user.status} • {selectedChat.user.role}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground"><Phone className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground"><Video className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground"><Info className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground"><MoreVertical className="h-4 w-4" /></Button>
                    </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar bg-card/30">
                    <div className="flex justify-center">
                        <Badge variant="secondary" className="bg-secondary/40 text-muted-foreground text-[10px] uppercase font-bold px-3">Today</Badge>
                    </div>
                    {messages.map((msg) => (
                        <div key={msg.id} className={cn(
                            "flex flex-col max-w-[70%] group",
                            msg.sender === "me" ? "ml-auto items-end" : "items-start"
                        )}>
                            <div className={cn(
                                "rounded-2xl px-4 py-2.5 shadow-sm text-sm break-words relative",
                                msg.sender === "me"
                                    ? "bg-primary text-primary-foreground rounded-tr-none"
                                    : "bg-secondary/60 text-foreground rounded-tl-none border border-border/30"
                            )}>
                                {msg.text}
                            </div>
                            <span className="text-[9px] text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity">{msg.time}</span>
                        </div>
                    ))}
                </div>

                {/* Message Input */}
                <div className="p-4 bg-card/80 backdrop-blur-md border-t border-border">
                    <form
                        className="flex items-center gap-2"
                        onSubmit={handleSendMessage}
                    >
                        <Button type="button" variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground"><Paperclip className="h-4 w-4" /></Button>
                        <Input
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 h-11 bg-background/50 border-none ring-1 ring-border/50 focus-visible:ring-primary/40 focus-visible:ring-offset-0"
                        />
                        <Button type="button" variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground"><Smile className="h-4 w-4" /></Button>
                        <Button type="submit" size="icon" className="h-11 w-11 rounded-full shadow-lg transition-transform active:scale-95">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
