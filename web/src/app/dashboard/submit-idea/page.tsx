"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lightbulb, Upload } from "lucide-react";

export default function SubmitIdeaPage() {
    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Submit Innovation Idea</h2>
                <p className="text-muted-foreground">
                    Propose a solution to a clinical problem. Your idea will be reviewed by the Screening Committee.
                </p>
            </div>

            <Card className="shadow-lg border-border/60">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-yellow-500" />
                        Project Details
                    </CardTitle>
                    <CardDescription>
                        Provide a structured overview of your proposed solution.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">

                    <div className="grid gap-2">
                        <Label htmlFor="title">Project Title</Label>
                        <Input id="title" placeholder="e.g. Low-Cost Vein Finder" />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="problem">Linked Clinical Problem (Optional)</Label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a problem from registry..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="prob-001">PROB-001: Post-Operative DVT Prevention</SelectItem>
                                <SelectItem value="prob-002">PROB-002: Neonatal Jaundice Unit</SelectItem>
                                <SelectItem value="other">Other (New Problem)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description">Solution Description</Label>
                        <Textarea
                            id="description"
                            placeholder="Describe your solution, technology used, and how it addresses the problem..."
                            className="min-h-[150px]"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="category">Technology Category</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="medtech">Medical Device</SelectItem>
                                    <SelectItem value="software">Digital Health / Software</SelectItem>
                                    <SelectItem value="biotech">Biotech / Pharma</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="stage">Current Stage</Label>
                            <Select defaultValue="concept">
                                <SelectTrigger>
                                    <SelectValue placeholder="Concept" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="concept">Concept Only</SelectItem>
                                    <SelectItem value="poc">Proof of Concept</SelectItem>
                                    <SelectItem value="proto">Prototype</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label>Attachments (Diagrams, PDFs)</Label>
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer">
                            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground">Drag and drop files here, or click to upload</p>
                            <span className="text-xs text-muted-foreground mt-1">(Max 10MB)</span>
                        </div>
                    </div>

                </CardContent>
                <CardFooter className="flex justify-between border-t border-border/50 p-6">
                    <Button variant="ghost">Save Draft</Button>
                    <Button className="px-8 bg-primary hover:bg-primary/90">Submit for Review</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
