"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookOpen, Calendar, Video } from "lucide-react";

const navItems = [
    { label: "Lớp học", href: "/classrooms", icon: BookOpen },
    { label: "Lịch", href: "/calendar", icon: Calendar },
    { label: "Cuộc họp", href: "/meetings", icon: Video },
]

export default function Navbar() {
    const pathname = usePathname()

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                EduMeet
            </span>
            </Link>

            {/* Menu */}
            <nav className="hidden md:flex items-center gap-6">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                        "flex items-center gap-2 text-sm font-medium transition-colors hover:text-indigo-600",
                        pathname.startsWith(item.href)
                            ? "text-indigo-600"
                            : "text-gray-600"
                        )}
                    >
                        <Icon className="h-4 w-4" />
                        {item.label}
                    </Link>
                    );
                })}
            </nav>

            {/* Search + Avatar */}
            <div className="flex items-center gap-4">
                <div className="hidden sm:flex">
                    <Input
                    placeholder="Tìm kiếm lớp học hoặc cuộc họp..."
                    className="w-64"
                    />
                </div>
                <Button variant="outline" size="sm" className="md:hidden">
                    Menu
                </Button>
                <Avatar className="cursor-pointer">
                    <AvatarImage src="https://i.pravatar.cc/100" alt="User" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
            </div>
        </div>
    </header>
    )
}