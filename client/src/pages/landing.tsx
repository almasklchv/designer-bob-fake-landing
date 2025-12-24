import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Box, Check, Palette, Sparkles } from "lucide-react";
import { ExperimentCard } from "@/components/experiment-card";
import { MetricsPanel, trackEvent } from "@/components/metrics-panel";

export default function Landing() {
  const handleCtaClick = () => {
    trackEvent("cta_click");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-black/5">
      <nav className="p-6 flex justify-between items-center max-w-6xl mx-auto">
        <div className="font-bold text-xl tracking-tight">Designer Bob</div>
        <Link href="/demo" onClick={handleCtaClick}>
          <Button variant="ghost" className="text-sm font-medium">
            Log in
          </Button>
        </Link>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        {/* Screen 1: Hero */}
        <section className="py-20 md:py-32 max-w-3xl">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-500">
              Brand kit <br /> in minutes.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-xl animate-in fade-in slide-in-from-bottom-5 duration-500 delay-100">
              Logo, colors, and social-ready visuals — generated from your startup name and niche.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-in fade-in slide-in-from-bottom-6 duration-500 delay-200">
              <Link href="/demo" onClick={handleCtaClick}>
                <Button size="lg" className="h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all">
                  Book demo
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <div className="flex items-center text-sm text-muted-foreground px-2">
                For founders, makers & small teams
              </div>
            </div>
          </div>
        </section>

        {/* Screen 2: How it works */}
        <section className="py-20 border-t">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Box,
                step: "01",
                title: "Enter details",
                desc: "Simply type your startup name and industry niche.",
              },
              {
                icon: Palette,
                step: "02",
                title: "Bob designs",
                desc: "We generate a unique logo mark and color system.",
              },
              {
                icon: Sparkles,
                step: "03",
                title: "Social ready",
                desc: "See exactly how your brand looks on a social post.",
              },
            ].map((item, i) => (
              <div key={i} className="space-y-4 relative group">
                <div className="text-6xl font-bold text-black/5 absolute -top-10 -left-4 select-none pointer-events-none">
                  {item.step}
                </div>
                <div className="w-12 h-12 rounded-lg bg-black/5 flex items-center justify-center mb-4 group-hover:bg-black/10 transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <ExperimentCard />
      </main>

      <MetricsPanel />
    </div>
  );
}
