import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Beaker } from "lucide-react";

export function ExperimentCard() {
  return (
    <section className="mt-16 w-full max-w-2xl mx-auto opacity-80 hover:opacity-100 transition-opacity">
      <Card className="bg-muted/50 border-dashed border-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-mono text-muted-foreground flex items-center gap-2">
            <Beaker className="w-4 h-4" />
            HYPOTHESIS
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm font-medium leading-relaxed">
            “Founders without a designer will trust the product more after a &lt;60s ‘wow’ demo and will leave contact details.”
          </p>
          
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">How we measure</h4>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>CTR: Clicks on the main CTA</li>
              <li>Completion rate: % who finish the demo</li>
              <li>Sign-ups: % who submit email at the end (mock)</li>
              <li>Willingness to pay: Clicks on “Unlock export — $19” (mock)</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
