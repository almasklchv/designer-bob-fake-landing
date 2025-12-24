import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Palette, Search, Sparkles } from "lucide-react";

const STEPS = [
  { icon: Search, label: "Analyzing niche..." },
  { icon: Palette, label: "Creating color system..." },
  { icon: Sparkles, label: "Designing logo mark..." },
  { icon: Loader2, label: "Composing social mock..." },
];

export function GeneratingView({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const totalDuration = 3500; // 3.5s total
    const intervalTime = 50;
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      // Update text steps roughly every 25%
      const newStepIndex = Math.min(Math.floor((newProgress / 100) * STEPS.length), STEPS.length - 1);
      setStepIndex(newStepIndex);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 500);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  const CurrentIcon = STEPS[stepIndex].icon;

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 max-w-md mx-auto w-full">
      <div className="w-full space-y-8">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold tracking-tight">Generating your brand kit...</h2>
          <p className="text-muted-foreground h-6">
            <AnimatePresence mode="wait">
              <motion.span
                key={stepIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center justify-center gap-2"
              >
                <CurrentIcon className="w-4 h-4 animate-spin-slow" />
                {STEPS[stepIndex].label}
              </motion.span>
            </AnimatePresence>
          </p>
        </div>

        <Progress value={progress} className="h-2 w-full" />
      </div>
    </div>
  );
}
