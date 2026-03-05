'use client';

import { useState } from 'react';
import { useVisualLearningStore } from '@/lib/stores/visual-learning-store';
import { mockConcepts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';

export function ConceptSearch() {
  const { addToSearchHistory, setCurrentConcept } = useVisualLearningStore();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    if (!query.trim()) return;

    addToSearchHistory(query);

    // Simple mock search - find matching concept or show random one
    const concept =
      mockConcepts.find((c) => c.title.toLowerCase().includes(query.toLowerCase())) ||
      mockConcepts[Math.floor(Math.random() * mockConcepts.length)];

    setCurrentConcept(concept);
    setSearchQuery('');
  };

  const handleExampleClick = (title: string) => {
    const concept = mockConcepts.find((c) => c.title === title);
    if (concept) {
      addToSearchHistory(title);
      setCurrentConcept(concept);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for a concept... e.g., 'photosynthesis'"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch(searchQuery);
              }
            }}
            className="pl-10 bg-background text-foreground border-border"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>
        <Button
          onClick={() => handleSearch(searchQuery)}
          disabled={!searchQuery.trim()}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Search
        </Button>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase">Try these concepts:</p>
        <div className="flex flex-wrap gap-2">
          {mockConcepts.map((concept) => (
            <Button
              key={concept.id}
              variant="outline"
              size="sm"
              onClick={() => handleExampleClick(concept.title)}
              className="text-xs"
            >
              {concept.title}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
