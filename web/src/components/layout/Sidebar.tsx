"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Stethoscope,
    Lightbulb,
    Users,
    Building2,
    Calendar,
    FileText,
    BarChart3,
    LogOut,
    Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";

const sidebarItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Problem Registry", href: "/dashboard/problems", icon: Stethoscope },
    { name: "My Projects", href: "/dashboard/projects", icon: Lightbulb },
    { name: "Teams", href: "/dashboard/teams", icon: Users },
    { name: "Industry Portal", href: "/dashboard/industry", icon: Building2 },
    { name: "Events", href: "/dashboard/events", icon: Calendar },
    { name: "Doc Vault", href: "/dashboard/documents", icon: FileText },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex flex-col h-full border-r border-border bg-card text-card-foreground w-64">
            <div className="p-6 border-b border-border/50">
                <h1 className="text-xl font-bold tracking-tight text-primary flex items-center gap-2">
                    <Lightbulb className="h-6 w-6" />
                    LaunchPad
                </h1>
                <p className="text-xs text-muted-foreground mt-1">IEDC Innovation System</p>
            </div>

            <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t border-border/50 space-y-2">
                <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
                    <Settings className="h-4 w-4 " /> Settings
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive">
                    <LogOut className="h-4 w-4" /> Sign Out
                </Button>
            </div>
        </div>
    );
}
