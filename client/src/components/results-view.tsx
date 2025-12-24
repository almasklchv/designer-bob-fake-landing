import { useState } from "react";
import { BrandKit } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Check, Copy, Lock, Mail } from "lucide-react";
import { trackEvent } from "@/components/metrics-panel";
import { ExperimentCard } from "@/components/experiment-card";

export function ResultsView({ brand }: { brand: BrandKit }) {
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    toast.success(`Copied ${color} to clipboard`);
  };

  const handleNotify = () => {
    if (!email) return;
    trackEvent("email_submitted");
    setEmailSubmitted(true);
    toast.success("Success! You're on the list.");
  };

  const handleExport = () => {
    trackEvent("wtp_clicked");
    toast.info("Pro Feature", {
      description: "Exporting is coming in the next iteration. Thanks for your interest!",
    });
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. Logo Section */}
      <section className="text-center space-y-6">
        <div className="inline-block relative">
          <div 
            className="w-32 h-32 rounded-full flex items-center justify-center text-4xl font-bold border-4 shadow-xl mb-4 mx-auto transition-transform hover:scale-105"
            style={{ 
              backgroundColor: brand.palette[4], 
              borderColor: brand.palette[1],
              color: brand.palette[1]
            }}
          >
            {brand.initials}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{brand.name}</h2>
          <p className="text-muted-foreground mt-2">{brand.niche}</p>
        </div>
      </section>

      {/* 2. Color Palette */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground text-center">Color System</h3>
        <div className="grid grid-cols-5 gap-2 md:gap-4 max-w-lg mx-auto">
          {brand.palette.map((color, i) => (
            <button
              key={i}
              onClick={() => copyColor(color)}
              className="group aspect-square rounded-lg shadow-sm border border-black/5 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
              style={{ backgroundColor: color }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 transition-opacity">
                <Copy className="w-4 h-4 text-white drop-shadow-md" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Social Mock */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground text-center">Social Preview</h3>
        <div 
          className="aspect-square w-full max-w-md mx-auto rounded-xl shadow-2xl overflow-hidden relative flex flex-col items-center justify-center p-8 text-center"
          style={{ 
            background: `linear-gradient(135deg, ${brand.palette[0]} 0%, ${brand.palette[1]} 100%)`,
            color: '#fff' 
          }}
        >
          <div className="absolute top-6 left-6 font-medium opacity-80 text-sm">@{brand.name.toLowerCase().replace(/\s+/g, '')}</div>
          
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold bg-white/20 backdrop-blur-sm mb-6 border border-white/30"
          >
            {brand.initials}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            {brand.tagline}
          </h1>
          
          <div className="mt-8 px-6 py-2 rounded-full bg-white text-black font-semibold text-sm shadow-lg">
            Follow
          </div>
        </div>
      </section>

      {/* Validation / Email */}
      <section className="max-w-md mx-auto space-y-6 pt-8 border-t">
        <div className="bg-muted/30 p-6 rounded-xl space-y-4">
          <h3 className="font-semibold text-center">Save this brand kit?</h3>
          
          {emailSubmitted ? (
            <div className="flex items-center justify-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg border border-green-100">
              <Check className="w-4 h-4" />
              <span className="text-sm font-medium">We'll notify you when export is ready!</span>
            </div>
          ) : (
            <div className="flex gap-2">
              <Input 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white"
              />
              <Button onClick={handleNotify}>
                Notify me
              </Button>
            </div>
          )}

          <Button 
            variant="outline" 
            className="w-full gap-2 border-dashed"
            onClick={handleExport}
          >
            <Lock className="w-4 h-4" />
            Unlock export — $19
          </Button>
        </div>
      </section>

      <ExperimentCard />
    </div>
  );
}
