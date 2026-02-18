"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Activity, Building2, Lock, Mail, User } from "lucide-react";

export default function RegisterPage() {
    const [role, setRole] = useState("student");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const name = (document.getElementById("name") as HTMLInputElement).value;
            const email = (document.getElementById("email") as HTMLInputElement).value;
            const org = (document.getElementById("org") as HTMLInputElement).value;
            const password = (document.getElementById("password") as HTMLInputElement).value;
            const confirmPassword = (document.getElementById("confirm-password") as HTMLInputElement).value;

            if (password !== confirmPassword) {
                throw new Error("Passwords do not match");
            }

            const res = await fetch("http://localhost:3000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, role, org, password }),
            });

            if (res.ok) {
                router.push("/login?registered=true");
            } else {
                throw new Error("Registration failed");
            }
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4 py-8">
            <Card className="w-full max-w-md shadow-xl border-border/60">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 rounded-full bg-primary/10 text-primary">
                            <Activity className="h-8 w-8" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-primary">Join LaunchPad</CardTitle>
                    <CardDescription>
                        Create your account to start your innovation journey.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleRegister} className="space-y-4">
                        {error && (
                            <div className="p-3 rounded-md bg-destructive/15 text-destructive text-sm text-center font-medium">
                                {error}
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="name" placeholder="John Doe" className="pl-10 h-11" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="email" type="email" placeholder="john@university.edu" className="pl-10 h-11" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="role">I am a...</Label>
                            <Select value={role} onValueChange={setRole}>
                                <SelectTrigger id="role" className="h-11">
                                    <SelectValue placeholder="Select your role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="student">Student Innovator</SelectItem>
                                    <SelectItem value="faculty">Faculty Mentor</SelectItem>
                                    <SelectItem value="industry">Industry Partner</SelectItem>
                                    <SelectItem value="doc_team">Medical Professional</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="org">Department / Organization</Label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="org" placeholder={role === 'student' ? 'e.g. Computer Science' : 'e.g. Aster Medcity'} className="pl-10 h-11" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="password" type="password" className="pl-10 h-11" required minLength={8} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirm-password">Confirm Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="confirm-password" type="password" className="pl-10 h-11" required />
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-11 text-lg shadow-lg shadow-primary/20 mt-2">
                            Create Account
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4 text-center text-sm text-muted-foreground">
                    <p>
                        Already have an account?{" "}
                        <Button variant="link" className="p-0 h-auto font-medium text-primary hover:underline" asChild>
                            <Link href="/login">
                                Sign In
                            </Link>
                        </Button>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
