"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Clock, FileText, TrendingUp, Users } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Last updated: Just now</span>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
                        <Activity className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground">12</div>
                        <p className="text-xs text-muted-foreground">+2 from last month</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-teal-500 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reviews</CardTitle>
                        <Clock className="h-4 w-4 text-teal-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground">5</div>
                        <p className="text-xs text-muted-foreground">Requires immediate attention</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Funding</CardTitle>
                        <TrendingUp className="h-4 w-4 text-orange-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground">₹4.2L</div>
                        <p className="text-xs text-muted-foreground">+18% from last quarter</p>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Active Mentors</CardTitle>
                        <Users className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-foreground">8</div>
                        <p className="text-xs text-muted-foreground">Across 5 departments</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">

                {/* Activity Feed */}
                <Card className="col-span-4 shadow-sm">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>
                            Latest updates from your innovation ecosystem.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { title: "New Problem Submitted", desc: "Dr. Smith submitted 'Automated IV Flow Monitor'", time: "2h ago", icon: FileText, color: "text-blue-500", bg: "bg-blue-100" },
                                { title: "Project Approved", desc: "Smart Stick team moved to 'Prototyping' phase", time: "5h ago", icon: Activity, color: "text-green-500", bg: "bg-green-100" },
                                { title: "Team Joined", desc: "Rahul K. joined 'Neuro Rehab' project", time: "1d ago", icon: Users, color: "text-purple-500", bg: "bg-purple-100" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                    <div className={`p-2 rounded-full ${item.bg} ${item.color}`}>
                                        <item.icon className="h-4 w-4" />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium leading-none">{item.title}</p>
                                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                                    </div>
                                    <div className="text-xs text-muted-foreground">{item.time}</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Action Center - Placeholder for now */}
                <Card className="col-span-3 shadow-sm bg-primary/5 border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary">Action Center</CardTitle>
                        <CardDescription>
                            Pending tasks requiring your input.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="p-4 bg-background rounded-lg border border-border shadow-sm">
                                <h4 className="font-semibold text-sm">Review NDA Request</h4>
                                <p className="text-xs text-muted-foreground mt-1">MedTech Solutions Pvt Ltd requested NDA for "Smart Bandage".</p>
                                <div className="mt-3 flex gap-2">
                                    <button className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-md shadow-sm hover:bg-primary/90">Review</button>
                                    <button className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-md hover:bg-secondary/80">Dismiss</button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
