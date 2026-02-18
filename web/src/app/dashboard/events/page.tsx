"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Trophy, Users } from "lucide-react";

export default function EventsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
                        <Calendar className="h-8 w-8 text-primary" />
                        Events & Hackathons
                    </h2>
                    <p className="text-muted-foreground">
                        Participate in innovation challenges, hackathons, and workshops.
                    </p>
                </div>
                <Button variant="outline">
                    View Past Events
                </Button>
            </div>

            {/* Featured Hackathon */}
            <Card className="bg-gradient-to-r from-primary/90 to-teal-600 text-white border-0 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-yellow-400 text-yellow-900 border-none hover:bg-yellow-400">Featured</Badge>
                        <span className="text-blue-100 text-sm font-medium flex items-center gap-1">
                            <Trophy className="h-4 w-4" /> Prize Pool: ₹50,000
                        </span>
                    </div>
                    <CardTitle className="text-3xl font-bold">MedTech Hackathon 2026</CardTitle>
                    <CardDescription className="text-blue-100 text-lg">
                        48-hour challenge to solve critical emergency care problems.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 opacity-80" />
                            <span>March 15-17, 2026</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 opacity-80" />
                            <span>IEDC Thrissur Campus</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 opacity-80" />
                            <span>Teams of 3-5</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold border-0">
                        Register Now
                    </Button>
                </CardFooter>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Event 1 */}
                <Card>
                    <CardHeader>
                        <CardTitle>IPR Workshop</CardTitle>
                        <CardDescription>Understanding Patents & Copyrights for Medical Devices.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm text-muted-foreground space-y-1">
                            <p>Feb 28, 2026 • 10:00 AM</p>
                            <p>Seminar Hall, Main Block</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">RSVP</Button>
                    </CardFooter>
                </Card>

                {/* Event 2 */}
                <Card>
                    <CardHeader>
                        <CardTitle>Industry Connect: BioDesign</CardTitle>
                        <CardDescription>Networking session with BioDesign Bengaluru team.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm text-muted-foreground space-y-1">
                            <p>March 05, 2026 • 2:00 PM</p>
                            <p>Innovation Lab</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">RSVP</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
