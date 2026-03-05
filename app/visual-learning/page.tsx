'use client';

import { Metadata } from 'next';
import { ConceptSearch } from '@/components/modules/visual-learning/concept-search';
import { ContentPane } from '@/components/modules/visual-learning/content-pane';

export default function VisualLearningPage() {
  return (
    <div className="p-6 space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Visual Learning Hub</h1>
        <p className="text-muted-foreground">
          Search for concepts and explore them through visual diagrams and detailed explanations.
        </p>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <ConceptSearch />
      </div>

      <ContentPane />
    </div>
  );
}
