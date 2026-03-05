'use client';

import { useEffect, useState } from 'react';
import { useFocusStore } from '@/lib/stores/focus-store';
import { motivationalQuotes } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export function MotivationalQuote() {
  const { currentQuoteIndex, setCurrentQuoteIndex } = useFocusStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const quote = motivationalQuotes[currentQuoteIndex];

  const handlePrevious = () => {
    setCurrentQuoteIndex(
      currentQuoteIndex === 0 ? motivationalQuotes.length - 1 : currentQuoteIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentQuoteIndex((currentQuoteIndex + 1) % motivationalQuotes.length);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4">
      <p className="text-xl italic text-foreground leading-relaxed">{quote}</p>

      <div className="flex items-center justify-center gap-2">
        <Button variant="outline" size="sm" onClick={handlePrevious}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <p className="text-xs text-muted-foreground">
          {currentQuoteIndex + 1} / {motivationalQuotes.length}
        </p>
        <Button variant="outline" size="sm" onClick={handleNext}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
