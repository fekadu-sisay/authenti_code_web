import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Github, BarChart3, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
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
    </div>
  );
}
