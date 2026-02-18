"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, ExternalLink, Handshake, Users } from "lucide-react";

export default function IndustryPortalPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
                        <Building2 className="h-8 w-8 text-primary" />
                        Industry Collaboration Portal
                    </h2>
                    <p className="text-muted-foreground">
                        Connect with detailed, validated innovation projects ready for transfer or co-development.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Project Card 1 */}
                <Card className="flex flex-col shadow-md hover:shadow-lg transition-shadow border-primary/10">
                    <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200">Validation Stage</Badge>
                            <Handshake className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <CardTitle className="text-xl text-primary">Smart IV Monitor</CardTitle>
                        <CardDescription>IoT Device for automated flow rate monitoring.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                        <p className="text-sm text-foreground/80">
                            A non-invasive, clamp-on device that uses IR sensors to count drops and calculate flow rate, alerting nurses via a central dashboard.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary" className="font-normal text-xs">MedTech</Badge>
                            <Badge variant="secondary" className="font-normal text-xs">IoT</Badge>
                            <Badge variant="secondary" className="font-normal text-xs">Patient Safety</Badge>
                        </div>
                    </CardContent>
                    <CardFooter className="pt-2">
                        <Button className="w-full gap-2">
                            Request NDA & View <ExternalLink className="h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>

                {/* Project Card 2 */}
                <Card className="flex flex-col shadow-md hover:shadow-lg transition-shadow border-primary/10">
                    <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                            <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200">Prototyping</Badge>
                            <Handshake className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <CardTitle className="text-xl text-primary">Neuro Rehab Glove</CardTitle>
                        <CardDescription>Assistive device for post-stroke recovery.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                        <p className="text-sm text-foreground/80">
                            Soft robotic glove helping patients regain hand mobility through gamified exercises and passive stretching.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary" className="font-normal text-xs">Rehabilitation</Badge>
                            <Badge variant="secondary" className="font-normal text-xs">Wearable</Badge>
                        </div>
                    </CardContent>
                    <CardFooter className="pt-2">
                        <Button className="w-full gap-2">
                            Request NDA & View <ExternalLink className="h-4 w-4" />
                        </Button>
                    </CardFooter>
                </Card>

                {/* Project Card 3 */}
                <Card className="flex flex-col shadow-md hover:shadow-lg transition-shadow border-primary/10 opacity-70">
                    <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                            <Badge variant="outline">Concept</Badge>
                            <Users className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <CardTitle className="text-xl text-muted-foreground">Autonomous Stretcher</CardTitle>
                        <CardDescription>Self-driving stretcher for internal transport.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Project is in early conceptual phase. Seeking mentorship from robotics industry partners.
                        </p>
                    </CardContent>
                    <CardFooter className="pt-2">
                        <Button variant="outline" className="w-full gap-2">
                            Offer Mentorship
                        </Button>
                    </CardFooter>
                </Card>

            </div>
        </div>
    );
}
