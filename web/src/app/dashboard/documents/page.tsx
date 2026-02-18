"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, Lock, Plus, Search, ShieldCheck } from "lucide-react";

const legalDocs = [
    {
        id: "NDA-2024-001",
        title: "Non-Disclosure Agreement - MedTech Solutions",
        type: "NDA",
        status: "Signed",
        date: "Feb 15, 2026",
        accessLevel: "Confidential",
    },
    {
        id: "MOU-2024-042",
        title: "MOU with GMC Thrissur for Clinical Trials",
        type: "MOU",
        status: "Drafting",
        date: "Feb 18, 2026",
        accessLevel: "Restricted",
    },
    {
        id: "PAT-2024-103",
        title: "Provisional Patent - Smart IV Monitor",
        type: "Patent",
        status: "Filed",
        date: "Jan 10, 2026",
        accessLevel: "Private",
    },
];

export default function DocumentVaultPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
                        <ShieldCheck className="h-8 w-8 text-primary" />
                        IP & Legal Vault
                    </h2>
                    <p className="text-muted-foreground">
                        Secure repository for NDAs, MOUs, and Intellectual Property documentation.
                    </p>
                </div>
                <Button className="gap-2 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
                    <Plus className="h-4 w-4" /> Generate New Doc
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-primary/5 border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Active NDAs</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-primary">12</div>
                    </CardContent>
                </Card>
                <Card className="bg-teal-50 border-teal-200">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-teal-700">Patents Filed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-teal-900">3</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pending Signatures</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">5</div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex items-center gap-2">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search documents..."
                        className="pl-9 bg-card"
                    />
                </div>
            </div>

            <Card className="shadow-sm border-border/60">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50 hover:bg-muted/50">
                                <TableHead className="w-[120px]">Doc ID</TableHead>
                                <TableHead>Document Title</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Access</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {legalDocs.map((doc) => (
                                <TableRow key={doc.id} className="cursor-pointer hover:bg-muted/30">
                                    <TableCell className="font-mono text-xs text-muted-foreground">{doc.id}</TableCell>
                                    <TableCell className="font-medium text-foreground flex items-center gap-2">
                                        <FileText className="h-4 w-4 text-primary" />
                                        {doc.title}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{doc.type}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            className={`
                                        ${doc.status === 'Signed' ? 'bg-green-100 text-green-700 hover:bg-green-100 border-green-200' : ''}
                                        ${doc.status === 'Filed' ? 'bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200' : ''}
                                        ${doc.status === 'Drafting' ? 'bg-gray-100 text-gray-700 hover:bg-gray-100 border-gray-200' : ''}
                                    `}
                                            variant="secondary"
                                        >
                                            {doc.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <Lock className="h-3 w-3" /> {doc.accessLevel}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Download</Button>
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
