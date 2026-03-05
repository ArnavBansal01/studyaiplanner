'use client';

import { Concept } from '@/lib/stores/visual-learning-store';
import { Button } from '@/components/ui/button';
import { BookmarkPlus, BookmarkMinus } from 'lucide-react';
import { useVisualLearningStore } from '@/lib/stores/visual-learning-store';

interface ExplanationCardProps {
  concept: Concept;
}

export function ExplanationCard({ concept }: ExplanationCardProps) {
  const { bookmarkedConcepts, addBookmark, removeBookmark } = useVisualLearningStore();
  const isBookmarked = bookmarkedConcepts.some((c) => c.id === concept.id);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">{concept.title}</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() => (isBookmarked ? removeBookmark(concept.id) : addBookmark(concept))}
        >
          {isBookmarked ? (
            <>
              <BookmarkMinus className="w-4 h-4 mr-2" />
              Saved
            </>
          ) : (
            <>
              <BookmarkPlus className="w-4 h-4 mr-2" />
              Save
            </>
          )}
        </Button>
      </div>

      <div className="prose prose-sm dark:prose-invert max-w-none">
        <div className="text-foreground whitespace-pre-wrap text-sm leading-relaxed bg-card rounded-lg p-4 border border-border">
          {concept.explanation}
        </div>
      </div>
    </div>
  );
}
