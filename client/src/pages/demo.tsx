import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { generateBrand, BrandKit } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { GeneratingView } from "@/components/generating-view";
import { ResultsView } from "@/components/results-view";
import { MetricsPanel, trackEvent } from "@/components/metrics-panel";

// State types
type State = "input" | "generating" | "results";

const formSchema = z.object({
  name: z.string().min(2, "Startup name is required").max(30, "Name too long"),
  niche: z.string().min(2, "Niche is required").max(30, "Niche too long"),
});

export default function Demo() {
  const [view, setView] = useState<State>("input");
  const [brandData, setBrandData] = useState<BrandKit | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      niche: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    trackEvent("demo_started");
    setView("generating");
    
    // Generate data immediately but show it after animation
    const data = generateBrand(values.name, values.niche);
    setBrandData(data);
  }

  const handleGenerationComplete = () => {
    trackEvent("demo_completed");
    setView("results");
  };

  return (
    <div className="min-h-screen bg-muted/20 font-sans p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 pl-0 hover:bg-transparent hover:text-primary">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
          <div className="font-bold text-sm tracking-tight text-muted-foreground">Designer Bob Demo</div>
        </header>

        <main className="min-h-[60vh] flex flex-col items-center justify-center">
          
          {view === "input" && (
            <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary animate-in fade-in zoom-in-95 duration-300">
              <CardContent className="pt-6">
                <div className="text-center mb-8 space-y-2">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h1 className="text-2xl font-bold">Let's build your brand</h1>
                  <p className="text-muted-foreground text-sm">Enter your details to generate a complete kit.</p>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Startup Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Acme Corp" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="niche"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Niche / Industry</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. AI for Lawyers" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full size-lg text-base h-11" size="lg">
                      Generate Brand Kit
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}

          {view === "generating" && (
            <GeneratingView onComplete={handleGenerationComplete} />
          )}

          {view === "results" && brandData && (
            <div className="w-full">
               <ResultsView brand={brandData} />
            </div>
          )}

        </main>
      </div>
      <MetricsPanel />
    </div>
  );
}
