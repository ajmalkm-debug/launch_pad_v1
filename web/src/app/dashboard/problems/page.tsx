"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Filter } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const problems = [
    {
        id: "PROB-001",
        title: "Post-Operative DVT Prevention in Rural Settings",
        specialty: "Orthopedics",
        submittedBy: "Dr. Anjali Menon",
        status: "Validated",
        impact: "High",
    },
    {
        id: "PROB-002",
        title: "Affordable Neonatal Jaundice Phototherapy Unit",
        specialty: "Pediatrics",
        submittedBy: "Prof. Thomas John",
        status: "Active Project",
        impact: "Critical",
    },
    {
        id: "PROB-003",
        title: "Automated IV Flow Rate Monitor for General Wards",
        specialty: "General Medicine",
        submittedBy: "Nurse Riya S.",
        status: "Submitted",
        impact: "Medium",
    },
    {
        id: "PROB-004",
        title: "AI-Assisted Retinal Screening for Diabetic Retinopathy",
        specialty: "Ophthalmology",
        submittedBy: "Dr. Peter Paul",
        status: "Under Review",
        impact: "High",
    }
];

export default function ProblemRegistryPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Clinical Problem Registry</h2>
                    <p className="text-muted-foreground">
                        A repository of unmet clinical needs submitted by medical professionals.
                    </p>
                </div>
                <Button className="gap-2 shadow-lg shadow-primary/20">
                    <Plus className="h-4 w-4" /> Submit New Problem
                </Button>
            </div>

            <div className="flex items-center gap-2">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by specialty, title, or ID..."
                        className="pl-9 bg-card"
                    />
                </div>
                <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                </Button>
            </div>

            <Card className="shadow-sm border-border/60">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50 hover:bg-muted/50">
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Problem Statement</TableHead>
                                <TableHead>Specialty</TableHead>
                                <TableHead>Submitted By</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {problems.map((prob) => (
                                <TableRow key={prob.id} className="cursor-pointer hover:bg-muted/30">
                                    <TableCell className="font-medium text-xs text-muted-foreground">{prob.id}</TableCell>
                                    <TableCell className="font-medium text-primary">{prob.title}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="font-normal">{prob.specialty}</Badge>
                                    </TableCell>
                                    <TableCell>{prob.submittedBy}</TableCell>
                                    <TableCell>
                                        <Badge
                                            className={`
                                        ${prob.status === 'Validated' ? 'bg-green-100 text-green-700 hover:bg-green-100 border-green-200' : ''}
                                        ${prob.status === 'Active Project' ? 'bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200' : ''}
                                        ${prob.status === 'Submitted' ? 'bg-gray-100 text-gray-700 hover:bg-gray-100 border-gray-200' : ''}
                                        ${prob.status === 'Under Review' ? 'bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200' : ''}
                                    `}
                                            variant="secondary"
                                        >
                                            {prob.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">View</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
