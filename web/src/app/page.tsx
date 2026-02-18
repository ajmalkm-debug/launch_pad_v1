import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, ShieldCheck, Users, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="px-6 lg:px-8 h-16 flex items-center border-b border-border/40 fixed w-full z-50 bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
          <Activity className="h-6 w-6" />
          <span>LaunchPad Digital</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
            Features
          </Link>
          <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
            Process
          </Link>
          <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
            Admin
          </Link>
        </nav>
        <div className="ml-4">
          <Button size="sm" asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 pt-24">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex flex-col items-center text-center px-4 md:px-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-block rounded-full bg-accent/30 px-3 py-1 text-sm text-primary mb-4 font-medium border border-accent/50">
              IEDC Thrissur Executive System
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-teal-500">
              From Clinical Need to <br /> Validated Prototype.
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl leading-relaxed">
              LaunchPad is a structured innovation engine. We bridge the gap between medical needs and industry-ready solutions through rigorous validation and compliance.
            </p>
          </div>
          <div className="space-x-4 mt-8">
            <Button size="lg" className="gap-2 h-12 px-8 text-lg shadow-lg shadow-primary/20" asChild>
              <Link href="/login">
                Start Innovation Journey <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
              Explore Problems
            </Button>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

              <div className="flex flex-col items-start space-y-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Activity className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-primary">Clinical Registry</h3>
                <p className="text-muted-foreground">
                  A structured repository of unmet medical needs, validated by faculty and clinicians.
                </p>
              </div>

              <div className="flex flex-col items-start space-y-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-primary">Innovation Pipeline</h3>
                <p className="text-muted-foreground">
                  Guided workflow from idea screening to prototyping, ensuring every step is documented.
                </p>
              </div>

              <div className="flex flex-col items-start space-y-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-primary">IP & Compliance</h3>
                <p className="text-muted-foreground">
                  Built-in NDA workflows, patent filing checklists, and regulatory guidance.
                </p>
              </div>

              <div className="flex flex-col items-start space-y-3 p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-primary">Team Workspace</h3>
                <p className="text-muted-foreground">
                  Collaborative environment for students, mentors, and industry partners.
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          © 2024 IEDC Thrissur LaunchPad. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
