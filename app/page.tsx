'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { matchRecipes, type MatchFilters } from '@/lib/algorithm';
import { RECIPES } from '@/data/recipes';
import { DIETS, DIFFICULTY, cuisines, IngredientSynonyms, suggestSubstitutions } from '@/lib/substitutions';
import { useLocalStore } from '@/lib/storage';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeModal } from '@/components/RecipeModal';
import { FiltersBar } from '@/components/FiltersBar';
import { IngredientSelector } from '@/components/IngredientSelector';

const ImageRecognizer = dynamic(() => import('@/components/ImageRecognizer'), { ssr: false });

export default function Home() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [filters, setFilters] = useState<MatchFilters>({ maxTime: 90, difficulty: 'any', diets: [], cuisine: 'any' });
  const [selected, setSelected] = useState<number | null>(null);
  const [recognized, setRecognized] = useState<string[]>([]);

  const results = useMemo(() => matchRecipes(ingredients, filters), [ingredients, filters]);
  const store = useLocalStore();

  useEffect(() => {
    // Use recognized list to seed ingredients (unique)
    const set = new Set([ ...ingredients, ...recognized ]);
    set.delete(''); // clean
    setIngredients(Array.from(set));
  }, [recognized]);

  return (
    <main className="space-y-6">
      <section className="card p-5">
        <h2 className="text-lg font-semibold mb-3">1) Add Ingredients</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <IngredientSelector value={ingredients} onChange={setIngredients} />
          <div className="space-y-3">
            <ImageRecognizer onRecognized={setRecognized} />
            {recognized.length > 0 && (
              <div className="text-xs text-muted">
                <span className="badge mr-2">Auto</span>
                Recognized: {recognized.join(', ')}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="text-lg font-semibold mb-3">2) Filters & Preferences</h2>
        <FiltersBar value={filters} onChange={setFilters} />
      </section>

      <section className="card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">3) Suggested Recipes</h2>
          <div className="text-sm text-muted">Showing {results.length} of {RECIPES.length}</div>
        </div>

        {results.length === 0 ? (
          <div className="p-6 text-center text-muted">
            No matches yet. Try adding more ingredients or relaxing filters.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {results.map((r, idx) => (
              <RecipeCard
                key={r.recipe.id}
                recipe={r.recipe}
                score={r.score}
                missing={r.missing}
                onOpen={() => setSelected(r.recipe.id)}
                onToggleFavorite={() => store.toggleFavorite(r.recipe.id)}
                isFavorite={store.favorites.includes(r.recipe.id)}
                onRate={(stars) => store.rate(r.recipe.id, stars)}
                rating={store.ratings[r.recipe.id] ?? 0}
              />
            ))}
          </div>
        )}
      </section>

      <section className="card p-5">
        <h2 className="text-lg font-semibold mb-3">4) Smart Suggestions for You</h2>
        <p className="text-sm text-muted mb-4">Based on your ratings and favorites, we surface similar cuisines/ingredients.</p>
        <div className="grid md:grid-cols-3 gap-4">
          {store.suggest(RECIPES).slice(0, 6).map(r => (
            <RecipeCard
              key={r.id}
              recipe={r}
              score={undefined}
              onOpen={() => setSelected(r.id)}
              onToggleFavorite={() => store.toggleFavorite(r.id)}
              isFavorite={store.favorites.includes(r.id)}
              onRate={(stars) => store.rate(r.id, stars)}
              rating={store.ratings[r.id] ?? 0}
              compact
            />
          ))}
        </div>
      </section>

      <RecipeModal id={selected} onClose={() => setSelected(null)} />
    </main>
  );
}