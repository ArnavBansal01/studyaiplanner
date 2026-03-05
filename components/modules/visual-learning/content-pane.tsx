'use client';

import { useVisualLearningStore } from '@/lib/stores/visual-learning-store';
import { ExplanationCard } from './explanation-card';
import { VisualPlaceholder } from './visual-placeholder';

export function ContentPane() {
  const { currentConcept } = useVisualLearningStore();

  if (!currentConcept) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center space-y-4">
        <p className="text-muted-foreground">
          Search for a concept or click an example above to get started
        </p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <ExplanationCard concept={currentConcept} />
      <VisualPlaceholder concept={currentConcept} />
    </div>
  );
}
