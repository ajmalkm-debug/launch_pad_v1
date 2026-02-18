"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Circle, Clock, FileText, MessageSquare, Users } from "lucide-react";

export default function ProjectDetailsPage() {
    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-3xl font-bold tracking-tight text-primary">Smart IV Monitor</h2>
                        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200">Validation Phase</Badge>
                    </div>
                    <p className="text-muted-foreground max-w-2xl">
                        An IoT-based device to monitor intravenous fluid flow rates and alert nurses remotely.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">Edit Project</Button>
                    <Button size="sm">Update Status</Button>
                </div>
            </div>

            {/* Progress Pipeline */}
            <div className="w-full overflow-x-auto pb-4">
                <div className="flex items-center min-w-max">
                    {['Idea', 'Screening', 'Mentor', 'Formation', 'Feasibility', 'Prototype', 'Validation', 'IP', 'Industry'].map((stage, i) => (
                        <div key={stage} className="flex items-center">
                            <div className={`flex flex-col items-center gap-2 px-4 ${i === 6 ? 'opacity-100' : i < 6 ? 'opacity-50' : 'opacity-30'}`}>
                                <div className={`
                            h-8 w-8 rounded-full flex items-center justify-center border-2 
                            ${i < 6 ? 'bg-primary border-primary text-white' : ''}
                            ${i === 6 ? 'bg-background border-primary text-primary animate-pulse' : ''}
                            ${i > 6 ? 'bg-background border-muted text-muted-foreground' : ''}
                        `}>
                                    {i < 6 ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                                </div>
                                <span className="text-xs font-medium">{stage}</span>
                            </div>
                            {i < 8 && <div className={`h-0.5 w-8 ${i < 6 ? 'bg-primary' : 'bg-muted'}`} />}
                        </div>
                    ))}
                </div>
            </div>

            <Tabs defaultValue="overview" className="w-full">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="tasks">Tasks & Milestones</TabsTrigger>
                    <TabsTrigger value="team">Team</TabsTrigger>
                    <TabsTrigger value="files">Files & Docs</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                    <div className="grid gap-6 md:grid-cols-3">
                        <Card className="md:col-span-2">
                            <CardHeader>
                                <CardTitle>Project Description</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 text-sm text-foreground/80 leading-relaxed">
                                <p>
                                    Current IV monitoring relies on manual visual checks by nurses, leading to errors and increased workload.
                                    Our solution uses a non-invasive IR sensor to count drops and calculate flow rate, transmitting data
                                    via Wi-Fi to a central nursing station dashboard.
                                </p>
                                <h4 className="font-semibold text-foreground pt-2">Clinical Validation Plan</h4>
                                <p>
                                    We plan to test the prototype in the General Medicine ward at GMC Thrissur for 2 weeks under supervision.
                                    Ethical clearance has been requested.
                                </p>
                            </CardContent>
                        </Card>

                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Team Members</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">JD</div>
                                        <div>
                                            <p className="text-sm font-medium">John Doe</p>
                                            <p className="text-xs text-muted-foreground">Lead Innovator</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-secondary-foreground">AS</div>
                                        <div>
                                            <p className="text-sm font-medium">Dr. Anjali S.</p>
                                            <p className="text-xs text-muted-foreground">Faculty Mentor</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Upcoming Milestones</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-start gap-2">
                                        <Clock className="h-4 w-4 text-orange-500 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium">PCB Fabrication</p>
                                            <p className="text-xs text-muted-foreground">Due: Feb 25, 2026</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="tasks">
                    <div className="flex items-center justify-center h-40 border border-dashed rounded-lg text-muted-foreground">
                        Task Board Component Placeholder
                    </div>
                </TabsContent>
            </Tabs>

        </div>
    );
}
