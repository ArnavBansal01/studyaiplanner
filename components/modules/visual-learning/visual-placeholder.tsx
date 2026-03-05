'use client';

import Image from 'next/image';
import { Concept } from '@/lib/stores/visual-learning-store';

interface VisualPlaceholderProps {
  concept: Concept;
}

export function VisualPlaceholder({ concept }: VisualPlaceholderProps) {
  return (
    <div className="space-y-4">
      <div className="relative w-full h-64 rounded-lg overflow-hidden bg-muted border border-border">
        <Image
          src={concept.imageUrl}
          alt={concept.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="bg-card rounded-lg p-4 border border-border">
        <p className="text-sm text-muted-foreground text-center">
          Visual diagrams and flowcharts related to {concept.title} would appear here
        </p>
      </div>
    </div>
  );
}
