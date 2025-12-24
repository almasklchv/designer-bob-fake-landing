import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Metrics {
  cta_click: number;
  demo_started: number;
  demo_completed: number;
  email_submitted: number;
  wtp_clicked: number;
}

export function MetricsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [metrics, setMetrics] = useState<Metrics>({
    cta_click: 0,
    demo_started: 0,
    demo_completed: 0,
    email_submitted: 0,
    wtp_clicked: 0,
  });

  useEffect(() => {
    const updateMetrics = () => {
      const stored = localStorage.getItem("designer_bob_metrics");
      if (stored) {
        setMetrics(JSON.parse(stored));
      }
    };

    updateMetrics();
    window.addEventListener("storage", updateMetrics);
    const interval = setInterval(updateMetrics, 1000);

    return () => {
      window.removeEventListener("storage", updateMetrics);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 w-64">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <Card className="shadow-lg border-2 border-primary/10">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full flex justify-between items-center p-3 h-auto hover:bg-muted/50">
              <span className="flex items-center gap-2 text-xs font-mono font-bold text-primary">
                <Activity className="w-3 h-3" />
                METRICS (LOCAL)
              </span>
              {isOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0 pb-3 space-y-1">
              {Object.entries(metrics).map(([key, value]) => (
                <div key={key} className="flex justify-between text-xs font-mono">
                  <span className="text-muted-foreground">{key}</span>
                  <span className="font-bold">{value}</span>
                </div>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  );
}

export function trackEvent(event: keyof Metrics) {
  const stored = localStorage.getItem("designer_bob_metrics");
  const current: Metrics = stored 
    ? JSON.parse(stored) 
    : { cta_click: 0, demo_started: 0, demo_completed: 0, email_submitted: 0, wtp_clicked: 0 };
  
  current[event]++;
  localStorage.setItem("designer_bob_metrics", JSON.stringify(current));
}
