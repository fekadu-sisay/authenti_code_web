import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Github, BarChart3, Zap } from "lucide-react";
import { useNavigate } from "react-router";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b backdrop-blur bg-background/70 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold">Authenticode</div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/")}>
              Dashboard
            </Button>
            <Button onClick={() => navigate("/")}>Get Started</Button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-3 py-1 rounded-full text-sm bg-muted mb-6">
            AI Code Authenticity Platform
          </div>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            Know if code is
            <span className="text-primary"> genuinely written</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-8">
            Analyze GitHub repositories and detect AI-assisted coding patterns,
            consistency, evolution, and authenticity — all in one trust score.
          </p>

          <div className="flex gap-4">
            <Button size="lg" onClick={() => navigate("/")}>
              Start Analysis
            </Button>

            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </div>
        </div>

        <div className="relative">
          <Card className="p-6 shadow-xl">
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">Trust Score</div>

              <div className="text-5xl font-bold">87%</div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Commit Consistency</span>
                  <span>92</span>
                </div>

                <div className="flex justify-between">
                  <span>Code Evolution</span>
                  <span>85</span>
                </div>

                <div className="flex justify-between">
                  <span>AI Pattern Risk</span>
                  <span>Low</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-muted/40 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">
            Make hiring decisions with confidence
          </h2>
          <p className="text-muted-foreground">
            Built for recruiters, tech leads, and engineering teams.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <ShieldCheck className="mb-4" />
            <h3 className="font-semibold mb-2">Authenticity Detection</h3>
            <p className="text-sm text-muted-foreground">
              Identify AI-generated code patterns automatically.
            </p>
          </Card>

          <Card className="p-6">
            <Github className="mb-4" />
            <h3 className="font-semibold mb-2">GitHub Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Evaluate commit history and contribution behavior.
            </p>
          </Card>

          <Card className="p-6">
            <BarChart3 className="mb-4" />
            <h3 className="font-semibold mb-2">Trust Scoring</h3>
            <p className="text-sm text-muted-foreground">
              Unified score across multiple code quality signals.
            </p>
          </Card>

          <Card className="p-6">
            <Zap className="mb-4" />
            <h3 className="font-semibold mb-2">Instant Results</h3>
            <p className="text-sm text-muted-foreground">
              Analyze repositories in seconds, not hours.
            </p>
          </Card>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-16">How it works</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold mb-2">1</div>
            <h3 className="font-semibold mb-2">Create Job</h3>
            <p className="text-sm text-muted-foreground">
              Define role and required tech stack.
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="text-2xl font-bold mb-2">2</div>
            <h3 className="font-semibold mb-2">Analyze Repository</h3>
            <p className="text-sm text-muted-foreground">
              Submit candidate GitHub repository.
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="text-2xl font-bold mb-2">3</div>
            <h3 className="font-semibold mb-2">Get Trust Score</h3>
            <p className="text-sm text-muted-foreground">
              Review authenticity signals instantly.
            </p>
          </Card>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Start verifying code authenticity today
        </h2>

        <p className="mb-8 opacity-90">
          Remove uncertainty from technical hiring.
        </p>

        <Button size="lg" variant="secondary" onClick={() => navigate("/")}>
          Launch App
        </Button>
      </section>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © 2025 Authenticode. All rights reserved.
      </footer>
    </div>
  );
}
