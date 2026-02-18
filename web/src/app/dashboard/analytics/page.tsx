"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, BarChart3, Building2, Coins, FileText, Lightbulb, TrendingUp } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
                        <BarChart3 className="h-8 w-8 text-primary" />
                        Innovation Analytics
                    </h2>
                    <p className="text-muted-foreground">
                        Macroeconomic impact and ecosystem performance metrics.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Period:</span>
                    <Badge variant="outline" className="px-3 py-1">FY 2025-26</Badge>
                </div>
            </div>

            {/* Top Level KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-primary text-primary-foreground border-none shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium opacity-90">Total Ideas</CardTitle>
                        <Lightbulb className="h-4 w-4 opacity-75" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">142</div>
                        <p className="text-xs opacity-75">+12% from last month</p>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Prototypes Built</CardTitle>
                        <Activity className="h-4 w-4 text-teal-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">28</div>
                        <div className="h-1.5 w-full bg-secondary mt-2 rounded-full overflow-hidden">
                            <div className="h-full bg-teal-500 w-[65%]" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">65% conversion rate</p>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Industry MOUs</CardTitle>
                        <Building2 className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">15</div>
                        <p className="text-xs text-muted-foreground">5 signed this quarter</p>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">IP Filed</CardTitle>
                        <FileText className="h-4 w-4 text-orange-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">8</div>
                        <div className="flex gap-2 mt-1">
                            <Badge variant="secondary" className="text-[10px] h-5">3 Patents</Badge>
                            <Badge variant="secondary" className="text-[10px] h-5">5 Copyrights</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Detailed Metrics */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">

                {/* Funding Overview */}
                <Card className="col-span-4 shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Coins className="h-5 w-5 text-yellow-600" /> Funding Deployment
                        </CardTitle>
                        <CardDescription>Grant utilization across various stages of innovation.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">

                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium">Total Grant Pool</span>
                                <span className="font-bold text-primary">₹ 10,00,000</span>
                            </div>
                            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-[72%]" />
                            </div>
                            <p className="text-xs text-muted-foreground text-right">72% utilized</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Idea Grants</p>
                                <p className="text-lg font-bold">₹ 1.5L</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Prototyping</p>
                                <p className="text-lg font-bold">₹ 4.2L</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Productization</p>
                                <p className="text-lg font-bold">₹ 1.5L</p>
                            </div>
                        </div>

                    </CardContent>
                </Card>

                {/* Clinical Specialty Distribution */}
                <Card className="col-span-3 shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-teal-600" /> Impact by Specialty
                        </CardTitle>
                        <CardDescription>Top clinical areas addressing unmet needs.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { name: "Orthopedics", count: 35, color: "bg-blue-500" },
                            { name: "Neurology", count: 28, color: "bg-teal-500" },
                            { name: "Pediatrics", count: 20, color: "bg-orange-500" },
                            { name: "Emergency Care", count: 12, color: "bg-red-500" },
                            { name: "Others", count: 5, color: "bg-gray-400" },
                        ].map((item) => (
                            <div key={item.name} className="flex items-center gap-3">
                                <div className="w-24 text-sm font-medium">{item.name}</div>
                                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                                    <div className={`h-full ${item.color}`} style={{ width: `${item.count}%` }} />
                                </div>
                                <div className="w-8 text-xs text-muted-foreground text-right">{item.count}%</div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}
