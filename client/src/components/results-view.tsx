import { useState } from "react";
import { BrandKit, swapSvgColors } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Check, Copy, Lock, Type, Palette as PaletteIcon, Sparkles } from "lucide-react";
import { trackEvent } from "@/components/metrics-panel";
import { Badge } from "@/components/ui/badge";

export function ResultsView({ brand }: { brand: BrandKit }) {
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    toast.success(`Copied ${color} to clipboard`);
  };

  const copySvg = () => {
    navigator.clipboard.writeText(brand.logoSvg);
    toast.success("Logo SVG copied to clipboard!");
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
        <div className="inline-block relative group">
          <div 
            className="w-40 h-40 rounded-2xl flex items-center justify-center shadow-2xl mb-4 mx-auto transition-all duration-300 hover:scale-105 hover:shadow-3xl relative overflow-hidden"
            style={{ 
              backgroundColor: brand.palette[4],
            }}
          >
            <div 
              className="w-full h-full flex items-center justify-center p-4"
              dangerouslySetInnerHTML={{ __html: brand.logoSvg }}
            />
            <button
              onClick={copySvg}
              className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
              title="Copy SVG"
            >
              <Copy className="w-5 h-5 text-white drop-shadow-lg" />
            </button>
          </div>
          <Badge variant="outline" className="mt-2 capitalize">
            {brand.logoStyle} style
          </Badge>
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{brand.name}</h2>
          <p className="text-muted-foreground mt-2">{brand.niche}</p>
          <p className="text-sm text-muted-foreground/80 mt-1 italic">{brand.tagline}</p>
        </div>
      </section>

      {/* 2. Color Palette */}
      <section className="space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <PaletteIcon className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Color System</h3>
        </div>
        <div className="grid grid-cols-5 gap-2 md:gap-4 max-w-lg mx-auto">
          {brand.palette.map((color, i) => (
            <button
              key={i}
              onClick={() => copyColor(color)}
              className="group aspect-square rounded-lg shadow-sm border border-black/5 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-transform hover:scale-110"
              style={{ backgroundColor: color }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 transition-opacity">
                <Copy className="w-4 h-4 text-white drop-shadow-md mb-1" />
                <span className="text-[10px] text-white font-mono drop-shadow-md">{color}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 justify-center mt-4">
          {brand.palette.map((color, i) => (
            <div key={i} className="flex items-center gap-2 bg-muted/30 px-3 py-1.5 rounded-md">
              <div 
                className="w-4 h-4 rounded border border-black/10" 
                style={{ backgroundColor: color }}
              />
              <span className="text-xs font-mono text-muted-foreground">{color}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Typography Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Type className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Typography</h3>
        </div>
        <div className="max-w-2xl mx-auto space-y-6 bg-muted/20 p-6 rounded-xl">
          <div>
            <div className="text-xs text-muted-foreground mb-2">HEADING FONT</div>
            <div 
              className="text-3xl font-bold"
              style={{ fontFamily: `"${brand.typography.heading}", sans-serif` }}
            >
              {brand.name}
            </div>
            <div className="text-xs text-muted-foreground mt-1 font-mono">{brand.typography.heading}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-2">BODY FONT</div>
            <div 
              className="text-base leading-relaxed"
              style={{ fontFamily: `"${brand.typography.body}", sans-serif` }}
            >
              {brand.tagline} This is how your body text will look. Perfect for descriptions, paragraphs, and longer content that needs to be easily readable.
            </div>
            <div className="text-xs text-muted-foreground mt-1 font-mono">{brand.typography.body}</div>
          </div>
        </div>
      </section>

      {/* 3. Logo Variations */}
      <section className="space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Logo Variations</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {/* Light background */}
          <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-center aspect-square">
            <div 
              className="w-24 h-24"
              dangerouslySetInnerHTML={{ __html: brand.logoSvg }}
            />
          </div>
          {/* Dark background */}
          <div 
            className="p-6 rounded-xl shadow-md flex items-center justify-center aspect-square"
            style={{ backgroundColor: brand.palette[0] }}
          >
            <div 
              className="w-24 h-24"
              dangerouslySetInnerHTML={{ __html: swapSvgColors(brand.logoSvg, '#FFFFFF') }}
            />
          </div>
          {/* Colored background */}
          <div 
            className="p-6 rounded-xl shadow-md flex items-center justify-center aspect-square"
            style={{ backgroundColor: brand.palette[2] }}
          >
            <div 
              className="w-24 h-24"
              dangerouslySetInnerHTML={{ __html: swapSvgColors(brand.logoSvg, '#FFFFFF') }}
            />
          </div>
        </div>
      </section>

      {/* 4. Social Mock */}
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
          
          <div className="w-20 h-20 mb-6">
            <div 
              dangerouslySetInnerHTML={{ __html: swapSvgColors(brand.logoSvg, '#FFFFFF') }}
            />
          </div>
          
          <h1 
            className="text-3xl md:text-4xl font-bold mb-4 leading-tight"
            style={{ fontFamily: `"${brand.typography.heading}", sans-serif` }}
          >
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
    </div>
  );
}
